from pydantic import BaseModel, Field, EmailStr


class SignupRequest(BaseModel):
    firstName: str = Field(min_length=2, max_length=20)
    lastName: str = Field(min_length=2, max_length=20)
    email: EmailStr
    username: str = Field(min_length=3, max_length=30)
    password: str = Field(min_length=8)

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    firstName: str
    lastName: str
    username: str