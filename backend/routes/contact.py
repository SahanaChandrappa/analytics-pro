from fastapi import APIRouter, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorClient
from models import ContactFormCreate, ContactFormSubmission, ContactFormResponse
import os
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/contact", tags=["contact"])

# MongoDB connection will be passed from main app
mongo_client: AsyncIOMotorClient = None
db = None


def init_db(client: AsyncIOMotorClient):
    """Initialize database connection"""
    global mongo_client, db
    mongo_client = client
    db = client[os.environ['DB_NAME']]


@router.post("/submit", response_model=ContactFormResponse, status_code=status.HTTP_201_CREATED)
async def submit_contact_form(form_data: ContactFormCreate):
    """
    Submit a contact form inquiry
    
    - **name**: Full name of the person
    - **email**: Email address
    - **phone**: Phone number
    - **message**: Inquiry message
    """
    try:
        # Create submission object
        submission = ContactFormSubmission(**form_data.model_dump())
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = submission.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        # Insert into database
        await db.contact_submissions.insert_one(doc)
        
        logger.info(f"Contact form submitted: {submission.id} from {form_data.email}")
        
        return ContactFormResponse(
            success=True,
            message="Thank you for your inquiry! We'll get back to you within 24 hours.",
            submission_id=submission.id
        )
        
    except Exception as e:
        logger.error(f"Error submitting contact form: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to submit form. Please try again later."
        )


@router.get("/submissions")
async def get_submissions(limit: int = 100):
    """
    Get all contact form submissions (admin endpoint)
    """
    try:
        submissions = await db.contact_submissions.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
        
        # Convert ISO string timestamps back to datetime objects
        for submission in submissions:
            if isinstance(submission.get('created_at'), str):
                from datetime import datetime
                submission['created_at'] = datetime.fromisoformat(submission['created_at'])
        
        return {"success": True, "count": len(submissions), "submissions": submissions}
        
    except Exception as e:
        logger.error(f"Error fetching submissions: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch submissions"
        )
