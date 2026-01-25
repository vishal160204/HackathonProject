from app.db.redis import get_redis
from app.config import settings
import secrets

def generate_otp() -> str:
    otp = "".join(str(secrets.randbelow(10)) for _ in range(4))
    return otp


async def save_otp(email: str, otp: str) -> None:
    redis = await get_redis()
    await redis.set(f"otp:signup:{email}", otp, ex = 300)

async def verify_sign_up_otp(email: str, otp: str) -> bool:
    redis = await get_redis()
    stored_otp  = await redis.get(f"otp:signup:{email}")
    if stored_otp  and stored_otp == otp:
        await redis.delete(f"otp:signup:{email}")
        return True


    return False
    

async def store_reset_otp(email: str, otp: str) -> None:
    redis = await get_redis()
    await redis.set(f"otp:reset:{email}", otp, ex =  300)

async def verify_reset_otp(email: str, otp: str) -> bool:
    redis = await get_redis()
    stored_otp = await redis.get(f"otp:reset:{email}")
    if stored_otp and stored_otp == otp:
        await redis.delete(f"otp:reset:{email}")
        return True
    return False




