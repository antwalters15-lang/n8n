# n8n Node Types Comprehensive Reference

## Node Categories

n8n nodes fall into several categories:
- **Trigger Nodes** - Start workflow execution
- **Core Nodes** - Built-in logic and data manipulation
- **Integration Nodes** - Connect to external services
- **Advanced Nodes** - Specialized functionality

## Trigger Nodes

### Manual Trigger
**Type:** `n8n-nodes-base.manualTrigger`
**Purpose:** Start workflow manually for testing

```json
{
  "parameters": {},
  "name": "Manual Trigger",
  "type": "n8n-nodes-base.manualTrigger",
  "typeVersion": 1,
  "position": [250, 300]
}
```

**Use cases:**
- Testing workflows during development
- Workflows that will be called by other workflows
- One-time data migrations

### Webhook Trigger
**Type:** `n8n-nodes-base.webhook`
**Purpose:** Receive HTTP requests from external systems

```json
{
  "parameters": {
    "httpMethod": "POST",
    "path": "my-webhook",
    "responseMode": "onReceived",
    "authentication": "none"
  },
  "name": "Webhook",
  "type": "n8n-nodes-base.webhook",
  "typeVersion": 1,
  "position": [250, 300],
  "webhookId": "unique-id"
}
```

**Parameters:**
- `httpMethod`: GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS
- `path`: URL path after the base webhook URL
- `responseMode`:
  - `onReceived`: Respond immediately
  - `lastNode`: Respond with data from last node
  - `responseNode`: Respond with data from specific Respond to Webhook node
- `authentication`: none, basicAuth, headerAuth
- `options`:
  - `rawBody`: true/false - Get raw request body

**Use cases:**
- Create REST API endpoints
- Receive webhooks from external services (GitHub, Stripe, etc.)
- Trigger workflows from other applications
- Build serverless functions

**Example webhook URL:** `https://your-n8n-instance.com/webhook/my-webhook`

### Cron (Schedule Trigger)
**Type:** `n8n-nodes-base.cron`
**Purpose:** Trigger workflow on a schedule

```json
{
  "parameters": {
    "triggerTimes": {
      "item": [
        {
          "mode": "everyHour"
        }
      ]
    }
  },
  "name": "Cron",
  "type": "n8n-nodes-base.cron",
  "typeVersion": 1,
  "position": [250, 300]
}
```

**Schedule modes:**
- `everyMinute`: Every minute
- `everyHour`: Every hour at minute 0
- `everyDay`: Daily at specific time
- `everyWeek`: Weekly on specific day/time
- `everyMonth`: Monthly on specific date/time
- `custom`: Custom cron expression

**Custom cron format:** `minute hour dayOfMonth month dayOfWeek`
- `*/5 * * * *`: Every 5 minutes
- `0 9 * * 1-5`: 9 AM on weekdays
- `0 0 1 * *`: First day of every month at midnight

**Use cases:**
- Daily reports
- Regular data synchronization
- Periodic cleanup tasks
- Scheduled notifications

### Email Trigger (IMAP)
**Type:** `n8n-nodes-base.emailReadImap`
**Purpose:** Trigger when new email arrives

```json
{
  "parameters": {
    "mailbox": "INBOX",
    "options": {
      "customEmailConfig": "imap",
      "forceReconnect": true
    }
  },
  "name": "Email Trigger",
  "type": "n8n-nodes-base.emailReadImap",
  "typeVersion": 2,
  "position": [250, 300]
}
```

**Use cases:**
- Process incoming support requests
- Monitor specific email addresses
- Extract data from email attachments
- Auto-respond to emails

## Core Data Nodes

### Set Node
**Type:** `n8n-nodes-base.set`
**Purpose:** Transform, add, or remove fields from data

