# n8n Workflow Templates

This directory contains ready-to-use n8n workflow templates that demonstrate common patterns and best practices.

## Available Templates

### 1. basic-workflow-template.json
**Pattern:** Webhook API Endpoint with Validation

A simple webhook-triggered workflow that demonstrates:
- Receiving POST requests via webhook
- Validating API keys
- Transforming request data
- Calling external APIs
- Handling success and error responses
- Responding to the webhook caller

**Use this template for:**
- Creating REST API endpoints
- Building webhook receivers
- Implementing simple request/response patterns

**To use:**
1. Import into n8n
2. Replace `your-api-key-here` with your actual API key
3. Update the external API URL in "Call External API" node
4. Activate the workflow
5. Test with: `curl -X POST https://your-n8n-instance/webhook/api-endpoint -H "Content-Type: application/json" -d '{"apiKey":"your-api-key-here","data":"test"}'`

---

### 2. error-handling-template.json
**Pattern:** Comprehensive Error Handling

Demonstrates production-ready error handling:
- Enabling "Continue On Fail" on risky nodes
- Checking for errors after external calls
- Formatting error details with context
- Sending notifications (Slack) on failures
- Logging errors for debugging
- Distinguishing between critical and non-critical errors
- Merging success and error paths

**Use this template for:**
- Production workflows that need reliability
- Workflows calling external APIs that might fail
- Systems requiring error notifications
- Debugging complex workflows

**To customize:**
1. Replace Slack webhook URL with yours
2. Adjust error notification format
3. Add database logging if needed
4. Customize critical error criteria

---

### 3. scheduled-sync-template.json
**Pattern:** Scheduled Data Synchronization with Batch Processing

A complete data sync workflow featuring:
- Scheduled execution (every 6 hours)
- Fetching incremental updates from source API
- Data validation and transformation
- Batch processing (100 records at a time)
- Database upsert operations
- Per-batch error handling
- Summary statistics and notifications

**Use this template for:**
- Regular data synchronization between systems
- ETL (Extract, Transform, Load) processes
- Scheduled data imports
- Keeping systems in sync

**To customize:**
1. Update the schedule in "Every 6 Hours" node
2. Configure source API URL and authentication
3. Update the transformation logic in "Transform Records"
4. Adjust batch size based on your needs
5. Update database connection and SQL query
6. Configure Slack webhook for notifications

**Features:**
- Handles large datasets with batch processing
- Continues processing even if some batches fail
- Provides detailed summary of sync results
- Uses upsert pattern (insert or update)

---

## Importing Templates

**Method 1: Import from File**
1. Download the template JSON file
2. In n8n, click the "..." menu (top right)
3. Select "Import from File"
4. Choose the downloaded JSON file
5. Click "Import"

**Method 2: Import from URL**
1. In n8n, click the "..." menu (top right)
2. Select "Import from URL"
3. Paste the URL to the raw JSON file
4. Click "Import"

**Method 3: Copy and Paste**
1. Open the JSON file and copy its contents
2. In n8n, click the "..." menu (top right)
3. Select "Import from File"
4. Paste the JSON directly into the import dialog

---

## Customization Guide

### Authentication
Most templates use placeholder authentication. Update these:
- HTTP Request nodes: Configure proper credentials
- Integration nodes: Add your service credentials
- Webhook nodes: Add authentication if needed

### URLs and Endpoints
- Update all API URLs to your actual endpoints
- Change webhook paths to match your naming conventions
- Update Slack webhook URLs for notifications

### Data Mapping
- Adjust Set nodes to match your data structure
- Modify Code nodes for your transformation logic
- Update database queries for your schema

### Error Handling
- Configure notification channels (Slack, email, etc.)
- Adjust retry settings based on your needs
- Customize error messages and logging

### Scheduling
- Modify Cron nodes for your desired schedule
- Consider timezone settings
- Adjust batch sizes and timeouts for your data volume

---

## Best Practices

### Before Using in Production
1. **Test thoroughly** with Manual Trigger first
2. **Add proper authentication** to all external calls
3. **Configure real credentials** (don't use defaults)
4. **Set up monitoring** and error notifications
5. **Test error scenarios** to ensure error handling works
6. **Review and adjust timeouts** based on expected response times
7. **Consider rate limits** for external APIs

### Security
- Never commit credentials in workflow JSON
- Use n8n's credential management system
- Validate and sanitize all inputs
- Use HTTPS for all external calls
- Implement proper authentication on webhooks

### Performance
- Adjust batch sizes based on data volume
- Add appropriate timeouts
- Use caching when beneficial
- Monitor execution times

### Maintenance
- Document any customizations
- Version control your workflows
- Keep execution history enabled for debugging
- Regularly review error logs

---

## Troubleshooting

### Import Fails
- Ensure JSON is valid (use a JSON validator)
- Check that all required fields are present
- Verify node type names are correct

### Workflow Doesn't Execute
- Check that workflow is activated (toggle in top right)
- Verify trigger configuration
- For webhooks, confirm the URL is accessible
- For schedules, check the cron expression

### Nodes Fail
- Check credentials are configured
- Verify URLs and endpoints are correct
- Review timeout settings
- Check data format matches expectations

### Data Not Flowing
- Verify node connections
- Check If/Switch node conditions
- Review data transformations in Set/Code nodes
- Use "Execute Node" to test individual nodes

---

## Additional Resources

- n8n Documentation: https://docs.n8n.io/
- n8n Community: https://community.n8n.io/
- Workflow Library: https://n8n.io/workflows/
- Expression Reference: See `references/EXPRESSIONS.md`
- Node Types Guide: See `references/NODE-TYPES.md`

---

## Contributing

Have a great workflow pattern to share? Consider:
1. Ensuring it follows best practices
2. Adding clear comments and documentation
3. Testing thoroughly
4. Removing any sensitive information
5. Submitting it to the n8n community

---

## License

These templates are provided as examples for educational purposes. Customize and use them freely in your projects.
