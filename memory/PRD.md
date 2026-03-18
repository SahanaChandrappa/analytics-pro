# Statistical Consultancy Website - PRD

## Original Problem Statement
Create a statistical consultancy website with Home, About, Services, Case Studies, Contact information, with animation.

## User Choices & Requirements
- **Color Scheme**: Professional corporate (blues, grays, minimal)
- **Service Focus**: 5 service packages
  1. Clinical Data Audit
  2. Outcome Optimisation
  3. Performance Monitoring
  4. Advanced Statistics - Predictive Modelling
  5. Publications
- **Specialization**: IVF research analysis, healthcare and academic research
- **Case Studies**: Structure only (user will add content later)
- **Contact Form Fields**: Name, Email, Phone number, Message
- **Animation Style**: Subtle & professional (smooth fades, slides)

## Tech Stack
- **Frontend**: React 19, Tailwind CSS, Shadcn UI components
- **Backend**: FastAPI, MongoDB (not yet implemented)
- **Routing**: React Router DOM
- **Fonts**: Inter (Google Fonts)
- **Icons**: Lucide React

## User Personas
1. **Healthcare Researchers**: Need statistical consulting for clinical trials and IVF research
2. **Academic Institutions**: Require publication support and data analysis
3. **Clinical Facilities**: Seeking performance monitoring and outcome optimization

## What's Been Implemented (December 2025)

### Phase 1: Frontend with Mock Data ✅
**Date**: December 2025

#### Pages Created:
1. **Home Page** (`/`)
   - Hero section with value proposition
   - Statistics showcase (500+ projects, 50+ publications, 15+ years, 98% satisfaction)
   - Services overview (first 3 services)
   - "Why Choose Us" section
   - CTA section

2. **About Page** (`/about`)
   - Company mission statement
   - Team expertise highlights
   - Core values (Precision, Collaboration, Excellence)
   - IVF research specialization section

3. **Services Page** (`/services`)
   - All 5 service packages with detailed descriptions
   - Key features for each service
   - 4-step consulting process visualization
   - CTA section

4. **Case Studies Page** (`/case-studies`)
   - 3 placeholder case studies with images
   - Research areas grid (9 areas)
   - "Coming Soon" section for detailed case studies
   - CTA section

5. **Contact Page** (`/contact`)
   - Contact form (Name, Email, Phone, Message)
   - Contact information cards (Email, Phone, Office location)
   - Office hours information
   - Form submission with toast notifications

#### Components Created:
- **Header**: Fixed navigation with mobile menu, smooth scroll behavior
- **Footer**: Multi-column layout with links, services, contact info, social links
- **Mock Data**: Comprehensive mock data file (`mockData.js`)

#### Design Implementation:
- Professional blue (#1e40af, #3b82f6, #60a5fa) and gray color palette
- Inter font family
- Subtle fade-in animations
- Responsive grid layouts (mobile, tablet, desktop)
- Hover effects on cards and buttons
- Smooth page transitions
- Proper spacing and whitespace

## Current Status
✅ Frontend fully implemented with mock data
✅ All 5 pages functional with routing
✅ Professional corporate design
✅ Responsive across all devices
✅ Subtle animations implemented
✅ Contact form UI complete (mock submission)

## Next Tasks - Prioritized Backlog

### P0 - High Priority (Backend Development)
1. **Backend API Development**
   - Contact form submission endpoint (`POST /api/contact`)
   - Store contact submissions in MongoDB
   - Email notification system for new submissions
   
2. **Case Studies Management**
   - CRUD endpoints for case studies
   - Admin interface to add/edit case studies
   - Image upload functionality

### P1 - Medium Priority (Enhancements)
1. **Email Integration**
   - Send confirmation emails to users after contact form submission
   - Notify admin of new contact submissions
   
2. **Analytics Integration**
   - Track page visits
   - Monitor contact form conversions
   - Service page engagement metrics

3. **SEO Optimization**
   - Meta tags for all pages
   - Structured data for services
   - Sitemap generation

### P2 - Low Priority (Nice to Have)
1. **Blog Section**
   - Articles on statistical methods
   - Case study deep-dives
   - Industry insights
   
2. **Client Portal**
   - Project tracking
   - Document sharing
   - Secure messaging

3. **Testimonials Section**
   - Client reviews
   - Success stories
   - Video testimonials

## API Contracts (For Future Backend Implementation)

### Contact Form Submission
```
POST /api/contact
Request Body:
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "message": "string"
}

Response:
{
  "success": true,
  "message": "Thank you for contacting us. We'll get back to you within 24 hours.",
  "id": "contact_id"
}
```

### Case Studies (Future)
```
GET /api/case-studies
Response:
{
  "caseStudies": [
    {
      "id": "string",
      "title": "string",
      "category": "string",
      "description": "string",
      "image": "string",
      "fullContent": "string",
      "date": "date"
    }
  ]
}
```

## Notes
- All data currently uses `mockData.js` for demonstration
- Contact form shows success toast but doesn't store data
- Images sourced from Unsplash
- Ready for backend integration when needed
