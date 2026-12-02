UPDATE cms_documents
SET content = json_remove(content, '$.pricingNote'),
    revision = revision + 1
WHERE id LIKE 'page:/%'
  AND CASE WHEN json_valid(content) THEN json_type(content, '$.pricingNote') IS NOT NULL ELSE 0 END;