```json
{
  "parameters": {
    "mode": "manual",
    "duplicateItem": false,
    "assignments": {
      "assignments": [
        {
          "name": "fullName",
          "value": "={{ $json.firstName }} {{ $json.lastName }}",
          "type": "string"
        },
        {
          "name": "timestamp",
          "value": "={{ $now.toISO() }}",
          "type": "string"
        },
        {
          "name": "price",
          "value": "={{ $json.basePrice * 1.1 }}",
          "type": "number"
        }
      ]
    },
    "options": {}
  },
  "name": "Set",
  "type": "n8n-nodes-base.set",
  "typeVersion": 3,
  "position": [450, 300]
}
```

**Modes:**
- `manual`: Manually define field assignments
- `automatic`: Auto-map fields from input (v3+)

**Assignment types:**
- `string`
- `number`
- `boolean`
- `array`
- `object`

**Options:**
- `duplicateItem`: Keep existing fields (true) or only new fields (false)
- `includeOtherFields`: Include all input fields in output

**Use cases:**
- Rename fields
- Combine multiple fields
- Add metadata (timestamps, IDs)
- Type conversion
- Calculate derived values
- Clean/filter data

### Code Node
**Type:** `n8n-nodes-base.code`
**Purpose:** Execute custom JavaScript code

```json
{
  "parameters": {
    "mode": "runOnceForAllItems",
    "jsCode": "// Process all items\nfor (const item of $input.all()) {\n  item.json.processed = true;\n}\n\nreturn $input.all();"
  },
  "name": "Code",
  "type": "n8n-nodes-base.code",
  "typeVersion": 2,
  "position": [650, 300]
}
```

**Modes:**
- `runOnceForAllItems`: Code runs once, receives all items
- `runOnceForEachItem`: Code runs separately for each item

**Available variables:**
- `$input`: Input data methods
  - `$input.all()`: Get all input items
  - `$input.first()`: Get first item
  - `$input.last()`: Get last item
  - `$input.item`: Current item (in runOnceForEachItem mode)
- `$node`: Node name and metadata
- `$workflow`: Workflow info
- `$execution`: Execution info
- `$prevNode`: Previous node info

**Return format:**
```javascript
// For runOnceForAllItems
return $input.all(); // Return modified items array

// For runOnceForEachItem
return {
  json: {
    // Your output data
  }
};

// Return multiple items
return [
  { json: { item: 1 } },
  { json: { item: 2 } }
];
```

**Use cases:**
- Complex data transformations
- Custom business logic
- API response parsing
- Data validation
- Mathematical calculations
- String manipulation

**Best practices:**
- Use Set node for simple transformations
- Add comments to explain complex logic
- Handle errors with try-catch
- Return proper item format
- Test thoroughly with different data

### HTTP Request Node
**Type:** `n8n-nodes-base.httpRequest`
**Purpose:** Make HTTP requests to APIs

```json
{
  "parameters": {
    "method": "POST",
    "url": "https://api.example.com/users",
    "authentication": "genericCredentialType",
    "sendHeaders": true,
    "headerParameters": {
      "parameters": [
        {
          "name": "Content-Type",
          "value": "application/json"
        },
        {
          "name": "Authorization",
          "value": "Bearer {{ $json.token }}"
        }
      ]
    },
    "sendBody": true,
    "specifyBody": "json",
    "jsonBody": "={{ $json }}",
    "options": {
      "retry": {
        "enabled": true,
        "maxRetries": 3,
        "waitBetweenRetries": 1000
      },
      "timeout": 30000,
      "response": {
        "response": {
          "fullResponse": false,
          "responseFormat": "autodetect"
        }
      }
    }
  },
  "name": "HTTP Request",
  "type": "n8n-nodes-base.httpRequest",
  "typeVersion": 4,
  "position": [850, 300]
}
```

**HTTP Methods:**
- GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS

**Authentication types:**
- None
- Basic Auth
- Header Auth
- OAuth1, OAuth2
- Custom (using credentials)

**Body types:**
- JSON
- Form Data (multipart)
- Form URL Encoded
- Raw
- Binary

**Options:**
- `timeout`: Request timeout in milliseconds
- `retry`: Auto-retry on failure
  - `maxRetries`: Number of retry attempts
  - `waitBetweenRetries`: Delay between retries (ms)
