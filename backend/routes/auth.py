from fastapi import APIRouter, HTTPException, status, Request
from pydantic import BaseModel
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta, timezone
from slowapi import Limiter
from slowapi.util import get_remote_address
import os
from typing import Optional

router = APIRouter(prefix="/auth", tags=["authentication"])

# Password hashing context
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Rate limiter - 5 login attempts per minute per IP
limiter = Limiter(key_func=get_remote_address)

# Models
class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    access_token: str
    token_type: str
    username: str

class TokenData(BaseModel):
    username: Optional[str] = None

# Helper functions
def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a password against its hash."""
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict) -> str:
    """Create a JWT access token."""
    to_encode = data.copy()
    
    # Get JWT configuration from environment
    secret_key = os.environ.get('JWT_SECRET_KEY', 'default_secret_key_change_me')
    algorithm = os.environ.get('JWT_ALGORITHM', 'HS256')
    expiration_minutes = int(os.environ.get('JWT_EXPIRATION_MINUTES', '1440'))
    
    # Set expiration time
    expire = datetime.now(timezone.utc) + timedelta(minutes=expiration_minutes)
    to_encode.update({"exp": expire})
    
    # Create JWT token
    encoded_jwt = jwt.encode(to_encode, secret_key, algorithm=algorithm)
    return encoded_jwt

def authenticate_admin(username: str, password: str) -> bool:
    """Authenticate admin user against environment variables."""
    admin_username = os.environ.get('ADMIN_USERNAME', 'admin')
    admin_password_hash = os.environ.get('ADMIN_PASSWORD_HASH', '')
    
    # Check if username matches
    if username != admin_username:
        return False
    
    # Verify password against hash
    return verify_password(password, admin_password_hash)

# Routes
@router.post("/login", response_model=LoginResponse)
@limiter.limit("5/minute")  # Rate limit: 5 login attempts per minute per IP
async def login(request: Request, credentials: LoginRequest):
    """
    Authenticate admin user and return JWT token.
    
    Rate Limited: 5 attempts per minute per IP address
    
    - **username**: Admin username (from environment variables)
    - **password**: Admin password (verified against hashed password)
    """
    # Authenticate user
    if not authenticate_admin(credentials.username, credentials.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Create access token
    access_token = create_access_token(data={"sub": credentials.username})
    
    return LoginResponse(
        access_token=access_token,
        token_type="bearer",
        username=credentials.username
    )

@router.post("/verify")
async def verify_token(token: str):
    """
    Verify if a JWT token is valid.
    
    - **token**: JWT token to verify
    """
    try:
        secret_key = os.environ.get('JWT_SECRET_KEY', 'default_secret_key_change_me')
        algorithm = os.environ.get('JWT_ALGORITHM', 'HS256')
        
        payload = jwt.decode(token, secret_key, algorithms=[algorithm])
        username: str = payload.get("sub")
        
        if username is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token",
            )
        
        return {"valid": True, "username": username}
        
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )
