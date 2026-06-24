from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import Optional
from datetime import datetime, timezone
import uuid


class ContactFormSubmission(BaseModel):
    """Model for contact form submissions"""
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    phone: str = Field(..., min_length=1, max_length=20)
    subject: str = Field(default="General Inquiry")
    message: str = Field(..., min_length=1, max_length=2000)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = Field(default="new")  # new, read, responded


class ContactFormCreate(BaseModel):
    """Input model for creating contact form submission"""
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    phone: str = Field(..., min_length=1, max_length=20)
    subject: str = Field(default="General Inquiry")
    message: str = Field(..., min_length=1, max_length=2000)


class ContactFormResponse(BaseModel):
    """Response model for contact form submission"""
    success: bool
    message: str
    submission_id: Optional[str] = None


class CaseStudy(BaseModel):
    """Model for case studies"""
    model_config = ConfigDict(extra="ignore")
    
    id: int
    slug: str
    title: str
    category: str
    description: str
    image: str
    overview: str
    methodology: str
    sample_size: str
    duration: str
    statistical_tests: list[str]
    key_findings: list[str]


class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class BlogPost(BaseModel):
    """Model for blog posts"""
    model_config = ConfigDict(extra="ignore")
    
    id: int
    slug: str
    title: str
    category: str
    author: str
    author_bio: str
    date: str
    read_time: str
    tags: list[str]
    seo_description: str
    excerpt: str
    content: str
    cta_heading: str
    cta_body: str
    cta_button: str
    cta_link: str
    related_posts: list[dict]
