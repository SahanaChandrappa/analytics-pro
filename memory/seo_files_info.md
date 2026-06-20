# SEO Files - Sitemap and Robots.txt

## Files Created:
- `/app/frontend/public/sitemap.xml` - XML sitemap listing all pages
- `/app/frontend/public/robots.txt` - Robots file with crawling instructions

## Current Configuration:

### Sitemap.xml
Lists 6 pages:
1. Home (/) - Priority 1.0, Updated weekly
2. About (/about) - Priority 0.8, Updated monthly
3. Services (/services) - Priority 0.9, Updated monthly
4. Case Studies (/case-studies) - Priority 0.8, Updated weekly
5. Contact (/contact) - Priority 0.7, Updated monthly
6. Privacy (/privacy) - Priority 0.3, Updated yearly

### Robots.txt
- Allows all search engines to crawl the site
- Blocks /admin route from indexing
- References sitemap location

## Important: Update URLs After Custom Domain Deployment

**Current URLs use preview domain:**
`https://analytics-pro-51.preview.emergentagent.com`

**After deploying to your custom domain (e.g., statzenanalytics.com), update:**

1. Edit `/app/frontend/public/sitemap.xml`
   - Replace all instances of preview URL with your custom domain
   - Update `<lastmod>` date to deployment date

2. Edit `/app/frontend/public/robots.txt`
   - Update Sitemap URL to your custom domain

Example:
```
https://www.statzenanalytics.com/sitemap.xml
```

## Submitting to Search Engines

After deployment:
1. **Google Search Console:**
   - Add and verify your property
   - Submit sitemap: https://yourdomain.com/sitemap.xml
   
2. **Bing Webmaster Tools:**
   - Add and verify your site
   - Submit sitemap URL

## Accessing the Files

- Sitemap: https://yourdomain.com/sitemap.xml
- Robots: https://yourdomain.com/robots.txt

Both files are served as static assets from the public directory.