- `redirect`: Follow redirects
- `ignoreSSLIssues`: Ignore SSL certificate errors (not recommended for production)
- `response`:
  - `fullResponse`: Include headers and status code
  - `responseFormat`: autodetect, json, text

**Use cases:**
- Call REST APIs
- Send data to external systems
- Fetch data from web services
- Submit forms
- Upload files

### If Node
**Type:** `n8n-nodes-base.if`
**Purpose:** Branch workflow based on conditions

```json
{
  "parameters": {
    "conditions": {
      "options": {
        "caseSensitive": true,
        "leftValue": "",
        "typeValidation": "strict"
      },
      "conditions": [
        {
          "leftValue": "={{ $json.status }}",
          "rightValue": "active",
          "operation": "equals"
        },
        {
          "leftValue": "={{ $json.price }}",
          "rightValue": 100,
          "operation": "largerThan"
        }
      ],
      "combineOperation": "all"
    }
  },
  "name": "IF",
  "type": "n8n-nodes-base.if",
  "typeVersion": 2,
  "position": [1050, 300]
}
```

**Operations:**
- String: equals, notEquals, contains, notContains, startsWith, endsWith, regex
- Number: equals, notEquals, larger, largerEqual, smaller, smallerEqual
- Boolean: equals, notEquals, true, false
- Date: after, before
- Array: contains, notContains, lengthEqual, lengthLarger, lengthSmaller
- Object: exists, notExists, isEmpty, isNotEmpty

**Combine operations:**
- `all`: All conditions must be true (AND)
- `any`: At least one condition must be true (OR)

**Outputs:**
- `true`: Items that match conditions
- `false`: Items that don't match

**Use cases:**
- Filter data
- Route items to different processing paths
- Validate data before processing
- Handle different scenarios

### Switch Node
**Type:** `n8n-nodes-base.switch`
**Purpose:** Route to multiple branches based on conditions

```json
{
  "parameters": {
    "mode": "rules",
    "rules": {
      "rules": [
        {
          "conditions": {
            "conditions": [
              {
                "leftValue": "={{ $json.priority }}",
                "rightValue": "high",
                "operation": "equals"
              }
            ]
          },
          "outputIndex": 0
        },
        {
          "conditions": {
            "conditions": [
              {
                "leftValue": "={{ $json.priority }}",
                "rightValue": "medium",
                "operation": "equals"
              }
            ]
          },
          "outputIndex": 1
        }
      ]
    },
    "fallbackOutput": 2
  },
  "name": "Switch",
  "type": "n8n-nodes-base.switch",
  "typeVersion": 3,
  "position": [1250, 300]
}
```

**Modes:**
- `rules`: Define conditions for each output
- `expression`: Use single expression to determine output index

**Options:**
- `fallbackOutput`: Where to send items that don't match any rule

**Use cases:**
- Multi-way branching
- Priority-based routing
- Status-based workflows
- Category classification

### Merge Node
**Type:** `n8n-nodes-base.merge`
**Purpose:** Combine data from multiple inputs

```json
{
  "parameters": {
    "mode": "combine",
    "combineBy": "combineByPosition",
    "options": {}
  },
  "name": "Merge",
  "type": "n8n-nodes-base.merge",
  "typeVersion": 3,
  "position": [1450, 300]
}
```

**Modes:**
- `combine`: Combine data from both inputs
  - `combineByPosition`: Merge item 1 from input 1 with item 1 from input 2
  - `combineByKey`: Match items by a specific key field
  - `combineAll`: Every item from input 1 with every item from input 2
- `append`: Add all items from input 2 after input 1
- `chooseBranch`: Pass through items from one input only

**Use cases:**
- Enrich data from multiple sources
- Wait for parallel operations to complete
- Combine filtered results
- Join related data

### Split In Batches Node
**Type:** `n8n-nodes-base.splitInBatches`
**Purpose:** Process large datasets in chunks

