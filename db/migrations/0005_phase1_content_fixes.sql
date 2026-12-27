-- Phase 1 CMS content fixes. Safe to run more than once.

-- Remove the legacy duplicate corporate portfolio item. The canonical item
-- already exists at /portfolio/custom-corporate-website.
DELETE FROM "portfolio_items"
WHERE "slug" = 'Custom- Coporate- Website';

-- Rename the ERP portfolio item and canonicalize its URL.
UPDATE "portfolio_items"
SET
  "slug" = 'analytiq-erp',
  "title" = 'AnalytIQ ERP',
  "description" = 'AnalytIQ ERP is our in-house, cloud-based business management software, carefully crafted for Nigerian SMEs.'
WHERE "slug" = 'Naija-Erp';

-- Canonicalize the garage management item and correct its copy.
UPDATE "portfolio_items"
SET
  "slug" = 'garage-management-system',
  "title" = 'Garage Management System',
  "description" = 'A garage management system deployed for a client in the UK that manages the entire auto garage workflow.'
WHERE "slug" = 'Garage- management- System';

-- Correct the officers courses description without changing its existing slug.
UPDATE "portfolio_items"
SET "description" = 'An automated officers'' courses nomination management system developed for the Nigerian Army to eliminate manual records and errors.'
WHERE "slug" = 'school-management-portal';
