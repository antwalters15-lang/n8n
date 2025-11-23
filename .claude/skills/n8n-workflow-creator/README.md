# n8n Workflow Creator Skill

A comprehensive Claude Code skill for designing, building, and troubleshooting n8n automation workflows.

## Overview

This skill transforms Claude Code into an expert n8n workflow architect, capable of:
- **Designing** complete automation workflows from requirements
- **Building** production-ready workflows with proper error handling
- **Writing** n8n expressions and JavaScript code
- **Generating** complete workflow JSON for direct import
- **Troubleshooting** workflow issues and bugs
- **Applying** best practices for security, performance, and reliability

## Automatic Activation

This skill automatically activates when you:
- Ask to create or build an n8n workflow
- Request help with n8n nodes, expressions, or connections
- Want to automate tasks using n8n
- Need to troubleshoot n8n workflow issues
- Ask about n8n best practices or patterns

## What's Included

### SKILL.md
The main skill file with comprehensive guidance on:
- Workflow building process (requirements → design → implementation)
- Node selection and configuration
- Expression syntax and data flow
- Error handling patterns
- Common workflow patterns
- Best practices for production systems
- Troubleshooting guide

### references/
Detailed reference documentation:
- **EXPRESSIONS.md** - Complete n8n expression syntax guide
  - All expression variables ($json, $node, $items, etc.)
  - String, number, array, and object operations
  - Date/time handling
  - Regular expressions
  - Type checking and conversion
  - Common patterns and mistakes to avoid

- **NODE-TYPES.md** - Comprehensive node types reference
  - Trigger nodes (Webhook, Cron, Email, etc.)
  - Core data nodes (Set, Code, HTTP Request, etc.)
  - Control flow nodes (If, Switch, Merge, etc.)
  - Integration nodes (Gmail, Slack, databases, etc.)
  - Complete parameter documentation
  - Common node combinations

### assets/
Ready-to-import workflow templates:
- **basic-workflow-template.json** - Simple webhook API endpoint
- **error-handling-template.json** - Comprehensive error handling pattern
- **scheduled-sync-template.json** - Scheduled data synchronization
- **README.md** - Template usage guide

### scripts/
Helper utilities:
- **validate-workflow.js** - Validate workflow JSON structure
  ```bash
  node scripts/validate-workflow.js workflow.json
  ```

## Features

### Comprehensive Workflow Design
- Analyzes requirements and asks clarifying questions
- Designs proper architecture with data flow planning
- Selects appropriate nodes for each task
- Implements error handling and recovery
- Provides complete, importable JSON

### Expression Expertise
- Writes correct n8n expressions using {{ }} syntax
- Uses proper variable references ($json, $node, etc.)
- Applies JavaScript methods and operations
- Handles edge cases and null values
- Provides error-safe expressions with optional chaining

### Production Best Practices
- Security: Input validation, credential management, sanitization
- Performance: Batch processing, rate limiting, caching
- Reliability: Error handling, retry logic, monitoring
- Maintainability: Clear naming, documentation, versioning

### Complete Solutions
Every workflow includes:
1. Clear description of functionality
2. Architecture diagram or explanation
3. Node-by-node configuration details
4. All expressions with explanations
5. Complete JSON ready for import
6. Testing instructions
7. Error scenarios and handling

## Usage Examples

### Example 1: Simple API Endpoint
```
User: Create an n8n workflow that receives webhook data and stores it in a database

Claude will:
1. Ask clarifying questions about the data structure
2. Design the workflow architecture
3. Configure Webhook trigger
4. Add data validation
5. Set up database insert with error handling
6. Provide complete JSON
```

### Example 2: Scheduled Sync
```
User: I need to sync data from an API to Google Sheets every hour

Claude will:
1. Set up Cron trigger for hourly execution
2. Configure HTTP Request to fetch data
3. Add data transformation
4. Implement batch processing if needed
5. Set up Google Sheets integration
6. Add error notifications
7. Provide complete workflow
```

### Example 3: Expression Help
```
User: How do I combine firstName and lastName fields in n8n?

Claude will:
- Explain expression syntax
- Provide the exact expression: {{ $json.firstName }} {{ $json.lastName }}
- Show alternative approaches
- Explain when to use Set vs Code node
```

## Integration with Claude Code

This skill integrates seamlessly with Claude Code's workflow:
- **Automatic activation** based on conversation context
- **Progressive information disclosure** - loads references as needed
- **Tool integration** - works with Read, Write, and other Claude Code tools
- **Context-aware** - understands your project structure

## Best Practices for Using This Skill

### Be Specific
Instead of: "Create a workflow"
Say: "Create a workflow that receives webhooks from Stripe, validates payment events, and sends Slack notifications"

### Provide Context
- What triggers the workflow?
- What data do you receive?
- What should happen with the data?
- What external services are involved?
- Any specific requirements or constraints?

### Iterate
- Start with basic functionality
- Test and validate
- Add error handling
- Enhance with additional features

### Ask for Explanations
- Request clarification on any expression
- Ask why certain nodes were chosen
- Understand the architecture decisions
- Learn best practices

## File Structure

```
n8n-workflow-creator/
├── SKILL.md                          # Main skill file (18KB)
├── README.md                         # This file
├── references/
│   ├── EXPRESSIONS.md               # Expression syntax guide (16KB)
│   └── NODE-TYPES.md                # Node types reference (19KB)
├── assets/
│   ├── README.md                    # Template usage guide
│   ├── basic-workflow-template.json
│   ├── error-handling-template.json
│   └── scheduled-sync-template.json
└── scripts/
    └── validate-workflow.js         # Workflow validator (7.7KB)
```

**Total Size:** ~80KB of comprehensive n8n expertise

## Skill Quality

This skill follows Anthropic's best practices:
- ✅ **Context Efficient** - Focused, non-redundant content
- ✅ **Progressive Disclosure** - Main instructions + detailed references
- ✅ **Practical Examples** - Real-world patterns and templates
- ✅ **Bundled Resources** - Scripts, templates, and references
- ✅ **Clear Activation Context** - Explicit when to use guidance
- ✅ **Production Ready** - Enterprise best practices included

## Resources

- **Official n8n Docs:** https://docs.n8n.io/
- **n8n Community:** https://community.n8n.io/
- **n8n Workflows:** https://n8n.io/workflows/
- **Claude Code Docs:** https://docs.claude.com/claude-code/

## Contributing

To extend this skill:
1. Add new workflow patterns to assets/
2. Expand reference docs with new features
3. Create additional helper scripts
4. Update SKILL.md with new best practices

## Version

**Version:** 1.0
**Created:** 2025-01-15
**Compatible with:** n8n v1.0+
**Claude Code Version:** Latest

## License

This skill is provided as-is for use with Claude Code. Customize and extend as needed for your projects.

---

**Ready to build powerful n8n workflows with AI assistance!** 🚀