```json
{
  "parameters": {
    "batchSize": 100,
    "options": {
      "reset": false
    }
  },
  "name": "Split In Batches",
  "type": "n8n-nodes-base.splitInBatches",
  "typeVersion": 3,
  "position": [1650, 300]
}
```

**Parameters:**
- `batchSize`: Number of items per batch
- `reset`: Reset between workflow executions

**Use cases:**
- Process large datasets without memory issues
- Respect API rate limits
- Batch database inserts
- Chunk file processing

**Important:** Connect back to this node to process next batch (creates a loop)

### Item Lists Node
**Type:** `n8n-nodes-base.itemLists`
**Purpose:** Manipulate arrays and lists

```json
{
  "parameters": {
    "operation": "sort",
    "fieldName": "createdAt",
    "sortOrder": "descending"
  },
  "name": "Sort Items",
  "type": "n8n-nodes-base.itemLists",
  "typeVersion": 3,
  "position": [1850, 300]
}
```

**Operations:**
- `sort`: Sort items by field
- `limit`: Take first N items
- `removeDuplicates`: Remove duplicate items
- `summarize`: Aggregate data (sum, average, etc.)
- `splitOutItems`: Convert array field into separate items

**Use cases:**
- Sort query results
- Remove duplicates
- Aggregate statistics
- Split nested arrays

## Control Flow Nodes

### Wait Node
**Type:** `n8n-nodes-base.wait`
**Purpose:** Pause workflow execution

```json
{
  "parameters": {
    "resume": "webhook",
    "amount": 1,
    "unit": "hours"
  },
  "name": "Wait",
  "type": "n8n-nodes-base.wait",
  "typeVersion": 1,
  "position": [450, 500]
}
```

**Resume modes:**
- `webhook`: Wait for webhook call
- `timer`: Wait for specific duration
- `afterDate`: Wait until specific date/time

**Use cases:**
- Wait for user confirmation
- Implement approval workflows
- Delay processing
- Schedule follow-ups

### Execute Workflow Node
**Type:** `n8n-nodes-base.executeWorkflow`
**Purpose:** Call another workflow

```json
{
  "parameters": {
    "source": "database",
    "workflowId": "={{ $json.workflowId }}",
    "waitForExecution": true
  },
  "name": "Execute Workflow",
  "type": "n8n-nodes-base.executeWorkflow",
  "typeVersion": 1,
  "position": [650, 500]
}
```

**Parameters:**
- `source`: database, parameter, url
- `workflowId`: ID of workflow to execute
- `waitForExecution`: Wait for sub-workflow to complete

**Use cases:**
- Modular workflow design
- Reusable sub-workflows
- Complex orchestration
- Dynamic workflow execution

### Stop and Error Node
**Type:** `n8n-nodes-base.stopAndError`
**Purpose:** Stop workflow execution with error

```json
{
  "parameters": {
    "errorMessage": "Invalid data received"
  },
  "name": "Stop And Error",
  "type": "n8n-nodes-base.stopAndError",
  "typeVersion": 1,
  "position": [850, 500]
}
```

**Use cases:**
- Validation failures
- Critical error handling
- Abort processing
- Signal error conditions

### No Op Node
**Type:** `n8n-nodes-base.noOp`
**Purpose:** Pass through data without modification

```json
{
  "parameters": {},
  "name": "No Operation",
  "type": "n8n-nodes-base.noOp",
  "typeVersion": 1,
  "position": [1050, 500]
}
```

**Use cases:**
- Merge point for multiple branches
- Placeholder during development
- Visual organization

## Popular Integration Nodes

### Gmail
**Type:** `n8n-nodes-base.gmail`
**Operations:** Send email, search, get, mark as read/unread, add label

### Slack
**Type:** `n8n-nodes-base.slack`
**Operations:** Send message, update message, get channel, add reaction

### Google Sheets
**Type:** `n8n-nodes-base.googleSheets`
**Operations:** Append, update, read, lookup, delete rows

### PostgreSQL / MySQL
**Type:** `n8n-nodes-base.postgres` / `n8n-nodes-base.mysql`
**Operations:** Execute query, insert, update, delete

