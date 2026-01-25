from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url : str

    redis_url : str

    jwt_secret_key : str
    jwt_algorithm : str
    access_token_expire_minutes : int = 15
    refresh_token_expire_days : int = 7

    class Config:
        env_file = ".env"

settings = Settings()
