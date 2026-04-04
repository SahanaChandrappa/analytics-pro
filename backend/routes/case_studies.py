from fastapi import APIRouter, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorClient
from models import CaseStudy
from typing import List
import os
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/case-studies", tags=["case-studies"])

# MongoDB connection will be passed from main app
mongo_client: AsyncIOMotorClient = None
db = None


def init_db(client: AsyncIOMotorClient):
    """Initialize database connection"""
    global mongo_client, db
    mongo_client = client
    db = client[os.environ['DB_NAME']]


@router.get("/", response_model=List[CaseStudy])
async def get_all_case_studies():
    """
    Get all case studies from database
    """
    try:
        case_studies = await db.case_studies.find({}, {"_id": 0}).to_list(1000)
        return case_studies
        
    except Exception as e:
        logger.error(f"Error fetching case studies: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch case studies"
        )


@router.get("/{slug}", response_model=CaseStudy)
async def get_case_study_by_slug(slug: str):
    """
    Get a specific case study by slug
    """
    try:
        case_study = await db.case_studies.find_one({"slug": slug}, {"_id": 0})
        
        if not case_study:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Case study with slug '{slug}' not found"
            )
        
        return case_study
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching case study: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch case study"
        )
