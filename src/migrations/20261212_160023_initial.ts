import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('en', 'si', 'ta');
  CREATE TYPE "public"."enum_pages_blocks_hero_media_type" AS ENUM('image', 'video');
  CREATE TYPE "public"."enum_pages_blocks_hero_height" AS ENUM('full', 'large', 'medium');
  CREATE TYPE "public"."enum_pages_blocks_trust_attributes_items_icon" AS ENUM('check', 'layers', 'hammer', 'building', 'truck', 'shield', 'ruler', 'handshake');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_image_gallery_layout" AS ENUM('grid', 'masonry', 'editorial');
  CREATE TYPE "public"."enum_pages_blocks_services_grid_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_product_grid_source" AS ENUM('featured', 'category', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_project_showcase_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_testimonials_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_statistics_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_process_timeline_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_contact_form_inquiry_type" AS ENUM('general', 'product', 'service', 'bulk-pricing');
  CREATE TYPE "public"."enum_pages_blocks_material_calculator_calculator" AS ENUM('all', 'ceiling', 'ceiling-tiles', 'wall-panels', 'partitions');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_media_type" AS ENUM('image', 'video');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_height" AS ENUM('full', 'large', 'medium');
  CREATE TYPE "public"."enum__pages_v_blocks_trust_attributes_items_icon" AS ENUM('check', 'layers', 'hammer', 'building', 'truck', 'shield', 'ruler', 'handshake');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_image_gallery_layout" AS ENUM('grid', 'masonry', 'editorial');
  CREATE TYPE "public"."enum__pages_v_blocks_services_grid_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_product_grid_source" AS ENUM('featured', 'category', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_project_showcase_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonials_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_statistics_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_process_timeline_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_contact_form_inquiry_type" AS ENUM('general', 'product', 'service', 'bulk-pricing');
  CREATE TYPE "public"."enum__pages_v_blocks_material_calculator_calculator" AS ENUM('all', 'ceiling', 'ceiling-tiles', 'wall-panels', 'partitions');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('en', 'si', 'ta');
  CREATE TYPE "public"."enum_posts_type" AS ENUM('inspiration', 'guide', 'comparison', 'maintenance', 'news');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_type" AS ENUM('inspiration', 'guide', 'comparison', 'maintenance', 'news');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('en', 'si', 'ta');
  CREATE TYPE "public"."enum_services_blocks_hero_media_type" AS ENUM('image', 'video');
  CREATE TYPE "public"."enum_services_blocks_hero_height" AS ENUM('full', 'large', 'medium');
  CREATE TYPE "public"."enum_services_blocks_trust_attributes_items_icon" AS ENUM('check', 'layers', 'hammer', 'building', 'truck', 'shield', 'ruler', 'handshake');
  CREATE TYPE "public"."enum_services_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum_services_blocks_rich_text_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_services_blocks_image_gallery_layout" AS ENUM('grid', 'masonry', 'editorial');
  CREATE TYPE "public"."enum_services_blocks_services_grid_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_services_blocks_product_grid_source" AS ENUM('featured', 'category', 'manual');
  CREATE TYPE "public"."enum_services_blocks_project_showcase_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_services_blocks_testimonials_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_services_blocks_statistics_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_services_blocks_cta_banner_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_services_blocks_process_timeline_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_services_blocks_contact_form_inquiry_type" AS ENUM('general', 'product', 'service', 'bulk-pricing');
  CREATE TYPE "public"."enum_services_blocks_material_calculator_calculator" AS ENUM('all', 'ceiling', 'ceiling-tiles', 'wall-panels', 'partitions');
  CREATE TYPE "public"."enum_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_blocks_hero_media_type" AS ENUM('image', 'video');
  CREATE TYPE "public"."enum__services_v_blocks_hero_height" AS ENUM('full', 'large', 'medium');
  CREATE TYPE "public"."enum__services_v_blocks_trust_attributes_items_icon" AS ENUM('check', 'layers', 'hammer', 'building', 'truck', 'shield', 'ruler', 'handshake');
  CREATE TYPE "public"."enum__services_v_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum__services_v_blocks_rich_text_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__services_v_blocks_image_gallery_layout" AS ENUM('grid', 'masonry', 'editorial');
  CREATE TYPE "public"."enum__services_v_blocks_services_grid_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__services_v_blocks_product_grid_source" AS ENUM('featured', 'category', 'manual');
  CREATE TYPE "public"."enum__services_v_blocks_project_showcase_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__services_v_blocks_testimonials_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__services_v_blocks_statistics_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__services_v_blocks_cta_banner_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__services_v_blocks_process_timeline_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__services_v_blocks_contact_form_inquiry_type" AS ENUM('general', 'product', 'service', 'bulk-pricing');
  CREATE TYPE "public"."enum__services_v_blocks_material_calculator_calculator" AS ENUM('all', 'ceiling', 'ceiling-tiles', 'wall-panels', 'partitions');
  CREATE TYPE "public"."enum__services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_published_locale" AS ENUM('en', 'si', 'ta');
  CREATE TYPE "public"."enum_faqs_topic" AS ENUM('general', 'ordering', 'installation', 'quotations', 'trade', 'payments');
  CREATE TYPE "public"."enum_products_application_areas" AS ENUM('ceiling', 'wall', 'wet-area', 'kitchen', 'living', 'office', 'commercial', 'partition', 'doors', 'semi-outdoor');
  CREATE TYPE "public"."enum_products_material" AS ENUM('upvc', 'pvc', 'wpc', 'gypsum', 'mineral-fibre', 'calcium-silicate', 'glass', 'aluminium', 'steel', 'stainless-steel', 'brass', 'wood', 'acoustic', 'rubber', 'other');
  CREATE TYPE "public"."enum_products_finish" AS ENUM('matte', 'gloss', 'satin', 'textured', 'wood-grain', 'marble', 'metallic', 'brushed', 'polished', 'clear', 'frosted', 'tinted');
  CREATE TYPE "public"."enum_products_colour_family" AS ENUM('white', 'cream', 'grey', 'black', 'beige', 'brown', 'wood', 'marble', 'gold', 'silver', 'clear', 'colour');
  CREATE TYPE "public"."enum_products_selling_mode" AS ENUM('retail', 'request-price', 'bulk-quote', 'custom-measurement');
  CREATE TYPE "public"."enum_products_pricing_unit" AS ENUM('piece', 'sqft', 'sqm', 'running-ft', 'metre', 'sheet', 'box', 'set', 'bundle');
  CREATE TYPE "public"."enum_products_sale_unit" AS ENUM('piece', 'sheet', 'box', 'pack', 'set', 'bundle', 'length');
  CREATE TYPE "public"."enum_products_delivery_restriction" AS ENUM('none', 'pickup-only', 'arranged');
  CREATE TYPE "public"."enum_products_calculator" AS ENUM('none', 'ceiling', 'ceiling-tiles', 'wall-panels');
  CREATE TYPE "public"."enum_products_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__products_v_version_application_areas" AS ENUM('ceiling', 'wall', 'wet-area', 'kitchen', 'living', 'office', 'commercial', 'partition', 'doors', 'semi-outdoor');
  CREATE TYPE "public"."enum__products_v_version_material" AS ENUM('upvc', 'pvc', 'wpc', 'gypsum', 'mineral-fibre', 'calcium-silicate', 'glass', 'aluminium', 'steel', 'stainless-steel', 'brass', 'wood', 'acoustic', 'rubber', 'other');
  CREATE TYPE "public"."enum__products_v_version_finish" AS ENUM('matte', 'gloss', 'satin', 'textured', 'wood-grain', 'marble', 'metallic', 'brushed', 'polished', 'clear', 'frosted', 'tinted');
  CREATE TYPE "public"."enum__products_v_version_colour_family" AS ENUM('white', 'cream', 'grey', 'black', 'beige', 'brown', 'wood', 'marble', 'gold', 'silver', 'clear', 'colour');
  CREATE TYPE "public"."enum__products_v_version_selling_mode" AS ENUM('retail', 'request-price', 'bulk-quote', 'custom-measurement');
  CREATE TYPE "public"."enum__products_v_version_pricing_unit" AS ENUM('piece', 'sqft', 'sqm', 'running-ft', 'metre', 'sheet', 'box', 'set', 'bundle');
  CREATE TYPE "public"."enum__products_v_version_sale_unit" AS ENUM('piece', 'sheet', 'box', 'pack', 'set', 'bundle', 'length');
  CREATE TYPE "public"."enum__products_v_version_delivery_restriction" AS ENUM('none', 'pickup-only', 'arranged');
  CREATE TYPE "public"."enum__products_v_version_calculator" AS ENUM('none', 'ceiling', 'ceiling-tiles', 'wall-panels');
  CREATE TYPE "public"."enum__products_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__products_v_published_locale" AS ENUM('en', 'si', 'ta');
  CREATE TYPE "public"."enum_product_variants_options_name" AS ENUM('colour', 'finish', 'length', 'size', 'thickness', 'pack');
  CREATE TYPE "public"."enum_categories_kind" AS ENUM('both', 'products', 'services');
  CREATE TYPE "public"."enum_brands_relationship" AS ENUM('supplied', 'authorised');
  CREATE TYPE "public"."enum_inventory_movements_reason" AS ENUM('received', 'adjustment', 'damage', 'return', 'sale', 'reservation', 'release');
  CREATE TYPE "public"."enum_inventory_reservations_status" AS ENUM('active', 'committed', 'released');
  CREATE TYPE "public"."enum_orders_status" AS ENUM('pending-payment', 'payment-confirmed', 'processing', 'ready-for-pickup', 'dispatched', 'delivered', 'cancelled', 'refund-requested', 'refunded');
  CREATE TYPE "public"."enum_orders_payment_status" AS ENUM('unpaid', 'pending', 'paid', 'failed', 'refunded', 'partially-refunded', 'chargedback');
  CREATE TYPE "public"."enum_orders_fulfilment_status" AS ENUM('unfulfilled', 'processing', 'ready-for-pickup', 'dispatched', 'delivered', 'cancelled', 'returned');
  CREATE TYPE "public"."enum_orders_fulfilment_method" AS ENUM('delivery', 'pickup');
  CREATE TYPE "public"."enum_orders_shipping_address_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_orders_shipping_address_province" AS ENUM('western', 'central', 'southern', 'northern', 'eastern', 'north-western', 'north-central', 'uva', 'sabaragamuwa');
  CREATE TYPE "public"."enum_orders_billing_address_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_orders_billing_address_province" AS ENUM('western', 'central', 'southern', 'northern', 'eastern', 'north-western', 'north-central', 'uva', 'sabaragamuwa');
  CREATE TYPE "public"."enum_orders_payment_method" AS ENUM('bank-transfer', 'cod', 'payhere', 'pay-at-pickup');
  CREATE TYPE "public"."enum_order_items_pricing_unit" AS ENUM('piece', 'sqft', 'sqm', 'running-ft', 'metre', 'sheet', 'box', 'set', 'bundle');
  CREATE TYPE "public"."enum_order_items_sale_unit" AS ENUM('piece', 'sheet', 'box', 'pack', 'set', 'bundle', 'length');
  CREATE TYPE "public"."enum_payments_provider" AS ENUM('bank-transfer', 'cod', 'payhere', 'pay-at-pickup');
  CREATE TYPE "public"."enum_payments_status" AS ENUM('pending', 'succeeded', 'failed', 'cancelled', 'refunded', 'chargedback');
  CREATE TYPE "public"."enum_discounts_type" AS ENUM('percentage', 'fixed');
  CREATE TYPE "public"."enum_delivery_zones_districts" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_quote_requests_customer_type" AS ENUM('homeowner', 'business', 'architect', 'contractor', 'developer', 'other');
  CREATE TYPE "public"."enum_quote_requests_project_property_type" AS ENUM('house', 'apartment', 'office', 'retail', 'restaurant', 'hotel', 'industrial', 'other');
  CREATE TYPE "public"."enum_quote_requests_project_budget" AS ENUM('lt-250k', '250k-500k', '500k-1m', '1m-5m', 'gt-5m', 'unknown');
  CREATE TYPE "public"."enum_quote_requests_project_scope" AS ENUM('supply', 'install', 'supply-install');
  CREATE TYPE "public"."enum_quote_requests_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_quote_requests_contact_preferred_contact" AS ENUM('phone', 'whatsapp', 'email');
  CREATE TYPE "public"."enum_quote_requests_status" AS ENUM('new', 'under-review', 'contacted', 'inspection-required', 'inspection-scheduled', 'estimate-prepared', 'quotation-sent', 'revision-requested', 'accepted', 'rejected', 'converted', 'closed');
  CREATE TYPE "public"."enum_quotations_items_kind" AS ENUM('material', 'labour', 'transport', 'other');
  CREATE TYPE "public"."enum_quotations_status" AS ENUM('draft', 'sent', 'revision-requested', 'accepted', 'rejected', 'expired', 'converted');
  CREATE TYPE "public"."enum_quotations_contact_preferred_contact" AS ENUM('phone', 'whatsapp', 'email');
  CREATE TYPE "public"."enum_site_inspections_contact_preferred_contact" AS ENUM('phone', 'whatsapp', 'email');
  CREATE TYPE "public"."enum_site_inspections_location_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_site_inspections_preferred_time" AS ENUM('morning', 'afternoon', 'evening');
  CREATE TYPE "public"."enum_site_inspections_status" AS ENUM('requested', 'confirmed', 'rescheduled', 'completed', 'cancelled');
  CREATE TYPE "public"."enum_inquiries_type" AS ENUM('general', 'product', 'service', 'bulk-pricing', 'installation', 'price-request');
  CREATE TYPE "public"."enum_inquiries_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_inquiries_status" AS ENUM('new', 'contacted', 'converted', 'closed', 'spam');
  CREATE TYPE "public"."enum_contracts_type" AS ENUM('direct', 'subcontract');
  CREATE TYPE "public"."enum_contracts_client_preferred_contact" AS ENUM('phone', 'whatsapp', 'email');
  CREATE TYPE "public"."enum_contracts_site_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_contracts_status" AS ENUM('draft', 'active', 'on-hold', 'completed', 'cancelled');
  CREATE TYPE "public"."enum_projects_location_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_projects_completion_status" AS ENUM('completed', 'in-progress');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_location_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum__projects_v_version_completion_status" AS ENUM('completed', 'in-progress');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_published_locale" AS ENUM('en', 'si', 'ta');
  CREATE TYPE "public"."enum_project_categories_group" AS ENUM('sector', 'installation');
  CREATE TYPE "public"."enum_trade_accounts_business_type" AS ENUM('contractor', 'architect', 'interior-designer', 'developer', 'retailer', 'installer', 'other');
  CREATE TYPE "public"."enum_trade_accounts_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_trade_accounts_expected_monthly_volume" AS ENUM('lt-250k', '250k-1m', '1m-5m', 'gt-5m');
  CREATE TYPE "public"."enum_trade_accounts_status" AS ENUM('pending', 'under-review', 'approved', 'rejected', 'suspended');
  CREATE TYPE "public"."enum_contractor_applications_service_areas" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_contractor_applications_specialisations" AS ENUM('ceiling-panels', 'grid-ceilings', 'gypsum', 'wall-panels', 'glass', 'aluminium', 'office-fitout', 'electrical', 'finishing');
  CREATE TYPE "public"."enum_contractor_applications_applicant_type" AS ENUM('individual', 'company');
  CREATE TYPE "public"."enum_contractor_applications_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_contractor_applications_status" AS ENUM('pending', 'under-review', 'approved', 'rejected', 'suspended');
  CREATE TYPE "public"."enum_contractors_service_areas" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_contractors_specialisations" AS ENUM('ceiling-panels', 'grid-ceilings', 'gypsum', 'wall-panels', 'glass', 'aluminium', 'office-fitout', 'electrical', 'finishing');
  CREATE TYPE "public"."enum_contractors_status" AS ENUM('active', 'suspended');
  CREATE TYPE "public"."enum_project_assignments_site_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_project_assignments_status" AS ENUM('draft', 'offered', 'accepted', 'in-progress', 'completed', 'cancelled');
  CREATE TYPE "public"."enum_subcontract_opportunities_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_subcontract_opportunities_contact_preferred_contact" AS ENUM('phone', 'whatsapp', 'email');
  CREATE TYPE "public"."enum_subcontract_opportunities_status" AS ENUM('new', 'reviewing', 'site-visit', 'bid-submitted', 'won', 'lost', 'declined');
  CREATE TYPE "public"."enum_customers_roles" AS ENUM('customer', 'trade-customer');
  CREATE TYPE "public"."enum_customers_addresses_district" AS ENUM('colombo', 'gampaha', 'kalutara', 'kandy', 'matale', 'nuwara-eliya', 'galle', 'matara', 'hambantota', 'jaffna', 'kilinochchi', 'mannar', 'vavuniya', 'mullaitivu', 'batticaloa', 'ampara', 'trincomalee', 'kurunegala', 'puttalam', 'anuradhapura', 'polonnaruwa', 'badulla', 'monaragala', 'ratnapura', 'kegalle');
  CREATE TYPE "public"."enum_customers_addresses_province" AS ENUM('western', 'central', 'southern', 'northern', 'eastern', 'north-western', 'north-central', 'uva', 'sabaragamuwa');
  CREATE TYPE "public"."enum_private_documents_category" AS ENUM('site-photo', 'drawing', 'boq', 'requirement', 'tender', 'contractor-document', 'trade-document', 'inspection-photo', 'quotation-pdf', 'contract', 'other');
  CREATE TYPE "public"."enum_users_roles" AS ENUM('super-admin', 'content-manager', 'sales-manager', 'inventory-manager', 'project-manager', 'contractor');
  CREATE TYPE "public"."enum_notifications_channel" AS ENUM('email');
  CREATE TYPE "public"."enum_notifications_status" AS ENUM('queued', 'sent', 'retrying', 'failed');
  CREATE TYPE "public"."enum_audit_logs_action" AS ENUM('create', 'update', 'delete');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_redirects_type" AS ENUM('301', '302');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_site_settings_published_locales" AS ENUM('en', 'si', 'ta');
  CREATE TYPE "public"."enum_header_nav_items_mega_menu" AS ENUM('none', 'products', 'services');
  CREATE TYPE "public"."enum_homepage_blocks_hero_media_type" AS ENUM('image', 'video');
  CREATE TYPE "public"."enum_homepage_blocks_hero_height" AS ENUM('full', 'large', 'medium');
  CREATE TYPE "public"."enum_homepage_blocks_trust_attributes_items_icon" AS ENUM('check', 'layers', 'hammer', 'building', 'truck', 'shield', 'ruler', 'handshake');
  CREATE TYPE "public"."enum_homepage_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum_homepage_blocks_rich_text_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_homepage_blocks_image_gallery_layout" AS ENUM('grid', 'masonry', 'editorial');
  CREATE TYPE "public"."enum_homepage_blocks_services_grid_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_homepage_blocks_product_grid_source" AS ENUM('featured', 'category', 'manual');
  CREATE TYPE "public"."enum_homepage_blocks_project_showcase_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_homepage_blocks_testimonials_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_homepage_blocks_statistics_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_homepage_blocks_cta_banner_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_homepage_blocks_process_timeline_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum_homepage_blocks_contact_form_inquiry_type" AS ENUM('general', 'product', 'service', 'bulk-pricing');
  CREATE TYPE "public"."enum_homepage_blocks_material_calculator_calculator" AS ENUM('all', 'ceiling', 'ceiling-tiles', 'wall-panels', 'partitions');
  CREATE TYPE "public"."enum_homepage_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__homepage_v_blocks_hero_media_type" AS ENUM('image', 'video');
  CREATE TYPE "public"."enum__homepage_v_blocks_hero_height" AS ENUM('full', 'large', 'medium');
  CREATE TYPE "public"."enum__homepage_v_blocks_trust_attributes_items_icon" AS ENUM('check', 'layers', 'hammer', 'building', 'truck', 'shield', 'ruler', 'handshake');
  CREATE TYPE "public"."enum__homepage_v_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum__homepage_v_blocks_rich_text_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__homepage_v_blocks_image_gallery_layout" AS ENUM('grid', 'masonry', 'editorial');
  CREATE TYPE "public"."enum__homepage_v_blocks_services_grid_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__homepage_v_blocks_product_grid_source" AS ENUM('featured', 'category', 'manual');
  CREATE TYPE "public"."enum__homepage_v_blocks_project_showcase_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__homepage_v_blocks_testimonials_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__homepage_v_blocks_statistics_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__homepage_v_blocks_cta_banner_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__homepage_v_blocks_process_timeline_theme" AS ENUM('light', 'white', 'dark');
  CREATE TYPE "public"."enum__homepage_v_blocks_contact_form_inquiry_type" AS ENUM('general', 'product', 'service', 'bulk-pricing');
  CREATE TYPE "public"."enum__homepage_v_blocks_material_calculator_calculator" AS ENUM('all', 'ceiling', 'ceiling-tiles', 'wall-panels', 'partitions');
  CREATE TYPE "public"."enum__homepage_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__homepage_v_published_locale" AS ENUM('en', 'si', 'ta');
  CREATE TYPE "public"."enum_contact_settings_opening_hours_days" AS ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday');
  CREATE TYPE "public"."enum_social_links_links_platform" AS ENUM('facebook', 'instagram', 'linkedin', 'youtube', 'tiktok', 'pinterest', 'x');
  CREATE TYPE "public"."enum_seo_settings_local_business_business_type" AS ENUM('HomeAndConstructionBusiness', 'GeneralContractor', 'HardwareStore', 'Store');
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"media_type" "enum_pages_blocks_hero_media_type" DEFAULT 'image',
  	"image_id" integer,
  	"mobile_image_id" integer,
  	"video_id" integer,
  	"mobile_video_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"tertiary_cta_label" varchar,
  	"tertiary_cta_href" varchar,
  	"height" "enum_pages_blocks_hero_height" DEFAULT 'full',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_trust_attributes_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_trust_attributes_items_icon" DEFAULT 'check',
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_trust_attributes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_solution_tiles_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_solution_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_pages_blocks_rich_text_width" DEFAULT 'narrow',
  	"theme" "enum_pages_blocks_rich_text_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_image_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "pages_blocks_image_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum_pages_blocks_image_gallery_layout" DEFAULT 'grid',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"video_id" integer,
  	"youtube_id" varchar,
  	"poster_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_services_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"theme" "enum_pages_blocks_services_grid_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_product_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum_pages_blocks_product_grid_source" DEFAULT 'featured',
  	"category_id" integer,
  	"limit" numeric DEFAULT 8,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_project_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 6,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"theme" "enum_pages_blocks_project_showcase_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_before_after_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"before_id" integer,
  	"after_id" integer,
  	"project_id" integer
  );
  
  CREATE TABLE "pages_blocks_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum_pages_blocks_testimonials_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_statistics_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_statistics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum_pages_blocks_statistics_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"theme" "enum_pages_blocks_cta_banner_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_process_timeline_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_process_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum_pages_blocks_process_timeline_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"inquiry_type" "enum_pages_blocks_contact_form_inquiry_type" DEFAULT 'general',
  	"show_contact_details" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_material_calculator" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"calculator" "enum_pages_blocks_material_calculator_calculator" DEFAULT 'all',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_brand_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"disclaimer" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_related_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 3,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"services_id" integer,
  	"products_id" integer,
  	"projects_id" integer,
  	"testimonials_id" integer,
  	"faqs_id" integer,
  	"brands_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"media_type" "enum__pages_v_blocks_hero_media_type" DEFAULT 'image',
  	"image_id" integer,
  	"mobile_image_id" integer,
  	"video_id" integer,
  	"mobile_video_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"tertiary_cta_label" varchar,
  	"tertiary_cta_href" varchar,
  	"height" "enum__pages_v_blocks_hero_height" DEFAULT 'full',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_trust_attributes_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_trust_attributes_items_icon" DEFAULT 'check',
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_trust_attributes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_solution_tiles_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_solution_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__pages_v_blocks_rich_text_width" DEFAULT 'narrow',
  	"theme" "enum__pages_v_blocks_rich_text_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_image_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_image_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum__pages_v_blocks_image_gallery_layout" DEFAULT 'grid',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"video_id" integer,
  	"youtube_id" varchar,
  	"poster_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_services_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"theme" "enum__pages_v_blocks_services_grid_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_product_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum__pages_v_blocks_product_grid_source" DEFAULT 'featured',
  	"category_id" integer,
  	"limit" numeric DEFAULT 8,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_project_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 6,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"theme" "enum__pages_v_blocks_project_showcase_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_before_after_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"before_id" integer,
  	"after_id" integer,
  	"project_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum__pages_v_blocks_testimonials_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_statistics_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_statistics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum__pages_v_blocks_statistics_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"theme" "enum__pages_v_blocks_cta_banner_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_process_timeline_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_process_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum__pages_v_blocks_process_timeline_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"inquiry_type" "enum__pages_v_blocks_contact_form_inquiry_type" DEFAULT 'general',
  	"show_contact_details" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_material_calculator" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"calculator" "enum__pages_v_blocks_material_calculator_calculator" DEFAULT 'all',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_brand_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"disclaimer" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_related_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 3,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_is_demo" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pages_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"services_id" integer,
  	"products_id" integer,
  	"projects_id" integer,
  	"testimonials_id" integer,
  	"faqs_id" integer,
  	"brands_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"type" "enum_posts_type" DEFAULT 'inspiration',
  	"author_name" varchar,
  	"published_at" timestamp(3) with time zone,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"content" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tags_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_hero_image_id" integer,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_type" "enum__posts_v_version_type" DEFAULT 'inspiration',
  	"version_author_name" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_is_demo" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__posts_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_content" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tags_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "services_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "services_benefits_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "services_process_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"media_type" "enum_services_blocks_hero_media_type" DEFAULT 'image',
  	"image_id" integer,
  	"mobile_image_id" integer,
  	"video_id" integer,
  	"mobile_video_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"tertiary_cta_label" varchar,
  	"tertiary_cta_href" varchar,
  	"height" "enum_services_blocks_hero_height" DEFAULT 'full',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_trust_attributes_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_services_blocks_trust_attributes_items_icon" DEFAULT 'check',
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "services_blocks_trust_attributes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_solution_tiles_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"href" varchar
  );
  
  CREATE TABLE "services_blocks_solution_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_services_blocks_rich_text_width" DEFAULT 'narrow',
  	"theme" "enum_services_blocks_rich_text_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_image_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "services_blocks_image_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum_services_blocks_image_gallery_layout" DEFAULT 'grid',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"video_id" integer,
  	"youtube_id" varchar,
  	"poster_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_services_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"theme" "enum_services_blocks_services_grid_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_product_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum_services_blocks_product_grid_source" DEFAULT 'featured',
  	"category_id" integer,
  	"limit" numeric DEFAULT 8,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_project_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 6,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"theme" "enum_services_blocks_project_showcase_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_before_after_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"before_id" integer,
  	"after_id" integer,
  	"project_id" integer
  );
  
  CREATE TABLE "services_blocks_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum_services_blocks_testimonials_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_statistics_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "services_blocks_statistics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum_services_blocks_statistics_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"theme" "enum_services_blocks_cta_banner_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_process_timeline_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "services_blocks_process_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum_services_blocks_process_timeline_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"inquiry_type" "enum_services_blocks_contact_form_inquiry_type" DEFAULT 'general',
  	"show_contact_details" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_material_calculator" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"calculator" "enum_services_blocks_material_calculator_calculator" DEFAULT 'all',
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_brand_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"disclaimer" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "services_blocks_related_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 3,
  	"block_name" varchar
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"category_id" integer,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"icon" varchar,
  	"featured" boolean DEFAULT false,
  	"sort_order" numeric DEFAULT 0,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_services_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "services_locales" (
  	"title" varchar,
  	"summary" varchar,
  	"introduction" jsonb,
  	"applications_residential" varchar,
  	"applications_commercial" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "services_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"products_id" integer,
  	"projects_id" integer,
  	"faqs_id" integer,
  	"services_id" integer,
  	"testimonials_id" integer,
  	"brands_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "_services_v_version_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_benefits_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_version_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_process_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"media_type" "enum__services_v_blocks_hero_media_type" DEFAULT 'image',
  	"image_id" integer,
  	"mobile_image_id" integer,
  	"video_id" integer,
  	"mobile_video_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"tertiary_cta_label" varchar,
  	"tertiary_cta_href" varchar,
  	"height" "enum__services_v_blocks_hero_height" DEFAULT 'full',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_trust_attributes_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__services_v_blocks_trust_attributes_items_icon" DEFAULT 'check',
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_trust_attributes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_solution_tiles_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_solution_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__services_v_blocks_rich_text_width" DEFAULT 'narrow',
  	"theme" "enum__services_v_blocks_rich_text_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_image_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_image_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum__services_v_blocks_image_gallery_layout" DEFAULT 'grid',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"video_id" integer,
  	"youtube_id" varchar,
  	"poster_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_services_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"theme" "enum__services_v_blocks_services_grid_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_product_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum__services_v_blocks_product_grid_source" DEFAULT 'featured',
  	"category_id" integer,
  	"limit" numeric DEFAULT 8,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_project_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 6,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"theme" "enum__services_v_blocks_project_showcase_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_before_after_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"before_id" integer,
  	"after_id" integer,
  	"project_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum__services_v_blocks_testimonials_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_statistics_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_statistics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum__services_v_blocks_statistics_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"theme" "enum__services_v_blocks_cta_banner_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_process_timeline_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_blocks_process_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum__services_v_blocks_process_timeline_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"inquiry_type" "enum__services_v_blocks_contact_form_inquiry_type" DEFAULT 'general',
  	"show_contact_details" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_material_calculator" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"calculator" "enum__services_v_blocks_material_calculator_calculator" DEFAULT 'all',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_brand_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"disclaimer" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v_blocks_related_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 3,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_hero_image_id" integer,
  	"version_category_id" integer,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_icon" varchar,
  	"version_featured" boolean DEFAULT false,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_is_demo" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__services_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__services_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_services_v_locales" (
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_introduction" jsonb,
  	"version_applications_residential" varchar,
  	"version_applications_commercial" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"products_id" integer,
  	"projects_id" integer,
  	"faqs_id" integer,
  	"services_id" integer,
  	"testimonials_id" integer,
  	"brands_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"topic" "enum_faqs_topic",
  	"sort_order" numeric DEFAULT 0,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "faqs_locales" (
  	"question" varchar NOT NULL,
  	"answer" jsonb NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "faqs_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"author_name" varchar NOT NULL,
  	"author_role" varchar,
  	"photo_id" integer,
  	"project_id" integer,
  	"consent_recorded" boolean DEFAULT false,
  	"approved" boolean DEFAULT false,
  	"received_at" timestamp(3) with time zone,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "testimonials_locales" (
  	"quote" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "tags" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tags_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "products_application_areas" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_products_application_areas",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "products_specifications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "products_specifications_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "products_trade_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tier_id" integer,
  	"price_minor" numeric
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"material" "enum_products_material",
  	"finish" "enum_products_finish",
  	"colour_family" "enum_products_colour_family",
  	"dimensions_length_mm" numeric,
  	"dimensions_width_mm" numeric,
  	"dimensions_thickness_mm" numeric,
  	"dimensions_effective_width_mm" numeric,
  	"dimensions_nominal_size" varchar,
  	"warranty_verified" boolean DEFAULT false,
  	"selling_mode" "enum_products_selling_mode" DEFAULT 'retail',
  	"pricing_unit" "enum_products_pricing_unit" DEFAULT 'piece',
  	"sale_unit" "enum_products_sale_unit" DEFAULT 'piece',
  	"measure_per_sale_unit_milli" numeric,
  	"pieces_per_pack" numeric,
  	"price_minor" numeric,
  	"sale_price_minor" numeric,
  	"sale_ends_at" timestamp(3) with time zone,
  	"track_inventory" boolean DEFAULT true,
  	"stock_quantity" numeric DEFAULT 0,
  	"reserved_quantity" numeric DEFAULT 0,
  	"low_stock_threshold" numeric DEFAULT 5,
  	"min_order_quantity" numeric DEFAULT 1,
  	"delivery_restriction" "enum_products_delivery_restriction" DEFAULT 'none',
  	"calculator" "enum_products_calculator" DEFAULT 'none',
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"sku" varchar,
  	"brand_id" integer,
  	"has_variants" boolean DEFAULT false,
  	"featured" boolean DEFAULT false,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_products_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "products_locales" (
  	"title" varchar,
  	"short_description" varchar,
  	"description" jsonb,
  	"colour" varchar,
  	"texture" varchar,
  	"coverage" varchar,
  	"installation_method" varchar,
  	"warranty_details" varchar,
  	"lead_time" varchar,
  	"shipping_notes" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "products_numbers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL
  );
  
  CREATE TABLE "products_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"products_id" integer,
  	"services_id" integer,
  	"projects_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "_products_v_version_application_areas" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__products_v_version_application_areas",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_products_v_version_specifications" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_specifications_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_products_v_version_trade_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tier_id" integer,
  	"price_minor" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_material" "enum__products_v_version_material",
  	"version_finish" "enum__products_v_version_finish",
  	"version_colour_family" "enum__products_v_version_colour_family",
  	"version_dimensions_length_mm" numeric,
  	"version_dimensions_width_mm" numeric,
  	"version_dimensions_thickness_mm" numeric,
  	"version_dimensions_effective_width_mm" numeric,
  	"version_dimensions_nominal_size" varchar,
  	"version_warranty_verified" boolean DEFAULT false,
  	"version_selling_mode" "enum__products_v_version_selling_mode" DEFAULT 'retail',
  	"version_pricing_unit" "enum__products_v_version_pricing_unit" DEFAULT 'piece',
  	"version_sale_unit" "enum__products_v_version_sale_unit" DEFAULT 'piece',
  	"version_measure_per_sale_unit_milli" numeric,
  	"version_pieces_per_pack" numeric,
  	"version_price_minor" numeric,
  	"version_sale_price_minor" numeric,
  	"version_sale_ends_at" timestamp(3) with time zone,
  	"version_track_inventory" boolean DEFAULT true,
  	"version_stock_quantity" numeric DEFAULT 0,
  	"version_reserved_quantity" numeric DEFAULT 0,
  	"version_low_stock_threshold" numeric DEFAULT 5,
  	"version_min_order_quantity" numeric DEFAULT 1,
  	"version_delivery_restriction" "enum__products_v_version_delivery_restriction" DEFAULT 'none',
  	"version_calculator" "enum__products_v_version_calculator" DEFAULT 'none',
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_sku" varchar,
  	"version_brand_id" integer,
  	"version_has_variants" boolean DEFAULT false,
  	"version_featured" boolean DEFAULT false,
  	"version_is_demo" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__products_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__products_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_products_v_locales" (
  	"version_title" varchar,
  	"version_short_description" varchar,
  	"version_description" jsonb,
  	"version_colour" varchar,
  	"version_texture" varchar,
  	"version_coverage" varchar,
  	"version_installation_method" varchar,
  	"version_warranty_details" varchar,
  	"version_lead_time" varchar,
  	"version_shipping_notes" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_products_v_numbers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL
  );
  
  CREATE TABLE "_products_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"products_id" integer,
  	"services_id" integer,
  	"projects_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "product_variants_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" "enum_product_variants_options_name" NOT NULL
  );
  
  CREATE TABLE "product_variants_options_locales" (
  	"value" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "product_variants" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"product_id" integer NOT NULL,
  	"sku" varchar NOT NULL,
  	"swatch_colour" varchar,
  	"swatch_image_id" integer,
  	"price_minor" numeric,
  	"sale_price_minor" numeric,
  	"measure_per_sale_unit_milli" numeric,
  	"length_mm" numeric,
  	"track_inventory" boolean DEFAULT true,
  	"stock_quantity" numeric DEFAULT 0,
  	"reserved_quantity" numeric DEFAULT 0,
  	"low_stock_threshold" numeric DEFAULT 5,
  	"active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "product_variants_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "product_variants_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"parent_id" integer,
  	"kind" "enum_categories_kind" DEFAULT 'both',
  	"image_id" integer,
  	"show_in_mega_menu" boolean DEFAULT true,
  	"sort_order" numeric DEFAULT 0,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "categories_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "brands" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"logo_id" integer,
  	"website" varchar,
  	"relationship" "enum_brands_relationship" DEFAULT 'supplied',
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "inventory_movements" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"product_id" integer NOT NULL,
  	"variant_id" integer,
  	"quantity_change" numeric NOT NULL,
  	"reason" "enum_inventory_movements_reason" NOT NULL,
  	"order_id" integer,
  	"note" varchar,
  	"stock_after" numeric,
  	"actor_email" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "inventory_reservations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order_id" integer NOT NULL,
  	"product_id" integer NOT NULL,
  	"variant_id" integer,
  	"quantity" numeric NOT NULL,
  	"status" "enum_inventory_reservations_status" DEFAULT 'active' NOT NULL,
  	"expires_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "orders_status_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"status" varchar,
  	"at" timestamp(3) with time zone,
  	"by" varchar
  );
  
  CREATE TABLE "orders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_orders_status" DEFAULT 'pending-payment' NOT NULL,
  	"payment_status" "enum_orders_payment_status" DEFAULT 'unpaid' NOT NULL,
  	"fulfilment_status" "enum_orders_fulfilment_status" DEFAULT 'unfulfilled' NOT NULL,
  	"subtotal_minor" numeric NOT NULL,
  	"discount_minor" numeric DEFAULT 0,
  	"delivery_minor" numeric DEFAULT 0,
  	"tax_minor" numeric DEFAULT 0,
  	"total_minor" numeric NOT NULL,
  	"discount_code" varchar,
  	"currency" varchar DEFAULT 'LKR',
  	"tracking_info" varchar,
  	"customer_notes" varchar,
  	"staff_notes" varchar,
  	"customer_id" integer,
  	"is_trade" boolean DEFAULT false,
  	"contact_name" varchar NOT NULL,
  	"contact_email" varchar NOT NULL,
  	"contact_phone" varchar NOT NULL,
  	"contact_company_name" varchar,
  	"fulfilment_method" "enum_orders_fulfilment_method" DEFAULT 'delivery' NOT NULL,
  	"delivery_zone_id" integer,
  	"shipping_address_full_name" varchar,
  	"shipping_address_phone" varchar,
  	"shipping_address_line1" varchar,
  	"shipping_address_line2" varchar,
  	"shipping_address_city" varchar,
  	"shipping_address_district" "enum_orders_shipping_address_district",
  	"shipping_address_province" "enum_orders_shipping_address_province",
  	"shipping_address_postal_code" varchar,
  	"billing_address_full_name" varchar,
  	"billing_address_phone" varchar,
  	"billing_address_line1" varchar,
  	"billing_address_line2" varchar,
  	"billing_address_city" varchar,
  	"billing_address_district" "enum_orders_billing_address_district",
  	"billing_address_province" "enum_orders_billing_address_province",
  	"billing_address_postal_code" varchar,
  	"payment_method" "enum_orders_payment_method" NOT NULL,
  	"paid_at" timestamp(3) with time zone,
  	"stock_committed_at" timestamp(3) with time zone,
  	"stock_released_at" timestamp(3) with time zone,
  	"reference" varchar,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "order_items" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order_id" integer NOT NULL,
  	"customer_id" integer,
  	"product_id" integer,
  	"variant_id" integer,
  	"title" varchar NOT NULL,
  	"variant_title" varchar,
  	"sku" varchar NOT NULL,
  	"pricing_unit" "enum_order_items_pricing_unit",
  	"sale_unit" "enum_order_items_sale_unit",
  	"quantity" numeric NOT NULL,
  	"list_unit_price_minor" numeric NOT NULL,
  	"unit_price_minor" numeric NOT NULL,
  	"discount_minor" numeric DEFAULT 0,
  	"line_total_minor" numeric NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payments" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order_id" integer NOT NULL,
  	"provider" "enum_payments_provider" NOT NULL,
  	"provider_reference" varchar NOT NULL,
  	"amount_minor" numeric NOT NULL,
  	"currency" varchar DEFAULT 'LKR' NOT NULL,
  	"status" "enum_payments_status" DEFAULT 'pending' NOT NULL,
  	"method" varchar,
  	"verified_at" timestamp(3) with time zone,
  	"gateway_payload" jsonb,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "carts_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product_id" integer NOT NULL,
  	"variant_id" integer,
  	"quantity" numeric NOT NULL
  );
  
  CREATE TABLE "carts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"customer_id" integer,
  	"guest_token_hash" varchar,
  	"discount_code" varchar,
  	"last_active_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "discounts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar NOT NULL,
  	"type" "enum_discounts_type" DEFAULT 'percentage' NOT NULL,
  	"percentage_bps" numeric,
  	"amount_minor" numeric,
  	"minimum_subtotal_minor" numeric,
  	"maximum_discount_minor" numeric,
  	"trade_only" boolean DEFAULT false,
  	"active" boolean DEFAULT true,
  	"starts_at" timestamp(3) with time zone,
  	"ends_at" timestamp(3) with time zone,
  	"usage_limit" numeric,
  	"usage_count" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "discounts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer
  );
  
  CREATE TABLE "delivery_zones_districts" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_delivery_zones_districts",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "delivery_zones" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"fee_minor" numeric NOT NULL,
  	"free_above_minor" numeric,
  	"estimated_days" varchar,
  	"cod_available" boolean DEFAULT false,
  	"cod_max_order_minor" numeric,
  	"active" boolean DEFAULT true,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pricing_tiers_category_discounts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category_id" integer NOT NULL,
  	"discount_bps" numeric NOT NULL
  );
  
  CREATE TABLE "pricing_tiers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"description" varchar,
  	"default_discount_bps" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "quote_requests_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product_id" integer NOT NULL,
  	"variant_id" integer,
  	"quantity" varchar,
  	"notes" varchar
  );
  
  CREATE TABLE "quote_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"customer_type" "enum_quote_requests_customer_type" NOT NULL,
  	"other_services" varchar,
  	"project_property_type" "enum_quote_requests_project_property_type",
  	"project_city" varchar,
  	"project_dimensions" varchar,
  	"project_budget" "enum_quote_requests_project_budget",
  	"project_expected_completion" timestamp(3) with time zone,
  	"project_material_preferences" varchar,
  	"project_scope" "enum_quote_requests_project_scope",
  	"project_details" varchar,
  	"district" "enum_quote_requests_district",
  	"contact_name" varchar NOT NULL,
  	"contact_company_name" varchar,
  	"contact_email" varchar NOT NULL,
  	"contact_phone" varchar NOT NULL,
  	"contact_preferred_contact" "enum_quote_requests_contact_preferred_contact" DEFAULT 'phone',
  	"staff_notes" varchar,
  	"reference" varchar,
  	"status" "enum_quote_requests_status" DEFAULT 'new' NOT NULL,
  	"customer_id" integer,
  	"assigned_to_id" integer,
  	"source" varchar,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "quote_requests_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"private_documents_id" integer
  );
  
  CREATE TABLE "quotations_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_quotations_items_kind" DEFAULT 'material' NOT NULL,
  	"product_id" integer,
  	"description" varchar NOT NULL,
  	"quantity_milli" numeric NOT NULL,
  	"unit" varchar,
  	"unit_price_minor" numeric NOT NULL,
  	"line_total_minor" numeric
  );
  
  CREATE TABLE "quotations_additional_charges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"amount_minor" numeric NOT NULL
  );
  
  CREATE TABLE "quotations_customer_responses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"action" varchar,
  	"message" varchar,
  	"version" numeric,
  	"at" timestamp(3) with time zone
  );
  
  CREATE TABLE "quotations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"discount_minor" numeric DEFAULT 0,
  	"tax_rate_bps" numeric DEFAULT 0,
  	"totals_materials_minor" numeric,
  	"totals_labour_minor" numeric,
  	"totals_transport_minor" numeric,
  	"totals_subtotal_minor" numeric,
  	"totals_tax_minor" numeric,
  	"total_minor" numeric,
  	"valid_until" timestamp(3) with time zone NOT NULL,
  	"estimated_timeline" varchar,
  	"terms" varchar,
  	"customer_message" varchar,
  	"staff_notes" varchar,
  	"reference" varchar,
  	"status" "enum_quotations_status" DEFAULT 'draft' NOT NULL,
  	"current_version" numeric DEFAULT 0,
  	"customer_id" integer,
  	"quote_request_id" integer,
  	"site_inspection_id" integer,
  	"contact_name" varchar NOT NULL,
  	"contact_company_name" varchar,
  	"contact_email" varchar NOT NULL,
  	"contact_phone" varchar NOT NULL,
  	"contact_preferred_contact" "enum_quotations_contact_preferred_contact" DEFAULT 'phone',
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "quotation_versions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"quotation_id" integer NOT NULL,
  	"customer_id" integer,
  	"version" numeric NOT NULL,
  	"label" varchar NOT NULL,
  	"total_minor" numeric NOT NULL,
  	"snapshot" jsonb NOT NULL,
  	"sent_by" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_inspections_measurements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"area" varchar NOT NULL,
  	"length_mm" numeric,
  	"width_mm" numeric,
  	"height_mm" numeric,
  	"notes" varchar
  );
  
  CREATE TABLE "site_inspections" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"contact_name" varchar NOT NULL,
  	"contact_company_name" varchar,
  	"contact_email" varchar NOT NULL,
  	"contact_phone" varchar NOT NULL,
  	"contact_preferred_contact" "enum_site_inspections_contact_preferred_contact" DEFAULT 'phone',
  	"location_district" "enum_site_inspections_location_district" NOT NULL,
  	"location_city" varchar NOT NULL,
  	"location_address" varchar,
  	"requirements" varchar,
  	"preferred_date" timestamp(3) with time zone NOT NULL,
  	"preferred_time" "enum_site_inspections_preferred_time",
  	"scheduled_at" timestamp(3) with time zone,
  	"site_notes" varchar,
  	"reference" varchar,
  	"status" "enum_site_inspections_status" DEFAULT 'requested' NOT NULL,
  	"customer_id" integer,
  	"quote_request_id" integer,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_inspections_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"private_documents_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "inquiries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" varchar,
  	"type" "enum_inquiries_type" NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"company_name" varchar,
  	"message" varchar NOT NULL,
  	"product_id" integer,
  	"variant_id" integer,
  	"quantity" varchar,
  	"service_id" integer,
  	"district" "enum_inquiries_district",
  	"customer_id" integer,
  	"source_path" varchar,
  	"status" "enum_inquiries_status" DEFAULT 'new',
  	"assigned_to_id" integer,
  	"staff_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "contracts_payment_schedule" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"milestone" varchar NOT NULL,
  	"amount_minor" numeric NOT NULL,
  	"due_date" timestamp(3) with time zone,
  	"paid" boolean DEFAULT false
  );
  
  CREATE TABLE "contracts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" varchar,
  	"title" varchar NOT NULL,
  	"type" "enum_contracts_type" DEFAULT 'direct',
  	"quotation_id" integer,
  	"quote_request_id" integer,
  	"subcontract_opportunity_id" integer,
  	"customer_id" integer,
  	"client_name" varchar NOT NULL,
  	"client_company_name" varchar,
  	"client_email" varchar NOT NULL,
  	"client_phone" varchar NOT NULL,
  	"client_preferred_contact" "enum_contracts_client_preferred_contact" DEFAULT 'phone',
  	"value_minor" numeric NOT NULL,
  	"start_date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"scope" varchar,
  	"site_district" "enum_contracts_site_district",
  	"site_city" varchar,
  	"site_address" varchar,
  	"project_manager_id" integer,
  	"status" "enum_contracts_status" DEFAULT 'draft' NOT NULL,
  	"notes" varchar,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "contracts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"private_documents_id" integer
  );
  
  CREATE TABLE "projects_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "projects_gallery_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"before_id" integer,
  	"after_id" integer
  );
  
  CREATE TABLE "projects_before_after_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cover_image_id" integer,
  	"location_city" varchar,
  	"location_district" "enum_projects_location_district",
  	"location_show_location" boolean DEFAULT false,
  	"client_name" varchar,
  	"client_publication_authorised" boolean DEFAULT false,
  	"completed_at" timestamp(3) with time zone,
  	"completion_status" "enum_projects_completion_status" DEFAULT 'completed',
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"featured" boolean DEFAULT false,
  	"is_demo" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "projects_locales" (
  	"title" varchar,
  	"summary" varchar,
  	"scope" jsonb,
  	"challenges" jsonb,
  	"solutions" jsonb,
  	"materials_used" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"project_categories_id" integer,
  	"services_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "_projects_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_gallery_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_version_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"before_id" integer,
  	"after_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_before_after_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_cover_image_id" integer,
  	"version_location_city" varchar,
  	"version_location_district" "enum__projects_v_version_location_district",
  	"version_location_show_location" boolean DEFAULT false,
  	"version_client_name" varchar,
  	"version_client_publication_authorised" boolean DEFAULT false,
  	"version_completed_at" timestamp(3) with time zone,
  	"version_completion_status" "enum__projects_v_version_completion_status" DEFAULT 'completed',
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_featured" boolean DEFAULT false,
  	"version_is_demo" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__projects_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_projects_v_locales" (
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_scope" jsonb,
  	"version_challenges" jsonb,
  	"version_solutions" jsonb,
  	"version_materials_used" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"project_categories_id" integer,
  	"services_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "project_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"group" "enum_project_categories_group" DEFAULT 'sector',
  	"sort_order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "project_categories_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "trade_accounts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" varchar,
  	"customer_id" integer NOT NULL,
  	"company_name" varchar NOT NULL,
  	"registration_number" varchar,
  	"business_type" "enum_trade_accounts_business_type" NOT NULL,
  	"website" varchar,
  	"address" varchar,
  	"district" "enum_trade_accounts_district",
  	"contact_person_name" varchar NOT NULL,
  	"contact_person_position" varchar,
  	"contact_person_phone" varchar NOT NULL,
  	"contact_person_email" varchar NOT NULL,
  	"expected_monthly_volume" "enum_trade_accounts_expected_monthly_volume",
  	"status" "enum_trade_accounts_status" DEFAULT 'pending' NOT NULL,
  	"pricing_tier_id" integer,
  	"staff_notes" varchar,
  	"reviewed_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "trade_accounts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer,
  	"private_documents_id" integer
  );
  
  CREATE TABLE "contractor_applications_service_areas" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_contractor_applications_service_areas",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contractor_applications_specialisations" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_contractor_applications_specialisations",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contractor_applications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" varchar,
  	"applicant_type" "enum_contractor_applications_applicant_type" NOT NULL,
  	"name" varchar NOT NULL,
  	"contact_person" varchar,
  	"email" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"district" "enum_contractor_applications_district" NOT NULL,
  	"years_experience" numeric,
  	"team_size" numeric,
  	"past_projects" varchar,
  	"qualifications" varchar,
  	"status" "enum_contractor_applications_status" DEFAULT 'pending' NOT NULL,
  	"contractor_id" integer,
  	"staff_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "contractor_applications_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"private_documents_id" integer
  );
  
  CREATE TABLE "contractors_service_areas" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_contractors_service_areas",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contractors_specialisations" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_contractors_specialisations",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contractors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"contact_person" varchar,
  	"email" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"application_id" integer,
  	"status" "enum_contractors_status" DEFAULT 'active',
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "project_assignments" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"contract_id" integer,
  	"contractor_id" integer NOT NULL,
  	"scope" varchar,
  	"site_district" "enum_project_assignments_site_district",
  	"site_city" varchar,
  	"site_address" varchar,
  	"site_site_contact" varchar,
  	"start_date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"agreed_amount_minor" numeric,
  	"status" "enum_project_assignments_status" DEFAULT 'draft',
  	"contractor_notes" varchar,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "subcontract_opportunities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" varchar,
  	"company_name" varchar NOT NULL,
  	"company_registration" varchar,
  	"project_title" varchar NOT NULL,
  	"project_description" varchar NOT NULL,
  	"district" "enum_subcontract_opportunities_district" NOT NULL,
  	"city" varchar,
  	"expected_quantities" varchar,
  	"deadline" timestamp(3) with time zone,
  	"contact_name" varchar NOT NULL,
  	"contact_company_name" varchar,
  	"contact_email" varchar NOT NULL,
  	"contact_phone" varchar NOT NULL,
  	"contact_preferred_contact" "enum_subcontract_opportunities_contact_preferred_contact" DEFAULT 'phone',
  	"status" "enum_subcontract_opportunities_status" DEFAULT 'new',
  	"staff_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "subcontract_opportunities_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"private_documents_id" integer
  );
  
  CREATE TABLE "customers_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_customers_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "customers_addresses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"full_name" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"line1" varchar NOT NULL,
  	"line2" varchar,
  	"city" varchar NOT NULL,
  	"district" "enum_customers_addresses_district" NOT NULL,
  	"province" "enum_customers_addresses_province",
  	"postal_code" varchar,
  	"is_default_shipping" boolean DEFAULT false,
  	"is_default_billing" boolean DEFAULT false
  );
  
  CREATE TABLE "customers_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "customers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"phone" varchar,
  	"company_name" varchar,
  	"trade_account_id" integer,
  	"marketing_consent" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"_verified" boolean,
  	"_verificationtoken" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "customers_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"credit" varchar,
  	"is_placeholder" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_tablet_url" varchar,
  	"sizes_tablet_width" numeric,
  	"sizes_tablet_height" numeric,
  	"sizes_tablet_mime_type" varchar,
  	"sizes_tablet_filesize" numeric,
  	"sizes_tablet_filename" varchar,
  	"sizes_desktop_url" varchar,
  	"sizes_desktop_width" numeric,
  	"sizes_desktop_height" numeric,
  	"sizes_desktop_mime_type" varchar,
  	"sizes_desktop_filesize" numeric,
  	"sizes_desktop_filename" varchar,
  	"sizes_og_url" varchar,
  	"sizes_og_width" numeric,
  	"sizes_og_height" numeric,
  	"sizes_og_mime_type" varchar,
  	"sizes_og_filesize" numeric,
  	"sizes_og_filename" varchar
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "private_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"category" "enum_private_documents_category" NOT NULL,
  	"owner_customer_id" integer,
  	"uploaded_by_email" varchar,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "users_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"phone" varchar,
  	"contractor_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "notifications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"channel" "enum_notifications_channel" DEFAULT 'email',
  	"to" varchar NOT NULL,
  	"subject" varchar NOT NULL,
  	"template" varchar,
  	"html" varchar,
  	"text" varchar,
  	"status" "enum_notifications_status" DEFAULT 'queued',
  	"attempts" numeric DEFAULT 0,
  	"last_error" varchar,
  	"next_attempt_at" timestamp(3) with time zone,
  	"sent_at" timestamp(3) with time zone,
  	"related_collection" varchar,
  	"related_id" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "audit_logs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"action" "enum_audit_logs_action" NOT NULL,
  	"collection_slug" varchar NOT NULL,
  	"document_id" varchar NOT NULL,
  	"actor_collection" varchar,
  	"actor_id" varchar,
  	"actor_email" varchar,
  	"changes" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "rate_limits" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"count" numeric DEFAULT 0 NOT NULL,
  	"reset_at" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"type" "enum_redirects_type" NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"services_id" integer,
  	"projects_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "search" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"priority" numeric,
  	"slug" varchar,
  	"excerpt" varchar,
  	"url" varchar,
  	"image_url" varchar,
  	"kind" varchar,
  	"keywords" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "search_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "search_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer,
  	"services_id" integer,
  	"projects_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"services_id" integer,
  	"faqs_id" integer,
  	"testimonials_id" integer,
  	"tags_id" integer,
  	"products_id" integer,
  	"product_variants_id" integer,
  	"categories_id" integer,
  	"brands_id" integer,
  	"inventory_movements_id" integer,
  	"inventory_reservations_id" integer,
  	"orders_id" integer,
  	"order_items_id" integer,
  	"payments_id" integer,
  	"carts_id" integer,
  	"discounts_id" integer,
  	"delivery_zones_id" integer,
  	"pricing_tiers_id" integer,
  	"quote_requests_id" integer,
  	"quotations_id" integer,
  	"quotation_versions_id" integer,
  	"site_inspections_id" integer,
  	"inquiries_id" integer,
  	"contracts_id" integer,
  	"projects_id" integer,
  	"project_categories_id" integer,
  	"trade_accounts_id" integer,
  	"contractor_applications_id" integer,
  	"contractors_id" integer,
  	"project_assignments_id" integer,
  	"subcontract_opportunities_id" integer,
  	"customers_id" integer,
  	"media_id" integer,
  	"private_documents_id" integer,
  	"users_id" integer,
  	"notifications_id" integer,
  	"audit_logs_id" integer,
  	"rate_limits_id" integer,
  	"redirects_id" integer,
  	"search_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"customers_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings_published_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_site_settings_published_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"company_name" varchar DEFAULT '[COMPANY_NAME]' NOT NULL,
  	"legal_name" varchar,
  	"logo_id" integer,
  	"logo_light_id" integer,
  	"favicon_id" integer,
  	"offers_free_quotations" boolean DEFAULT false,
  	"demo_notice" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_locales" (
  	"tagline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar NOT NULL,
  	"mega_menu" "enum_header_nav_items_mega_menu" DEFAULT 'none'
  );
  
  CREATE TABLE "header_nav_items_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cta_href" varchar DEFAULT '/request-quote',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_locales" (
  	"cta_label" varchar DEFAULT 'Get a Quote',
  	"announcement" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns_links_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "footer_columns_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer_legal_links_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_locales" (
  	"about" varchar,
  	"copyright" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"media_type" "enum_homepage_blocks_hero_media_type" DEFAULT 'image',
  	"image_id" integer,
  	"mobile_image_id" integer,
  	"video_id" integer,
  	"mobile_video_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"tertiary_cta_label" varchar,
  	"tertiary_cta_href" varchar,
  	"height" "enum_homepage_blocks_hero_height" DEFAULT 'full',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_trust_attributes_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_homepage_blocks_trust_attributes_items_icon" DEFAULT 'check',
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "homepage_blocks_trust_attributes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_solution_tiles_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"href" varchar
  );
  
  CREATE TABLE "homepage_blocks_solution_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_homepage_blocks_rich_text_width" DEFAULT 'narrow',
  	"theme" "enum_homepage_blocks_rich_text_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_image_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "homepage_blocks_image_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum_homepage_blocks_image_gallery_layout" DEFAULT 'grid',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"video_id" integer,
  	"youtube_id" varchar,
  	"poster_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_services_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"theme" "enum_homepage_blocks_services_grid_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_product_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum_homepage_blocks_product_grid_source" DEFAULT 'featured',
  	"category_id" integer,
  	"limit" numeric DEFAULT 8,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_project_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 6,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"theme" "enum_homepage_blocks_project_showcase_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_before_after_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"before_id" integer,
  	"after_id" integer,
  	"project_id" integer
  );
  
  CREATE TABLE "homepage_blocks_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum_homepage_blocks_testimonials_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_statistics_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "homepage_blocks_statistics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum_homepage_blocks_statistics_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"theme" "enum_homepage_blocks_cta_banner_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_process_timeline_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "homepage_blocks_process_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum_homepage_blocks_process_timeline_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"inquiry_type" "enum_homepage_blocks_contact_form_inquiry_type" DEFAULT 'general',
  	"show_contact_details" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_material_calculator" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"calculator" "enum_homepage_blocks_material_calculator_calculator" DEFAULT 'all',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_brand_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"disclaimer" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_related_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 3,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_homepage_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "homepage_locales" (
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "homepage_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"services_id" integer,
  	"products_id" integer,
  	"projects_id" integer,
  	"testimonials_id" integer,
  	"faqs_id" integer,
  	"brands_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "_homepage_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"media_type" "enum__homepage_v_blocks_hero_media_type" DEFAULT 'image',
  	"image_id" integer,
  	"mobile_image_id" integer,
  	"video_id" integer,
  	"mobile_video_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"tertiary_cta_label" varchar,
  	"tertiary_cta_href" varchar,
  	"height" "enum__homepage_v_blocks_hero_height" DEFAULT 'full',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_trust_attributes_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__homepage_v_blocks_trust_attributes_items_icon" DEFAULT 'check',
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_trust_attributes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_solution_tiles_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_solution_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__homepage_v_blocks_rich_text_width" DEFAULT 'narrow',
  	"theme" "enum__homepage_v_blocks_rich_text_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_image_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_image_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"layout" "enum__homepage_v_blocks_image_gallery_layout" DEFAULT 'grid',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"video_id" integer,
  	"youtube_id" varchar,
  	"poster_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_services_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"theme" "enum__homepage_v_blocks_services_grid_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_product_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"source" "enum__homepage_v_blocks_product_grid_source" DEFAULT 'featured',
  	"category_id" integer,
  	"limit" numeric DEFAULT 8,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_project_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 6,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"theme" "enum__homepage_v_blocks_project_showcase_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_before_after_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"before_id" integer,
  	"after_id" integer,
  	"project_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_before_after" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum__homepage_v_blocks_testimonials_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_statistics_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_statistics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum__homepage_v_blocks_statistics_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"theme" "enum__homepage_v_blocks_cta_banner_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_process_timeline_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_process_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"theme" "enum__homepage_v_blocks_process_timeline_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"inquiry_type" "enum__homepage_v_blocks_contact_form_inquiry_type" DEFAULT 'general',
  	"show_contact_details" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_material_calculator" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"calculator" "enum__homepage_v_blocks_material_calculator_calculator" DEFAULT 'all',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_brand_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"disclaimer" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_related_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"limit" numeric DEFAULT 3,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__homepage_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__homepage_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_homepage_v_locales" (
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"services_id" integer,
  	"products_id" integer,
  	"projects_id" integer,
  	"testimonials_id" integer,
  	"faqs_id" integer,
  	"brands_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "contact_settings_opening_hours_days" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_contact_settings_opening_hours_days",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contact_settings_opening_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"opens" varchar NOT NULL,
  	"closes" varchar NOT NULL
  );
  
  CREATE TABLE "contact_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"phone" varchar,
  	"secondary_phone" varchar,
  	"whatsapp" varchar,
  	"email" varchar,
  	"sales_email" varchar,
  	"address_line1" varchar,
  	"address_line2" varchar,
  	"address_city" varchar,
  	"address_district" varchar,
  	"address_postal_code" varchar,
  	"geo_latitude" numeric,
  	"geo_longitude" numeric,
  	"geo_map_url" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact_settings_locales" (
  	"service_areas_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "social_links_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_social_links_links_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "social_links" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "theme_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"charcoal" varchar DEFAULT '#1C2522',
  	"ivory" varchar DEFAULT '#F7F5F0',
  	"bronze" varchar DEFAULT '#A78660',
  	"sand" varchar DEFAULT '#D9CBB8',
  	"muted" varchar DEFAULT '#686C68',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "seo_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title_template" varchar DEFAULT '%s | [COMPANY_NAME]',
  	"default_image_id" integer,
  	"google_site_verification" varchar,
  	"ga_measurement_id" varchar,
  	"meta_pixel_id" varchar,
  	"local_business_enabled" boolean DEFAULT false,
  	"local_business_business_type" "enum_seo_settings_local_business_business_type" DEFAULT 'HomeAndConstructionBusiness',
  	"local_business_price_range" varchar,
  	"noindex" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "seo_settings_locales" (
  	"default_title" varchar,
  	"default_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "business_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"business_registration_number" varchar,
  	"vat_registered" boolean DEFAULT false,
  	"vat_number" varchar,
  	"tax_rate_bps" numeric DEFAULT 0,
  	"prices_include_tax" boolean DEFAULT true,
  	"quotation_validity_days" numeric DEFAULT 30,
  	"quotation_terms" varchar,
  	"workmanship_support" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payment_settings_bank_accounts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"bank_name" varchar,
  	"branch" varchar,
  	"account_name" varchar,
  	"account_number" varchar
  );
  
  CREATE TABLE "payment_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"bank_transfer_enabled" boolean DEFAULT true,
  	"bank_transfer_instructions" varchar DEFAULT 'Please use your order reference as the payment reference and send the receipt to us by email or WhatsApp.',
  	"cod_enabled" boolean DEFAULT false,
  	"pay_at_pickup_enabled" boolean DEFAULT true,
  	"payhere_enabled" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "delivery_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"pickup_enabled" boolean DEFAULT true,
  	"pickup_location" varchar,
  	"pickup_instructions" varchar,
  	"default_fee_minor" numeric,
  	"deliver_outside_zones" boolean DEFAULT false,
  	"delivery_notes" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "notification_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"default_recipients" varchar,
  	"orders_recipients" varchar,
  	"sales_recipients" varchar,
  	"projects_recipients" varchar,
  	"contractors_recipients" varchar,
  	"trade_recipients" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_mobile_video_id_media_id_fk" FOREIGN KEY ("mobile_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_trust_attributes_items" ADD CONSTRAINT "pages_blocks_trust_attributes_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_trust_attributes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_trust_attributes" ADD CONSTRAINT "pages_blocks_trust_attributes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_solution_tiles_tiles" ADD CONSTRAINT "pages_blocks_solution_tiles_tiles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_solution_tiles_tiles" ADD CONSTRAINT "pages_blocks_solution_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_solution_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_solution_tiles" ADD CONSTRAINT "pages_blocks_solution_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_gallery_images" ADD CONSTRAINT "pages_blocks_image_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_gallery_images" ADD CONSTRAINT "pages_blocks_image_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_gallery" ADD CONSTRAINT "pages_blocks_image_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_grid" ADD CONSTRAINT "pages_blocks_services_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_grid" ADD CONSTRAINT "pages_blocks_product_grid_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_grid" ADD CONSTRAINT "pages_blocks_product_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_project_showcase" ADD CONSTRAINT "pages_blocks_project_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_before_after_items" ADD CONSTRAINT "pages_blocks_before_after_items_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_before_after_items" ADD CONSTRAINT "pages_blocks_before_after_items_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_before_after_items" ADD CONSTRAINT "pages_blocks_before_after_items_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_before_after_items" ADD CONSTRAINT "pages_blocks_before_after_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_before_after"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_before_after" ADD CONSTRAINT "pages_blocks_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials" ADD CONSTRAINT "pages_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_statistics_stats" ADD CONSTRAINT "pages_blocks_statistics_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_statistics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_statistics" ADD CONSTRAINT "pages_blocks_statistics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner" ADD CONSTRAINT "pages_blocks_cta_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner" ADD CONSTRAINT "pages_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_process_timeline_steps" ADD CONSTRAINT "pages_blocks_process_timeline_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_process_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_process_timeline" ADD CONSTRAINT "pages_blocks_process_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form" ADD CONSTRAINT "pages_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_material_calculator" ADD CONSTRAINT "pages_blocks_material_calculator_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_brand_logos" ADD CONSTRAINT "pages_blocks_brand_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_related_articles" ADD CONSTRAINT "pages_blocks_related_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_brands_fk" FOREIGN KEY ("brands_id") REFERENCES "public"."brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_mobile_video_id_media_id_fk" FOREIGN KEY ("mobile_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_trust_attributes_items" ADD CONSTRAINT "_pages_v_blocks_trust_attributes_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_trust_attributes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_trust_attributes" ADD CONSTRAINT "_pages_v_blocks_trust_attributes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_solution_tiles_tiles" ADD CONSTRAINT "_pages_v_blocks_solution_tiles_tiles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_solution_tiles_tiles" ADD CONSTRAINT "_pages_v_blocks_solution_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_solution_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_solution_tiles" ADD CONSTRAINT "_pages_v_blocks_solution_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD CONSTRAINT "_pages_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_gallery_images" ADD CONSTRAINT "_pages_v_blocks_image_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_gallery_images" ADD CONSTRAINT "_pages_v_blocks_image_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_image_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_gallery" ADD CONSTRAINT "_pages_v_blocks_image_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services_grid" ADD CONSTRAINT "_pages_v_blocks_services_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_grid" ADD CONSTRAINT "_pages_v_blocks_product_grid_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_grid" ADD CONSTRAINT "_pages_v_blocks_product_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_project_showcase" ADD CONSTRAINT "_pages_v_blocks_project_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_before_after_items" ADD CONSTRAINT "_pages_v_blocks_before_after_items_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_before_after_items" ADD CONSTRAINT "_pages_v_blocks_before_after_items_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_before_after_items" ADD CONSTRAINT "_pages_v_blocks_before_after_items_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_before_after_items" ADD CONSTRAINT "_pages_v_blocks_before_after_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_before_after"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_before_after" ADD CONSTRAINT "_pages_v_blocks_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonials" ADD CONSTRAINT "_pages_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_statistics_stats" ADD CONSTRAINT "_pages_v_blocks_statistics_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_statistics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_statistics" ADD CONSTRAINT "_pages_v_blocks_statistics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner" ADD CONSTRAINT "_pages_v_blocks_cta_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner" ADD CONSTRAINT "_pages_v_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_process_timeline_steps" ADD CONSTRAINT "_pages_v_blocks_process_timeline_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_process_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_process_timeline" ADD CONSTRAINT "_pages_v_blocks_process_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD CONSTRAINT "_pages_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_material_calculator" ADD CONSTRAINT "_pages_v_blocks_material_calculator_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_brand_logos" ADD CONSTRAINT "_pages_v_blocks_brand_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_related_articles" ADD CONSTRAINT "_pages_v_blocks_related_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_brands_fk" FOREIGN KEY ("brands_id") REFERENCES "public"."brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_benefits" ADD CONSTRAINT "services_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_benefits_locales" ADD CONSTRAINT "services_benefits_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_process" ADD CONSTRAINT "services_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_process_locales" ADD CONSTRAINT "services_process_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_hero" ADD CONSTRAINT "services_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero" ADD CONSTRAINT "services_blocks_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero" ADD CONSTRAINT "services_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero" ADD CONSTRAINT "services_blocks_hero_mobile_video_id_media_id_fk" FOREIGN KEY ("mobile_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_hero" ADD CONSTRAINT "services_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_trust_attributes_items" ADD CONSTRAINT "services_blocks_trust_attributes_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_trust_attributes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_trust_attributes" ADD CONSTRAINT "services_blocks_trust_attributes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_solution_tiles_tiles" ADD CONSTRAINT "services_blocks_solution_tiles_tiles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_solution_tiles_tiles" ADD CONSTRAINT "services_blocks_solution_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_solution_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_solution_tiles" ADD CONSTRAINT "services_blocks_solution_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_rich_text" ADD CONSTRAINT "services_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_image_gallery_images" ADD CONSTRAINT "services_blocks_image_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_image_gallery_images" ADD CONSTRAINT "services_blocks_image_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_image_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_image_gallery" ADD CONSTRAINT "services_blocks_image_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_video" ADD CONSTRAINT "services_blocks_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_video" ADD CONSTRAINT "services_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_video" ADD CONSTRAINT "services_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_services_grid" ADD CONSTRAINT "services_blocks_services_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_product_grid" ADD CONSTRAINT "services_blocks_product_grid_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_product_grid" ADD CONSTRAINT "services_blocks_product_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_project_showcase" ADD CONSTRAINT "services_blocks_project_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_before_after_items" ADD CONSTRAINT "services_blocks_before_after_items_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_before_after_items" ADD CONSTRAINT "services_blocks_before_after_items_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_before_after_items" ADD CONSTRAINT "services_blocks_before_after_items_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_before_after_items" ADD CONSTRAINT "services_blocks_before_after_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_before_after"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_before_after" ADD CONSTRAINT "services_blocks_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_testimonials" ADD CONSTRAINT "services_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_faq" ADD CONSTRAINT "services_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_statistics_stats" ADD CONSTRAINT "services_blocks_statistics_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_statistics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_statistics" ADD CONSTRAINT "services_blocks_statistics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_cta_banner" ADD CONSTRAINT "services_blocks_cta_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_blocks_cta_banner" ADD CONSTRAINT "services_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_process_timeline_steps" ADD CONSTRAINT "services_blocks_process_timeline_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_blocks_process_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_process_timeline" ADD CONSTRAINT "services_blocks_process_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_contact_form" ADD CONSTRAINT "services_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_material_calculator" ADD CONSTRAINT "services_blocks_material_calculator_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_brand_logos" ADD CONSTRAINT "services_blocks_brand_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_blocks_related_articles" ADD CONSTRAINT "services_blocks_related_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_locales" ADD CONSTRAINT "services_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_locales" ADD CONSTRAINT "services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_brands_fk" FOREIGN KEY ("brands_id") REFERENCES "public"."brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_benefits" ADD CONSTRAINT "_services_v_version_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_benefits_locales" ADD CONSTRAINT "_services_v_version_benefits_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_process" ADD CONSTRAINT "_services_v_version_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_process_locales" ADD CONSTRAINT "_services_v_version_process_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero" ADD CONSTRAINT "_services_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero" ADD CONSTRAINT "_services_v_blocks_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero" ADD CONSTRAINT "_services_v_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero" ADD CONSTRAINT "_services_v_blocks_hero_mobile_video_id_media_id_fk" FOREIGN KEY ("mobile_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_hero" ADD CONSTRAINT "_services_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_trust_attributes_items" ADD CONSTRAINT "_services_v_blocks_trust_attributes_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_trust_attributes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_trust_attributes" ADD CONSTRAINT "_services_v_blocks_trust_attributes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_solution_tiles_tiles" ADD CONSTRAINT "_services_v_blocks_solution_tiles_tiles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_solution_tiles_tiles" ADD CONSTRAINT "_services_v_blocks_solution_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_solution_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_solution_tiles" ADD CONSTRAINT "_services_v_blocks_solution_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_rich_text" ADD CONSTRAINT "_services_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_image_gallery_images" ADD CONSTRAINT "_services_v_blocks_image_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_image_gallery_images" ADD CONSTRAINT "_services_v_blocks_image_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_image_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_image_gallery" ADD CONSTRAINT "_services_v_blocks_image_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_video" ADD CONSTRAINT "_services_v_blocks_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_video" ADD CONSTRAINT "_services_v_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_video" ADD CONSTRAINT "_services_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_services_grid" ADD CONSTRAINT "_services_v_blocks_services_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_product_grid" ADD CONSTRAINT "_services_v_blocks_product_grid_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_product_grid" ADD CONSTRAINT "_services_v_blocks_product_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_project_showcase" ADD CONSTRAINT "_services_v_blocks_project_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_before_after_items" ADD CONSTRAINT "_services_v_blocks_before_after_items_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_before_after_items" ADD CONSTRAINT "_services_v_blocks_before_after_items_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_before_after_items" ADD CONSTRAINT "_services_v_blocks_before_after_items_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_before_after_items" ADD CONSTRAINT "_services_v_blocks_before_after_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_before_after"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_before_after" ADD CONSTRAINT "_services_v_blocks_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_testimonials" ADD CONSTRAINT "_services_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_faq" ADD CONSTRAINT "_services_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_statistics_stats" ADD CONSTRAINT "_services_v_blocks_statistics_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_statistics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_statistics" ADD CONSTRAINT "_services_v_blocks_statistics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_cta_banner" ADD CONSTRAINT "_services_v_blocks_cta_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_cta_banner" ADD CONSTRAINT "_services_v_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_process_timeline_steps" ADD CONSTRAINT "_services_v_blocks_process_timeline_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_blocks_process_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_process_timeline" ADD CONSTRAINT "_services_v_blocks_process_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_contact_form" ADD CONSTRAINT "_services_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_material_calculator" ADD CONSTRAINT "_services_v_blocks_material_calculator_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_brand_logos" ADD CONSTRAINT "_services_v_blocks_brand_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_blocks_related_articles" ADD CONSTRAINT "_services_v_blocks_related_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_category_id_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_locales" ADD CONSTRAINT "_services_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_locales" ADD CONSTRAINT "_services_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_brands_fk" FOREIGN KEY ("brands_id") REFERENCES "public"."brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_locales" ADD CONSTRAINT "faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_rels" ADD CONSTRAINT "faqs_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_rels" ADD CONSTRAINT "faqs_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonials_locales" ADD CONSTRAINT "testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_locales" ADD CONSTRAINT "tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_application_areas" ADD CONSTRAINT "products_application_areas_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_specifications" ADD CONSTRAINT "products_specifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_specifications_locales" ADD CONSTRAINT "products_specifications_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_specifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_trade_prices" ADD CONSTRAINT "products_trade_prices_tier_id_pricing_tiers_id_fk" FOREIGN KEY ("tier_id") REFERENCES "public"."pricing_tiers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_trade_prices" ADD CONSTRAINT "products_trade_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_brand_id_brands_id_fk" FOREIGN KEY ("brand_id") REFERENCES "public"."brands"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_locales" ADD CONSTRAINT "products_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_locales" ADD CONSTRAINT "products_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_numbers" ADD CONSTRAINT "products_numbers_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_application_areas" ADD CONSTRAINT "_products_v_version_application_areas_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_specifications" ADD CONSTRAINT "_products_v_version_specifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_specifications_locales" ADD CONSTRAINT "_products_v_version_specifications_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v_version_specifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_trade_prices" ADD CONSTRAINT "_products_v_version_trade_prices_tier_id_pricing_tiers_id_fk" FOREIGN KEY ("tier_id") REFERENCES "public"."pricing_tiers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_trade_prices" ADD CONSTRAINT "_products_v_version_trade_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_parent_id_products_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_brand_id_brands_id_fk" FOREIGN KEY ("version_brand_id") REFERENCES "public"."brands"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_locales" ADD CONSTRAINT "_products_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_locales" ADD CONSTRAINT "_products_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_numbers" ADD CONSTRAINT "_products_v_numbers_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_variants_options" ADD CONSTRAINT "product_variants_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."product_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_variants_options_locales" ADD CONSTRAINT "product_variants_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."product_variants_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_variants" ADD CONSTRAINT "product_variants_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_variants" ADD CONSTRAINT "product_variants_swatch_image_id_media_id_fk" FOREIGN KEY ("swatch_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_variants_locales" ADD CONSTRAINT "product_variants_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."product_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_variants_rels" ADD CONSTRAINT "product_variants_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."product_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_variants_rels" ADD CONSTRAINT "product_variants_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_parent_id_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories_locales" ADD CONSTRAINT "categories_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories_locales" ADD CONSTRAINT "categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "brands" ADD CONSTRAINT "brands_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inventory_movements" ADD CONSTRAINT "inventory_movements_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inventory_movements" ADD CONSTRAINT "inventory_movements_variant_id_product_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."product_variants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inventory_movements" ADD CONSTRAINT "inventory_movements_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inventory_reservations" ADD CONSTRAINT "inventory_reservations_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inventory_reservations" ADD CONSTRAINT "inventory_reservations_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inventory_reservations" ADD CONSTRAINT "inventory_reservations_variant_id_product_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."product_variants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_status_history" ADD CONSTRAINT "orders_status_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders" ADD CONSTRAINT "orders_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders" ADD CONSTRAINT "orders_delivery_zone_id_delivery_zones_id_fk" FOREIGN KEY ("delivery_zone_id") REFERENCES "public"."delivery_zones"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "order_items" ADD CONSTRAINT "order_items_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "order_items" ADD CONSTRAINT "order_items_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "order_items" ADD CONSTRAINT "order_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "order_items" ADD CONSTRAINT "order_items_variant_id_product_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."product_variants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payments" ADD CONSTRAINT "payments_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "carts_items" ADD CONSTRAINT "carts_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "carts_items" ADD CONSTRAINT "carts_items_variant_id_product_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."product_variants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "carts_items" ADD CONSTRAINT "carts_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."carts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "carts" ADD CONSTRAINT "carts_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "discounts_rels" ADD CONSTRAINT "discounts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."discounts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "discounts_rels" ADD CONSTRAINT "discounts_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "delivery_zones_districts" ADD CONSTRAINT "delivery_zones_districts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."delivery_zones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pricing_tiers_category_discounts" ADD CONSTRAINT "pricing_tiers_category_discounts_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pricing_tiers_category_discounts" ADD CONSTRAINT "pricing_tiers_category_discounts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pricing_tiers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "quote_requests_items" ADD CONSTRAINT "quote_requests_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quote_requests_items" ADD CONSTRAINT "quote_requests_items_variant_id_product_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."product_variants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quote_requests_items" ADD CONSTRAINT "quote_requests_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."quote_requests"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "quote_requests" ADD CONSTRAINT "quote_requests_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quote_requests" ADD CONSTRAINT "quote_requests_assigned_to_id_users_id_fk" FOREIGN KEY ("assigned_to_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quote_requests_rels" ADD CONSTRAINT "quote_requests_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."quote_requests"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "quote_requests_rels" ADD CONSTRAINT "quote_requests_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "quote_requests_rels" ADD CONSTRAINT "quote_requests_rels_private_documents_fk" FOREIGN KEY ("private_documents_id") REFERENCES "public"."private_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "quotations_items" ADD CONSTRAINT "quotations_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quotations_items" ADD CONSTRAINT "quotations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."quotations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "quotations_additional_charges" ADD CONSTRAINT "quotations_additional_charges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."quotations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "quotations_customer_responses" ADD CONSTRAINT "quotations_customer_responses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."quotations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "quotations" ADD CONSTRAINT "quotations_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quotations" ADD CONSTRAINT "quotations_quote_request_id_quote_requests_id_fk" FOREIGN KEY ("quote_request_id") REFERENCES "public"."quote_requests"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quotations" ADD CONSTRAINT "quotations_site_inspection_id_site_inspections_id_fk" FOREIGN KEY ("site_inspection_id") REFERENCES "public"."site_inspections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quotation_versions" ADD CONSTRAINT "quotation_versions_quotation_id_quotations_id_fk" FOREIGN KEY ("quotation_id") REFERENCES "public"."quotations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "quotation_versions" ADD CONSTRAINT "quotation_versions_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_inspections_measurements" ADD CONSTRAINT "site_inspections_measurements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_inspections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_inspections" ADD CONSTRAINT "site_inspections_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_inspections" ADD CONSTRAINT "site_inspections_quote_request_id_quote_requests_id_fk" FOREIGN KEY ("quote_request_id") REFERENCES "public"."quote_requests"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_inspections_rels" ADD CONSTRAINT "site_inspections_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_inspections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_inspections_rels" ADD CONSTRAINT "site_inspections_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_inspections_rels" ADD CONSTRAINT "site_inspections_rels_private_documents_fk" FOREIGN KEY ("private_documents_id") REFERENCES "public"."private_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_inspections_rels" ADD CONSTRAINT "site_inspections_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "inquiries" ADD CONSTRAINT "inquiries_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inquiries" ADD CONSTRAINT "inquiries_variant_id_product_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."product_variants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inquiries" ADD CONSTRAINT "inquiries_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inquiries" ADD CONSTRAINT "inquiries_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inquiries" ADD CONSTRAINT "inquiries_assigned_to_id_users_id_fk" FOREIGN KEY ("assigned_to_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contracts_payment_schedule" ADD CONSTRAINT "contracts_payment_schedule_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contracts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contracts" ADD CONSTRAINT "contracts_quotation_id_quotations_id_fk" FOREIGN KEY ("quotation_id") REFERENCES "public"."quotations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contracts" ADD CONSTRAINT "contracts_quote_request_id_quote_requests_id_fk" FOREIGN KEY ("quote_request_id") REFERENCES "public"."quote_requests"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contracts" ADD CONSTRAINT "contracts_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contracts" ADD CONSTRAINT "contracts_project_manager_id_users_id_fk" FOREIGN KEY ("project_manager_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contracts" ADD CONSTRAINT "contracts_subcontract_opportunity_id_subcontract_op_f5ef0a20_fk" FOREIGN KEY ("subcontract_opportunity_id") REFERENCES "public"."subcontract_opportunities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contracts_rels" ADD CONSTRAINT "contracts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."contracts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contracts_rels" ADD CONSTRAINT "contracts_rels_private_documents_fk" FOREIGN KEY ("private_documents_id") REFERENCES "public"."private_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_gallery" ADD CONSTRAINT "projects_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_gallery" ADD CONSTRAINT "projects_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_gallery_locales" ADD CONSTRAINT "projects_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_before_after" ADD CONSTRAINT "projects_before_after_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_before_after" ADD CONSTRAINT "projects_before_after_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_before_after" ADD CONSTRAINT "projects_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_before_after_locales" ADD CONSTRAINT "projects_before_after_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_before_after"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_locales" ADD CONSTRAINT "projects_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_locales" ADD CONSTRAINT "projects_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_project_categories_fk" FOREIGN KEY ("project_categories_id") REFERENCES "public"."project_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_gallery" ADD CONSTRAINT "_projects_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_gallery" ADD CONSTRAINT "_projects_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_gallery_locales" ADD CONSTRAINT "_projects_v_version_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_version_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_before_after" ADD CONSTRAINT "_projects_v_version_before_after_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_before_after" ADD CONSTRAINT "_projects_v_version_before_after_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_before_after" ADD CONSTRAINT "_projects_v_version_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_before_after_locales" ADD CONSTRAINT "_projects_v_version_before_after_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_version_before_after"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_locales" ADD CONSTRAINT "_projects_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_locales" ADD CONSTRAINT "_projects_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_project_categories_fk" FOREIGN KEY ("project_categories_id") REFERENCES "public"."project_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_categories_locales" ADD CONSTRAINT "project_categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "trade_accounts" ADD CONSTRAINT "trade_accounts_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "trade_accounts" ADD CONSTRAINT "trade_accounts_pricing_tier_id_pricing_tiers_id_fk" FOREIGN KEY ("pricing_tier_id") REFERENCES "public"."pricing_tiers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "trade_accounts_rels" ADD CONSTRAINT "trade_accounts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."trade_accounts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "trade_accounts_rels" ADD CONSTRAINT "trade_accounts_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "trade_accounts_rels" ADD CONSTRAINT "trade_accounts_rels_private_documents_fk" FOREIGN KEY ("private_documents_id") REFERENCES "public"."private_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contractor_applications_service_areas" ADD CONSTRAINT "contractor_applications_service_areas_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."contractor_applications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contractor_applications_specialisations" ADD CONSTRAINT "contractor_applications_specialisations_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."contractor_applications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contractor_applications" ADD CONSTRAINT "contractor_applications_contractor_id_contractors_id_fk" FOREIGN KEY ("contractor_id") REFERENCES "public"."contractors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contractor_applications_rels" ADD CONSTRAINT "contractor_applications_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."contractor_applications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contractor_applications_rels" ADD CONSTRAINT "contractor_applications_rels_private_documents_fk" FOREIGN KEY ("private_documents_id") REFERENCES "public"."private_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contractors_service_areas" ADD CONSTRAINT "contractors_service_areas_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."contractors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contractors_specialisations" ADD CONSTRAINT "contractors_specialisations_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."contractors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contractors" ADD CONSTRAINT "contractors_application_id_contractor_applications_id_fk" FOREIGN KEY ("application_id") REFERENCES "public"."contractor_applications"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_assignments" ADD CONSTRAINT "project_assignments_contract_id_contracts_id_fk" FOREIGN KEY ("contract_id") REFERENCES "public"."contracts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_assignments" ADD CONSTRAINT "project_assignments_contractor_id_contractors_id_fk" FOREIGN KEY ("contractor_id") REFERENCES "public"."contractors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subcontract_opportunities_rels" ADD CONSTRAINT "subcontract_opportunities_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."subcontract_opportunities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subcontract_opportunities_rels" ADD CONSTRAINT "subcontract_opportunities_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subcontract_opportunities_rels" ADD CONSTRAINT "subcontract_opportunities_rels_private_documents_fk" FOREIGN KEY ("private_documents_id") REFERENCES "public"."private_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "customers_roles" ADD CONSTRAINT "customers_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "customers_addresses" ADD CONSTRAINT "customers_addresses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "customers_sessions" ADD CONSTRAINT "customers_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "customers" ADD CONSTRAINT "customers_trade_account_id_trade_accounts_id_fk" FOREIGN KEY ("trade_account_id") REFERENCES "public"."trade_accounts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "customers_rels" ADD CONSTRAINT "customers_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "customers_rels" ADD CONSTRAINT "customers_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "private_documents" ADD CONSTRAINT "private_documents_owner_customer_id_customers_id_fk" FOREIGN KEY ("owner_customer_id") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_roles" ADD CONSTRAINT "users_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users" ADD CONSTRAINT "users_contractor_id_contractors_id_fk" FOREIGN KEY ("contractor_id") REFERENCES "public"."contractors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_locales" ADD CONSTRAINT "search_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_product_variants_fk" FOREIGN KEY ("product_variants_id") REFERENCES "public"."product_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_brands_fk" FOREIGN KEY ("brands_id") REFERENCES "public"."brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_inventory_movements_fk" FOREIGN KEY ("inventory_movements_id") REFERENCES "public"."inventory_movements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_inventory_reservations_fk" FOREIGN KEY ("inventory_reservations_id") REFERENCES "public"."inventory_reservations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_orders_fk" FOREIGN KEY ("orders_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_order_items_fk" FOREIGN KEY ("order_items_id") REFERENCES "public"."order_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_payments_fk" FOREIGN KEY ("payments_id") REFERENCES "public"."payments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_carts_fk" FOREIGN KEY ("carts_id") REFERENCES "public"."carts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_discounts_fk" FOREIGN KEY ("discounts_id") REFERENCES "public"."discounts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_delivery_zones_fk" FOREIGN KEY ("delivery_zones_id") REFERENCES "public"."delivery_zones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pricing_tiers_fk" FOREIGN KEY ("pricing_tiers_id") REFERENCES "public"."pricing_tiers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_quote_requests_fk" FOREIGN KEY ("quote_requests_id") REFERENCES "public"."quote_requests"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_quotations_fk" FOREIGN KEY ("quotations_id") REFERENCES "public"."quotations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_quotation_versions_fk" FOREIGN KEY ("quotation_versions_id") REFERENCES "public"."quotation_versions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_site_inspections_fk" FOREIGN KEY ("site_inspections_id") REFERENCES "public"."site_inspections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_inquiries_fk" FOREIGN KEY ("inquiries_id") REFERENCES "public"."inquiries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contracts_fk" FOREIGN KEY ("contracts_id") REFERENCES "public"."contracts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_project_categories_fk" FOREIGN KEY ("project_categories_id") REFERENCES "public"."project_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_trade_accounts_fk" FOREIGN KEY ("trade_accounts_id") REFERENCES "public"."trade_accounts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contractor_applications_fk" FOREIGN KEY ("contractor_applications_id") REFERENCES "public"."contractor_applications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contractors_fk" FOREIGN KEY ("contractors_id") REFERENCES "public"."contractors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_project_assignments_fk" FOREIGN KEY ("project_assignments_id") REFERENCES "public"."project_assignments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_subcontract_opportunities_fk" FOREIGN KEY ("subcontract_opportunities_id") REFERENCES "public"."subcontract_opportunities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_customers_fk" FOREIGN KEY ("customers_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_private_documents_fk" FOREIGN KEY ("private_documents_id") REFERENCES "public"."private_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_notifications_fk" FOREIGN KEY ("notifications_id") REFERENCES "public"."notifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_audit_logs_fk" FOREIGN KEY ("audit_logs_id") REFERENCES "public"."audit_logs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_rate_limits_fk" FOREIGN KEY ("rate_limits_id") REFERENCES "public"."rate_limits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_search_fk" FOREIGN KEY ("search_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_customers_fk" FOREIGN KEY ("customers_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_published_locales" ADD CONSTRAINT "site_settings_published_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logo_light_id_media_id_fk" FOREIGN KEY ("logo_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_favicon_id_media_id_fk" FOREIGN KEY ("favicon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_locales" ADD CONSTRAINT "header_nav_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_locales" ADD CONSTRAINT "header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links_locales" ADD CONSTRAINT "footer_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_locales" ADD CONSTRAINT "footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_links" ADD CONSTRAINT "footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_links_locales" ADD CONSTRAINT "footer_legal_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_legal_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_locales" ADD CONSTRAINT "footer_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero" ADD CONSTRAINT "homepage_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero" ADD CONSTRAINT "homepage_blocks_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero" ADD CONSTRAINT "homepage_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero" ADD CONSTRAINT "homepage_blocks_hero_mobile_video_id_media_id_fk" FOREIGN KEY ("mobile_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero" ADD CONSTRAINT "homepage_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_trust_attributes_items" ADD CONSTRAINT "homepage_blocks_trust_attributes_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_trust_attributes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_trust_attributes" ADD CONSTRAINT "homepage_blocks_trust_attributes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_solution_tiles_tiles" ADD CONSTRAINT "homepage_blocks_solution_tiles_tiles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_solution_tiles_tiles" ADD CONSTRAINT "homepage_blocks_solution_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_solution_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_solution_tiles" ADD CONSTRAINT "homepage_blocks_solution_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_rich_text" ADD CONSTRAINT "homepage_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_image_gallery_images" ADD CONSTRAINT "homepage_blocks_image_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_image_gallery_images" ADD CONSTRAINT "homepage_blocks_image_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_image_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_image_gallery" ADD CONSTRAINT "homepage_blocks_image_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_video" ADD CONSTRAINT "homepage_blocks_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_video" ADD CONSTRAINT "homepage_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_video" ADD CONSTRAINT "homepage_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_services_grid" ADD CONSTRAINT "homepage_blocks_services_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_product_grid" ADD CONSTRAINT "homepage_blocks_product_grid_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_product_grid" ADD CONSTRAINT "homepage_blocks_product_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_project_showcase" ADD CONSTRAINT "homepage_blocks_project_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_before_after_items" ADD CONSTRAINT "homepage_blocks_before_after_items_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_before_after_items" ADD CONSTRAINT "homepage_blocks_before_after_items_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_before_after_items" ADD CONSTRAINT "homepage_blocks_before_after_items_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_before_after_items" ADD CONSTRAINT "homepage_blocks_before_after_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_before_after"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_before_after" ADD CONSTRAINT "homepage_blocks_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_testimonials" ADD CONSTRAINT "homepage_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_faq" ADD CONSTRAINT "homepage_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_statistics_stats" ADD CONSTRAINT "homepage_blocks_statistics_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_statistics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_statistics" ADD CONSTRAINT "homepage_blocks_statistics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_cta_banner" ADD CONSTRAINT "homepage_blocks_cta_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_cta_banner" ADD CONSTRAINT "homepage_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_process_timeline_steps" ADD CONSTRAINT "homepage_blocks_process_timeline_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_process_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_process_timeline" ADD CONSTRAINT "homepage_blocks_process_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_contact_form" ADD CONSTRAINT "homepage_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_material_calculator" ADD CONSTRAINT "homepage_blocks_material_calculator_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_brand_logos" ADD CONSTRAINT "homepage_blocks_brand_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_related_articles" ADD CONSTRAINT "homepage_blocks_related_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_locales" ADD CONSTRAINT "homepage_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_locales" ADD CONSTRAINT "homepage_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_brands_fk" FOREIGN KEY ("brands_id") REFERENCES "public"."brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero" ADD CONSTRAINT "_homepage_v_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero" ADD CONSTRAINT "_homepage_v_blocks_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero" ADD CONSTRAINT "_homepage_v_blocks_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero" ADD CONSTRAINT "_homepage_v_blocks_hero_mobile_video_id_media_id_fk" FOREIGN KEY ("mobile_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero" ADD CONSTRAINT "_homepage_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_trust_attributes_items" ADD CONSTRAINT "_homepage_v_blocks_trust_attributes_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_trust_attributes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_trust_attributes" ADD CONSTRAINT "_homepage_v_blocks_trust_attributes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_solution_tiles_tiles" ADD CONSTRAINT "_homepage_v_blocks_solution_tiles_tiles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_solution_tiles_tiles" ADD CONSTRAINT "_homepage_v_blocks_solution_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_solution_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_solution_tiles" ADD CONSTRAINT "_homepage_v_blocks_solution_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_rich_text" ADD CONSTRAINT "_homepage_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_image_gallery_images" ADD CONSTRAINT "_homepage_v_blocks_image_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_image_gallery_images" ADD CONSTRAINT "_homepage_v_blocks_image_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_image_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_image_gallery" ADD CONSTRAINT "_homepage_v_blocks_image_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_video" ADD CONSTRAINT "_homepage_v_blocks_video_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_video" ADD CONSTRAINT "_homepage_v_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_video" ADD CONSTRAINT "_homepage_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_services_grid" ADD CONSTRAINT "_homepage_v_blocks_services_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_product_grid" ADD CONSTRAINT "_homepage_v_blocks_product_grid_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_product_grid" ADD CONSTRAINT "_homepage_v_blocks_product_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_project_showcase" ADD CONSTRAINT "_homepage_v_blocks_project_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_before_after_items" ADD CONSTRAINT "_homepage_v_blocks_before_after_items_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_before_after_items" ADD CONSTRAINT "_homepage_v_blocks_before_after_items_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_before_after_items" ADD CONSTRAINT "_homepage_v_blocks_before_after_items_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_before_after_items" ADD CONSTRAINT "_homepage_v_blocks_before_after_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_before_after"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_before_after" ADD CONSTRAINT "_homepage_v_blocks_before_after_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_testimonials" ADD CONSTRAINT "_homepage_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_faq" ADD CONSTRAINT "_homepage_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_statistics_stats" ADD CONSTRAINT "_homepage_v_blocks_statistics_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_statistics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_statistics" ADD CONSTRAINT "_homepage_v_blocks_statistics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_cta_banner" ADD CONSTRAINT "_homepage_v_blocks_cta_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_cta_banner" ADD CONSTRAINT "_homepage_v_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_process_timeline_steps" ADD CONSTRAINT "_homepage_v_blocks_process_timeline_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_process_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_process_timeline" ADD CONSTRAINT "_homepage_v_blocks_process_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_contact_form" ADD CONSTRAINT "_homepage_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_material_calculator" ADD CONSTRAINT "_homepage_v_blocks_material_calculator_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_brand_logos" ADD CONSTRAINT "_homepage_v_blocks_brand_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_related_articles" ADD CONSTRAINT "_homepage_v_blocks_related_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_locales" ADD CONSTRAINT "_homepage_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_locales" ADD CONSTRAINT "_homepage_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_brands_fk" FOREIGN KEY ("brands_id") REFERENCES "public"."brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_settings_opening_hours_days" ADD CONSTRAINT "contact_settings_opening_hours_days_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."contact_settings_opening_hours"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_settings_opening_hours" ADD CONSTRAINT "contact_settings_opening_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_settings_locales" ADD CONSTRAINT "contact_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "social_links_links" ADD CONSTRAINT "social_links_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."social_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_settings" ADD CONSTRAINT "seo_settings_default_image_id_media_id_fk" FOREIGN KEY ("default_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_settings_locales" ADD CONSTRAINT "seo_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."seo_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payment_settings_bank_accounts" ADD CONSTRAINT "payment_settings_bank_accounts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payment_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_locale_idx" ON "pages_blocks_hero" USING btree ("_locale");
  CREATE INDEX "pages_blocks_hero_image_idx" ON "pages_blocks_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_hero_mobile_image_idx" ON "pages_blocks_hero" USING btree ("mobile_image_id");
  CREATE INDEX "pages_blocks_hero_video_idx" ON "pages_blocks_hero" USING btree ("video_id");
  CREATE INDEX "pages_blocks_hero_mobile_video_idx" ON "pages_blocks_hero" USING btree ("mobile_video_id");
  CREATE INDEX "pages_blocks_trust_attributes_items_order_idx" ON "pages_blocks_trust_attributes_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_trust_attributes_items_parent_id_idx" ON "pages_blocks_trust_attributes_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_trust_attributes_items_locale_idx" ON "pages_blocks_trust_attributes_items" USING btree ("_locale");
  CREATE INDEX "pages_blocks_trust_attributes_order_idx" ON "pages_blocks_trust_attributes" USING btree ("_order");
  CREATE INDEX "pages_blocks_trust_attributes_parent_id_idx" ON "pages_blocks_trust_attributes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_trust_attributes_path_idx" ON "pages_blocks_trust_attributes" USING btree ("_path");
  CREATE INDEX "pages_blocks_trust_attributes_locale_idx" ON "pages_blocks_trust_attributes" USING btree ("_locale");
  CREATE INDEX "pages_blocks_solution_tiles_tiles_order_idx" ON "pages_blocks_solution_tiles_tiles" USING btree ("_order");
  CREATE INDEX "pages_blocks_solution_tiles_tiles_parent_id_idx" ON "pages_blocks_solution_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_solution_tiles_tiles_locale_idx" ON "pages_blocks_solution_tiles_tiles" USING btree ("_locale");
  CREATE INDEX "pages_blocks_solution_tiles_tiles_image_idx" ON "pages_blocks_solution_tiles_tiles" USING btree ("image_id");
  CREATE INDEX "pages_blocks_solution_tiles_order_idx" ON "pages_blocks_solution_tiles" USING btree ("_order");
  CREATE INDEX "pages_blocks_solution_tiles_parent_id_idx" ON "pages_blocks_solution_tiles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_solution_tiles_path_idx" ON "pages_blocks_solution_tiles" USING btree ("_path");
  CREATE INDEX "pages_blocks_solution_tiles_locale_idx" ON "pages_blocks_solution_tiles" USING btree ("_locale");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_rich_text_locale_idx" ON "pages_blocks_rich_text" USING btree ("_locale");
  CREATE INDEX "pages_blocks_image_gallery_images_order_idx" ON "pages_blocks_image_gallery_images" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_gallery_images_parent_id_idx" ON "pages_blocks_image_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_gallery_images_locale_idx" ON "pages_blocks_image_gallery_images" USING btree ("_locale");
  CREATE INDEX "pages_blocks_image_gallery_images_image_idx" ON "pages_blocks_image_gallery_images" USING btree ("image_id");
  CREATE INDEX "pages_blocks_image_gallery_order_idx" ON "pages_blocks_image_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_gallery_parent_id_idx" ON "pages_blocks_image_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_gallery_path_idx" ON "pages_blocks_image_gallery" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_gallery_locale_idx" ON "pages_blocks_image_gallery" USING btree ("_locale");
  CREATE INDEX "pages_blocks_video_order_idx" ON "pages_blocks_video" USING btree ("_order");
  CREATE INDEX "pages_blocks_video_parent_id_idx" ON "pages_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_path_idx" ON "pages_blocks_video" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_locale_idx" ON "pages_blocks_video" USING btree ("_locale");
  CREATE INDEX "pages_blocks_video_video_idx" ON "pages_blocks_video" USING btree ("video_id");
  CREATE INDEX "pages_blocks_video_poster_idx" ON "pages_blocks_video" USING btree ("poster_id");
  CREATE INDEX "pages_blocks_services_grid_order_idx" ON "pages_blocks_services_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_grid_parent_id_idx" ON "pages_blocks_services_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_grid_path_idx" ON "pages_blocks_services_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_services_grid_locale_idx" ON "pages_blocks_services_grid" USING btree ("_locale");
  CREATE INDEX "pages_blocks_product_grid_order_idx" ON "pages_blocks_product_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_grid_parent_id_idx" ON "pages_blocks_product_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_grid_path_idx" ON "pages_blocks_product_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_product_grid_locale_idx" ON "pages_blocks_product_grid" USING btree ("_locale");
  CREATE INDEX "pages_blocks_product_grid_category_idx" ON "pages_blocks_product_grid" USING btree ("category_id");
  CREATE INDEX "pages_blocks_project_showcase_order_idx" ON "pages_blocks_project_showcase" USING btree ("_order");
  CREATE INDEX "pages_blocks_project_showcase_parent_id_idx" ON "pages_blocks_project_showcase" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_project_showcase_path_idx" ON "pages_blocks_project_showcase" USING btree ("_path");
  CREATE INDEX "pages_blocks_project_showcase_locale_idx" ON "pages_blocks_project_showcase" USING btree ("_locale");
  CREATE INDEX "pages_blocks_before_after_items_order_idx" ON "pages_blocks_before_after_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_before_after_items_parent_id_idx" ON "pages_blocks_before_after_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_before_after_items_locale_idx" ON "pages_blocks_before_after_items" USING btree ("_locale");
  CREATE INDEX "pages_blocks_before_after_items_before_idx" ON "pages_blocks_before_after_items" USING btree ("before_id");
  CREATE INDEX "pages_blocks_before_after_items_after_idx" ON "pages_blocks_before_after_items" USING btree ("after_id");
  CREATE INDEX "pages_blocks_before_after_items_project_idx" ON "pages_blocks_before_after_items" USING btree ("project_id");
  CREATE INDEX "pages_blocks_before_after_order_idx" ON "pages_blocks_before_after" USING btree ("_order");
  CREATE INDEX "pages_blocks_before_after_parent_id_idx" ON "pages_blocks_before_after" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_before_after_path_idx" ON "pages_blocks_before_after" USING btree ("_path");
  CREATE INDEX "pages_blocks_before_after_locale_idx" ON "pages_blocks_before_after" USING btree ("_locale");
  CREATE INDEX "pages_blocks_testimonials_order_idx" ON "pages_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonials_parent_id_idx" ON "pages_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_path_idx" ON "pages_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "pages_blocks_testimonials_locale_idx" ON "pages_blocks_testimonials" USING btree ("_locale");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_locale_idx" ON "pages_blocks_faq" USING btree ("_locale");
  CREATE INDEX "pages_blocks_statistics_stats_order_idx" ON "pages_blocks_statistics_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_statistics_stats_parent_id_idx" ON "pages_blocks_statistics_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_statistics_stats_locale_idx" ON "pages_blocks_statistics_stats" USING btree ("_locale");
  CREATE INDEX "pages_blocks_statistics_order_idx" ON "pages_blocks_statistics" USING btree ("_order");
  CREATE INDEX "pages_blocks_statistics_parent_id_idx" ON "pages_blocks_statistics" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_statistics_path_idx" ON "pages_blocks_statistics" USING btree ("_path");
  CREATE INDEX "pages_blocks_statistics_locale_idx" ON "pages_blocks_statistics" USING btree ("_locale");
  CREATE INDEX "pages_blocks_cta_banner_order_idx" ON "pages_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_banner_parent_id_idx" ON "pages_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_banner_path_idx" ON "pages_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_banner_locale_idx" ON "pages_blocks_cta_banner" USING btree ("_locale");
  CREATE INDEX "pages_blocks_cta_banner_image_idx" ON "pages_blocks_cta_banner" USING btree ("image_id");
  CREATE INDEX "pages_blocks_process_timeline_steps_order_idx" ON "pages_blocks_process_timeline_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_process_timeline_steps_parent_id_idx" ON "pages_blocks_process_timeline_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_process_timeline_steps_locale_idx" ON "pages_blocks_process_timeline_steps" USING btree ("_locale");
  CREATE INDEX "pages_blocks_process_timeline_order_idx" ON "pages_blocks_process_timeline" USING btree ("_order");
  CREATE INDEX "pages_blocks_process_timeline_parent_id_idx" ON "pages_blocks_process_timeline" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_process_timeline_path_idx" ON "pages_blocks_process_timeline" USING btree ("_path");
  CREATE INDEX "pages_blocks_process_timeline_locale_idx" ON "pages_blocks_process_timeline" USING btree ("_locale");
  CREATE INDEX "pages_blocks_contact_form_order_idx" ON "pages_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_parent_id_idx" ON "pages_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_path_idx" ON "pages_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_form_locale_idx" ON "pages_blocks_contact_form" USING btree ("_locale");
  CREATE INDEX "pages_blocks_material_calculator_order_idx" ON "pages_blocks_material_calculator" USING btree ("_order");
  CREATE INDEX "pages_blocks_material_calculator_parent_id_idx" ON "pages_blocks_material_calculator" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_material_calculator_path_idx" ON "pages_blocks_material_calculator" USING btree ("_path");
  CREATE INDEX "pages_blocks_material_calculator_locale_idx" ON "pages_blocks_material_calculator" USING btree ("_locale");
  CREATE INDEX "pages_blocks_brand_logos_order_idx" ON "pages_blocks_brand_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_brand_logos_parent_id_idx" ON "pages_blocks_brand_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_brand_logos_path_idx" ON "pages_blocks_brand_logos" USING btree ("_path");
  CREATE INDEX "pages_blocks_brand_logos_locale_idx" ON "pages_blocks_brand_logos" USING btree ("_locale");
  CREATE INDEX "pages_blocks_related_articles_order_idx" ON "pages_blocks_related_articles" USING btree ("_order");
  CREATE INDEX "pages_blocks_related_articles_parent_id_idx" ON "pages_blocks_related_articles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_related_articles_path_idx" ON "pages_blocks_related_articles" USING btree ("_path");
  CREATE INDEX "pages_blocks_related_articles_locale_idx" ON "pages_blocks_related_articles" USING btree ("_locale");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_locale_idx" ON "pages_rels" USING btree ("locale");
  CREATE INDEX "pages_rels_services_id_idx" ON "pages_rels" USING btree ("services_id","locale");
  CREATE INDEX "pages_rels_products_id_idx" ON "pages_rels" USING btree ("products_id","locale");
  CREATE INDEX "pages_rels_projects_id_idx" ON "pages_rels" USING btree ("projects_id","locale");
  CREATE INDEX "pages_rels_testimonials_id_idx" ON "pages_rels" USING btree ("testimonials_id","locale");
  CREATE INDEX "pages_rels_faqs_id_idx" ON "pages_rels" USING btree ("faqs_id","locale");
  CREATE INDEX "pages_rels_brands_id_idx" ON "pages_rels" USING btree ("brands_id","locale");
  CREATE INDEX "pages_rels_posts_id_idx" ON "pages_rels" USING btree ("posts_id","locale");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_locale_idx" ON "_pages_v_blocks_hero" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_hero_image_idx" ON "_pages_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_hero_mobile_image_idx" ON "_pages_v_blocks_hero" USING btree ("mobile_image_id");
  CREATE INDEX "_pages_v_blocks_hero_video_idx" ON "_pages_v_blocks_hero" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_hero_mobile_video_idx" ON "_pages_v_blocks_hero" USING btree ("mobile_video_id");
  CREATE INDEX "_pages_v_blocks_trust_attributes_items_order_idx" ON "_pages_v_blocks_trust_attributes_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_trust_attributes_items_parent_id_idx" ON "_pages_v_blocks_trust_attributes_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_trust_attributes_items_locale_idx" ON "_pages_v_blocks_trust_attributes_items" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_trust_attributes_order_idx" ON "_pages_v_blocks_trust_attributes" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_trust_attributes_parent_id_idx" ON "_pages_v_blocks_trust_attributes" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_trust_attributes_path_idx" ON "_pages_v_blocks_trust_attributes" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_trust_attributes_locale_idx" ON "_pages_v_blocks_trust_attributes" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_solution_tiles_tiles_order_idx" ON "_pages_v_blocks_solution_tiles_tiles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_solution_tiles_tiles_parent_id_idx" ON "_pages_v_blocks_solution_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_solution_tiles_tiles_locale_idx" ON "_pages_v_blocks_solution_tiles_tiles" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_solution_tiles_tiles_image_idx" ON "_pages_v_blocks_solution_tiles_tiles" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_solution_tiles_order_idx" ON "_pages_v_blocks_solution_tiles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_solution_tiles_parent_id_idx" ON "_pages_v_blocks_solution_tiles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_solution_tiles_path_idx" ON "_pages_v_blocks_solution_tiles" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_solution_tiles_locale_idx" ON "_pages_v_blocks_solution_tiles" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_rich_text_order_idx" ON "_pages_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_parent_id_idx" ON "_pages_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_path_idx" ON "_pages_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_rich_text_locale_idx" ON "_pages_v_blocks_rich_text" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_image_gallery_images_order_idx" ON "_pages_v_blocks_image_gallery_images" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_gallery_images_parent_id_idx" ON "_pages_v_blocks_image_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_gallery_images_locale_idx" ON "_pages_v_blocks_image_gallery_images" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_image_gallery_images_image_idx" ON "_pages_v_blocks_image_gallery_images" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_image_gallery_order_idx" ON "_pages_v_blocks_image_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_gallery_parent_id_idx" ON "_pages_v_blocks_image_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_gallery_path_idx" ON "_pages_v_blocks_image_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_gallery_locale_idx" ON "_pages_v_blocks_image_gallery" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_video_order_idx" ON "_pages_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_video_parent_id_idx" ON "_pages_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_path_idx" ON "_pages_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_locale_idx" ON "_pages_v_blocks_video" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_video_video_idx" ON "_pages_v_blocks_video" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_video_poster_idx" ON "_pages_v_blocks_video" USING btree ("poster_id");
  CREATE INDEX "_pages_v_blocks_services_grid_order_idx" ON "_pages_v_blocks_services_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_services_grid_parent_id_idx" ON "_pages_v_blocks_services_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_services_grid_path_idx" ON "_pages_v_blocks_services_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_services_grid_locale_idx" ON "_pages_v_blocks_services_grid" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_product_grid_order_idx" ON "_pages_v_blocks_product_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_product_grid_parent_id_idx" ON "_pages_v_blocks_product_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_product_grid_path_idx" ON "_pages_v_blocks_product_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_product_grid_locale_idx" ON "_pages_v_blocks_product_grid" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_product_grid_category_idx" ON "_pages_v_blocks_product_grid" USING btree ("category_id");
  CREATE INDEX "_pages_v_blocks_project_showcase_order_idx" ON "_pages_v_blocks_project_showcase" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_project_showcase_parent_id_idx" ON "_pages_v_blocks_project_showcase" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_project_showcase_path_idx" ON "_pages_v_blocks_project_showcase" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_project_showcase_locale_idx" ON "_pages_v_blocks_project_showcase" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_before_after_items_order_idx" ON "_pages_v_blocks_before_after_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_before_after_items_parent_id_idx" ON "_pages_v_blocks_before_after_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_before_after_items_locale_idx" ON "_pages_v_blocks_before_after_items" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_before_after_items_before_idx" ON "_pages_v_blocks_before_after_items" USING btree ("before_id");
  CREATE INDEX "_pages_v_blocks_before_after_items_after_idx" ON "_pages_v_blocks_before_after_items" USING btree ("after_id");
  CREATE INDEX "_pages_v_blocks_before_after_items_project_idx" ON "_pages_v_blocks_before_after_items" USING btree ("project_id");
  CREATE INDEX "_pages_v_blocks_before_after_order_idx" ON "_pages_v_blocks_before_after" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_before_after_parent_id_idx" ON "_pages_v_blocks_before_after" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_before_after_path_idx" ON "_pages_v_blocks_before_after" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_before_after_locale_idx" ON "_pages_v_blocks_before_after" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_testimonials_order_idx" ON "_pages_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_testimonials_parent_id_idx" ON "_pages_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonials_path_idx" ON "_pages_v_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_testimonials_locale_idx" ON "_pages_v_blocks_testimonials" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_locale_idx" ON "_pages_v_blocks_faq" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_statistics_stats_order_idx" ON "_pages_v_blocks_statistics_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_statistics_stats_parent_id_idx" ON "_pages_v_blocks_statistics_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_statistics_stats_locale_idx" ON "_pages_v_blocks_statistics_stats" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_statistics_order_idx" ON "_pages_v_blocks_statistics" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_statistics_parent_id_idx" ON "_pages_v_blocks_statistics" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_statistics_path_idx" ON "_pages_v_blocks_statistics" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_statistics_locale_idx" ON "_pages_v_blocks_statistics" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_cta_banner_order_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_banner_parent_id_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_path_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_banner_locale_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_cta_banner_image_idx" ON "_pages_v_blocks_cta_banner" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_process_timeline_steps_order_idx" ON "_pages_v_blocks_process_timeline_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_process_timeline_steps_parent_id_idx" ON "_pages_v_blocks_process_timeline_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_process_timeline_steps_locale_idx" ON "_pages_v_blocks_process_timeline_steps" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_process_timeline_order_idx" ON "_pages_v_blocks_process_timeline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_process_timeline_parent_id_idx" ON "_pages_v_blocks_process_timeline" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_process_timeline_path_idx" ON "_pages_v_blocks_process_timeline" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_process_timeline_locale_idx" ON "_pages_v_blocks_process_timeline" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_contact_form_order_idx" ON "_pages_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_form_parent_id_idx" ON "_pages_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_form_path_idx" ON "_pages_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_form_locale_idx" ON "_pages_v_blocks_contact_form" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_material_calculator_order_idx" ON "_pages_v_blocks_material_calculator" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_material_calculator_parent_id_idx" ON "_pages_v_blocks_material_calculator" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_material_calculator_path_idx" ON "_pages_v_blocks_material_calculator" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_material_calculator_locale_idx" ON "_pages_v_blocks_material_calculator" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_brand_logos_order_idx" ON "_pages_v_blocks_brand_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_brand_logos_parent_id_idx" ON "_pages_v_blocks_brand_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_brand_logos_path_idx" ON "_pages_v_blocks_brand_logos" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_brand_logos_locale_idx" ON "_pages_v_blocks_brand_logos" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_related_articles_order_idx" ON "_pages_v_blocks_related_articles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_related_articles_parent_id_idx" ON "_pages_v_blocks_related_articles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_related_articles_path_idx" ON "_pages_v_blocks_related_articles" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_related_articles_locale_idx" ON "_pages_v_blocks_related_articles" USING btree ("_locale");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_locale_idx" ON "_pages_v_rels" USING btree ("locale");
  CREATE INDEX "_pages_v_rels_services_id_idx" ON "_pages_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_pages_v_rels_products_id_idx" ON "_pages_v_rels" USING btree ("products_id","locale");
  CREATE INDEX "_pages_v_rels_projects_id_idx" ON "_pages_v_rels" USING btree ("projects_id","locale");
  CREATE INDEX "_pages_v_rels_testimonials_id_idx" ON "_pages_v_rels" USING btree ("testimonials_id","locale");
  CREATE INDEX "_pages_v_rels_faqs_id_idx" ON "_pages_v_rels" USING btree ("faqs_id","locale");
  CREATE INDEX "_pages_v_rels_brands_id_idx" ON "_pages_v_rels" USING btree ("brands_id","locale");
  CREATE INDEX "_pages_v_rels_posts_id_idx" ON "_pages_v_rels" USING btree ("posts_id","locale");
  CREATE INDEX "posts_hero_image_idx" ON "posts" USING btree ("hero_image_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_type_idx" ON "posts" USING btree ("type");
  CREATE INDEX "posts_published_at_idx" ON "posts" USING btree ("published_at");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_tags_id_idx" ON "posts_rels" USING btree ("tags_id");
  CREATE INDEX "posts_rels_products_id_idx" ON "posts_rels" USING btree ("products_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_hero_image_idx" ON "_posts_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_type_idx" ON "_posts_v" USING btree ("version_type");
  CREATE INDEX "_posts_v_version_version_published_at_idx" ON "_posts_v" USING btree ("version_published_at");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_tags_id_idx" ON "_posts_v_rels" USING btree ("tags_id");
  CREATE INDEX "_posts_v_rels_products_id_idx" ON "_posts_v_rels" USING btree ("products_id");
  CREATE INDEX "services_benefits_order_idx" ON "services_benefits" USING btree ("_order");
  CREATE INDEX "services_benefits_parent_id_idx" ON "services_benefits" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_benefits_locales_locale_parent_id_unique" ON "services_benefits_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_benefits_locales_parent_id_idx" ON "services_benefits_locales" USING btree ("_parent_id");
  CREATE INDEX "services_process_order_idx" ON "services_process" USING btree ("_order");
  CREATE INDEX "services_process_parent_id_idx" ON "services_process" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_process_locales_locale_parent_id_unique" ON "services_process_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_process_locales_parent_id_idx" ON "services_process_locales" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_hero_order_idx" ON "services_blocks_hero" USING btree ("_order");
  CREATE INDEX "services_blocks_hero_parent_id_idx" ON "services_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_hero_path_idx" ON "services_blocks_hero" USING btree ("_path");
  CREATE INDEX "services_blocks_hero_locale_idx" ON "services_blocks_hero" USING btree ("_locale");
  CREATE INDEX "services_blocks_hero_image_idx" ON "services_blocks_hero" USING btree ("image_id");
  CREATE INDEX "services_blocks_hero_mobile_image_idx" ON "services_blocks_hero" USING btree ("mobile_image_id");
  CREATE INDEX "services_blocks_hero_video_idx" ON "services_blocks_hero" USING btree ("video_id");
  CREATE INDEX "services_blocks_hero_mobile_video_idx" ON "services_blocks_hero" USING btree ("mobile_video_id");
  CREATE INDEX "services_blocks_trust_attributes_items_order_idx" ON "services_blocks_trust_attributes_items" USING btree ("_order");
  CREATE INDEX "services_blocks_trust_attributes_items_parent_id_idx" ON "services_blocks_trust_attributes_items" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_trust_attributes_items_locale_idx" ON "services_blocks_trust_attributes_items" USING btree ("_locale");
  CREATE INDEX "services_blocks_trust_attributes_order_idx" ON "services_blocks_trust_attributes" USING btree ("_order");
  CREATE INDEX "services_blocks_trust_attributes_parent_id_idx" ON "services_blocks_trust_attributes" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_trust_attributes_path_idx" ON "services_blocks_trust_attributes" USING btree ("_path");
  CREATE INDEX "services_blocks_trust_attributes_locale_idx" ON "services_blocks_trust_attributes" USING btree ("_locale");
  CREATE INDEX "services_blocks_solution_tiles_tiles_order_idx" ON "services_blocks_solution_tiles_tiles" USING btree ("_order");
  CREATE INDEX "services_blocks_solution_tiles_tiles_parent_id_idx" ON "services_blocks_solution_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_solution_tiles_tiles_locale_idx" ON "services_blocks_solution_tiles_tiles" USING btree ("_locale");
  CREATE INDEX "services_blocks_solution_tiles_tiles_image_idx" ON "services_blocks_solution_tiles_tiles" USING btree ("image_id");
  CREATE INDEX "services_blocks_solution_tiles_order_idx" ON "services_blocks_solution_tiles" USING btree ("_order");
  CREATE INDEX "services_blocks_solution_tiles_parent_id_idx" ON "services_blocks_solution_tiles" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_solution_tiles_path_idx" ON "services_blocks_solution_tiles" USING btree ("_path");
  CREATE INDEX "services_blocks_solution_tiles_locale_idx" ON "services_blocks_solution_tiles" USING btree ("_locale");
  CREATE INDEX "services_blocks_rich_text_order_idx" ON "services_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "services_blocks_rich_text_parent_id_idx" ON "services_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_rich_text_path_idx" ON "services_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "services_blocks_rich_text_locale_idx" ON "services_blocks_rich_text" USING btree ("_locale");
  CREATE INDEX "services_blocks_image_gallery_images_order_idx" ON "services_blocks_image_gallery_images" USING btree ("_order");
  CREATE INDEX "services_blocks_image_gallery_images_parent_id_idx" ON "services_blocks_image_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_image_gallery_images_locale_idx" ON "services_blocks_image_gallery_images" USING btree ("_locale");
  CREATE INDEX "services_blocks_image_gallery_images_image_idx" ON "services_blocks_image_gallery_images" USING btree ("image_id");
  CREATE INDEX "services_blocks_image_gallery_order_idx" ON "services_blocks_image_gallery" USING btree ("_order");
  CREATE INDEX "services_blocks_image_gallery_parent_id_idx" ON "services_blocks_image_gallery" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_image_gallery_path_idx" ON "services_blocks_image_gallery" USING btree ("_path");
  CREATE INDEX "services_blocks_image_gallery_locale_idx" ON "services_blocks_image_gallery" USING btree ("_locale");
  CREATE INDEX "services_blocks_video_order_idx" ON "services_blocks_video" USING btree ("_order");
  CREATE INDEX "services_blocks_video_parent_id_idx" ON "services_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_video_path_idx" ON "services_blocks_video" USING btree ("_path");
  CREATE INDEX "services_blocks_video_locale_idx" ON "services_blocks_video" USING btree ("_locale");
  CREATE INDEX "services_blocks_video_video_idx" ON "services_blocks_video" USING btree ("video_id");
  CREATE INDEX "services_blocks_video_poster_idx" ON "services_blocks_video" USING btree ("poster_id");
  CREATE INDEX "services_blocks_services_grid_order_idx" ON "services_blocks_services_grid" USING btree ("_order");
  CREATE INDEX "services_blocks_services_grid_parent_id_idx" ON "services_blocks_services_grid" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_services_grid_path_idx" ON "services_blocks_services_grid" USING btree ("_path");
  CREATE INDEX "services_blocks_services_grid_locale_idx" ON "services_blocks_services_grid" USING btree ("_locale");
  CREATE INDEX "services_blocks_product_grid_order_idx" ON "services_blocks_product_grid" USING btree ("_order");
  CREATE INDEX "services_blocks_product_grid_parent_id_idx" ON "services_blocks_product_grid" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_product_grid_path_idx" ON "services_blocks_product_grid" USING btree ("_path");
  CREATE INDEX "services_blocks_product_grid_locale_idx" ON "services_blocks_product_grid" USING btree ("_locale");
  CREATE INDEX "services_blocks_product_grid_category_idx" ON "services_blocks_product_grid" USING btree ("category_id");
  CREATE INDEX "services_blocks_project_showcase_order_idx" ON "services_blocks_project_showcase" USING btree ("_order");
  CREATE INDEX "services_blocks_project_showcase_parent_id_idx" ON "services_blocks_project_showcase" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_project_showcase_path_idx" ON "services_blocks_project_showcase" USING btree ("_path");
  CREATE INDEX "services_blocks_project_showcase_locale_idx" ON "services_blocks_project_showcase" USING btree ("_locale");
  CREATE INDEX "services_blocks_before_after_items_order_idx" ON "services_blocks_before_after_items" USING btree ("_order");
  CREATE INDEX "services_blocks_before_after_items_parent_id_idx" ON "services_blocks_before_after_items" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_before_after_items_locale_idx" ON "services_blocks_before_after_items" USING btree ("_locale");
  CREATE INDEX "services_blocks_before_after_items_before_idx" ON "services_blocks_before_after_items" USING btree ("before_id");
  CREATE INDEX "services_blocks_before_after_items_after_idx" ON "services_blocks_before_after_items" USING btree ("after_id");
  CREATE INDEX "services_blocks_before_after_items_project_idx" ON "services_blocks_before_after_items" USING btree ("project_id");
  CREATE INDEX "services_blocks_before_after_order_idx" ON "services_blocks_before_after" USING btree ("_order");
  CREATE INDEX "services_blocks_before_after_parent_id_idx" ON "services_blocks_before_after" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_before_after_path_idx" ON "services_blocks_before_after" USING btree ("_path");
  CREATE INDEX "services_blocks_before_after_locale_idx" ON "services_blocks_before_after" USING btree ("_locale");
  CREATE INDEX "services_blocks_testimonials_order_idx" ON "services_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "services_blocks_testimonials_parent_id_idx" ON "services_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_testimonials_path_idx" ON "services_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "services_blocks_testimonials_locale_idx" ON "services_blocks_testimonials" USING btree ("_locale");
  CREATE INDEX "services_blocks_faq_order_idx" ON "services_blocks_faq" USING btree ("_order");
  CREATE INDEX "services_blocks_faq_parent_id_idx" ON "services_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_faq_path_idx" ON "services_blocks_faq" USING btree ("_path");
  CREATE INDEX "services_blocks_faq_locale_idx" ON "services_blocks_faq" USING btree ("_locale");
  CREATE INDEX "services_blocks_statistics_stats_order_idx" ON "services_blocks_statistics_stats" USING btree ("_order");
  CREATE INDEX "services_blocks_statistics_stats_parent_id_idx" ON "services_blocks_statistics_stats" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_statistics_stats_locale_idx" ON "services_blocks_statistics_stats" USING btree ("_locale");
  CREATE INDEX "services_blocks_statistics_order_idx" ON "services_blocks_statistics" USING btree ("_order");
  CREATE INDEX "services_blocks_statistics_parent_id_idx" ON "services_blocks_statistics" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_statistics_path_idx" ON "services_blocks_statistics" USING btree ("_path");
  CREATE INDEX "services_blocks_statistics_locale_idx" ON "services_blocks_statistics" USING btree ("_locale");
  CREATE INDEX "services_blocks_cta_banner_order_idx" ON "services_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "services_blocks_cta_banner_parent_id_idx" ON "services_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_cta_banner_path_idx" ON "services_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "services_blocks_cta_banner_locale_idx" ON "services_blocks_cta_banner" USING btree ("_locale");
  CREATE INDEX "services_blocks_cta_banner_image_idx" ON "services_blocks_cta_banner" USING btree ("image_id");
  CREATE INDEX "services_blocks_process_timeline_steps_order_idx" ON "services_blocks_process_timeline_steps" USING btree ("_order");
  CREATE INDEX "services_blocks_process_timeline_steps_parent_id_idx" ON "services_blocks_process_timeline_steps" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_process_timeline_steps_locale_idx" ON "services_blocks_process_timeline_steps" USING btree ("_locale");
  CREATE INDEX "services_blocks_process_timeline_order_idx" ON "services_blocks_process_timeline" USING btree ("_order");
  CREATE INDEX "services_blocks_process_timeline_parent_id_idx" ON "services_blocks_process_timeline" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_process_timeline_path_idx" ON "services_blocks_process_timeline" USING btree ("_path");
  CREATE INDEX "services_blocks_process_timeline_locale_idx" ON "services_blocks_process_timeline" USING btree ("_locale");
  CREATE INDEX "services_blocks_contact_form_order_idx" ON "services_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "services_blocks_contact_form_parent_id_idx" ON "services_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_contact_form_path_idx" ON "services_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "services_blocks_contact_form_locale_idx" ON "services_blocks_contact_form" USING btree ("_locale");
  CREATE INDEX "services_blocks_material_calculator_order_idx" ON "services_blocks_material_calculator" USING btree ("_order");
  CREATE INDEX "services_blocks_material_calculator_parent_id_idx" ON "services_blocks_material_calculator" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_material_calculator_path_idx" ON "services_blocks_material_calculator" USING btree ("_path");
  CREATE INDEX "services_blocks_material_calculator_locale_idx" ON "services_blocks_material_calculator" USING btree ("_locale");
  CREATE INDEX "services_blocks_brand_logos_order_idx" ON "services_blocks_brand_logos" USING btree ("_order");
  CREATE INDEX "services_blocks_brand_logos_parent_id_idx" ON "services_blocks_brand_logos" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_brand_logos_path_idx" ON "services_blocks_brand_logos" USING btree ("_path");
  CREATE INDEX "services_blocks_brand_logos_locale_idx" ON "services_blocks_brand_logos" USING btree ("_locale");
  CREATE INDEX "services_blocks_related_articles_order_idx" ON "services_blocks_related_articles" USING btree ("_order");
  CREATE INDEX "services_blocks_related_articles_parent_id_idx" ON "services_blocks_related_articles" USING btree ("_parent_id");
  CREATE INDEX "services_blocks_related_articles_path_idx" ON "services_blocks_related_articles" USING btree ("_path");
  CREATE INDEX "services_blocks_related_articles_locale_idx" ON "services_blocks_related_articles" USING btree ("_locale");
  CREATE INDEX "services_hero_image_idx" ON "services" USING btree ("hero_image_id");
  CREATE INDEX "services_category_idx" ON "services" USING btree ("category_id");
  CREATE UNIQUE INDEX "services_slug_idx" ON "services" USING btree ("slug");
  CREATE INDEX "services_featured_idx" ON "services" USING btree ("featured");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services__status_idx" ON "services" USING btree ("_status");
  CREATE INDEX "services_meta_meta_image_idx" ON "services_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "services_locales_locale_parent_id_unique" ON "services_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_locales_parent_id_idx" ON "services_locales" USING btree ("_parent_id");
  CREATE INDEX "services_rels_order_idx" ON "services_rels" USING btree ("order");
  CREATE INDEX "services_rels_parent_idx" ON "services_rels" USING btree ("parent_id");
  CREATE INDEX "services_rels_path_idx" ON "services_rels" USING btree ("path");
  CREATE INDEX "services_rels_locale_idx" ON "services_rels" USING btree ("locale");
  CREATE INDEX "services_rels_products_id_idx" ON "services_rels" USING btree ("products_id","locale");
  CREATE INDEX "services_rels_projects_id_idx" ON "services_rels" USING btree ("projects_id","locale");
  CREATE INDEX "services_rels_faqs_id_idx" ON "services_rels" USING btree ("faqs_id","locale");
  CREATE INDEX "services_rels_services_id_idx" ON "services_rels" USING btree ("services_id","locale");
  CREATE INDEX "services_rels_testimonials_id_idx" ON "services_rels" USING btree ("testimonials_id","locale");
  CREATE INDEX "services_rels_brands_id_idx" ON "services_rels" USING btree ("brands_id","locale");
  CREATE INDEX "services_rels_posts_id_idx" ON "services_rels" USING btree ("posts_id","locale");
  CREATE INDEX "_services_v_version_benefits_order_idx" ON "_services_v_version_benefits" USING btree ("_order");
  CREATE INDEX "_services_v_version_benefits_parent_id_idx" ON "_services_v_version_benefits" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_services_v_version_benefits_locales_locale_parent_id_unique" ON "_services_v_version_benefits_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_version_benefits_locales_parent_id_idx" ON "_services_v_version_benefits_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_process_order_idx" ON "_services_v_version_process" USING btree ("_order");
  CREATE INDEX "_services_v_version_process_parent_id_idx" ON "_services_v_version_process" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_services_v_version_process_locales_locale_parent_id_unique" ON "_services_v_version_process_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_version_process_locales_parent_id_idx" ON "_services_v_version_process_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_hero_order_idx" ON "_services_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_hero_parent_id_idx" ON "_services_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_hero_path_idx" ON "_services_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_hero_locale_idx" ON "_services_v_blocks_hero" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_hero_image_idx" ON "_services_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_services_v_blocks_hero_mobile_image_idx" ON "_services_v_blocks_hero" USING btree ("mobile_image_id");
  CREATE INDEX "_services_v_blocks_hero_video_idx" ON "_services_v_blocks_hero" USING btree ("video_id");
  CREATE INDEX "_services_v_blocks_hero_mobile_video_idx" ON "_services_v_blocks_hero" USING btree ("mobile_video_id");
  CREATE INDEX "_services_v_blocks_trust_attributes_items_order_idx" ON "_services_v_blocks_trust_attributes_items" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_trust_attributes_items_parent_id_idx" ON "_services_v_blocks_trust_attributes_items" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_trust_attributes_items_locale_idx" ON "_services_v_blocks_trust_attributes_items" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_trust_attributes_order_idx" ON "_services_v_blocks_trust_attributes" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_trust_attributes_parent_id_idx" ON "_services_v_blocks_trust_attributes" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_trust_attributes_path_idx" ON "_services_v_blocks_trust_attributes" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_trust_attributes_locale_idx" ON "_services_v_blocks_trust_attributes" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_solution_tiles_tiles_order_idx" ON "_services_v_blocks_solution_tiles_tiles" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_solution_tiles_tiles_parent_id_idx" ON "_services_v_blocks_solution_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_solution_tiles_tiles_locale_idx" ON "_services_v_blocks_solution_tiles_tiles" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_solution_tiles_tiles_image_idx" ON "_services_v_blocks_solution_tiles_tiles" USING btree ("image_id");
  CREATE INDEX "_services_v_blocks_solution_tiles_order_idx" ON "_services_v_blocks_solution_tiles" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_solution_tiles_parent_id_idx" ON "_services_v_blocks_solution_tiles" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_solution_tiles_path_idx" ON "_services_v_blocks_solution_tiles" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_solution_tiles_locale_idx" ON "_services_v_blocks_solution_tiles" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_rich_text_order_idx" ON "_services_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_rich_text_parent_id_idx" ON "_services_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_rich_text_path_idx" ON "_services_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_rich_text_locale_idx" ON "_services_v_blocks_rich_text" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_image_gallery_images_order_idx" ON "_services_v_blocks_image_gallery_images" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_image_gallery_images_parent_id_idx" ON "_services_v_blocks_image_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_image_gallery_images_locale_idx" ON "_services_v_blocks_image_gallery_images" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_image_gallery_images_image_idx" ON "_services_v_blocks_image_gallery_images" USING btree ("image_id");
  CREATE INDEX "_services_v_blocks_image_gallery_order_idx" ON "_services_v_blocks_image_gallery" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_image_gallery_parent_id_idx" ON "_services_v_blocks_image_gallery" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_image_gallery_path_idx" ON "_services_v_blocks_image_gallery" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_image_gallery_locale_idx" ON "_services_v_blocks_image_gallery" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_video_order_idx" ON "_services_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_video_parent_id_idx" ON "_services_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_video_path_idx" ON "_services_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_video_locale_idx" ON "_services_v_blocks_video" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_video_video_idx" ON "_services_v_blocks_video" USING btree ("video_id");
  CREATE INDEX "_services_v_blocks_video_poster_idx" ON "_services_v_blocks_video" USING btree ("poster_id");
  CREATE INDEX "_services_v_blocks_services_grid_order_idx" ON "_services_v_blocks_services_grid" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_services_grid_parent_id_idx" ON "_services_v_blocks_services_grid" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_services_grid_path_idx" ON "_services_v_blocks_services_grid" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_services_grid_locale_idx" ON "_services_v_blocks_services_grid" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_product_grid_order_idx" ON "_services_v_blocks_product_grid" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_product_grid_parent_id_idx" ON "_services_v_blocks_product_grid" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_product_grid_path_idx" ON "_services_v_blocks_product_grid" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_product_grid_locale_idx" ON "_services_v_blocks_product_grid" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_product_grid_category_idx" ON "_services_v_blocks_product_grid" USING btree ("category_id");
  CREATE INDEX "_services_v_blocks_project_showcase_order_idx" ON "_services_v_blocks_project_showcase" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_project_showcase_parent_id_idx" ON "_services_v_blocks_project_showcase" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_project_showcase_path_idx" ON "_services_v_blocks_project_showcase" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_project_showcase_locale_idx" ON "_services_v_blocks_project_showcase" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_before_after_items_order_idx" ON "_services_v_blocks_before_after_items" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_before_after_items_parent_id_idx" ON "_services_v_blocks_before_after_items" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_before_after_items_locale_idx" ON "_services_v_blocks_before_after_items" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_before_after_items_before_idx" ON "_services_v_blocks_before_after_items" USING btree ("before_id");
  CREATE INDEX "_services_v_blocks_before_after_items_after_idx" ON "_services_v_blocks_before_after_items" USING btree ("after_id");
  CREATE INDEX "_services_v_blocks_before_after_items_project_idx" ON "_services_v_blocks_before_after_items" USING btree ("project_id");
  CREATE INDEX "_services_v_blocks_before_after_order_idx" ON "_services_v_blocks_before_after" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_before_after_parent_id_idx" ON "_services_v_blocks_before_after" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_before_after_path_idx" ON "_services_v_blocks_before_after" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_before_after_locale_idx" ON "_services_v_blocks_before_after" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_testimonials_order_idx" ON "_services_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_testimonials_parent_id_idx" ON "_services_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_testimonials_path_idx" ON "_services_v_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_testimonials_locale_idx" ON "_services_v_blocks_testimonials" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_faq_order_idx" ON "_services_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_faq_parent_id_idx" ON "_services_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_faq_path_idx" ON "_services_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_faq_locale_idx" ON "_services_v_blocks_faq" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_statistics_stats_order_idx" ON "_services_v_blocks_statistics_stats" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_statistics_stats_parent_id_idx" ON "_services_v_blocks_statistics_stats" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_statistics_stats_locale_idx" ON "_services_v_blocks_statistics_stats" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_statistics_order_idx" ON "_services_v_blocks_statistics" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_statistics_parent_id_idx" ON "_services_v_blocks_statistics" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_statistics_path_idx" ON "_services_v_blocks_statistics" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_statistics_locale_idx" ON "_services_v_blocks_statistics" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_cta_banner_order_idx" ON "_services_v_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_cta_banner_parent_id_idx" ON "_services_v_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_cta_banner_path_idx" ON "_services_v_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_cta_banner_locale_idx" ON "_services_v_blocks_cta_banner" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_cta_banner_image_idx" ON "_services_v_blocks_cta_banner" USING btree ("image_id");
  CREATE INDEX "_services_v_blocks_process_timeline_steps_order_idx" ON "_services_v_blocks_process_timeline_steps" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_process_timeline_steps_parent_id_idx" ON "_services_v_blocks_process_timeline_steps" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_process_timeline_steps_locale_idx" ON "_services_v_blocks_process_timeline_steps" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_process_timeline_order_idx" ON "_services_v_blocks_process_timeline" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_process_timeline_parent_id_idx" ON "_services_v_blocks_process_timeline" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_process_timeline_path_idx" ON "_services_v_blocks_process_timeline" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_process_timeline_locale_idx" ON "_services_v_blocks_process_timeline" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_contact_form_order_idx" ON "_services_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_contact_form_parent_id_idx" ON "_services_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_contact_form_path_idx" ON "_services_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_contact_form_locale_idx" ON "_services_v_blocks_contact_form" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_material_calculator_order_idx" ON "_services_v_blocks_material_calculator" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_material_calculator_parent_id_idx" ON "_services_v_blocks_material_calculator" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_material_calculator_path_idx" ON "_services_v_blocks_material_calculator" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_material_calculator_locale_idx" ON "_services_v_blocks_material_calculator" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_brand_logos_order_idx" ON "_services_v_blocks_brand_logos" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_brand_logos_parent_id_idx" ON "_services_v_blocks_brand_logos" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_brand_logos_path_idx" ON "_services_v_blocks_brand_logos" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_brand_logos_locale_idx" ON "_services_v_blocks_brand_logos" USING btree ("_locale");
  CREATE INDEX "_services_v_blocks_related_articles_order_idx" ON "_services_v_blocks_related_articles" USING btree ("_order");
  CREATE INDEX "_services_v_blocks_related_articles_parent_id_idx" ON "_services_v_blocks_related_articles" USING btree ("_parent_id");
  CREATE INDEX "_services_v_blocks_related_articles_path_idx" ON "_services_v_blocks_related_articles" USING btree ("_path");
  CREATE INDEX "_services_v_blocks_related_articles_locale_idx" ON "_services_v_blocks_related_articles" USING btree ("_locale");
  CREATE INDEX "_services_v_parent_idx" ON "_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_version_hero_image_idx" ON "_services_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_services_v_version_version_category_idx" ON "_services_v" USING btree ("version_category_id");
  CREATE INDEX "_services_v_version_version_slug_idx" ON "_services_v" USING btree ("version_slug");
  CREATE INDEX "_services_v_version_version_featured_idx" ON "_services_v" USING btree ("version_featured");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_version_version__status_idx" ON "_services_v" USING btree ("version__status");
  CREATE INDEX "_services_v_created_at_idx" ON "_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "_services_v" USING btree ("updated_at");
  CREATE INDEX "_services_v_snapshot_idx" ON "_services_v" USING btree ("snapshot");
  CREATE INDEX "_services_v_published_locale_idx" ON "_services_v" USING btree ("published_locale");
  CREATE INDEX "_services_v_latest_idx" ON "_services_v" USING btree ("latest");
  CREATE INDEX "_services_v_autosave_idx" ON "_services_v" USING btree ("autosave");
  CREATE INDEX "_services_v_version_meta_version_meta_image_idx" ON "_services_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_services_v_locales_locale_parent_id_unique" ON "_services_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_locales_parent_id_idx" ON "_services_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_rels_order_idx" ON "_services_v_rels" USING btree ("order");
  CREATE INDEX "_services_v_rels_parent_idx" ON "_services_v_rels" USING btree ("parent_id");
  CREATE INDEX "_services_v_rels_path_idx" ON "_services_v_rels" USING btree ("path");
  CREATE INDEX "_services_v_rels_locale_idx" ON "_services_v_rels" USING btree ("locale");
  CREATE INDEX "_services_v_rels_products_id_idx" ON "_services_v_rels" USING btree ("products_id","locale");
  CREATE INDEX "_services_v_rels_projects_id_idx" ON "_services_v_rels" USING btree ("projects_id","locale");
  CREATE INDEX "_services_v_rels_faqs_id_idx" ON "_services_v_rels" USING btree ("faqs_id","locale");
  CREATE INDEX "_services_v_rels_services_id_idx" ON "_services_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_services_v_rels_testimonials_id_idx" ON "_services_v_rels" USING btree ("testimonials_id","locale");
  CREATE INDEX "_services_v_rels_brands_id_idx" ON "_services_v_rels" USING btree ("brands_id","locale");
  CREATE INDEX "_services_v_rels_posts_id_idx" ON "_services_v_rels" USING btree ("posts_id","locale");
  CREATE INDEX "faqs_topic_idx" ON "faqs" USING btree ("topic");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE UNIQUE INDEX "faqs_locales_locale_parent_id_unique" ON "faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "faqs_locales_parent_id_idx" ON "faqs_locales" USING btree ("_parent_id");
  CREATE INDEX "faqs_rels_order_idx" ON "faqs_rels" USING btree ("order");
  CREATE INDEX "faqs_rels_parent_idx" ON "faqs_rels" USING btree ("parent_id");
  CREATE INDEX "faqs_rels_path_idx" ON "faqs_rels" USING btree ("path");
  CREATE INDEX "faqs_rels_services_id_idx" ON "faqs_rels" USING btree ("services_id");
  CREATE INDEX "testimonials_photo_idx" ON "testimonials" USING btree ("photo_id");
  CREATE INDEX "testimonials_project_idx" ON "testimonials" USING btree ("project_id");
  CREATE INDEX "testimonials_approved_idx" ON "testimonials" USING btree ("approved");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE UNIQUE INDEX "testimonials_locales_locale_parent_id_unique" ON "testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "testimonials_locales_parent_id_idx" ON "testimonials_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "tags_slug_idx" ON "tags" USING btree ("slug");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  CREATE UNIQUE INDEX "tags_locales_locale_parent_id_unique" ON "tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "tags_locales_parent_id_idx" ON "tags_locales" USING btree ("_parent_id");
  CREATE INDEX "products_application_areas_order_idx" ON "products_application_areas" USING btree ("order");
  CREATE INDEX "products_application_areas_parent_idx" ON "products_application_areas" USING btree ("parent_id");
  CREATE INDEX "products_application_areas_value_idx" ON "products_application_areas" USING btree ("value");
  CREATE INDEX "products_specifications_order_idx" ON "products_specifications" USING btree ("_order");
  CREATE INDEX "products_specifications_parent_id_idx" ON "products_specifications" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_specifications_locales_locale_parent_id_unique" ON "products_specifications_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "products_specifications_locales_parent_id_idx" ON "products_specifications_locales" USING btree ("_parent_id");
  CREATE INDEX "products_trade_prices_order_idx" ON "products_trade_prices" USING btree ("_order");
  CREATE INDEX "products_trade_prices_parent_id_idx" ON "products_trade_prices" USING btree ("_parent_id");
  CREATE INDEX "products_trade_prices_tier_idx" ON "products_trade_prices" USING btree ("tier_id");
  CREATE INDEX "products_material_idx" ON "products" USING btree ("material");
  CREATE INDEX "products_finish_idx" ON "products" USING btree ("finish");
  CREATE INDEX "products_colour_family_idx" ON "products" USING btree ("colour_family");
  CREATE INDEX "products_dimensions_dimensions_thickness_mm_idx" ON "products" USING btree ("dimensions_thickness_mm");
  CREATE INDEX "products_selling_mode_idx" ON "products" USING btree ("selling_mode");
  CREATE INDEX "products_price_minor_idx" ON "products" USING btree ("price_minor");
  CREATE UNIQUE INDEX "products_slug_idx" ON "products" USING btree ("slug");
  CREATE UNIQUE INDEX "products_sku_idx" ON "products" USING btree ("sku");
  CREATE INDEX "products_brand_idx" ON "products" USING btree ("brand_id");
  CREATE INDEX "products_featured_idx" ON "products" USING btree ("featured");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE INDEX "products__status_idx" ON "products" USING btree ("_status");
  CREATE INDEX "products_meta_meta_image_idx" ON "products_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "products_locales_locale_parent_id_unique" ON "products_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "products_locales_parent_id_idx" ON "products_locales" USING btree ("_parent_id");
  CREATE INDEX "products_numbers_order_parent_idx" ON "products_numbers" USING btree ("order","parent_id");
  CREATE INDEX "products_rels_order_idx" ON "products_rels" USING btree ("order");
  CREATE INDEX "products_rels_parent_idx" ON "products_rels" USING btree ("parent_id");
  CREATE INDEX "products_rels_path_idx" ON "products_rels" USING btree ("path");
  CREATE INDEX "products_rels_media_id_idx" ON "products_rels" USING btree ("media_id");
  CREATE INDEX "products_rels_products_id_idx" ON "products_rels" USING btree ("products_id");
  CREATE INDEX "products_rels_services_id_idx" ON "products_rels" USING btree ("services_id");
  CREATE INDEX "products_rels_projects_id_idx" ON "products_rels" USING btree ("projects_id");
  CREATE INDEX "products_rels_categories_id_idx" ON "products_rels" USING btree ("categories_id");
  CREATE INDEX "_products_v_version_application_areas_order_idx" ON "_products_v_version_application_areas" USING btree ("order");
  CREATE INDEX "_products_v_version_application_areas_parent_idx" ON "_products_v_version_application_areas" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_application_areas_value_idx" ON "_products_v_version_application_areas" USING btree ("value");
  CREATE INDEX "_products_v_version_specifications_order_idx" ON "_products_v_version_specifications" USING btree ("_order");
  CREATE INDEX "_products_v_version_specifications_parent_id_idx" ON "_products_v_version_specifications" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_products_v_version_specifications_locales_locale_parent_id_" ON "_products_v_version_specifications_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_products_v_version_specifications_locales_parent_id_idx" ON "_products_v_version_specifications_locales" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_trade_prices_order_idx" ON "_products_v_version_trade_prices" USING btree ("_order");
  CREATE INDEX "_products_v_version_trade_prices_parent_id_idx" ON "_products_v_version_trade_prices" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_trade_prices_tier_idx" ON "_products_v_version_trade_prices" USING btree ("tier_id");
  CREATE INDEX "_products_v_parent_idx" ON "_products_v" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_version_material_idx" ON "_products_v" USING btree ("version_material");
  CREATE INDEX "_products_v_version_version_finish_idx" ON "_products_v" USING btree ("version_finish");
  CREATE INDEX "_products_v_version_version_colour_family_idx" ON "_products_v" USING btree ("version_colour_family");
  CREATE INDEX "_products_v_version_dimensions_version_dimensions_thickn_idx" ON "_products_v" USING btree ("version_dimensions_thickness_mm");
  CREATE INDEX "_products_v_version_version_selling_mode_idx" ON "_products_v" USING btree ("version_selling_mode");
  CREATE INDEX "_products_v_version_version_price_minor_idx" ON "_products_v" USING btree ("version_price_minor");
  CREATE INDEX "_products_v_version_version_slug_idx" ON "_products_v" USING btree ("version_slug");
  CREATE INDEX "_products_v_version_version_sku_idx" ON "_products_v" USING btree ("version_sku");
  CREATE INDEX "_products_v_version_version_brand_idx" ON "_products_v" USING btree ("version_brand_id");
  CREATE INDEX "_products_v_version_version_featured_idx" ON "_products_v" USING btree ("version_featured");
  CREATE INDEX "_products_v_version_version_updated_at_idx" ON "_products_v" USING btree ("version_updated_at");
  CREATE INDEX "_products_v_version_version_created_at_idx" ON "_products_v" USING btree ("version_created_at");
  CREATE INDEX "_products_v_version_version__status_idx" ON "_products_v" USING btree ("version__status");
  CREATE INDEX "_products_v_created_at_idx" ON "_products_v" USING btree ("created_at");
  CREATE INDEX "_products_v_updated_at_idx" ON "_products_v" USING btree ("updated_at");
  CREATE INDEX "_products_v_snapshot_idx" ON "_products_v" USING btree ("snapshot");
  CREATE INDEX "_products_v_published_locale_idx" ON "_products_v" USING btree ("published_locale");
  CREATE INDEX "_products_v_latest_idx" ON "_products_v" USING btree ("latest");
  CREATE INDEX "_products_v_version_meta_version_meta_image_idx" ON "_products_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_products_v_locales_locale_parent_id_unique" ON "_products_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_products_v_locales_parent_id_idx" ON "_products_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_products_v_numbers_order_parent_idx" ON "_products_v_numbers" USING btree ("order","parent_id");
  CREATE INDEX "_products_v_rels_order_idx" ON "_products_v_rels" USING btree ("order");
  CREATE INDEX "_products_v_rels_parent_idx" ON "_products_v_rels" USING btree ("parent_id");
  CREATE INDEX "_products_v_rels_path_idx" ON "_products_v_rels" USING btree ("path");
  CREATE INDEX "_products_v_rels_media_id_idx" ON "_products_v_rels" USING btree ("media_id");
  CREATE INDEX "_products_v_rels_products_id_idx" ON "_products_v_rels" USING btree ("products_id");
  CREATE INDEX "_products_v_rels_services_id_idx" ON "_products_v_rels" USING btree ("services_id");
  CREATE INDEX "_products_v_rels_projects_id_idx" ON "_products_v_rels" USING btree ("projects_id");
  CREATE INDEX "_products_v_rels_categories_id_idx" ON "_products_v_rels" USING btree ("categories_id");
  CREATE INDEX "product_variants_options_order_idx" ON "product_variants_options" USING btree ("_order");
  CREATE INDEX "product_variants_options_parent_id_idx" ON "product_variants_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "product_variants_options_locales_locale_parent_id_unique" ON "product_variants_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "product_variants_options_locales_parent_id_idx" ON "product_variants_options_locales" USING btree ("_parent_id");
  CREATE INDEX "product_variants_product_idx" ON "product_variants" USING btree ("product_id");
  CREATE UNIQUE INDEX "product_variants_sku_idx" ON "product_variants" USING btree ("sku");
  CREATE INDEX "product_variants_swatch_image_idx" ON "product_variants" USING btree ("swatch_image_id");
  CREATE INDEX "product_variants_active_idx" ON "product_variants" USING btree ("active");
  CREATE INDEX "product_variants_updated_at_idx" ON "product_variants" USING btree ("updated_at");
  CREATE INDEX "product_variants_created_at_idx" ON "product_variants" USING btree ("created_at");
  CREATE UNIQUE INDEX "product_variants_locales_locale_parent_id_unique" ON "product_variants_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "product_variants_locales_parent_id_idx" ON "product_variants_locales" USING btree ("_parent_id");
  CREATE INDEX "product_variants_rels_order_idx" ON "product_variants_rels" USING btree ("order");
  CREATE INDEX "product_variants_rels_parent_idx" ON "product_variants_rels" USING btree ("parent_id");
  CREATE INDEX "product_variants_rels_path_idx" ON "product_variants_rels" USING btree ("path");
  CREATE INDEX "product_variants_rels_media_id_idx" ON "product_variants_rels" USING btree ("media_id");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_parent_idx" ON "categories" USING btree ("parent_id");
  CREATE INDEX "categories_image_idx" ON "categories" USING btree ("image_id");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "categories_meta_meta_image_idx" ON "categories_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "categories_locales_locale_parent_id_unique" ON "categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "categories_locales_parent_id_idx" ON "categories_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "brands_slug_idx" ON "brands" USING btree ("slug");
  CREATE INDEX "brands_logo_idx" ON "brands" USING btree ("logo_id");
  CREATE INDEX "brands_updated_at_idx" ON "brands" USING btree ("updated_at");
  CREATE INDEX "brands_created_at_idx" ON "brands" USING btree ("created_at");
  CREATE INDEX "inventory_movements_product_idx" ON "inventory_movements" USING btree ("product_id");
  CREATE INDEX "inventory_movements_variant_idx" ON "inventory_movements" USING btree ("variant_id");
  CREATE INDEX "inventory_movements_reason_idx" ON "inventory_movements" USING btree ("reason");
  CREATE INDEX "inventory_movements_order_idx" ON "inventory_movements" USING btree ("order_id");
  CREATE INDEX "inventory_movements_updated_at_idx" ON "inventory_movements" USING btree ("updated_at");
  CREATE INDEX "inventory_movements_created_at_idx" ON "inventory_movements" USING btree ("created_at");
  CREATE INDEX "inventory_reservations_order_idx" ON "inventory_reservations" USING btree ("order_id");
  CREATE INDEX "inventory_reservations_product_idx" ON "inventory_reservations" USING btree ("product_id");
  CREATE INDEX "inventory_reservations_variant_idx" ON "inventory_reservations" USING btree ("variant_id");
  CREATE INDEX "inventory_reservations_status_idx" ON "inventory_reservations" USING btree ("status");
  CREATE INDEX "inventory_reservations_expires_at_idx" ON "inventory_reservations" USING btree ("expires_at");
  CREATE INDEX "inventory_reservations_updated_at_idx" ON "inventory_reservations" USING btree ("updated_at");
  CREATE INDEX "inventory_reservations_created_at_idx" ON "inventory_reservations" USING btree ("created_at");
  CREATE INDEX "orders_status_history_order_idx" ON "orders_status_history" USING btree ("_order");
  CREATE INDEX "orders_status_history_parent_id_idx" ON "orders_status_history" USING btree ("_parent_id");
  CREATE INDEX "orders_status_idx" ON "orders" USING btree ("status");
  CREATE INDEX "orders_payment_status_idx" ON "orders" USING btree ("payment_status");
  CREATE INDEX "orders_fulfilment_status_idx" ON "orders" USING btree ("fulfilment_status");
  CREATE INDEX "orders_total_minor_idx" ON "orders" USING btree ("total_minor");
  CREATE INDEX "orders_customer_idx" ON "orders" USING btree ("customer_id");
  CREATE INDEX "orders_contact_contact_email_idx" ON "orders" USING btree ("contact_email");
  CREATE INDEX "orders_delivery_zone_idx" ON "orders" USING btree ("delivery_zone_id");
  CREATE INDEX "orders_payment_method_idx" ON "orders" USING btree ("payment_method");
  CREATE UNIQUE INDEX "orders_reference_idx" ON "orders" USING btree ("reference");
  CREATE INDEX "orders_updated_at_idx" ON "orders" USING btree ("updated_at");
  CREATE INDEX "orders_created_at_idx" ON "orders" USING btree ("created_at");
  CREATE INDEX "order_items_order_idx" ON "order_items" USING btree ("order_id");
  CREATE INDEX "order_items_customer_idx" ON "order_items" USING btree ("customer_id");
  CREATE INDEX "order_items_product_idx" ON "order_items" USING btree ("product_id");
  CREATE INDEX "order_items_variant_idx" ON "order_items" USING btree ("variant_id");
  CREATE INDEX "order_items_sku_idx" ON "order_items" USING btree ("sku");
  CREATE INDEX "order_items_updated_at_idx" ON "order_items" USING btree ("updated_at");
  CREATE INDEX "order_items_created_at_idx" ON "order_items" USING btree ("created_at");
  CREATE INDEX "payments_order_idx" ON "payments" USING btree ("order_id");
  CREATE INDEX "payments_status_idx" ON "payments" USING btree ("status");
  CREATE INDEX "payments_updated_at_idx" ON "payments" USING btree ("updated_at");
  CREATE INDEX "payments_created_at_idx" ON "payments" USING btree ("created_at");
  CREATE UNIQUE INDEX "provider_providerReference_idx" ON "payments" USING btree ("provider","provider_reference");
  CREATE INDEX "carts_items_order_idx" ON "carts_items" USING btree ("_order");
  CREATE INDEX "carts_items_parent_id_idx" ON "carts_items" USING btree ("_parent_id");
  CREATE INDEX "carts_items_product_idx" ON "carts_items" USING btree ("product_id");
  CREATE INDEX "carts_items_variant_idx" ON "carts_items" USING btree ("variant_id");
  CREATE UNIQUE INDEX "carts_customer_idx" ON "carts" USING btree ("customer_id");
  CREATE UNIQUE INDEX "carts_guest_token_hash_idx" ON "carts" USING btree ("guest_token_hash");
  CREATE INDEX "carts_last_active_at_idx" ON "carts" USING btree ("last_active_at");
  CREATE INDEX "carts_updated_at_idx" ON "carts" USING btree ("updated_at");
  CREATE INDEX "carts_created_at_idx" ON "carts" USING btree ("created_at");
  CREATE UNIQUE INDEX "discounts_code_idx" ON "discounts" USING btree ("code");
  CREATE INDEX "discounts_active_idx" ON "discounts" USING btree ("active");
  CREATE INDEX "discounts_updated_at_idx" ON "discounts" USING btree ("updated_at");
  CREATE INDEX "discounts_created_at_idx" ON "discounts" USING btree ("created_at");
  CREATE INDEX "discounts_rels_order_idx" ON "discounts_rels" USING btree ("order");
  CREATE INDEX "discounts_rels_parent_idx" ON "discounts_rels" USING btree ("parent_id");
  CREATE INDEX "discounts_rels_path_idx" ON "discounts_rels" USING btree ("path");
  CREATE INDEX "discounts_rels_categories_id_idx" ON "discounts_rels" USING btree ("categories_id");
  CREATE INDEX "delivery_zones_districts_order_idx" ON "delivery_zones_districts" USING btree ("order");
  CREATE INDEX "delivery_zones_districts_parent_idx" ON "delivery_zones_districts" USING btree ("parent_id");
  CREATE INDEX "delivery_zones_updated_at_idx" ON "delivery_zones" USING btree ("updated_at");
  CREATE INDEX "delivery_zones_created_at_idx" ON "delivery_zones" USING btree ("created_at");
  CREATE INDEX "pricing_tiers_category_discounts_order_idx" ON "pricing_tiers_category_discounts" USING btree ("_order");
  CREATE INDEX "pricing_tiers_category_discounts_parent_id_idx" ON "pricing_tiers_category_discounts" USING btree ("_parent_id");
  CREATE INDEX "pricing_tiers_category_discounts_category_idx" ON "pricing_tiers_category_discounts" USING btree ("category_id");
  CREATE UNIQUE INDEX "pricing_tiers_name_idx" ON "pricing_tiers" USING btree ("name");
  CREATE INDEX "pricing_tiers_updated_at_idx" ON "pricing_tiers" USING btree ("updated_at");
  CREATE INDEX "pricing_tiers_created_at_idx" ON "pricing_tiers" USING btree ("created_at");
  CREATE INDEX "quote_requests_items_order_idx" ON "quote_requests_items" USING btree ("_order");
  CREATE INDEX "quote_requests_items_parent_id_idx" ON "quote_requests_items" USING btree ("_parent_id");
  CREATE INDEX "quote_requests_items_product_idx" ON "quote_requests_items" USING btree ("product_id");
  CREATE INDEX "quote_requests_items_variant_idx" ON "quote_requests_items" USING btree ("variant_id");
  CREATE INDEX "quote_requests_district_idx" ON "quote_requests" USING btree ("district");
  CREATE UNIQUE INDEX "quote_requests_reference_idx" ON "quote_requests" USING btree ("reference");
  CREATE INDEX "quote_requests_status_idx" ON "quote_requests" USING btree ("status");
  CREATE INDEX "quote_requests_customer_idx" ON "quote_requests" USING btree ("customer_id");
  CREATE INDEX "quote_requests_assigned_to_idx" ON "quote_requests" USING btree ("assigned_to_id");
  CREATE INDEX "quote_requests_updated_at_idx" ON "quote_requests" USING btree ("updated_at");
  CREATE INDEX "quote_requests_created_at_idx" ON "quote_requests" USING btree ("created_at");
  CREATE INDEX "quote_requests_rels_order_idx" ON "quote_requests_rels" USING btree ("order");
  CREATE INDEX "quote_requests_rels_parent_idx" ON "quote_requests_rels" USING btree ("parent_id");
  CREATE INDEX "quote_requests_rels_path_idx" ON "quote_requests_rels" USING btree ("path");
  CREATE INDEX "quote_requests_rels_services_id_idx" ON "quote_requests_rels" USING btree ("services_id");
  CREATE INDEX "quote_requests_rels_private_documents_id_idx" ON "quote_requests_rels" USING btree ("private_documents_id");
  CREATE INDEX "quotations_items_order_idx" ON "quotations_items" USING btree ("_order");
  CREATE INDEX "quotations_items_parent_id_idx" ON "quotations_items" USING btree ("_parent_id");
  CREATE INDEX "quotations_items_product_idx" ON "quotations_items" USING btree ("product_id");
  CREATE INDEX "quotations_additional_charges_order_idx" ON "quotations_additional_charges" USING btree ("_order");
  CREATE INDEX "quotations_additional_charges_parent_id_idx" ON "quotations_additional_charges" USING btree ("_parent_id");
  CREATE INDEX "quotations_customer_responses_order_idx" ON "quotations_customer_responses" USING btree ("_order");
  CREATE INDEX "quotations_customer_responses_parent_id_idx" ON "quotations_customer_responses" USING btree ("_parent_id");
  CREATE INDEX "quotations_total_minor_idx" ON "quotations" USING btree ("total_minor");
  CREATE UNIQUE INDEX "quotations_reference_idx" ON "quotations" USING btree ("reference");
  CREATE INDEX "quotations_status_idx" ON "quotations" USING btree ("status");
  CREATE INDEX "quotations_customer_idx" ON "quotations" USING btree ("customer_id");
  CREATE INDEX "quotations_quote_request_idx" ON "quotations" USING btree ("quote_request_id");
  CREATE INDEX "quotations_site_inspection_idx" ON "quotations" USING btree ("site_inspection_id");
  CREATE INDEX "quotations_updated_at_idx" ON "quotations" USING btree ("updated_at");
  CREATE INDEX "quotations_created_at_idx" ON "quotations" USING btree ("created_at");
  CREATE INDEX "quotation_versions_quotation_idx" ON "quotation_versions" USING btree ("quotation_id");
  CREATE INDEX "quotation_versions_customer_idx" ON "quotation_versions" USING btree ("customer_id");
  CREATE INDEX "quotation_versions_updated_at_idx" ON "quotation_versions" USING btree ("updated_at");
  CREATE INDEX "quotation_versions_created_at_idx" ON "quotation_versions" USING btree ("created_at");
  CREATE INDEX "site_inspections_measurements_order_idx" ON "site_inspections_measurements" USING btree ("_order");
  CREATE INDEX "site_inspections_measurements_parent_id_idx" ON "site_inspections_measurements" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_inspections_reference_idx" ON "site_inspections" USING btree ("reference");
  CREATE INDEX "site_inspections_status_idx" ON "site_inspections" USING btree ("status");
  CREATE INDEX "site_inspections_customer_idx" ON "site_inspections" USING btree ("customer_id");
  CREATE INDEX "site_inspections_quote_request_idx" ON "site_inspections" USING btree ("quote_request_id");
  CREATE INDEX "site_inspections_updated_at_idx" ON "site_inspections" USING btree ("updated_at");
  CREATE INDEX "site_inspections_created_at_idx" ON "site_inspections" USING btree ("created_at");
  CREATE INDEX "site_inspections_rels_order_idx" ON "site_inspections_rels" USING btree ("order");
  CREATE INDEX "site_inspections_rels_parent_idx" ON "site_inspections_rels" USING btree ("parent_id");
  CREATE INDEX "site_inspections_rels_path_idx" ON "site_inspections_rels" USING btree ("path");
  CREATE INDEX "site_inspections_rels_services_id_idx" ON "site_inspections_rels" USING btree ("services_id");
  CREATE INDEX "site_inspections_rels_private_documents_id_idx" ON "site_inspections_rels" USING btree ("private_documents_id");
  CREATE INDEX "site_inspections_rels_users_id_idx" ON "site_inspections_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "inquiries_reference_idx" ON "inquiries" USING btree ("reference");
  CREATE INDEX "inquiries_type_idx" ON "inquiries" USING btree ("type");
  CREATE INDEX "inquiries_product_idx" ON "inquiries" USING btree ("product_id");
  CREATE INDEX "inquiries_variant_idx" ON "inquiries" USING btree ("variant_id");
  CREATE INDEX "inquiries_service_idx" ON "inquiries" USING btree ("service_id");
  CREATE INDEX "inquiries_customer_idx" ON "inquiries" USING btree ("customer_id");
  CREATE INDEX "inquiries_status_idx" ON "inquiries" USING btree ("status");
  CREATE INDEX "inquiries_assigned_to_idx" ON "inquiries" USING btree ("assigned_to_id");
  CREATE INDEX "inquiries_updated_at_idx" ON "inquiries" USING btree ("updated_at");
  CREATE INDEX "inquiries_created_at_idx" ON "inquiries" USING btree ("created_at");
  CREATE INDEX "contracts_payment_schedule_order_idx" ON "contracts_payment_schedule" USING btree ("_order");
  CREATE INDEX "contracts_payment_schedule_parent_id_idx" ON "contracts_payment_schedule" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contracts_reference_idx" ON "contracts" USING btree ("reference");
  CREATE INDEX "contracts_quotation_idx" ON "contracts" USING btree ("quotation_id");
  CREATE INDEX "contracts_quote_request_idx" ON "contracts" USING btree ("quote_request_id");
  CREATE INDEX "contracts_subcontract_opportunity_idx" ON "contracts" USING btree ("subcontract_opportunity_id");
  CREATE INDEX "contracts_customer_idx" ON "contracts" USING btree ("customer_id");
  CREATE INDEX "contracts_project_manager_idx" ON "contracts" USING btree ("project_manager_id");
  CREATE INDEX "contracts_status_idx" ON "contracts" USING btree ("status");
  CREATE INDEX "contracts_updated_at_idx" ON "contracts" USING btree ("updated_at");
  CREATE INDEX "contracts_created_at_idx" ON "contracts" USING btree ("created_at");
  CREATE INDEX "contracts_rels_order_idx" ON "contracts_rels" USING btree ("order");
  CREATE INDEX "contracts_rels_parent_idx" ON "contracts_rels" USING btree ("parent_id");
  CREATE INDEX "contracts_rels_path_idx" ON "contracts_rels" USING btree ("path");
  CREATE INDEX "contracts_rels_private_documents_id_idx" ON "contracts_rels" USING btree ("private_documents_id");
  CREATE INDEX "projects_gallery_order_idx" ON "projects_gallery" USING btree ("_order");
  CREATE INDEX "projects_gallery_parent_id_idx" ON "projects_gallery" USING btree ("_parent_id");
  CREATE INDEX "projects_gallery_image_idx" ON "projects_gallery" USING btree ("image_id");
  CREATE UNIQUE INDEX "projects_gallery_locales_locale_parent_id_unique" ON "projects_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_gallery_locales_parent_id_idx" ON "projects_gallery_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_before_after_order_idx" ON "projects_before_after" USING btree ("_order");
  CREATE INDEX "projects_before_after_parent_id_idx" ON "projects_before_after" USING btree ("_parent_id");
  CREATE INDEX "projects_before_after_before_idx" ON "projects_before_after" USING btree ("before_id");
  CREATE INDEX "projects_before_after_after_idx" ON "projects_before_after" USING btree ("after_id");
  CREATE UNIQUE INDEX "projects_before_after_locales_locale_parent_id_unique" ON "projects_before_after_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_before_after_locales_parent_id_idx" ON "projects_before_after_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_cover_image_idx" ON "projects" USING btree ("cover_image_id");
  CREATE INDEX "projects_location_location_district_idx" ON "projects" USING btree ("location_district");
  CREATE INDEX "projects_completed_at_idx" ON "projects" USING btree ("completed_at");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_featured_idx" ON "projects" USING btree ("featured");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "projects_meta_meta_image_idx" ON "projects_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "projects_locales_locale_parent_id_unique" ON "projects_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_locales_parent_id_idx" ON "projects_locales" USING btree ("_parent_id");
  CREATE INDEX "projects_rels_order_idx" ON "projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_media_id_idx" ON "projects_rels" USING btree ("media_id");
  CREATE INDEX "projects_rels_project_categories_id_idx" ON "projects_rels" USING btree ("project_categories_id");
  CREATE INDEX "projects_rels_services_id_idx" ON "projects_rels" USING btree ("services_id");
  CREATE INDEX "projects_rels_products_id_idx" ON "projects_rels" USING btree ("products_id");
  CREATE INDEX "_projects_v_version_gallery_order_idx" ON "_projects_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_projects_v_version_gallery_parent_id_idx" ON "_projects_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_gallery_image_idx" ON "_projects_v_version_gallery" USING btree ("image_id");
  CREATE UNIQUE INDEX "_projects_v_version_gallery_locales_locale_parent_id_unique" ON "_projects_v_version_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_version_gallery_locales_parent_id_idx" ON "_projects_v_version_gallery_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_before_after_order_idx" ON "_projects_v_version_before_after" USING btree ("_order");
  CREATE INDEX "_projects_v_version_before_after_parent_id_idx" ON "_projects_v_version_before_after" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_before_after_before_idx" ON "_projects_v_version_before_after" USING btree ("before_id");
  CREATE INDEX "_projects_v_version_before_after_after_idx" ON "_projects_v_version_before_after" USING btree ("after_id");
  CREATE UNIQUE INDEX "_projects_v_version_before_after_locales_locale_parent_id_un" ON "_projects_v_version_before_after_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_version_before_after_locales_parent_id_idx" ON "_projects_v_version_before_after_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_cover_image_idx" ON "_projects_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_projects_v_version_location_version_location_district_idx" ON "_projects_v" USING btree ("version_location_district");
  CREATE INDEX "_projects_v_version_version_completed_at_idx" ON "_projects_v" USING btree ("version_completed_at");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_version_featured_idx" ON "_projects_v" USING btree ("version_featured");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_snapshot_idx" ON "_projects_v" USING btree ("snapshot");
  CREATE INDEX "_projects_v_published_locale_idx" ON "_projects_v" USING btree ("published_locale");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE INDEX "_projects_v_autosave_idx" ON "_projects_v" USING btree ("autosave");
  CREATE INDEX "_projects_v_version_meta_version_meta_image_idx" ON "_projects_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_projects_v_locales_locale_parent_id_unique" ON "_projects_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_locales_parent_id_idx" ON "_projects_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_rels_order_idx" ON "_projects_v_rels" USING btree ("order");
  CREATE INDEX "_projects_v_rels_parent_idx" ON "_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_projects_v_rels_path_idx" ON "_projects_v_rels" USING btree ("path");
  CREATE INDEX "_projects_v_rels_media_id_idx" ON "_projects_v_rels" USING btree ("media_id");
  CREATE INDEX "_projects_v_rels_project_categories_id_idx" ON "_projects_v_rels" USING btree ("project_categories_id");
  CREATE INDEX "_projects_v_rels_services_id_idx" ON "_projects_v_rels" USING btree ("services_id");
  CREATE INDEX "_projects_v_rels_products_id_idx" ON "_projects_v_rels" USING btree ("products_id");
  CREATE UNIQUE INDEX "project_categories_slug_idx" ON "project_categories" USING btree ("slug");
  CREATE INDEX "project_categories_updated_at_idx" ON "project_categories" USING btree ("updated_at");
  CREATE INDEX "project_categories_created_at_idx" ON "project_categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "project_categories_locales_locale_parent_id_unique" ON "project_categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_categories_locales_parent_id_idx" ON "project_categories_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "trade_accounts_reference_idx" ON "trade_accounts" USING btree ("reference");
  CREATE UNIQUE INDEX "trade_accounts_customer_idx" ON "trade_accounts" USING btree ("customer_id");
  CREATE INDEX "trade_accounts_status_idx" ON "trade_accounts" USING btree ("status");
  CREATE INDEX "trade_accounts_pricing_tier_idx" ON "trade_accounts" USING btree ("pricing_tier_id");
  CREATE INDEX "trade_accounts_updated_at_idx" ON "trade_accounts" USING btree ("updated_at");
  CREATE INDEX "trade_accounts_created_at_idx" ON "trade_accounts" USING btree ("created_at");
  CREATE INDEX "trade_accounts_rels_order_idx" ON "trade_accounts_rels" USING btree ("order");
  CREATE INDEX "trade_accounts_rels_parent_idx" ON "trade_accounts_rels" USING btree ("parent_id");
  CREATE INDEX "trade_accounts_rels_path_idx" ON "trade_accounts_rels" USING btree ("path");
  CREATE INDEX "trade_accounts_rels_categories_id_idx" ON "trade_accounts_rels" USING btree ("categories_id");
  CREATE INDEX "trade_accounts_rels_private_documents_id_idx" ON "trade_accounts_rels" USING btree ("private_documents_id");
  CREATE INDEX "contractor_applications_service_areas_order_idx" ON "contractor_applications_service_areas" USING btree ("order");
  CREATE INDEX "contractor_applications_service_areas_parent_idx" ON "contractor_applications_service_areas" USING btree ("parent_id");
  CREATE INDEX "contractor_applications_specialisations_order_idx" ON "contractor_applications_specialisations" USING btree ("order");
  CREATE INDEX "contractor_applications_specialisations_parent_idx" ON "contractor_applications_specialisations" USING btree ("parent_id");
  CREATE UNIQUE INDEX "contractor_applications_reference_idx" ON "contractor_applications" USING btree ("reference");
  CREATE INDEX "contractor_applications_status_idx" ON "contractor_applications" USING btree ("status");
  CREATE INDEX "contractor_applications_contractor_idx" ON "contractor_applications" USING btree ("contractor_id");
  CREATE INDEX "contractor_applications_updated_at_idx" ON "contractor_applications" USING btree ("updated_at");
  CREATE INDEX "contractor_applications_created_at_idx" ON "contractor_applications" USING btree ("created_at");
  CREATE INDEX "contractor_applications_rels_order_idx" ON "contractor_applications_rels" USING btree ("order");
  CREATE INDEX "contractor_applications_rels_parent_idx" ON "contractor_applications_rels" USING btree ("parent_id");
  CREATE INDEX "contractor_applications_rels_path_idx" ON "contractor_applications_rels" USING btree ("path");
  CREATE INDEX "contractor_applications_rels_private_documents_id_idx" ON "contractor_applications_rels" USING btree ("private_documents_id");
  CREATE INDEX "contractors_service_areas_order_idx" ON "contractors_service_areas" USING btree ("order");
  CREATE INDEX "contractors_service_areas_parent_idx" ON "contractors_service_areas" USING btree ("parent_id");
  CREATE INDEX "contractors_specialisations_order_idx" ON "contractors_specialisations" USING btree ("order");
  CREATE INDEX "contractors_specialisations_parent_idx" ON "contractors_specialisations" USING btree ("parent_id");
  CREATE INDEX "contractors_application_idx" ON "contractors" USING btree ("application_id");
  CREATE INDEX "contractors_status_idx" ON "contractors" USING btree ("status");
  CREATE INDEX "contractors_updated_at_idx" ON "contractors" USING btree ("updated_at");
  CREATE INDEX "contractors_created_at_idx" ON "contractors" USING btree ("created_at");
  CREATE INDEX "project_assignments_contract_idx" ON "project_assignments" USING btree ("contract_id");
  CREATE INDEX "project_assignments_contractor_idx" ON "project_assignments" USING btree ("contractor_id");
  CREATE INDEX "project_assignments_status_idx" ON "project_assignments" USING btree ("status");
  CREATE INDEX "project_assignments_updated_at_idx" ON "project_assignments" USING btree ("updated_at");
  CREATE INDEX "project_assignments_created_at_idx" ON "project_assignments" USING btree ("created_at");
  CREATE UNIQUE INDEX "subcontract_opportunities_reference_idx" ON "subcontract_opportunities" USING btree ("reference");
  CREATE INDEX "subcontract_opportunities_district_idx" ON "subcontract_opportunities" USING btree ("district");
  CREATE INDEX "subcontract_opportunities_status_idx" ON "subcontract_opportunities" USING btree ("status");
  CREATE INDEX "subcontract_opportunities_updated_at_idx" ON "subcontract_opportunities" USING btree ("updated_at");
  CREATE INDEX "subcontract_opportunities_created_at_idx" ON "subcontract_opportunities" USING btree ("created_at");
  CREATE INDEX "subcontract_opportunities_rels_order_idx" ON "subcontract_opportunities_rels" USING btree ("order");
  CREATE INDEX "subcontract_opportunities_rels_parent_idx" ON "subcontract_opportunities_rels" USING btree ("parent_id");
  CREATE INDEX "subcontract_opportunities_rels_path_idx" ON "subcontract_opportunities_rels" USING btree ("path");
  CREATE INDEX "subcontract_opportunities_rels_services_id_idx" ON "subcontract_opportunities_rels" USING btree ("services_id");
  CREATE INDEX "subcontract_opportunities_rels_private_documents_id_idx" ON "subcontract_opportunities_rels" USING btree ("private_documents_id");
  CREATE INDEX "customers_roles_order_idx" ON "customers_roles" USING btree ("order");
  CREATE INDEX "customers_roles_parent_idx" ON "customers_roles" USING btree ("parent_id");
  CREATE INDEX "customers_addresses_order_idx" ON "customers_addresses" USING btree ("_order");
  CREATE INDEX "customers_addresses_parent_id_idx" ON "customers_addresses" USING btree ("_parent_id");
  CREATE INDEX "customers_sessions_order_idx" ON "customers_sessions" USING btree ("_order");
  CREATE INDEX "customers_sessions_parent_id_idx" ON "customers_sessions" USING btree ("_parent_id");
  CREATE INDEX "customers_trade_account_idx" ON "customers" USING btree ("trade_account_id");
  CREATE INDEX "customers_updated_at_idx" ON "customers" USING btree ("updated_at");
  CREATE INDEX "customers_created_at_idx" ON "customers" USING btree ("created_at");
  CREATE UNIQUE INDEX "customers_email_idx" ON "customers" USING btree ("email");
  CREATE INDEX "customers_rels_order_idx" ON "customers_rels" USING btree ("order");
  CREATE INDEX "customers_rels_parent_idx" ON "customers_rels" USING btree ("parent_id");
  CREATE INDEX "customers_rels_path_idx" ON "customers_rels" USING btree ("path");
  CREATE INDEX "customers_rels_products_id_idx" ON "customers_rels" USING btree ("products_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_tablet_sizes_tablet_filename_idx" ON "media" USING btree ("sizes_tablet_filename");
  CREATE INDEX "media_sizes_desktop_sizes_desktop_filename_idx" ON "media" USING btree ("sizes_desktop_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "private_documents_category_idx" ON "private_documents" USING btree ("category");
  CREATE INDEX "private_documents_owner_customer_idx" ON "private_documents" USING btree ("owner_customer_id");
  CREATE INDEX "private_documents_updated_at_idx" ON "private_documents" USING btree ("updated_at");
  CREATE INDEX "private_documents_created_at_idx" ON "private_documents" USING btree ("created_at");
  CREATE UNIQUE INDEX "private_documents_filename_idx" ON "private_documents" USING btree ("filename");
  CREATE INDEX "users_roles_order_idx" ON "users_roles" USING btree ("order");
  CREATE INDEX "users_roles_parent_idx" ON "users_roles" USING btree ("parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_contractor_idx" ON "users" USING btree ("contractor_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "notifications_to_idx" ON "notifications" USING btree ("to");
  CREATE INDEX "notifications_template_idx" ON "notifications" USING btree ("template");
  CREATE INDEX "notifications_status_idx" ON "notifications" USING btree ("status");
  CREATE INDEX "notifications_next_attempt_at_idx" ON "notifications" USING btree ("next_attempt_at");
  CREATE INDEX "notifications_updated_at_idx" ON "notifications" USING btree ("updated_at");
  CREATE INDEX "notifications_created_at_idx" ON "notifications" USING btree ("created_at");
  CREATE INDEX "audit_logs_action_idx" ON "audit_logs" USING btree ("action");
  CREATE INDEX "audit_logs_collection_slug_idx" ON "audit_logs" USING btree ("collection_slug");
  CREATE INDEX "audit_logs_document_id_idx" ON "audit_logs" USING btree ("document_id");
  CREATE INDEX "audit_logs_actor_email_idx" ON "audit_logs" USING btree ("actor_email");
  CREATE INDEX "audit_logs_updated_at_idx" ON "audit_logs" USING btree ("updated_at");
  CREATE INDEX "audit_logs_created_at_idx" ON "audit_logs" USING btree ("created_at");
  CREATE UNIQUE INDEX "rate_limits_key_idx" ON "rate_limits" USING btree ("key");
  CREATE INDEX "rate_limits_reset_at_idx" ON "rate_limits" USING btree ("reset_at");
  CREATE INDEX "rate_limits_updated_at_idx" ON "rate_limits" USING btree ("updated_at");
  CREATE INDEX "rate_limits_created_at_idx" ON "rate_limits" USING btree ("created_at");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_posts_id_idx" ON "redirects_rels" USING btree ("posts_id");
  CREATE INDEX "redirects_rels_services_id_idx" ON "redirects_rels" USING btree ("services_id");
  CREATE INDEX "redirects_rels_projects_id_idx" ON "redirects_rels" USING btree ("projects_id");
  CREATE INDEX "redirects_rels_products_id_idx" ON "redirects_rels" USING btree ("products_id");
  CREATE INDEX "search_slug_idx" ON "search" USING btree ("slug");
  CREATE INDEX "search_kind_idx" ON "search" USING btree ("kind");
  CREATE INDEX "search_updated_at_idx" ON "search" USING btree ("updated_at");
  CREATE INDEX "search_created_at_idx" ON "search" USING btree ("created_at");
  CREATE UNIQUE INDEX "search_locales_locale_parent_id_unique" ON "search_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "search_locales_parent_id_idx" ON "search_locales" USING btree ("_parent_id");
  CREATE INDEX "search_rels_order_idx" ON "search_rels" USING btree ("order");
  CREATE INDEX "search_rels_parent_idx" ON "search_rels" USING btree ("parent_id");
  CREATE INDEX "search_rels_path_idx" ON "search_rels" USING btree ("path");
  CREATE INDEX "search_rels_products_id_idx" ON "search_rels" USING btree ("products_id");
  CREATE INDEX "search_rels_services_id_idx" ON "search_rels" USING btree ("services_id");
  CREATE INDEX "search_rels_projects_id_idx" ON "search_rels" USING btree ("projects_id");
  CREATE INDEX "search_rels_posts_id_idx" ON "search_rels" USING btree ("posts_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_product_variants_id_idx" ON "payload_locked_documents_rels" USING btree ("product_variants_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_brands_id_idx" ON "payload_locked_documents_rels" USING btree ("brands_id");
  CREATE INDEX "payload_locked_documents_rels_inventory_movements_id_idx" ON "payload_locked_documents_rels" USING btree ("inventory_movements_id");
  CREATE INDEX "payload_locked_documents_rels_inventory_reservations_id_idx" ON "payload_locked_documents_rels" USING btree ("inventory_reservations_id");
  CREATE INDEX "payload_locked_documents_rels_orders_id_idx" ON "payload_locked_documents_rels" USING btree ("orders_id");
  CREATE INDEX "payload_locked_documents_rels_order_items_id_idx" ON "payload_locked_documents_rels" USING btree ("order_items_id");
  CREATE INDEX "payload_locked_documents_rels_payments_id_idx" ON "payload_locked_documents_rels" USING btree ("payments_id");
  CREATE INDEX "payload_locked_documents_rels_carts_id_idx" ON "payload_locked_documents_rels" USING btree ("carts_id");
  CREATE INDEX "payload_locked_documents_rels_discounts_id_idx" ON "payload_locked_documents_rels" USING btree ("discounts_id");
  CREATE INDEX "payload_locked_documents_rels_delivery_zones_id_idx" ON "payload_locked_documents_rels" USING btree ("delivery_zones_id");
  CREATE INDEX "payload_locked_documents_rels_pricing_tiers_id_idx" ON "payload_locked_documents_rels" USING btree ("pricing_tiers_id");
  CREATE INDEX "payload_locked_documents_rels_quote_requests_id_idx" ON "payload_locked_documents_rels" USING btree ("quote_requests_id");
  CREATE INDEX "payload_locked_documents_rels_quotations_id_idx" ON "payload_locked_documents_rels" USING btree ("quotations_id");
  CREATE INDEX "payload_locked_documents_rels_quotation_versions_id_idx" ON "payload_locked_documents_rels" USING btree ("quotation_versions_id");
  CREATE INDEX "payload_locked_documents_rels_site_inspections_id_idx" ON "payload_locked_documents_rels" USING btree ("site_inspections_id");
  CREATE INDEX "payload_locked_documents_rels_inquiries_id_idx" ON "payload_locked_documents_rels" USING btree ("inquiries_id");
  CREATE INDEX "payload_locked_documents_rels_contracts_id_idx" ON "payload_locked_documents_rels" USING btree ("contracts_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_project_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("project_categories_id");
  CREATE INDEX "payload_locked_documents_rels_trade_accounts_id_idx" ON "payload_locked_documents_rels" USING btree ("trade_accounts_id");
  CREATE INDEX "payload_locked_documents_rels_contractor_applications_id_idx" ON "payload_locked_documents_rels" USING btree ("contractor_applications_id");
  CREATE INDEX "payload_locked_documents_rels_contractors_id_idx" ON "payload_locked_documents_rels" USING btree ("contractors_id");
  CREATE INDEX "payload_locked_documents_rels_project_assignments_id_idx" ON "payload_locked_documents_rels" USING btree ("project_assignments_id");
  CREATE INDEX "payload_locked_documents_rels_subcontract_opportunities__idx" ON "payload_locked_documents_rels" USING btree ("subcontract_opportunities_id");
  CREATE INDEX "payload_locked_documents_rels_customers_id_idx" ON "payload_locked_documents_rels" USING btree ("customers_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_private_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("private_documents_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_notifications_id_idx" ON "payload_locked_documents_rels" USING btree ("notifications_id");
  CREATE INDEX "payload_locked_documents_rels_audit_logs_id_idx" ON "payload_locked_documents_rels" USING btree ("audit_logs_id");
  CREATE INDEX "payload_locked_documents_rels_rate_limits_id_idx" ON "payload_locked_documents_rels" USING btree ("rate_limits_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_search_id_idx" ON "payload_locked_documents_rels" USING btree ("search_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_customers_id_idx" ON "payload_preferences_rels" USING btree ("customers_id");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_settings_published_locales_order_idx" ON "site_settings_published_locales" USING btree ("order");
  CREATE INDEX "site_settings_published_locales_parent_idx" ON "site_settings_published_locales" USING btree ("parent_id");
  CREATE INDEX "site_settings_logo_idx" ON "site_settings" USING btree ("logo_id");
  CREATE INDEX "site_settings_logo_light_idx" ON "site_settings" USING btree ("logo_light_id");
  CREATE INDEX "site_settings_favicon_idx" ON "site_settings" USING btree ("favicon_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_locales_parent_id_idx" ON "site_settings_locales" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "header_nav_items_locales_locale_parent_id_unique" ON "header_nav_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_nav_items_locales_parent_id_idx" ON "header_nav_items_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "header_locales_locale_parent_id_unique" ON "header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_locales_parent_id_idx" ON "header_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_columns_links_locales_locale_parent_id_unique" ON "footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_columns_links_locales_parent_id_idx" ON "footer_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_columns_locales_locale_parent_id_unique" ON "footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_columns_locales_parent_id_idx" ON "footer_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_legal_links_order_idx" ON "footer_legal_links" USING btree ("_order");
  CREATE INDEX "footer_legal_links_parent_id_idx" ON "footer_legal_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_legal_links_locales_locale_parent_id_unique" ON "footer_legal_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_legal_links_locales_parent_id_idx" ON "footer_legal_links_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_locales_locale_parent_id_unique" ON "footer_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_locales_parent_id_idx" ON "footer_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_hero_order_idx" ON "homepage_blocks_hero" USING btree ("_order");
  CREATE INDEX "homepage_blocks_hero_parent_id_idx" ON "homepage_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_hero_path_idx" ON "homepage_blocks_hero" USING btree ("_path");
  CREATE INDEX "homepage_blocks_hero_locale_idx" ON "homepage_blocks_hero" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_hero_image_idx" ON "homepage_blocks_hero" USING btree ("image_id");
  CREATE INDEX "homepage_blocks_hero_mobile_image_idx" ON "homepage_blocks_hero" USING btree ("mobile_image_id");
  CREATE INDEX "homepage_blocks_hero_video_idx" ON "homepage_blocks_hero" USING btree ("video_id");
  CREATE INDEX "homepage_blocks_hero_mobile_video_idx" ON "homepage_blocks_hero" USING btree ("mobile_video_id");
  CREATE INDEX "homepage_blocks_trust_attributes_items_order_idx" ON "homepage_blocks_trust_attributes_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_trust_attributes_items_parent_id_idx" ON "homepage_blocks_trust_attributes_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_trust_attributes_items_locale_idx" ON "homepage_blocks_trust_attributes_items" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_trust_attributes_order_idx" ON "homepage_blocks_trust_attributes" USING btree ("_order");
  CREATE INDEX "homepage_blocks_trust_attributes_parent_id_idx" ON "homepage_blocks_trust_attributes" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_trust_attributes_path_idx" ON "homepage_blocks_trust_attributes" USING btree ("_path");
  CREATE INDEX "homepage_blocks_trust_attributes_locale_idx" ON "homepage_blocks_trust_attributes" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_solution_tiles_tiles_order_idx" ON "homepage_blocks_solution_tiles_tiles" USING btree ("_order");
  CREATE INDEX "homepage_blocks_solution_tiles_tiles_parent_id_idx" ON "homepage_blocks_solution_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_solution_tiles_tiles_locale_idx" ON "homepage_blocks_solution_tiles_tiles" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_solution_tiles_tiles_image_idx" ON "homepage_blocks_solution_tiles_tiles" USING btree ("image_id");
  CREATE INDEX "homepage_blocks_solution_tiles_order_idx" ON "homepage_blocks_solution_tiles" USING btree ("_order");
  CREATE INDEX "homepage_blocks_solution_tiles_parent_id_idx" ON "homepage_blocks_solution_tiles" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_solution_tiles_path_idx" ON "homepage_blocks_solution_tiles" USING btree ("_path");
  CREATE INDEX "homepage_blocks_solution_tiles_locale_idx" ON "homepage_blocks_solution_tiles" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_rich_text_order_idx" ON "homepage_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "homepage_blocks_rich_text_parent_id_idx" ON "homepage_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_rich_text_path_idx" ON "homepage_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "homepage_blocks_rich_text_locale_idx" ON "homepage_blocks_rich_text" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_image_gallery_images_order_idx" ON "homepage_blocks_image_gallery_images" USING btree ("_order");
  CREATE INDEX "homepage_blocks_image_gallery_images_parent_id_idx" ON "homepage_blocks_image_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_image_gallery_images_locale_idx" ON "homepage_blocks_image_gallery_images" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_image_gallery_images_image_idx" ON "homepage_blocks_image_gallery_images" USING btree ("image_id");
  CREATE INDEX "homepage_blocks_image_gallery_order_idx" ON "homepage_blocks_image_gallery" USING btree ("_order");
  CREATE INDEX "homepage_blocks_image_gallery_parent_id_idx" ON "homepage_blocks_image_gallery" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_image_gallery_path_idx" ON "homepage_blocks_image_gallery" USING btree ("_path");
  CREATE INDEX "homepage_blocks_image_gallery_locale_idx" ON "homepage_blocks_image_gallery" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_video_order_idx" ON "homepage_blocks_video" USING btree ("_order");
  CREATE INDEX "homepage_blocks_video_parent_id_idx" ON "homepage_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_video_path_idx" ON "homepage_blocks_video" USING btree ("_path");
  CREATE INDEX "homepage_blocks_video_locale_idx" ON "homepage_blocks_video" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_video_video_idx" ON "homepage_blocks_video" USING btree ("video_id");
  CREATE INDEX "homepage_blocks_video_poster_idx" ON "homepage_blocks_video" USING btree ("poster_id");
  CREATE INDEX "homepage_blocks_services_grid_order_idx" ON "homepage_blocks_services_grid" USING btree ("_order");
  CREATE INDEX "homepage_blocks_services_grid_parent_id_idx" ON "homepage_blocks_services_grid" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_services_grid_path_idx" ON "homepage_blocks_services_grid" USING btree ("_path");
  CREATE INDEX "homepage_blocks_services_grid_locale_idx" ON "homepage_blocks_services_grid" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_product_grid_order_idx" ON "homepage_blocks_product_grid" USING btree ("_order");
  CREATE INDEX "homepage_blocks_product_grid_parent_id_idx" ON "homepage_blocks_product_grid" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_product_grid_path_idx" ON "homepage_blocks_product_grid" USING btree ("_path");
  CREATE INDEX "homepage_blocks_product_grid_locale_idx" ON "homepage_blocks_product_grid" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_product_grid_category_idx" ON "homepage_blocks_product_grid" USING btree ("category_id");
  CREATE INDEX "homepage_blocks_project_showcase_order_idx" ON "homepage_blocks_project_showcase" USING btree ("_order");
  CREATE INDEX "homepage_blocks_project_showcase_parent_id_idx" ON "homepage_blocks_project_showcase" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_project_showcase_path_idx" ON "homepage_blocks_project_showcase" USING btree ("_path");
  CREATE INDEX "homepage_blocks_project_showcase_locale_idx" ON "homepage_blocks_project_showcase" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_before_after_items_order_idx" ON "homepage_blocks_before_after_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_before_after_items_parent_id_idx" ON "homepage_blocks_before_after_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_before_after_items_locale_idx" ON "homepage_blocks_before_after_items" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_before_after_items_before_idx" ON "homepage_blocks_before_after_items" USING btree ("before_id");
  CREATE INDEX "homepage_blocks_before_after_items_after_idx" ON "homepage_blocks_before_after_items" USING btree ("after_id");
  CREATE INDEX "homepage_blocks_before_after_items_project_idx" ON "homepage_blocks_before_after_items" USING btree ("project_id");
  CREATE INDEX "homepage_blocks_before_after_order_idx" ON "homepage_blocks_before_after" USING btree ("_order");
  CREATE INDEX "homepage_blocks_before_after_parent_id_idx" ON "homepage_blocks_before_after" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_before_after_path_idx" ON "homepage_blocks_before_after" USING btree ("_path");
  CREATE INDEX "homepage_blocks_before_after_locale_idx" ON "homepage_blocks_before_after" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_testimonials_order_idx" ON "homepage_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "homepage_blocks_testimonials_parent_id_idx" ON "homepage_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_testimonials_path_idx" ON "homepage_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "homepage_blocks_testimonials_locale_idx" ON "homepage_blocks_testimonials" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_faq_order_idx" ON "homepage_blocks_faq" USING btree ("_order");
  CREATE INDEX "homepage_blocks_faq_parent_id_idx" ON "homepage_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_faq_path_idx" ON "homepage_blocks_faq" USING btree ("_path");
  CREATE INDEX "homepage_blocks_faq_locale_idx" ON "homepage_blocks_faq" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_statistics_stats_order_idx" ON "homepage_blocks_statistics_stats" USING btree ("_order");
  CREATE INDEX "homepage_blocks_statistics_stats_parent_id_idx" ON "homepage_blocks_statistics_stats" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_statistics_stats_locale_idx" ON "homepage_blocks_statistics_stats" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_statistics_order_idx" ON "homepage_blocks_statistics" USING btree ("_order");
  CREATE INDEX "homepage_blocks_statistics_parent_id_idx" ON "homepage_blocks_statistics" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_statistics_path_idx" ON "homepage_blocks_statistics" USING btree ("_path");
  CREATE INDEX "homepage_blocks_statistics_locale_idx" ON "homepage_blocks_statistics" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_cta_banner_order_idx" ON "homepage_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "homepage_blocks_cta_banner_parent_id_idx" ON "homepage_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_cta_banner_path_idx" ON "homepage_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "homepage_blocks_cta_banner_locale_idx" ON "homepage_blocks_cta_banner" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_cta_banner_image_idx" ON "homepage_blocks_cta_banner" USING btree ("image_id");
  CREATE INDEX "homepage_blocks_process_timeline_steps_order_idx" ON "homepage_blocks_process_timeline_steps" USING btree ("_order");
  CREATE INDEX "homepage_blocks_process_timeline_steps_parent_id_idx" ON "homepage_blocks_process_timeline_steps" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_process_timeline_steps_locale_idx" ON "homepage_blocks_process_timeline_steps" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_process_timeline_order_idx" ON "homepage_blocks_process_timeline" USING btree ("_order");
  CREATE INDEX "homepage_blocks_process_timeline_parent_id_idx" ON "homepage_blocks_process_timeline" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_process_timeline_path_idx" ON "homepage_blocks_process_timeline" USING btree ("_path");
  CREATE INDEX "homepage_blocks_process_timeline_locale_idx" ON "homepage_blocks_process_timeline" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_contact_form_order_idx" ON "homepage_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "homepage_blocks_contact_form_parent_id_idx" ON "homepage_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_contact_form_path_idx" ON "homepage_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "homepage_blocks_contact_form_locale_idx" ON "homepage_blocks_contact_form" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_material_calculator_order_idx" ON "homepage_blocks_material_calculator" USING btree ("_order");
  CREATE INDEX "homepage_blocks_material_calculator_parent_id_idx" ON "homepage_blocks_material_calculator" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_material_calculator_path_idx" ON "homepage_blocks_material_calculator" USING btree ("_path");
  CREATE INDEX "homepage_blocks_material_calculator_locale_idx" ON "homepage_blocks_material_calculator" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_brand_logos_order_idx" ON "homepage_blocks_brand_logos" USING btree ("_order");
  CREATE INDEX "homepage_blocks_brand_logos_parent_id_idx" ON "homepage_blocks_brand_logos" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_brand_logos_path_idx" ON "homepage_blocks_brand_logos" USING btree ("_path");
  CREATE INDEX "homepage_blocks_brand_logos_locale_idx" ON "homepage_blocks_brand_logos" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_related_articles_order_idx" ON "homepage_blocks_related_articles" USING btree ("_order");
  CREATE INDEX "homepage_blocks_related_articles_parent_id_idx" ON "homepage_blocks_related_articles" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_related_articles_path_idx" ON "homepage_blocks_related_articles" USING btree ("_path");
  CREATE INDEX "homepage_blocks_related_articles_locale_idx" ON "homepage_blocks_related_articles" USING btree ("_locale");
  CREATE INDEX "homepage__status_idx" ON "homepage" USING btree ("_status");
  CREATE INDEX "homepage_meta_meta_image_idx" ON "homepage_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "homepage_locales_locale_parent_id_unique" ON "homepage_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_locales_parent_id_idx" ON "homepage_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_rels_order_idx" ON "homepage_rels" USING btree ("order");
  CREATE INDEX "homepage_rels_parent_idx" ON "homepage_rels" USING btree ("parent_id");
  CREATE INDEX "homepage_rels_path_idx" ON "homepage_rels" USING btree ("path");
  CREATE INDEX "homepage_rels_locale_idx" ON "homepage_rels" USING btree ("locale");
  CREATE INDEX "homepage_rels_services_id_idx" ON "homepage_rels" USING btree ("services_id","locale");
  CREATE INDEX "homepage_rels_products_id_idx" ON "homepage_rels" USING btree ("products_id","locale");
  CREATE INDEX "homepage_rels_projects_id_idx" ON "homepage_rels" USING btree ("projects_id","locale");
  CREATE INDEX "homepage_rels_testimonials_id_idx" ON "homepage_rels" USING btree ("testimonials_id","locale");
  CREATE INDEX "homepage_rels_faqs_id_idx" ON "homepage_rels" USING btree ("faqs_id","locale");
  CREATE INDEX "homepage_rels_brands_id_idx" ON "homepage_rels" USING btree ("brands_id","locale");
  CREATE INDEX "homepage_rels_posts_id_idx" ON "homepage_rels" USING btree ("posts_id","locale");
  CREATE INDEX "_homepage_v_blocks_hero_order_idx" ON "_homepage_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_hero_parent_id_idx" ON "_homepage_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_hero_path_idx" ON "_homepage_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_hero_locale_idx" ON "_homepage_v_blocks_hero" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_hero_image_idx" ON "_homepage_v_blocks_hero" USING btree ("image_id");
  CREATE INDEX "_homepage_v_blocks_hero_mobile_image_idx" ON "_homepage_v_blocks_hero" USING btree ("mobile_image_id");
  CREATE INDEX "_homepage_v_blocks_hero_video_idx" ON "_homepage_v_blocks_hero" USING btree ("video_id");
  CREATE INDEX "_homepage_v_blocks_hero_mobile_video_idx" ON "_homepage_v_blocks_hero" USING btree ("mobile_video_id");
  CREATE INDEX "_homepage_v_blocks_trust_attributes_items_order_idx" ON "_homepage_v_blocks_trust_attributes_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_trust_attributes_items_parent_id_idx" ON "_homepage_v_blocks_trust_attributes_items" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_trust_attributes_items_locale_idx" ON "_homepage_v_blocks_trust_attributes_items" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_trust_attributes_order_idx" ON "_homepage_v_blocks_trust_attributes" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_trust_attributes_parent_id_idx" ON "_homepage_v_blocks_trust_attributes" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_trust_attributes_path_idx" ON "_homepage_v_blocks_trust_attributes" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_trust_attributes_locale_idx" ON "_homepage_v_blocks_trust_attributes" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_solution_tiles_tiles_order_idx" ON "_homepage_v_blocks_solution_tiles_tiles" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_solution_tiles_tiles_parent_id_idx" ON "_homepage_v_blocks_solution_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_solution_tiles_tiles_locale_idx" ON "_homepage_v_blocks_solution_tiles_tiles" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_solution_tiles_tiles_image_idx" ON "_homepage_v_blocks_solution_tiles_tiles" USING btree ("image_id");
  CREATE INDEX "_homepage_v_blocks_solution_tiles_order_idx" ON "_homepage_v_blocks_solution_tiles" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_solution_tiles_parent_id_idx" ON "_homepage_v_blocks_solution_tiles" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_solution_tiles_path_idx" ON "_homepage_v_blocks_solution_tiles" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_solution_tiles_locale_idx" ON "_homepage_v_blocks_solution_tiles" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_rich_text_order_idx" ON "_homepage_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_rich_text_parent_id_idx" ON "_homepage_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_rich_text_path_idx" ON "_homepage_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_rich_text_locale_idx" ON "_homepage_v_blocks_rich_text" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_image_gallery_images_order_idx" ON "_homepage_v_blocks_image_gallery_images" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_image_gallery_images_parent_id_idx" ON "_homepage_v_blocks_image_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_image_gallery_images_locale_idx" ON "_homepage_v_blocks_image_gallery_images" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_image_gallery_images_image_idx" ON "_homepage_v_blocks_image_gallery_images" USING btree ("image_id");
  CREATE INDEX "_homepage_v_blocks_image_gallery_order_idx" ON "_homepage_v_blocks_image_gallery" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_image_gallery_parent_id_idx" ON "_homepage_v_blocks_image_gallery" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_image_gallery_path_idx" ON "_homepage_v_blocks_image_gallery" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_image_gallery_locale_idx" ON "_homepage_v_blocks_image_gallery" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_video_order_idx" ON "_homepage_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_video_parent_id_idx" ON "_homepage_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_video_path_idx" ON "_homepage_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_video_locale_idx" ON "_homepage_v_blocks_video" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_video_video_idx" ON "_homepage_v_blocks_video" USING btree ("video_id");
  CREATE INDEX "_homepage_v_blocks_video_poster_idx" ON "_homepage_v_blocks_video" USING btree ("poster_id");
  CREATE INDEX "_homepage_v_blocks_services_grid_order_idx" ON "_homepage_v_blocks_services_grid" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_services_grid_parent_id_idx" ON "_homepage_v_blocks_services_grid" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_services_grid_path_idx" ON "_homepage_v_blocks_services_grid" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_services_grid_locale_idx" ON "_homepage_v_blocks_services_grid" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_product_grid_order_idx" ON "_homepage_v_blocks_product_grid" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_product_grid_parent_id_idx" ON "_homepage_v_blocks_product_grid" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_product_grid_path_idx" ON "_homepage_v_blocks_product_grid" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_product_grid_locale_idx" ON "_homepage_v_blocks_product_grid" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_product_grid_category_idx" ON "_homepage_v_blocks_product_grid" USING btree ("category_id");
  CREATE INDEX "_homepage_v_blocks_project_showcase_order_idx" ON "_homepage_v_blocks_project_showcase" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_project_showcase_parent_id_idx" ON "_homepage_v_blocks_project_showcase" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_project_showcase_path_idx" ON "_homepage_v_blocks_project_showcase" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_project_showcase_locale_idx" ON "_homepage_v_blocks_project_showcase" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_before_after_items_order_idx" ON "_homepage_v_blocks_before_after_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_before_after_items_parent_id_idx" ON "_homepage_v_blocks_before_after_items" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_before_after_items_locale_idx" ON "_homepage_v_blocks_before_after_items" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_before_after_items_before_idx" ON "_homepage_v_blocks_before_after_items" USING btree ("before_id");
  CREATE INDEX "_homepage_v_blocks_before_after_items_after_idx" ON "_homepage_v_blocks_before_after_items" USING btree ("after_id");
  CREATE INDEX "_homepage_v_blocks_before_after_items_project_idx" ON "_homepage_v_blocks_before_after_items" USING btree ("project_id");
  CREATE INDEX "_homepage_v_blocks_before_after_order_idx" ON "_homepage_v_blocks_before_after" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_before_after_parent_id_idx" ON "_homepage_v_blocks_before_after" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_before_after_path_idx" ON "_homepage_v_blocks_before_after" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_before_after_locale_idx" ON "_homepage_v_blocks_before_after" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_testimonials_order_idx" ON "_homepage_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_testimonials_parent_id_idx" ON "_homepage_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_testimonials_path_idx" ON "_homepage_v_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_testimonials_locale_idx" ON "_homepage_v_blocks_testimonials" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_faq_order_idx" ON "_homepage_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_faq_parent_id_idx" ON "_homepage_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_faq_path_idx" ON "_homepage_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_faq_locale_idx" ON "_homepage_v_blocks_faq" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_statistics_stats_order_idx" ON "_homepage_v_blocks_statistics_stats" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_statistics_stats_parent_id_idx" ON "_homepage_v_blocks_statistics_stats" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_statistics_stats_locale_idx" ON "_homepage_v_blocks_statistics_stats" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_statistics_order_idx" ON "_homepage_v_blocks_statistics" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_statistics_parent_id_idx" ON "_homepage_v_blocks_statistics" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_statistics_path_idx" ON "_homepage_v_blocks_statistics" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_statistics_locale_idx" ON "_homepage_v_blocks_statistics" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_cta_banner_order_idx" ON "_homepage_v_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_cta_banner_parent_id_idx" ON "_homepage_v_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_cta_banner_path_idx" ON "_homepage_v_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_cta_banner_locale_idx" ON "_homepage_v_blocks_cta_banner" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_cta_banner_image_idx" ON "_homepage_v_blocks_cta_banner" USING btree ("image_id");
  CREATE INDEX "_homepage_v_blocks_process_timeline_steps_order_idx" ON "_homepage_v_blocks_process_timeline_steps" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_process_timeline_steps_parent_id_idx" ON "_homepage_v_blocks_process_timeline_steps" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_process_timeline_steps_locale_idx" ON "_homepage_v_blocks_process_timeline_steps" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_process_timeline_order_idx" ON "_homepage_v_blocks_process_timeline" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_process_timeline_parent_id_idx" ON "_homepage_v_blocks_process_timeline" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_process_timeline_path_idx" ON "_homepage_v_blocks_process_timeline" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_process_timeline_locale_idx" ON "_homepage_v_blocks_process_timeline" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_contact_form_order_idx" ON "_homepage_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_contact_form_parent_id_idx" ON "_homepage_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_contact_form_path_idx" ON "_homepage_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_contact_form_locale_idx" ON "_homepage_v_blocks_contact_form" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_material_calculator_order_idx" ON "_homepage_v_blocks_material_calculator" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_material_calculator_parent_id_idx" ON "_homepage_v_blocks_material_calculator" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_material_calculator_path_idx" ON "_homepage_v_blocks_material_calculator" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_material_calculator_locale_idx" ON "_homepage_v_blocks_material_calculator" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_brand_logos_order_idx" ON "_homepage_v_blocks_brand_logos" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_brand_logos_parent_id_idx" ON "_homepage_v_blocks_brand_logos" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_brand_logos_path_idx" ON "_homepage_v_blocks_brand_logos" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_brand_logos_locale_idx" ON "_homepage_v_blocks_brand_logos" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_related_articles_order_idx" ON "_homepage_v_blocks_related_articles" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_related_articles_parent_id_idx" ON "_homepage_v_blocks_related_articles" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_related_articles_path_idx" ON "_homepage_v_blocks_related_articles" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_related_articles_locale_idx" ON "_homepage_v_blocks_related_articles" USING btree ("_locale");
  CREATE INDEX "_homepage_v_version_version__status_idx" ON "_homepage_v" USING btree ("version__status");
  CREATE INDEX "_homepage_v_created_at_idx" ON "_homepage_v" USING btree ("created_at");
  CREATE INDEX "_homepage_v_updated_at_idx" ON "_homepage_v" USING btree ("updated_at");
  CREATE INDEX "_homepage_v_snapshot_idx" ON "_homepage_v" USING btree ("snapshot");
  CREATE INDEX "_homepage_v_published_locale_idx" ON "_homepage_v" USING btree ("published_locale");
  CREATE INDEX "_homepage_v_latest_idx" ON "_homepage_v" USING btree ("latest");
  CREATE INDEX "_homepage_v_version_meta_version_meta_image_idx" ON "_homepage_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_homepage_v_locales_locale_parent_id_unique" ON "_homepage_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_locales_parent_id_idx" ON "_homepage_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_rels_order_idx" ON "_homepage_v_rels" USING btree ("order");
  CREATE INDEX "_homepage_v_rels_parent_idx" ON "_homepage_v_rels" USING btree ("parent_id");
  CREATE INDEX "_homepage_v_rels_path_idx" ON "_homepage_v_rels" USING btree ("path");
  CREATE INDEX "_homepage_v_rels_locale_idx" ON "_homepage_v_rels" USING btree ("locale");
  CREATE INDEX "_homepage_v_rels_services_id_idx" ON "_homepage_v_rels" USING btree ("services_id","locale");
  CREATE INDEX "_homepage_v_rels_products_id_idx" ON "_homepage_v_rels" USING btree ("products_id","locale");
  CREATE INDEX "_homepage_v_rels_projects_id_idx" ON "_homepage_v_rels" USING btree ("projects_id","locale");
  CREATE INDEX "_homepage_v_rels_testimonials_id_idx" ON "_homepage_v_rels" USING btree ("testimonials_id","locale");
  CREATE INDEX "_homepage_v_rels_faqs_id_idx" ON "_homepage_v_rels" USING btree ("faqs_id","locale");
  CREATE INDEX "_homepage_v_rels_brands_id_idx" ON "_homepage_v_rels" USING btree ("brands_id","locale");
  CREATE INDEX "_homepage_v_rels_posts_id_idx" ON "_homepage_v_rels" USING btree ("posts_id","locale");
  CREATE INDEX "contact_settings_opening_hours_days_order_idx" ON "contact_settings_opening_hours_days" USING btree ("order");
  CREATE INDEX "contact_settings_opening_hours_days_parent_idx" ON "contact_settings_opening_hours_days" USING btree ("parent_id");
  CREATE INDEX "contact_settings_opening_hours_order_idx" ON "contact_settings_opening_hours" USING btree ("_order");
  CREATE INDEX "contact_settings_opening_hours_parent_id_idx" ON "contact_settings_opening_hours" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contact_settings_locales_locale_parent_id_unique" ON "contact_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contact_settings_locales_parent_id_idx" ON "contact_settings_locales" USING btree ("_parent_id");
  CREATE INDEX "social_links_links_order_idx" ON "social_links_links" USING btree ("_order");
  CREATE INDEX "social_links_links_parent_id_idx" ON "social_links_links" USING btree ("_parent_id");
  CREATE INDEX "seo_settings_default_image_idx" ON "seo_settings" USING btree ("default_image_id");
  CREATE UNIQUE INDEX "seo_settings_locales_locale_parent_id_unique" ON "seo_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "seo_settings_locales_parent_id_idx" ON "seo_settings_locales" USING btree ("_parent_id");
  CREATE INDEX "payment_settings_bank_accounts_order_idx" ON "payment_settings_bank_accounts" USING btree ("_order");
  CREATE INDEX "payment_settings_bank_accounts_parent_id_idx" ON "payment_settings_bank_accounts" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_trust_attributes_items" CASCADE;
  DROP TABLE "pages_blocks_trust_attributes" CASCADE;
  DROP TABLE "pages_blocks_solution_tiles_tiles" CASCADE;
  DROP TABLE "pages_blocks_solution_tiles" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages_blocks_image_gallery_images" CASCADE;
  DROP TABLE "pages_blocks_image_gallery" CASCADE;
  DROP TABLE "pages_blocks_video" CASCADE;
  DROP TABLE "pages_blocks_services_grid" CASCADE;
  DROP TABLE "pages_blocks_product_grid" CASCADE;
  DROP TABLE "pages_blocks_project_showcase" CASCADE;
  DROP TABLE "pages_blocks_before_after_items" CASCADE;
  DROP TABLE "pages_blocks_before_after" CASCADE;
  DROP TABLE "pages_blocks_testimonials" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_statistics_stats" CASCADE;
  DROP TABLE "pages_blocks_statistics" CASCADE;
  DROP TABLE "pages_blocks_cta_banner" CASCADE;
  DROP TABLE "pages_blocks_process_timeline_steps" CASCADE;
  DROP TABLE "pages_blocks_process_timeline" CASCADE;
  DROP TABLE "pages_blocks_contact_form" CASCADE;
  DROP TABLE "pages_blocks_material_calculator" CASCADE;
  DROP TABLE "pages_blocks_brand_logos" CASCADE;
  DROP TABLE "pages_blocks_related_articles" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_trust_attributes_items" CASCADE;
  DROP TABLE "_pages_v_blocks_trust_attributes" CASCADE;
  DROP TABLE "_pages_v_blocks_solution_tiles_tiles" CASCADE;
  DROP TABLE "_pages_v_blocks_solution_tiles" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text" CASCADE;
  DROP TABLE "_pages_v_blocks_image_gallery_images" CASCADE;
  DROP TABLE "_pages_v_blocks_image_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_video" CASCADE;
  DROP TABLE "_pages_v_blocks_services_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_product_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_project_showcase" CASCADE;
  DROP TABLE "_pages_v_blocks_before_after_items" CASCADE;
  DROP TABLE "_pages_v_blocks_before_after" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonials" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_statistics_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_statistics" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_banner" CASCADE;
  DROP TABLE "_pages_v_blocks_process_timeline_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_process_timeline" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_form" CASCADE;
  DROP TABLE "_pages_v_blocks_material_calculator" CASCADE;
  DROP TABLE "_pages_v_blocks_brand_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_related_articles" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "services_benefits" CASCADE;
  DROP TABLE "services_benefits_locales" CASCADE;
  DROP TABLE "services_process" CASCADE;
  DROP TABLE "services_process_locales" CASCADE;
  DROP TABLE "services_blocks_hero" CASCADE;
  DROP TABLE "services_blocks_trust_attributes_items" CASCADE;
  DROP TABLE "services_blocks_trust_attributes" CASCADE;
  DROP TABLE "services_blocks_solution_tiles_tiles" CASCADE;
  DROP TABLE "services_blocks_solution_tiles" CASCADE;
  DROP TABLE "services_blocks_rich_text" CASCADE;
  DROP TABLE "services_blocks_image_gallery_images" CASCADE;
  DROP TABLE "services_blocks_image_gallery" CASCADE;
  DROP TABLE "services_blocks_video" CASCADE;
  DROP TABLE "services_blocks_services_grid" CASCADE;
  DROP TABLE "services_blocks_product_grid" CASCADE;
  DROP TABLE "services_blocks_project_showcase" CASCADE;
  DROP TABLE "services_blocks_before_after_items" CASCADE;
  DROP TABLE "services_blocks_before_after" CASCADE;
  DROP TABLE "services_blocks_testimonials" CASCADE;
  DROP TABLE "services_blocks_faq" CASCADE;
  DROP TABLE "services_blocks_statistics_stats" CASCADE;
  DROP TABLE "services_blocks_statistics" CASCADE;
  DROP TABLE "services_blocks_cta_banner" CASCADE;
  DROP TABLE "services_blocks_process_timeline_steps" CASCADE;
  DROP TABLE "services_blocks_process_timeline" CASCADE;
  DROP TABLE "services_blocks_contact_form" CASCADE;
  DROP TABLE "services_blocks_material_calculator" CASCADE;
  DROP TABLE "services_blocks_brand_logos" CASCADE;
  DROP TABLE "services_blocks_related_articles" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_locales" CASCADE;
  DROP TABLE "services_rels" CASCADE;
  DROP TABLE "_services_v_version_benefits" CASCADE;
  DROP TABLE "_services_v_version_benefits_locales" CASCADE;
  DROP TABLE "_services_v_version_process" CASCADE;
  DROP TABLE "_services_v_version_process_locales" CASCADE;
  DROP TABLE "_services_v_blocks_hero" CASCADE;
  DROP TABLE "_services_v_blocks_trust_attributes_items" CASCADE;
  DROP TABLE "_services_v_blocks_trust_attributes" CASCADE;
  DROP TABLE "_services_v_blocks_solution_tiles_tiles" CASCADE;
  DROP TABLE "_services_v_blocks_solution_tiles" CASCADE;
  DROP TABLE "_services_v_blocks_rich_text" CASCADE;
  DROP TABLE "_services_v_blocks_image_gallery_images" CASCADE;
  DROP TABLE "_services_v_blocks_image_gallery" CASCADE;
  DROP TABLE "_services_v_blocks_video" CASCADE;
  DROP TABLE "_services_v_blocks_services_grid" CASCADE;
  DROP TABLE "_services_v_blocks_product_grid" CASCADE;
  DROP TABLE "_services_v_blocks_project_showcase" CASCADE;
  DROP TABLE "_services_v_blocks_before_after_items" CASCADE;
  DROP TABLE "_services_v_blocks_before_after" CASCADE;
  DROP TABLE "_services_v_blocks_testimonials" CASCADE;
  DROP TABLE "_services_v_blocks_faq" CASCADE;
  DROP TABLE "_services_v_blocks_statistics_stats" CASCADE;
  DROP TABLE "_services_v_blocks_statistics" CASCADE;
  DROP TABLE "_services_v_blocks_cta_banner" CASCADE;
  DROP TABLE "_services_v_blocks_process_timeline_steps" CASCADE;
  DROP TABLE "_services_v_blocks_process_timeline" CASCADE;
  DROP TABLE "_services_v_blocks_contact_form" CASCADE;
  DROP TABLE "_services_v_blocks_material_calculator" CASCADE;
  DROP TABLE "_services_v_blocks_brand_logos" CASCADE;
  DROP TABLE "_services_v_blocks_related_articles" CASCADE;
  DROP TABLE "_services_v" CASCADE;
  DROP TABLE "_services_v_locales" CASCADE;
  DROP TABLE "_services_v_rels" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "faqs_locales" CASCADE;
  DROP TABLE "faqs_rels" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "testimonials_locales" CASCADE;
  DROP TABLE "tags" CASCADE;
  DROP TABLE "tags_locales" CASCADE;
  DROP TABLE "products_application_areas" CASCADE;
  DROP TABLE "products_specifications" CASCADE;
  DROP TABLE "products_specifications_locales" CASCADE;
  DROP TABLE "products_trade_prices" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "products_locales" CASCADE;
  DROP TABLE "products_numbers" CASCADE;
  DROP TABLE "products_rels" CASCADE;
  DROP TABLE "_products_v_version_application_areas" CASCADE;
  DROP TABLE "_products_v_version_specifications" CASCADE;
  DROP TABLE "_products_v_version_specifications_locales" CASCADE;
  DROP TABLE "_products_v_version_trade_prices" CASCADE;
  DROP TABLE "_products_v" CASCADE;
  DROP TABLE "_products_v_locales" CASCADE;
  DROP TABLE "_products_v_numbers" CASCADE;
  DROP TABLE "_products_v_rels" CASCADE;
  DROP TABLE "product_variants_options" CASCADE;
  DROP TABLE "product_variants_options_locales" CASCADE;
  DROP TABLE "product_variants" CASCADE;
  DROP TABLE "product_variants_locales" CASCADE;
  DROP TABLE "product_variants_rels" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "categories_locales" CASCADE;
  DROP TABLE "brands" CASCADE;
  DROP TABLE "inventory_movements" CASCADE;
  DROP TABLE "inventory_reservations" CASCADE;
  DROP TABLE "orders_status_history" CASCADE;
  DROP TABLE "orders" CASCADE;
  DROP TABLE "order_items" CASCADE;
  DROP TABLE "payments" CASCADE;
  DROP TABLE "carts_items" CASCADE;
  DROP TABLE "carts" CASCADE;
  DROP TABLE "discounts" CASCADE;
  DROP TABLE "discounts_rels" CASCADE;
  DROP TABLE "delivery_zones_districts" CASCADE;
  DROP TABLE "delivery_zones" CASCADE;
  DROP TABLE "pricing_tiers_category_discounts" CASCADE;
  DROP TABLE "pricing_tiers" CASCADE;
  DROP TABLE "quote_requests_items" CASCADE;
  DROP TABLE "quote_requests" CASCADE;
  DROP TABLE "quote_requests_rels" CASCADE;
  DROP TABLE "quotations_items" CASCADE;
  DROP TABLE "quotations_additional_charges" CASCADE;
  DROP TABLE "quotations_customer_responses" CASCADE;
  DROP TABLE "quotations" CASCADE;
  DROP TABLE "quotation_versions" CASCADE;
  DROP TABLE "site_inspections_measurements" CASCADE;
  DROP TABLE "site_inspections" CASCADE;
  DROP TABLE "site_inspections_rels" CASCADE;
  DROP TABLE "inquiries" CASCADE;
  DROP TABLE "contracts_payment_schedule" CASCADE;
  DROP TABLE "contracts" CASCADE;
  DROP TABLE "contracts_rels" CASCADE;
  DROP TABLE "projects_gallery" CASCADE;
  DROP TABLE "projects_gallery_locales" CASCADE;
  DROP TABLE "projects_before_after" CASCADE;
  DROP TABLE "projects_before_after_locales" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "projects_locales" CASCADE;
  DROP TABLE "projects_rels" CASCADE;
  DROP TABLE "_projects_v_version_gallery" CASCADE;
  DROP TABLE "_projects_v_version_gallery_locales" CASCADE;
  DROP TABLE "_projects_v_version_before_after" CASCADE;
  DROP TABLE "_projects_v_version_before_after_locales" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "_projects_v_locales" CASCADE;
  DROP TABLE "_projects_v_rels" CASCADE;
  DROP TABLE "project_categories" CASCADE;
  DROP TABLE "project_categories_locales" CASCADE;
  DROP TABLE "trade_accounts" CASCADE;
  DROP TABLE "trade_accounts_rels" CASCADE;
  DROP TABLE "contractor_applications_service_areas" CASCADE;
  DROP TABLE "contractor_applications_specialisations" CASCADE;
  DROP TABLE "contractor_applications" CASCADE;
  DROP TABLE "contractor_applications_rels" CASCADE;
  DROP TABLE "contractors_service_areas" CASCADE;
  DROP TABLE "contractors_specialisations" CASCADE;
  DROP TABLE "contractors" CASCADE;
  DROP TABLE "project_assignments" CASCADE;
  DROP TABLE "subcontract_opportunities" CASCADE;
  DROP TABLE "subcontract_opportunities_rels" CASCADE;
  DROP TABLE "customers_roles" CASCADE;
  DROP TABLE "customers_addresses" CASCADE;
  DROP TABLE "customers_sessions" CASCADE;
  DROP TABLE "customers" CASCADE;
  DROP TABLE "customers_rels" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "private_documents" CASCADE;
  DROP TABLE "users_roles" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "notifications" CASCADE;
  DROP TABLE "audit_logs" CASCADE;
  DROP TABLE "rate_limits" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "search" CASCADE;
  DROP TABLE "search_locales" CASCADE;
  DROP TABLE "search_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings_published_locales" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  DROP TABLE "header_nav_items_locales" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_locales" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns_links_locales" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer_columns_locales" CASCADE;
  DROP TABLE "footer_legal_links" CASCADE;
  DROP TABLE "footer_legal_links_locales" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_locales" CASCADE;
  DROP TABLE "homepage_blocks_hero" CASCADE;
  DROP TABLE "homepage_blocks_trust_attributes_items" CASCADE;
  DROP TABLE "homepage_blocks_trust_attributes" CASCADE;
  DROP TABLE "homepage_blocks_solution_tiles_tiles" CASCADE;
  DROP TABLE "homepage_blocks_solution_tiles" CASCADE;
  DROP TABLE "homepage_blocks_rich_text" CASCADE;
  DROP TABLE "homepage_blocks_image_gallery_images" CASCADE;
  DROP TABLE "homepage_blocks_image_gallery" CASCADE;
  DROP TABLE "homepage_blocks_video" CASCADE;
  DROP TABLE "homepage_blocks_services_grid" CASCADE;
  DROP TABLE "homepage_blocks_product_grid" CASCADE;
  DROP TABLE "homepage_blocks_project_showcase" CASCADE;
  DROP TABLE "homepage_blocks_before_after_items" CASCADE;
  DROP TABLE "homepage_blocks_before_after" CASCADE;
  DROP TABLE "homepage_blocks_testimonials" CASCADE;
  DROP TABLE "homepage_blocks_faq" CASCADE;
  DROP TABLE "homepage_blocks_statistics_stats" CASCADE;
  DROP TABLE "homepage_blocks_statistics" CASCADE;
  DROP TABLE "homepage_blocks_cta_banner" CASCADE;
  DROP TABLE "homepage_blocks_process_timeline_steps" CASCADE;
  DROP TABLE "homepage_blocks_process_timeline" CASCADE;
  DROP TABLE "homepage_blocks_contact_form" CASCADE;
  DROP TABLE "homepage_blocks_material_calculator" CASCADE;
  DROP TABLE "homepage_blocks_brand_logos" CASCADE;
  DROP TABLE "homepage_blocks_related_articles" CASCADE;
  DROP TABLE "homepage" CASCADE;
  DROP TABLE "homepage_locales" CASCADE;
  DROP TABLE "homepage_rels" CASCADE;
  DROP TABLE "_homepage_v_blocks_hero" CASCADE;
  DROP TABLE "_homepage_v_blocks_trust_attributes_items" CASCADE;
  DROP TABLE "_homepage_v_blocks_trust_attributes" CASCADE;
  DROP TABLE "_homepage_v_blocks_solution_tiles_tiles" CASCADE;
  DROP TABLE "_homepage_v_blocks_solution_tiles" CASCADE;
  DROP TABLE "_homepage_v_blocks_rich_text" CASCADE;
  DROP TABLE "_homepage_v_blocks_image_gallery_images" CASCADE;
  DROP TABLE "_homepage_v_blocks_image_gallery" CASCADE;
  DROP TABLE "_homepage_v_blocks_video" CASCADE;
  DROP TABLE "_homepage_v_blocks_services_grid" CASCADE;
  DROP TABLE "_homepage_v_blocks_product_grid" CASCADE;
  DROP TABLE "_homepage_v_blocks_project_showcase" CASCADE;
  DROP TABLE "_homepage_v_blocks_before_after_items" CASCADE;
  DROP TABLE "_homepage_v_blocks_before_after" CASCADE;
  DROP TABLE "_homepage_v_blocks_testimonials" CASCADE;
  DROP TABLE "_homepage_v_blocks_faq" CASCADE;
  DROP TABLE "_homepage_v_blocks_statistics_stats" CASCADE;
  DROP TABLE "_homepage_v_blocks_statistics" CASCADE;
  DROP TABLE "_homepage_v_blocks_cta_banner" CASCADE;
  DROP TABLE "_homepage_v_blocks_process_timeline_steps" CASCADE;
  DROP TABLE "_homepage_v_blocks_process_timeline" CASCADE;
  DROP TABLE "_homepage_v_blocks_contact_form" CASCADE;
  DROP TABLE "_homepage_v_blocks_material_calculator" CASCADE;
  DROP TABLE "_homepage_v_blocks_brand_logos" CASCADE;
  DROP TABLE "_homepage_v_blocks_related_articles" CASCADE;
  DROP TABLE "_homepage_v" CASCADE;
  DROP TABLE "_homepage_v_locales" CASCADE;
  DROP TABLE "_homepage_v_rels" CASCADE;
  DROP TABLE "contact_settings_opening_hours_days" CASCADE;
  DROP TABLE "contact_settings_opening_hours" CASCADE;
  DROP TABLE "contact_settings" CASCADE;
  DROP TABLE "contact_settings_locales" CASCADE;
  DROP TABLE "social_links_links" CASCADE;
  DROP TABLE "social_links" CASCADE;
  DROP TABLE "theme_settings" CASCADE;
  DROP TABLE "seo_settings" CASCADE;
  DROP TABLE "seo_settings_locales" CASCADE;
  DROP TABLE "business_settings" CASCADE;
  DROP TABLE "payment_settings_bank_accounts" CASCADE;
  DROP TABLE "payment_settings" CASCADE;
  DROP TABLE "delivery_settings" CASCADE;
  DROP TABLE "notification_settings" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_pages_blocks_hero_media_type";
  DROP TYPE "public"."enum_pages_blocks_hero_height";
  DROP TYPE "public"."enum_pages_blocks_trust_attributes_items_icon";
  DROP TYPE "public"."enum_pages_blocks_rich_text_width";
  DROP TYPE "public"."enum_pages_blocks_rich_text_theme";
  DROP TYPE "public"."enum_pages_blocks_image_gallery_layout";
  DROP TYPE "public"."enum_pages_blocks_services_grid_theme";
  DROP TYPE "public"."enum_pages_blocks_product_grid_source";
  DROP TYPE "public"."enum_pages_blocks_project_showcase_theme";
  DROP TYPE "public"."enum_pages_blocks_testimonials_theme";
  DROP TYPE "public"."enum_pages_blocks_statistics_theme";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_theme";
  DROP TYPE "public"."enum_pages_blocks_process_timeline_theme";
  DROP TYPE "public"."enum_pages_blocks_contact_form_inquiry_type";
  DROP TYPE "public"."enum_pages_blocks_material_calculator_calculator";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_hero_media_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_height";
  DROP TYPE "public"."enum__pages_v_blocks_trust_attributes_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_theme";
  DROP TYPE "public"."enum__pages_v_blocks_image_gallery_layout";
  DROP TYPE "public"."enum__pages_v_blocks_services_grid_theme";
  DROP TYPE "public"."enum__pages_v_blocks_product_grid_source";
  DROP TYPE "public"."enum__pages_v_blocks_project_showcase_theme";
  DROP TYPE "public"."enum__pages_v_blocks_testimonials_theme";
  DROP TYPE "public"."enum__pages_v_blocks_statistics_theme";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_theme";
  DROP TYPE "public"."enum__pages_v_blocks_process_timeline_theme";
  DROP TYPE "public"."enum__pages_v_blocks_contact_form_inquiry_type";
  DROP TYPE "public"."enum__pages_v_blocks_material_calculator_calculator";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum_posts_type";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_type";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum__posts_v_published_locale";
  DROP TYPE "public"."enum_services_blocks_hero_media_type";
  DROP TYPE "public"."enum_services_blocks_hero_height";
  DROP TYPE "public"."enum_services_blocks_trust_attributes_items_icon";
  DROP TYPE "public"."enum_services_blocks_rich_text_width";
  DROP TYPE "public"."enum_services_blocks_rich_text_theme";
  DROP TYPE "public"."enum_services_blocks_image_gallery_layout";
  DROP TYPE "public"."enum_services_blocks_services_grid_theme";
  DROP TYPE "public"."enum_services_blocks_product_grid_source";
  DROP TYPE "public"."enum_services_blocks_project_showcase_theme";
  DROP TYPE "public"."enum_services_blocks_testimonials_theme";
  DROP TYPE "public"."enum_services_blocks_statistics_theme";
  DROP TYPE "public"."enum_services_blocks_cta_banner_theme";
  DROP TYPE "public"."enum_services_blocks_process_timeline_theme";
  DROP TYPE "public"."enum_services_blocks_contact_form_inquiry_type";
  DROP TYPE "public"."enum_services_blocks_material_calculator_calculator";
  DROP TYPE "public"."enum_services_status";
  DROP TYPE "public"."enum__services_v_blocks_hero_media_type";
  DROP TYPE "public"."enum__services_v_blocks_hero_height";
  DROP TYPE "public"."enum__services_v_blocks_trust_attributes_items_icon";
  DROP TYPE "public"."enum__services_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__services_v_blocks_rich_text_theme";
  DROP TYPE "public"."enum__services_v_blocks_image_gallery_layout";
  DROP TYPE "public"."enum__services_v_blocks_services_grid_theme";
  DROP TYPE "public"."enum__services_v_blocks_product_grid_source";
  DROP TYPE "public"."enum__services_v_blocks_project_showcase_theme";
  DROP TYPE "public"."enum__services_v_blocks_testimonials_theme";
  DROP TYPE "public"."enum__services_v_blocks_statistics_theme";
  DROP TYPE "public"."enum__services_v_blocks_cta_banner_theme";
  DROP TYPE "public"."enum__services_v_blocks_process_timeline_theme";
  DROP TYPE "public"."enum__services_v_blocks_contact_form_inquiry_type";
  DROP TYPE "public"."enum__services_v_blocks_material_calculator_calculator";
  DROP TYPE "public"."enum__services_v_version_status";
  DROP TYPE "public"."enum__services_v_published_locale";
  DROP TYPE "public"."enum_faqs_topic";
  DROP TYPE "public"."enum_products_application_areas";
  DROP TYPE "public"."enum_products_material";
  DROP TYPE "public"."enum_products_finish";
  DROP TYPE "public"."enum_products_colour_family";
  DROP TYPE "public"."enum_products_selling_mode";
  DROP TYPE "public"."enum_products_pricing_unit";
  DROP TYPE "public"."enum_products_sale_unit";
  DROP TYPE "public"."enum_products_delivery_restriction";
  DROP TYPE "public"."enum_products_calculator";
  DROP TYPE "public"."enum_products_status";
  DROP TYPE "public"."enum__products_v_version_application_areas";
  DROP TYPE "public"."enum__products_v_version_material";
  DROP TYPE "public"."enum__products_v_version_finish";
  DROP TYPE "public"."enum__products_v_version_colour_family";
  DROP TYPE "public"."enum__products_v_version_selling_mode";
  DROP TYPE "public"."enum__products_v_version_pricing_unit";
  DROP TYPE "public"."enum__products_v_version_sale_unit";
  DROP TYPE "public"."enum__products_v_version_delivery_restriction";
  DROP TYPE "public"."enum__products_v_version_calculator";
  DROP TYPE "public"."enum__products_v_version_status";
  DROP TYPE "public"."enum__products_v_published_locale";
  DROP TYPE "public"."enum_product_variants_options_name";
  DROP TYPE "public"."enum_categories_kind";
  DROP TYPE "public"."enum_brands_relationship";
  DROP TYPE "public"."enum_inventory_movements_reason";
  DROP TYPE "public"."enum_inventory_reservations_status";
  DROP TYPE "public"."enum_orders_status";
  DROP TYPE "public"."enum_orders_payment_status";
  DROP TYPE "public"."enum_orders_fulfilment_status";
  DROP TYPE "public"."enum_orders_fulfilment_method";
  DROP TYPE "public"."enum_orders_shipping_address_district";
  DROP TYPE "public"."enum_orders_shipping_address_province";
  DROP TYPE "public"."enum_orders_billing_address_district";
  DROP TYPE "public"."enum_orders_billing_address_province";
  DROP TYPE "public"."enum_orders_payment_method";
  DROP TYPE "public"."enum_order_items_pricing_unit";
  DROP TYPE "public"."enum_order_items_sale_unit";
  DROP TYPE "public"."enum_payments_provider";
  DROP TYPE "public"."enum_payments_status";
  DROP TYPE "public"."enum_discounts_type";
  DROP TYPE "public"."enum_delivery_zones_districts";
  DROP TYPE "public"."enum_quote_requests_customer_type";
  DROP TYPE "public"."enum_quote_requests_project_property_type";
  DROP TYPE "public"."enum_quote_requests_project_budget";
  DROP TYPE "public"."enum_quote_requests_project_scope";
  DROP TYPE "public"."enum_quote_requests_district";
  DROP TYPE "public"."enum_quote_requests_contact_preferred_contact";
  DROP TYPE "public"."enum_quote_requests_status";
  DROP TYPE "public"."enum_quotations_items_kind";
  DROP TYPE "public"."enum_quotations_status";
  DROP TYPE "public"."enum_quotations_contact_preferred_contact";
  DROP TYPE "public"."enum_site_inspections_contact_preferred_contact";
  DROP TYPE "public"."enum_site_inspections_location_district";
  DROP TYPE "public"."enum_site_inspections_preferred_time";
  DROP TYPE "public"."enum_site_inspections_status";
  DROP TYPE "public"."enum_inquiries_type";
  DROP TYPE "public"."enum_inquiries_district";
  DROP TYPE "public"."enum_inquiries_status";
  DROP TYPE "public"."enum_contracts_type";
  DROP TYPE "public"."enum_contracts_client_preferred_contact";
  DROP TYPE "public"."enum_contracts_site_district";
  DROP TYPE "public"."enum_contracts_status";
  DROP TYPE "public"."enum_projects_location_district";
  DROP TYPE "public"."enum_projects_completion_status";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_version_location_district";
  DROP TYPE "public"."enum__projects_v_version_completion_status";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum__projects_v_published_locale";
  DROP TYPE "public"."enum_project_categories_group";
  DROP TYPE "public"."enum_trade_accounts_business_type";
  DROP TYPE "public"."enum_trade_accounts_district";
  DROP TYPE "public"."enum_trade_accounts_expected_monthly_volume";
  DROP TYPE "public"."enum_trade_accounts_status";
  DROP TYPE "public"."enum_contractor_applications_service_areas";
  DROP TYPE "public"."enum_contractor_applications_specialisations";
  DROP TYPE "public"."enum_contractor_applications_applicant_type";
  DROP TYPE "public"."enum_contractor_applications_district";
  DROP TYPE "public"."enum_contractor_applications_status";
  DROP TYPE "public"."enum_contractors_service_areas";
  DROP TYPE "public"."enum_contractors_specialisations";
  DROP TYPE "public"."enum_contractors_status";
  DROP TYPE "public"."enum_project_assignments_site_district";
  DROP TYPE "public"."enum_project_assignments_status";
  DROP TYPE "public"."enum_subcontract_opportunities_district";
  DROP TYPE "public"."enum_subcontract_opportunities_contact_preferred_contact";
  DROP TYPE "public"."enum_subcontract_opportunities_status";
  DROP TYPE "public"."enum_customers_roles";
  DROP TYPE "public"."enum_customers_addresses_district";
  DROP TYPE "public"."enum_customers_addresses_province";
  DROP TYPE "public"."enum_private_documents_category";
  DROP TYPE "public"."enum_users_roles";
  DROP TYPE "public"."enum_notifications_channel";
  DROP TYPE "public"."enum_notifications_status";
  DROP TYPE "public"."enum_audit_logs_action";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_redirects_type";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_site_settings_published_locales";
  DROP TYPE "public"."enum_header_nav_items_mega_menu";
  DROP TYPE "public"."enum_homepage_blocks_hero_media_type";
  DROP TYPE "public"."enum_homepage_blocks_hero_height";
  DROP TYPE "public"."enum_homepage_blocks_trust_attributes_items_icon";
  DROP TYPE "public"."enum_homepage_blocks_rich_text_width";
  DROP TYPE "public"."enum_homepage_blocks_rich_text_theme";
  DROP TYPE "public"."enum_homepage_blocks_image_gallery_layout";
  DROP TYPE "public"."enum_homepage_blocks_services_grid_theme";
  DROP TYPE "public"."enum_homepage_blocks_product_grid_source";
  DROP TYPE "public"."enum_homepage_blocks_project_showcase_theme";
  DROP TYPE "public"."enum_homepage_blocks_testimonials_theme";
  DROP TYPE "public"."enum_homepage_blocks_statistics_theme";
  DROP TYPE "public"."enum_homepage_blocks_cta_banner_theme";
  DROP TYPE "public"."enum_homepage_blocks_process_timeline_theme";
  DROP TYPE "public"."enum_homepage_blocks_contact_form_inquiry_type";
  DROP TYPE "public"."enum_homepage_blocks_material_calculator_calculator";
  DROP TYPE "public"."enum_homepage_status";
  DROP TYPE "public"."enum__homepage_v_blocks_hero_media_type";
  DROP TYPE "public"."enum__homepage_v_blocks_hero_height";
  DROP TYPE "public"."enum__homepage_v_blocks_trust_attributes_items_icon";
  DROP TYPE "public"."enum__homepage_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__homepage_v_blocks_rich_text_theme";
  DROP TYPE "public"."enum__homepage_v_blocks_image_gallery_layout";
  DROP TYPE "public"."enum__homepage_v_blocks_services_grid_theme";
  DROP TYPE "public"."enum__homepage_v_blocks_product_grid_source";
  DROP TYPE "public"."enum__homepage_v_blocks_project_showcase_theme";
  DROP TYPE "public"."enum__homepage_v_blocks_testimonials_theme";
  DROP TYPE "public"."enum__homepage_v_blocks_statistics_theme";
  DROP TYPE "public"."enum__homepage_v_blocks_cta_banner_theme";
  DROP TYPE "public"."enum__homepage_v_blocks_process_timeline_theme";
  DROP TYPE "public"."enum__homepage_v_blocks_contact_form_inquiry_type";
  DROP TYPE "public"."enum__homepage_v_blocks_material_calculator_calculator";
  DROP TYPE "public"."enum__homepage_v_version_status";
  DROP TYPE "public"."enum__homepage_v_published_locale";
  DROP TYPE "public"."enum_contact_settings_opening_hours_days";
  DROP TYPE "public"."enum_social_links_links_platform";
  DROP TYPE "public"."enum_seo_settings_local_business_business_type";`)
}
