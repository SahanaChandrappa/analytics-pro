from fastapi import APIRouter, HTTPException, Header
from typing import Optional
import os

router = APIRouter(prefix="/admin", tags=["admin"])

# Simple secret key for admin operations - change this to something secure
ADMIN_SECRET = os.environ.get("ADMIN_SECRET", "statzen-admin-2026")

@router.post("/seed-database")
async def seed_production_database(authorization: Optional[str] = Header(None)):
    """
    Seed the database with blog posts and case studies
    Access via: POST /api/admin/seed-database
    Header: Authorization: Bearer statzen-admin-2026
    """
    from motor.motor_asyncio import AsyncIOMotorClient
    from seed_data import blog_posts, case_studies
    
    # Check authorization
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid authorization header")
    
    token = authorization.replace("Bearer ", "")
    if token != ADMIN_SECRET:
        raise HTTPException(status_code=403, detail="Invalid admin secret")
    
    # Get database connection
    mongo_url = os.environ['MONGO_URL']
    db_name = os.environ['DB_NAME']
    
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    try:
        # Check existing data
        existing_blog_count = await db.blog_posts.count_documents({})
        existing_case_count = await db.case_studies.count_documents({})
        
        result = {
            "status": "success",
            "before": {
                "blog_posts": existing_blog_count,
                "case_studies": existing_case_count
            }
        }
        
        # Clear existing data
        if existing_blog_count > 0:
            await db.blog_posts.delete_many({})
        
        if existing_case_count > 0:
            await db.case_studies.delete_many({})
        
        # Insert blog posts
        await db.blog_posts.insert_many(blog_posts)
        
        # Insert case studies
        await db.case_studies.insert_many(case_studies)
        
        result["after"] = {
            "blog_posts": len(blog_posts),
            "case_studies": len(case_studies)
        }
        
        result["message"] = f"Successfully seeded {len(blog_posts)} blog posts and {len(case_studies)} case studies"
        
        return result
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Seeding failed: {str(e)}")
    finally:
        client.close()


@router.get("/seed-database-simple")
async def seed_database_simple_get(secret: str):
    """
    Simple GET endpoint to seed database - for easy browser access
    Access via: GET /api/admin/seed-database-simple?secret=statzen-admin-2026
    """
    from motor.motor_asyncio import AsyncIOMotorClient
    from seed_data import blog_posts, case_studies
    
    # Check secret
    if secret != ADMIN_SECRET:
        raise HTTPException(status_code=403, detail="Invalid secret")
    
    # Get database connection
    mongo_url = os.environ['MONGO_URL']
    db_name = os.environ['DB_NAME']
    
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    try:
        # Check existing data
        existing_blog_count = await db.blog_posts.count_documents({})
        existing_case_count = await db.case_studies.count_documents({})
        
        # Clear existing data
        if existing_blog_count > 0:
            await db.blog_posts.delete_many({})
        
        if existing_case_count > 0:
            await db.case_studies.delete_many({})
        
        # Insert blog posts
        await db.blog_posts.insert_many(blog_posts)
        
        # Insert case studies
        await db.case_studies.insert_many(case_studies)
        
        return {
            "status": "success",
            "message": f"✅ Database seeded successfully!",
            "blog_posts_added": len(blog_posts),
            "case_studies_added": len(case_studies),
            "note": "Refresh your blog page at https://statzenanalytics.com/blog to see the posts"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Seeding failed: {str(e)}")
    finally:
        client.close()
