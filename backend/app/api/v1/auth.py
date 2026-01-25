"""Authentication endpoints"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db.db import get_db
from app.models.user import User
from app.schemas.user import (
    SignupRequest, VerifyOTPRequest, ResendOTPRequest,
    LoginRequest, ForgotPasswordRequest, ResetPasswordRequest,
    MessageResponse, TokenResponse
)
from app.core.security import hash_password, verify_password, create_access_token, create_refresh_token
from app.core.otp import generate_otp, save_otp, verify_sign_up_otp, store_reset_otp, verify_reset_otp
from app.core.email import send_otp_email

router = APIRouter()


@router.post("/signup", response_model=MessageResponse)
async def signup(data: SignupRequest, db: AsyncSession = Depends(get_db)):
    """Register new user - sends OTP for verification"""
    
    # Check if email exists
    result = await db.execute(select(User).where(User.email == data.email))
    existing_user = result.scalar_one_or_none()
    
    if existing_user:
        if existing_user.is_active:
            raise HTTPException(status_code=409, detail="Email already registered")
        # Delete unverified user for fresh signup
        await db.delete(existing_user)
        await db.commit()
    
    # Check username
    result = await db.execute(select(User).where(User.username == data.username))
    if result.scalar_one_or_none():
        raise HTTPException(status_code=409, detail="Username already taken")
    
    # Create user (inactive)
    user = User(
        username=data.username,
        email=data.email,
        password=hash_password(data.password),
        is_active=False
    )
    db.add(user)
    await db.commit()
    
    # Send OTP
    otp = generate_otp()
    await save_otp(data.email, otp)
    send_otp_email(data.email, otp, "signup verification")
    
    return {"message": "OTP sent to your email"}


@router.post("/verify-signup", response_model=TokenResponse)
async def verify_signup(data: VerifyOTPRequest, db: AsyncSession = Depends(get_db)):
    """Verify OTP and activate account"""
    
    if not await verify_sign_up_otp(data.email, data.otp):
        raise HTTPException(status_code=400, detail="Invalid or expired OTP")
    
    result = await db.execute(select(User).where(User.email == data.email))
    user = result.scalar_one_or_none()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.is_active = True
    await db.commit()
    
    return TokenResponse(
        access_token=create_access_token(user.id),
        refresh_token=create_refresh_token(user.id)
    )


@router.post("/resend-signup-otp", response_model=MessageResponse)
async def resend_signup_otp(data: ResendOTPRequest, db: AsyncSession = Depends(get_db)):
    """Resend OTP for unverified account"""
    
    result = await db.execute(select(User).where(User.email == data.email))
    user = result.scalar_one_or_none()
    
    if not user or user.is_active:
        raise HTTPException(status_code=400, detail="No pending verification")
    
    otp = generate_otp()
    await save_otp(data.email, otp)
    send_otp_email(data.email, otp, "signup verification")
    
    return {"message": "OTP resent to your email"}


@router.post("/login", response_model=TokenResponse)
async def login(data: LoginRequest, db: AsyncSession = Depends(get_db)):
    """Login with email and password"""
    
    result = await db.execute(select(User).where(User.email == data.email))
    user = result.scalar_one_or_none()
    
    if not user or not verify_password(data.password, user.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not user.is_active:
        raise HTTPException(status_code=403, detail="Please verify your email first")
    
    return TokenResponse(
        access_token=create_access_token(user.id),
        refresh_token=create_refresh_token(user.id)
    )


@router.post("/forgot-password", response_model=MessageResponse)
async def forgot_password(data: ForgotPasswordRequest, db: AsyncSession = Depends(get_db)):
    """Request password reset OTP"""
    
    result = await db.execute(select(User).where(User.email == data.email))
    user = result.scalar_one_or_none()
    
    if user and user.is_active:
        otp = generate_otp()
        await store_reset_otp(data.email, otp)
        send_otp_email(data.email, otp, "password reset")
    
    # Always return success for security
    return {"message": "If email exists, OTP sent"}


@router.post("/reset-password", response_model=MessageResponse)
async def reset_password(data: ResetPasswordRequest, db: AsyncSession = Depends(get_db)):
    """Reset password with OTP"""
    
    if not await verify_reset_otp(data.email, data.otp):
        raise HTTPException(status_code=400, detail="Invalid or expired OTP")
    
    result = await db.execute(select(User).where(User.email == data.email))
    user = result.scalar_one_or_none()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.password = hash_password(data.new_password)
    await db.commit()
    
    return {"message": "Password reset successful"}