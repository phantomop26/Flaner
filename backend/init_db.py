"""Database initialization and migration utilities."""

import os
import sys
from sqlalchemy import text
from app.core.config import engine, SessionLocal
from app.core.models import Base, User, Gallery


def init_db():
    """Initialize all database tables."""
    print("🔄 Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("✅ Database tables created successfully")


def drop_all():
    """Drop all database tables (DANGER: use with caution)."""
    if input("⚠️  WARNING: This will delete all data. Type 'yes' to confirm: ") != "yes":
        print("❌ Cancelled")
        return
    
    print("🔄 Dropping all tables...")
    Base.metadata.drop_all(bind=engine)
    print("✅ All tables dropped")


def seed_sample_data():
    """Add sample data for testing."""
    db = SessionLocal()
    
    try:
        # Check if data already exists
        if db.query(Gallery).first():
            print("ℹ️  Sample data already exists")
            return
        
        print("🌱 Seeding sample galleries...")
        
        sample_galleries = [
            Gallery(
                name="Gagosian Gallery",
                description="Leading international gallery representing prominent established and emerging artists",
                address="555 W 24th St",
                city="New York",
                zip_code="10011",
                latitude=40.7458,
                longitude=-74.0028,
                phone="+1-212-555-0100",
                website="https://gagosian.com",
                email="info@gagosian.com",
                hours={
                    "monday": "10:00-18:00",
                    "tuesday": "10:00-18:00",
                    "wednesday": "10:00-18:00",
                    "thursday": "10:00-18:00",
                    "friday": "10:00-18:00",
                    "saturday": "11:00-18:00",
                    "sunday": "Closed"
                },
                represented_artists=["artist-1", "artist-2", "artist-3"],
                tags=["Contemporary", "High-end", "International"],
                image="https://example.com/gagosian.jpg"
            ),
            Gallery(
                name="David Castillo Gallery",
                description="Contemporary art gallery focusing on emerging and mid-career artists",
                address="4 Eldridge St",
                city="New York",
                zip_code="10002",
                latitude=40.7177,
                longitude=-73.9881,
                phone="+1-212-555-0101",
                website="https://davidcastillogallery.com",
                email="info@davidcastillogallery.com",
                hours={
                    "monday": "11:00-18:00",
                    "tuesday": "11:00-18:00",
                    "wednesday": "11:00-18:00",
                    "thursday": "11:00-18:00",
                    "friday": "11:00-18:00",
                    "saturday": "12:00-18:00",
                    "sunday": "Closed"
                },
                represented_artists=["artist-4", "artist-5"],
                tags=["Contemporary", "Emerging", "Mid-career"],
                image="https://example.com/castillo.jpg"
            ),
            Gallery(
                name="Hauser & Wirth",
                description="Gallery with international presence representing artists across multiple mediums",
                address="511 W 18th St",
                city="New York",
                zip_code="10011",
                latitude=40.7395,
                longitude=-74.0063,
                phone="+1-212-555-0102",
                website="https://hauserwirth.com",
                email="info@hauserwirth.com",
                hours={
                    "monday": "10:00-18:00",
                    "tuesday": "10:00-18:00",
                    "wednesday": "10:00-18:00",
                    "thursday": "10:00-18:00",
                    "friday": "10:00-18:00",
                    "saturday": "11:00-18:00",
                    "sunday": "Closed"
                },
                represented_artists=["artist-6", "artist-7", "artist-8"],
                tags=["Contemporary", "International", "Multi-medium"],
                image="https://example.com/hauser-wirth.jpg"
            ),
            Gallery(
                name="Paula Cooper Gallery",
                description="Gallery specializing in contemporary art and photography",
                address="534 W 21st St",
                city="New York",
                zip_code="10011",
                latitude=40.7449,
                longitude=-74.0070,
                phone="+1-212-555-0103",
                website="https://paulacoopergallery.com",
                email="info@paulacoopergallery.com",
                hours={
                    "monday": "10:00-18:00",
                    "tuesday": "10:00-18:00",
                    "wednesday": "10:00-18:00",
                    "thursday": "10:00-18:00",
                    "friday": "10:00-18:00",
                    "saturday": "11:00-18:00",
                    "sunday": "Closed"
                },
                represented_artists=["artist-9", "artist-10"],
                tags=["Contemporary", "Photography", "Painting"],
                image="https://example.com/paula-cooper.jpg"
            ),
            Gallery(
                name="Lehmann Maupin",
                description="Contemporary art gallery with Asian focus",
                address="501 W 24th St",
                city="New York",
                zip_code="10011",
                latitude=40.7458,
                longitude=-74.0021,
                phone="+1-212-555-0104",
                website="https://lehmannmaupin.com",
                email="info@lehmannmaupin.com",
                hours={
                    "monday": "10:00-18:00",
                    "tuesday": "10:00-18:00",
                    "wednesday": "10:00-18:00",
                    "thursday": "10:00-18:00",
                    "friday": "10:00-18:00",
                    "saturday": "11:00-18:00",
                    "sunday": "Closed"
                },
                represented_artists=["artist-11", "artist-12", "artist-13"],
                tags=["Contemporary", "Asian", "International"],
                image="https://example.com/lehmann-maupin.jpg"
            )
        ]
        
        for gallery in sample_galleries:
            db.add(gallery)
        
        db.commit()
        print(f"✅ Added {len(sample_galleries)} sample galleries")
        
    except Exception as e:
        db.rollback()
        print(f"❌ Error seeding data: {e}")
    finally:
        db.close()


def reset_db():
    """Reset database (drop all tables and recreate)."""
    if input("⚠️  WARNING: This will delete all data. Type 'yes' to confirm: ") != "yes":
        print("❌ Cancelled")
        return
    
    print("🔄 Resetting database...")
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    print("✅ Database reset complete")


def show_stats():
    """Show database statistics."""
    db = SessionLocal()
    
    try:
        user_count = db.query(User).count()
        gallery_count = db.query(Gallery).count()
        
        print("\n📊 Database Statistics")
        print("=" * 30)
        print(f"Users: {user_count}")
        print(f"Galleries: {gallery_count}")
        print("=" * 30 + "\n")
        
    finally:
        db.close()


if __name__ == "__main__":
    if len(sys.argv) > 1:
        command = sys.argv[1]
        
        if command == "init":
            init_db()
        elif command == "drop":
            drop_all()
        elif command == "reset":
            reset_db()
        elif command == "seed":
            init_db()
            seed_sample_data()
        elif command == "stats":
            show_stats()
        else:
            print("Unknown command")
            print("\nUsage:")
            print("  python init_db.py init       - Create tables")
            print("  python init_db.py reset      - Reset database (dangerous!)")
            print("  python init_db.py drop       - Drop all tables (dangerous!)")
            print("  python init_db.py seed       - Create tables and add sample data")
            print("  python init_db.py stats      - Show database statistics")
    else:
        print("💾 Flaner Database Management Tool")
        print("\nUsage:")
        print("  python init_db.py init       - Create tables")
        print("  python init_db.py reset      - Reset database (dangerous!)")
        print("  python init_db.py drop       - Drop all tables (dangerous!)")
        print("  python init_db.py seed       - Create tables and add sample data")
        print("  python init_db.py stats      - Show database statistics")
