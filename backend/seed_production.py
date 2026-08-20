"""
Production Database Seeding Script
Run this from preview to seed the production MongoDB database
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import sys

# Import the blog posts and case studies data from seed_data.py
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from seed_data import blog_posts, case_studies


async def seed_production_database(mongo_url: str, db_name: str):
    """Seed the production database with blog posts and case studies"""
    
    print(f"🔗 Connecting to production database: {db_name}")
    print(f"   MongoDB URL: {mongo_url[:30]}...")
    
    # Connect to MongoDB with extended timeout
    client = AsyncIOMotorClient(
        mongo_url,
        serverSelectionTimeoutMS=30000,
        connectTimeoutMS=30000,
        socketTimeoutMS=30000
    )
    db = client[db_name]
    
    try:
        # Test connection
        await client.admin.command('ping')
        print("✅ Successfully connected to production database")
        
        # Check existing data
        existing_blog_count = await db.blog_posts.count_documents({})
        existing_case_count = await db.case_studies.count_documents({})
        
        print(f"\n📊 Current state:")
        print(f"   Blog posts: {existing_blog_count}")
        print(f"   Case studies: {existing_case_count}")
        
        if existing_blog_count > 0 or existing_case_count > 0:
            response = input("\n⚠️  Database already has data. Clear and reseed? (yes/no): ")
            if response.lower() != 'yes':
                print("❌ Seeding cancelled")
                return
        
        print("\n🌱 Starting database seeding...")
        
        # Clear existing data
        if existing_blog_count > 0:
            print("📦 Clearing existing blog posts...")
            await db.blog_posts.delete_many({})
        
        if existing_case_count > 0:
            print("📦 Clearing existing case studies...")
            await db.case_studies.delete_many({})
        
        # Insert blog posts
        print("✍️  Inserting blog posts...")
        result = await db.blog_posts.insert_many(blog_posts)
        print(f"✅ Inserted {len(result.inserted_ids)} blog posts")
        
        # Insert case studies
        print("📊 Inserting case studies...")
        result = await db.case_studies.insert_many(case_studies)
        print(f"✅ Inserted {len(result.inserted_ids)} case studies")
        
        print("\n🎉 Production database seeding complete!")
        print("\n📝 Summary:")
        print(f"   ✅ {len(blog_posts)} blog posts")
        print(f"   ✅ {len(case_studies)} case studies")
        
    except Exception as e:
        print(f"\n❌ Error: {str(e)}")
        raise
    finally:
        # Close connection
        client.close()
        print("\n🔌 Database connection closed")


if __name__ == "__main__":
    print("=" * 60)
    print("  StatZen Production Database Seeding Script")
    print("=" * 60)
    
    # Get production credentials
    if len(sys.argv) >= 3:
        # Credentials provided as command line arguments
        prod_mongo_url = sys.argv[1]
        prod_db_name = sys.argv[2]
    else:
        # Prompt for credentials
        print("\n🔑 Enter production MongoDB credentials:")
        prod_mongo_url = input("   MONGO_URL: ").strip()
        prod_db_name = input("   DB_NAME: ").strip()
    
    if not prod_mongo_url or not prod_db_name:
        print("❌ Error: MONGO_URL and DB_NAME are required")
        sys.exit(1)
    
    print("\n" + "=" * 60)
    
    # Run seeding
    asyncio.run(seed_production_database(prod_mongo_url, prod_db_name))
