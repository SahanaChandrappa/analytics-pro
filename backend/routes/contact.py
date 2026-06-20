from fastapi import APIRouter, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorClient
from models import ContactFormCreate, ContactFormSubmission, ContactFormResponse
import os
import logging
import resend
import asyncio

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
    # Initialize Resend with API key
    resend.api_key = os.environ.get('RESEND_API_KEY', '')


async def send_notification_email(form_data: ContactFormCreate, submission_id: str):
    """Send notification email to business"""
    sender_email = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
    subject = getattr(form_data, 'subject', 'General Inquiry')
    
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
            .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
            .header {{ background: linear-gradient(135deg, #1e3a5f 0%, #14b8a6 100%); color: white; padding: 20px; text-align: center; }}
            .content {{ background: #f9f9f9; padding: 20px; border: 1px solid #ddd; }}
            .field {{ margin-bottom: 15px; }}
            .label {{ font-weight: bold; color: #1e3a5f; }}
            .value {{ margin-left: 10px; }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h2>🔔 New Contact Form Submission</h2>
            </div>
            <div class="content">
                <p>You have received a new inquiry from your website:</p>
                
                <div class="field">
                    <span class="label">Name:</span>
                    <span class="value">{form_data.name}</span>
                </div>
                
                <div class="field">
                    <span class="label">Email:</span>
                    <span class="value">{form_data.email}</span>
                </div>
                
                <div class="field">
                    <span class="label">Phone:</span>
                    <span class="value">{form_data.phone if form_data.phone else 'Not provided'}</span>
                </div>
                
                <div class="field">
                    <span class="label">Subject:</span>
                    <span class="value">{subject}</span>
                </div>
                
                <div class="field">
                    <span class="label">Message:</span>
                    <div style="margin-top: 10px; padding: 15px; background: white; border-left: 4px solid #14b8a6;">
                        {form_data.message}
                    </div>
                </div>
                
                <div class="field" style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd;">
                    <span class="label">Submission ID:</span>
                    <span class="value" style="font-family: monospace;">{submission_id}</span>
                </div>
            </div>
        </div>
    </body>
    </html>
    """
    
    try:
        params = {
            "from": sender_email,
            "to": ["info@statzenanalytics.com"],
            "subject": f"New Contact Form: {subject}",
            "html": html_content
        }
        await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Notification email sent for submission {submission_id}")
    except Exception as e:
        logger.error(f"Failed to send notification email: {str(e)}")


async def send_auto_reply_email(form_data: ContactFormCreate):
    """Send auto-reply email to client"""
    sender_email = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
    
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
            .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
            .header {{ background: linear-gradient(135deg, #1e3a5f 0%, #14b8a6 100%); color: white; padding: 30px; text-align: center; }}
            .logo {{ font-size: 24px; font-weight: bold; }}
            .content {{ background: #f9f9f9; padding: 30px; border: 1px solid #ddd; }}
            .footer {{ text-align: center; padding: 20px; color: #666; font-size: 12px; }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <div class="logo">StatZen Analytics</div>
                <p style="margin: 10px 0 0 0; font-size: 14px;">Transforming Data into Clinical Insight</p>
            </div>
            <div class="content">
                <h2 style="color: #1e3a5f;">Thank You for Contacting Us!</h2>
                
                <p>Dear {form_data.name},</p>
                
                <p>Thank you for reaching out to StatZen Analytics. We have received your inquiry and our team will review it shortly.</p>
                
                <p><strong>Your message:</strong></p>
                <div style="padding: 15px; background: white; border-left: 4px solid #14b8a6; margin: 15px 0;">
                    {form_data.message}
                </div>
                
                <p>We typically respond within <strong>24 hours</strong> during business hours (Mon-Fri, 9:00 AM - 6:00 PM GST).</p>
                
                <p>If your inquiry is urgent, please feel free to call us at:</p>
                <ul style="list-style: none; padding: 0;">
                    <li>📞 +971 504139859</li>
                    <li>📞 +91 8197628396</li>
                    <li>📞 +91 9535569056</li>
                </ul>
                
                <p>Best regards,<br>
                <strong>StatZen Analytics Team</strong></p>
            </div>
            <div class="footer">
                <p>StatZen Analytics | Professional Biostatistical Consulting</p>
                <p>Email: info@statzenanalytics.com | Website: statzenanalytics.com</p>
                <p>© 2026 StatZen Analytics. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>
    """
    
    try:
        params = {
            "from": sender_email,
            "to": [form_data.email],
            "subject": "Thank you for contacting StatZen Analytics",
            "html": html_content
        }
        await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Auto-reply sent to {form_data.email}")
    except Exception as e:
        logger.error(f"Failed to send auto-reply email: {str(e)}")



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
        
        # Send emails (non-blocking, don't wait for completion)
        asyncio.create_task(send_notification_email(form_data, submission.id))
        asyncio.create_task(send_auto_reply_email(form_data))
        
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
async def get_submissions(limit: int = 100, skip: int = 0):
    """
    Get contact form submissions with pagination and optimized field projection.
    
    - **limit**: Number of submissions to return (default: 100, max: 500)
    - **skip**: Number of submissions to skip for pagination (default: 0)
    """
    try:
        # Validate limit
        if limit > 500:
            limit = 500
        
        # Fetch submissions with explicit field projection (optimized)
        submissions = await db.contact_submissions.find(
            {},
            {
                "_id": 0,  # Exclude MongoDB internal ID
                "id": 1,
                "name": 1,
                "email": 1,
                "phone": 1,
                "subject": 1,
                "message": 1,
                "created_at": 1,
                "status": 1
            }
        ).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
        
        # Get total count for pagination info
        total_count = await db.contact_submissions.count_documents({})
        
        # Convert ISO string timestamps back to datetime objects
        for submission in submissions:
            if isinstance(submission.get('created_at'), str):
                from datetime import datetime
                submission['created_at'] = datetime.fromisoformat(submission['created_at'])
        
        return {
            "success": True,
            "count": len(submissions),
            "total": total_count,
            "limit": limit,
            "skip": skip,
            "submissions": submissions
        }
        
    except Exception as e:
        logger.error(f"Error fetching submissions: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch submissions"
        )
