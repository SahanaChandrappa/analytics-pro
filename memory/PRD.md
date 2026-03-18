# Statistical Consultancy Website - PRD

## Original Problem Statement
Create a statistical consultancy website with Home, About, Services, Case Studies, Contact information, with animation.

## Personalization Updates (December 2025)
**Client Profile**: Solo biostatistician consultant with 3+ years experience in fertility hospitals, new consultancy (no clients yet), online/remote-only operations

## User Choices & Requirements
- **Color Scheme**: Professional corporate (blues, grays, minimal)
- **Service Focus**: 5 service packages
  1. Clinical Data Audit
  2. Outcome Optimisation
  3. Performance Monitoring
  4. Advanced Statistics - Predictive Modelling
  5. Publications
- **Specialization**: IVF research analysis, healthcare and academic research
- **Case Studies**: Placeholder templates with structured sections for detailed studies
- **Contact Form Fields**: Name, Email, Phone number, Message
- **Animation Style**: Subtle & professional (smooth fades, slides)
- **Business Type**: Remote consultancy (no physical office)

## Tech Stack
- **Frontend**: React 19, Tailwind CSS, Shadcn UI components
- **Backend**: FastAPI, MongoDB (not yet implemented)
- **Routing**: React Router DOM
- **Fonts**: Inter (Google Fonts)
- **Icons**: Lucide React

## User Personas
1. **Fertility Clinic Directors**: Need biostatistical analysis for IVF outcome optimization
2. **Healthcare Researchers**: Require specialized statistical consulting for reproductive medicine studies
3. **Academic Institutions**: Seeking publication support and fertility research analysis

## What's Been Implemented (December 2025)

### Phase 1: Frontend with Mock Data ✅
**Date**: December 2025

#### Pages Created:
1. **Home Page** (`/`)
   - Hero section emphasizing 3+ years biostatistics experience
   - Updated statistics (3+ years, Multiple hospital projects, Fertility specialization, Expert IVF analytics)
   - Services overview (first 3 services)
   - "Why Choose StatConsult" with data analytics image
   - CTA section

2. **About Page** (`/about`)
   - Personalized for solo consultant
   - Professional background highlighting fertility hospital experience
   - Areas of expertise (5 key areas)
   - Core values (Precision, Experience, Excellence)
   - Data analytics dashboard image

3. **Services Page** (`/services`)
   - All 5 service packages with detailed descriptions
   - Key features for each service
   - 4-step consulting process visualization
   - CTA section

4. **Case Studies Page** (`/case-studies`)
   - 3 placeholder case studies:
     * IVF Success Rate Predictors Analysis
     * Embryo Quality Scoring System Validation
     * Comparative Analysis of Stimulation Protocols
   - "View Details" links to individual case study pages
   - Information card explaining placeholder templates
   - Research areas grid (9 fertility-specific areas)

5. **Case Study Detail Pages** (`/case-studies/:slug`)
   - **Complete template structure with placeholder sections:**
     * Study overview with key metrics (duration, sample size, study type)
     * Methodology description
     * Statistical analysis section (tests used)
     * **Placeholder: Detailed statistical analysis** (p-values, CI, model specs)
     * **Placeholder: Results & data tables** (descriptive stats, outcomes)
     * **Placeholder: Data visualizations** (4 chart placeholders)
     * Key findings (pre-populated examples)
     * **Placeholder: Conclusions & implications**
   - Back navigation to case studies list
   - CTA to contact page

6. **Contact Page** (`/contact`)
   - Contact form (Name, Email, Phone, Message)
   - Contact information (Email, Phone)
   - **Remote consultations** badge (no physical office)
   - Availability hours with note about international clients
   - Form submission with toast notifications

#### Components Created:
- **Header**: Fixed navigation with mobile menu, smooth scroll behavior
- **Footer**: Multi-column layout with links, services, contact info, social links
- **Mock Data**: Comprehensive mock data file (`mockData.js`) with detailed case study structures