### GitHub
**Type:** `n8n-nodes-base.github`
**Operations:** Create issue, PR, comment, get repository info

### Airtable
**Type:** `n8n-nodes-base.airtable`
**Operations:** Create, update, get, list, delete records

### Notion
**Type:** `n8n-nodes-base.notion`
**Operations:** Page/database operations

## AI Nodes

### OpenAI
**Type:** `@n8n/n8n-nodes-langchain.openAi`
**Purpose:** AI text generation, chat, embeddings

### AI Agent
**Type:** `@n8n/n8n-nodes-langchain.agent`
**Purpose:** LangChain AI agent with tools

### Vector Store
**Type:** Various vector store nodes
**Purpose:** Store and query embeddings

## File Nodes

### Read Binary Files
**Type:** `n8n-nodes-base.readBinaryFiles`
**Purpose:** Read files from disk

### Write Binary File
**Type:** `n8n-nodes-base.writeBinaryFile`
**Purpose:** Write files to disk

### Extract from File
**Type:** `n8n-nodes-base.extractFromFile`
**Purpose:** Extract text/data from PDFs, spreadsheets, etc.

### Convert to File
**Type:** `n8n-nodes-base.convertToFile`
**Purpose:** Convert data to file formats (CSV, JSON, etc.)

## Error Handling

### Error Trigger
**Type:** `n8n-nodes-base.errorTrigger`
**Purpose:** Catch errors from any workflow

```json
{
  "parameters": {},
  "name": "Error Trigger",
  "type": "n8n-nodes-base.errorTrigger",
  "typeVersion": 1,
  "position": [250, 700]
}
```

**Use cases:**
- Centralized error handling
- Error logging
- Failure notifications
- Error recovery workflows

### Respond to Webhook
**Type:** `n8n-nodes-base.respondToWebhook`
**Purpose:** Send HTTP response to webhook trigger

```json
{
  "parameters": {
    "options": {
      "responseCode": 200,
      "responseData": "={{ $json }}"
    }
  },
  "name": "Respond to Webhook",
  "type": "n8n-nodes-base.respondToWebhook",
  "typeVersion": 1,
  "position": [1450, 700]
}
```

## Node Configuration Best Practices

### Naming
- Use descriptive names: "Fetch Customer Data" not "HTTP Request 1"
- Include action and resource: "Create User in Database"
- Be consistent across workflows

### Error Handling
- Enable "Continue On Fail" for nodes that might error
- Connect error output to logging/notification
- Add retry logic for transient failures

### Credentials
- Use n8n credential system, never hardcode
- Name credentials clearly
- Use separate credentials for dev/prod

### Performance
- Batch operations when possible
- Use appropriate batch sizes (100-1000 typically)
- Minimize API calls in loops
- Cache results when appropriate

### Testing
- Start with Manual Trigger
- Test each node individually
- Verify error paths
- Use pinned data for consistent testing

## Common Node Combinations

### Webhook → Validate → Process → Respond
```
Webhook Trigger
  ↓
IF (validate data)
  ├─ True
  │   ↓
  │ Set (transform data)
  │   ↓
  │ HTTP Request (external API)
  │   ↓
  │ Respond to Webhook (success)
  └─ False
      ↓
    Respond to Webhook (error 400)
```

### Schedule → Fetch → Transform → Store
```
Cron Trigger
  ↓
HTTP Request (fetch data)
  ↓
Split In Batches (100 items)
  ↓
Set (transform format)
  ↓
Database Insert
  ↓
(loop back to Split In Batches)
```

### Parallel Processing → Merge
```
Trigger
  ↓
Branch to 3 paths
  ├─ API Call 1
  ├─ API Call 2
  └─ API Call 3
      ↓
Merge (wait for all)
  ↓
Set (combine results)
```

## Resources

- n8n Node Library: https://n8n.io/integrations/
- Node Documentation: https://docs.n8n.io/integrations/
- Community Nodes: https://www.npmjs.com/search?q=n8n-nodes
