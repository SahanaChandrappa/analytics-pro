from fastapi import APIRouter, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorClient
from models import BlogPost
from typing import List
import os
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/blog", tags=["blog"])

# MongoDB connection will be passed from main app
mongo_client: AsyncIOMotorClient = None
db = None


def init_db(client: AsyncIOMotorClient):
    """Initialize database connection"""
    global mongo_client, db
    mongo_client = client
    db = client[os.environ['DB_NAME']]


@router.get("/", response_model=List[BlogPost])
async def get_all_blog_posts():
    """
    Get all blog posts from database
    """
    try:
        blog_posts = await db.blog_posts.find({}, {"_id": 0}).to_list(1000)
        return blog_posts
        
    except Exception as e:
        logger.error(f"Error fetching blog posts: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch blog posts"
        )


@router.get("/{slug}", response_model=BlogPost)
async def get_blog_post_by_slug(slug: str):
    """
    Get a specific blog post by slug
    """
    try:
        blog_post = await db.blog_posts.find_one({"slug": slug}, {"_id": 0})
        
        if not blog_post:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Blog post with slug '{slug}' not found"
            )
        
        return blog_post
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching blog post: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch blog post"
        )