#### Design Implementation:
- Professional blue (#1e40af, #3b82f6, #60a5fa) and gray color palette
- Inter font family
- Subtle fade-in animations
- Responsive grid layouts (mobile, tablet, desktop)
- Hover effects on cards and buttons
- Smooth page transitions
- Healthcare/data analytics themed images
- Proper spacing and whitespace

## Current Status
✅ Frontend fully implemented with mock data
✅ All 6 page types functional with routing
✅ Personalized for solo consultant with 3+ years experience
✅ Case study detail pages with comprehensive placeholder sections
✅ Professional corporate design
✅ Responsive across all devices
✅ Subtle animations implemented
✅ Contact form UI complete (mock submission)
✅ Remote/online consultancy positioning

## Next Tasks - Prioritized Backlog

### P0 - High Priority (Content & Backend)
1. **Add Your Case Study Content**
   - Navigate to each case study detail page
   - Replace placeholder sections with actual study data:
     * Statistical analysis details (p-values, confidence intervals)
     * Results tables (upload or create tables)
     * Data visualizations (upload charts, graphs, plots)
     * Conclusions and clinical implications
   
2. **Backend API Development**
   - Contact form submission endpoint (`POST /api/contact`)
   - Store contact submissions in MongoDB
   - Email notification system for new submissions

### P1 - Medium Priority (Enhancements)
1. **Email Integration**
   - Send confirmation emails to users after contact form submission
   - Notify admin of new contact submissions
   
2. **Case Studies CMS**
   - Admin interface to add/edit case studies
   - Image upload functionality for visualizations
   - Rich text editor for study details

3. **Analytics Integration**
   - Track page visits
   - Monitor contact form conversions
   - Service page engagement metrics

4. **SEO Optimization**
   - Meta tags for all pages
   - Structured data for services and case studies
   - Sitemap generation

### P2 - Low Priority (Nice to Have)
1. **Blog Section**
   - Articles on biostatistical methods
   - Case study insights
   - Industry updates on fertility research
   
2. **Client Testimonials**
   - Once you have clients, add testimonial section
   - Success stories
   
3. **Newsletter Signup**
   - Capture leads interested in fertility research updates

## Case Study Template Structure
Each case study detail page includes the following sections ready for your content:

### Fixed Sections (Pre-populated):
- Study title and category
- Brief description
- Key metrics cards
- Study overview
- Methodology
- List of statistical tests used
- Key findings summary

### Placeholder Sections (To Be Filled):
1. **Detailed Statistical Analysis**
   - Test results with p-values and confidence intervals
   - Statistical assumptions and validation
   - Model specifications and parameter estimates
   - Power analysis and effect sizes

2. **Results & Data Tables**
   - Descriptive statistics tables
   - Comparative analysis results
   - Demographic and baseline characteristics
   - Primary and secondary outcome measures
   - Subgroup analyses

3. **Data Visualizations** (4 placeholders)
   - Box plots, scatter plots, survival curves
   - ROC curves, forest plots
   - Kaplan-Meier curves
   - Any other relevant charts/graphs

4. **Conclusions & Implications**
   - Summary of main findings
   - Clinical or practical implications
   - Study limitations
   - Future research directions
   - Recommendations for practice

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
  "message": "Thank you for contacting us. I'll get back to you within 24 hours.",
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
      "slug": "string",
      "title": "string",
      "category": "string",
      "description": "string",
      "image": "string",
      "overview": "string",
      "methodology": "string",
      "statisticalTests": ["string"],
      "keyFindings": ["string"],
      "detailedAnalysis": "string",
      "resultsData": "object",
      "visualizations": ["string"],
      "conclusions": "string"
    }
  ]
}
```

## Notes
- All data currently uses `mockData.js` for demonstration
- Contact form shows success toast but doesn't store data
- Images sourced from Unsplash (healthcare/data analytics themed)
- Case study detail pages have comprehensive placeholder sections
- Ready for content addition and backend integration
- Positioned as remote/online consultancy
- Personalized for solo consultant with 3+ years fertility hospital experience
