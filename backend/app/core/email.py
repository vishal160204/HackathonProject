"""Mock email sender - prints to console for development"""


def send_otp_email(email: str, otp: str, purpose: str = "verification") -> None:
    """
    Mock email sender - logs OTP to console.
    Replace with real email service in production (SendGrid, SES, etc.)
    """
    print(f"\n{'='*50}")
    print(f"📧 Email to: {email}")
    print(f"📋 Purpose: {purpose}")
    print(f"🔑 Your OTP: {otp}")
    print(f"⏱️  Valid for: 5 minutes")
    print(f"{'='*50}\n")