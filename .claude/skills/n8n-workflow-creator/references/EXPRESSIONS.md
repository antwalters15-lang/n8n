# n8n Expression Syntax Complete Reference

## Expression Basics

All expressions in n8n must be wrapped in double curly braces:
```
{{ your expression here }}
```

Expressions support full JavaScript syntax and can access n8n-specific variables.

## Core Variables

### $json - Current Item Data
Access data from the current item being processed:

```javascript
// Access top-level property
{{ $json.propertyName }}

// Access nested properties
{{ $json.user.email }}
{{ $json.data.items[0].name }}

// Access properties with special characters
{{ $json['property-with-dashes'] }}
{{ $json['property.with.dots'] }}

// Access entire item
{{ $json }}
```

### $node - Reference Other Nodes
Access data from specific previous nodes:

```javascript
// Access data from named node (current item)
{{ $node["HTTP Request"].json.response }}
{{ $node["Get User Data"].json.userId }}

// Access specific item from multi-item output
{{ $node["Get Items"].json }}  // Current item's data
{{ $node["Get Items"].itemList }} // All items as array

// Always use square bracket notation with node names
// ❌ OLD SYNTAX (don't use): $("Node Name")
// ✅ NEW SYNTAX (correct): $node["Node Name"]
```

### $items - All Input Items
Access all items passed to the current node:

```javascript
// Get all items
{{ $items }}

// Get specific item by index
{{ $items[0].json.fieldName }}

// Get count of items
{{ $items.length }}

// Access from specific input (if node has multiple inputs)
{{ $items("nodeName", 0) }} // All items from "nodeName" at input 0
{{ $items("nodeName", 0)[0].json }} // First item's data
```

### $input - Input Data

```javascript
// Get all input data
{{ $input.all() }}

// Get first input item
{{ $input.first().json }}

// Get last input item
{{ $input.last().json }}

// Get item by index
{{ $input.item.json }} // Current item in loop
```

## Metadata Variables

### $itemIndex
Current item index in the array (0-based):
```javascript
{{ $itemIndex }} // 0, 1, 2, ...

// Use for conditional logic based on position
{{ $itemIndex === 0 ? 'First item' : 'Not first' }}
```

### $runIndex
How many times the current workflow execution has started:
```javascript
{{ $runIndex }} // 0 on first run, 1 on second, etc.
```

### $now
Current timestamp as DateTime object:
```javascript
{{ $now }} // Current timestamp

// Format dates
{{ $now.format('YYYY-MM-DD') }} // 2025-01-15
{{ $now.format('YYYY-MM-DD HH:mm:ss') }} // 2025-01-15 14:30:00
{{ $now.format('MMM DD, YYYY') }} // Jan 15, 2025

// Date arithmetic
{{ $now.plus({days: 7}) }} // One week from now
{{ $now.minus({hours: 2}) }} // Two hours ago
{{ $now.startOf('day') }} // Start of today

// Get components
{{ $now.year }}
{{ $now.month }}
{{ $now.day }}
{{ $now.hour }}
```

### $workflow
Workflow metadata:
```javascript
{{ $workflow.id }}
{{ $workflow.name }}
{{ $workflow.active }} // true/false
```

### $execution
Current execution metadata:
```javascript
{{ $execution.id }}
{{ $execution.mode }} // "manual" or "trigger"
{{ $execution.resumeUrl }} // For wait nodes
```

### $prevNode
Information about the previous node:
```javascript
{{ $prevNode.name }}
{{ $prevNode.outputIndex }}
{{ $prevNode.runIndex }}
```

## String Operations

### Basic Methods
```javascript
{{ $json.text.toLowerCase() }}
{{ $json.text.toUpperCase() }}
{{ $json.text.trim() }}
{{ $json.text.trimStart() }}
{{ $json.text.trimEnd() }}

// Length
{{ $json.text.length }}

// Substring
{{ $json.text.substring(0, 10) }}
{{ $json.text.slice(0, 10) }}
{{ $json.text.slice(-5) }} // Last 5 characters

// Replace
{{ $json.text.replace('old', 'new') }}
{{ $json.text.replaceAll('old', 'new') }}

// Split
{{ $json.text.split(',') }}
{{ $json.text.split(' ') }}

// Check contents
{{ $json.text.includes('substring') }}
{{ $json.text.startsWith('prefix') }}
{{ $json.text.endsWith('suffix') }}

// Position
{{ $json.text.indexOf('substring') }}
{{ $json.text.lastIndexOf('substring') }}

// Repeat
{{ $json.text.repeat(3) }}

// Padding
{{ $json.text.padStart(10, '0') }}
{{ $json.text.padEnd(10, '-') }}
```

### Template Literals
```javascript
{{ `Hello ${$json.name}!` }}
{{ `Order #${$json.orderId} total: $${$json.total}` }}
{{ `${$json.firstName} ${$json.lastName}` }}
```

## Number Operations

### Basic Math
```javascript
{{ $json.price * 1.1 }} // Add 10%
{{ $json.total + $json.tax }}
{{ $json.price - $json.discount }}
{{ $json.quantity * $json.unitPrice }}
{{ $json.total / $json.quantity }}
{{ $json.value % 2 }} // Modulo

// Power
{{ Math.pow($json.base, $json.exponent) }}
{{ $json.value ** 2 }} // Square
```

### Rounding
```javascript
{{ Math.round($json.value) }}
{{ Math.floor($json.value) }}
{{ Math.ceil($json.value) }}
{{ $json.value.toFixed(2) }} // 2 decimal places

// Min/Max
{{ Math.min($json.a, $json.b, $json.c) }}
{{ Math.max($json.a, $json.b, $json.c) }}

// Absolute value
{{ Math.abs($json.value) }}
```

### Number Parsing
```javascript
{{ parseInt($json.stringNumber) }}
{{ parseFloat($json.stringDecimal) }}
{{ Number($json.stringValue) }}
```

### Number Formatting
```javascript
// Currency (US format)
{{ $json.price.toLocaleString('en-US', {style: 'currency', currency: 'USD'}) }}

// Thousands separator
{{ $json.value.toLocaleString() }}

// Percentage
{{ ($json.value * 100).toFixed(1) + '%' }}
```

## Array Operations

### Basic Array Methods
```javascript
// Length
{{ $json.items.length }}

// Access elements
{{ $json.items[0] }}
{{ $json.items[$json.items.length - 1] }} // Last item

// Check if array
{{ Array.isArray($json.items) }}

// Join to string
{{ $json.items.join(', ') }}
{{ $json.items.join(' | ') }}

// Slice
{{ $json.items.slice(0, 3) }} // First 3 items
{{ $json.items.slice(-2) }} // Last 2 items

// Concat
{{ $json.array1.concat($json.array2) }}

// Includes
{{ $json.items.includes('value') }}
{{ $json.items.indexOf('value') }}
```

### Array Iteration Methods
```javascript
// Map - transform each element
{{ $json.items.map(item => item.name) }}
{{ $json.users.map(u => u.email.toLowerCase()) }}
{{ $json.products.map(p => ({id: p.id, price: p.price * 1.1})) }}

// Filter - select elements
{{ $json.items.filter(item => item.active) }}
{{ $json.users.filter(u => u.age >= 18) }}
{{ $json.orders.filter(o => o.total > 100) }}

// Find - get first match
{{ $json.items.find(item => item.id === $json.searchId) }}
{{ $json.users.find(u => u.email === $json.email) }}

// FindIndex
{{ $json.items.findIndex(item => item.id === $json.searchId) }}

// Some - check if any match
{{ $json.items.some(item => item.active) }}

// Every - check if all match
{{ $json.items.every(item => item.price > 0) }}

// Reduce - accumulate value
{{ $json.items.reduce((sum, item) => sum + item.price, 0) }}
{{ $json.orders.reduce((total, order) => total + order.amount, 0) }}

// Sort
{{ $json.items.sort((a, b) => a.price - b.price) }}
{{ $json.names.sort() }}

// Reverse
{{ $json.items.reverse() }}

// Flat/FlatMap
{{ $json.nestedArrays.flat() }}
{{ $json.items.flatMap(item => item.tags) }}
```

## Object Operations

### Property Access
```javascript
// Dot notation
{{ $json.user.email }}

// Bracket notation
{{ $json['property-name'] }}
{{ $json[variableName] }}

// Nested
{{ $json.data.user.profile.email }}

// Optional chaining (prevents errors if property doesn't exist)
{{ $json.data?.user?.email }}
{{ $json.optional?.nested?.property ?? 'default value' }}
```

### Object Methods
```javascript
// Get keys
{{ Object.keys($json.user) }}

// Get values
{{ Object.values($json.user) }}

// Get entries (key-value pairs)
{{ Object.entries($json.user) }}

// Merge objects
{{ Object.assign({}, $json.obj1, $json.obj2) }}
{{ {...$json.obj1, ...$json.obj2} }} // Spread syntax

// Check property exists
{{ 'email' in $json.user }}
{{ $json.user.hasOwnProperty('email') }}

// Delete property (in Code node)
delete $json.user.temporaryField;
```

### Object Construction
```javascript
// Create new object
{{ {name: $json.firstName, email: $json.email} }}

// With computed property names
{{ {[$json.key]: $json.value} }}

// Spread and override
{{ {...$json.user, status: 'active'} }}

// Nested
{{ {
  user: {
    name: $json.name,
    email: $json.email
  },
  metadata: {
    timestamp: $now,
    index: $itemIndex
  }
} }}
```

## Conditional Expressions

### Ternary Operator
```javascript
{{ $json.status === 'active' ? 'Yes' : 'No' }}
{{ $json.age >= 18 ? 'Adult' : 'Minor' }}
{{ $json.price > 100 ? 'expensive' : 'affordable' }}

// Nested ternary
{{ $json.score >= 90 ? 'A' : $json.score >= 80 ? 'B' : 'C' }}
```

### Logical Operators
```javascript
// AND
{{ $json.active && $json.verified }}
{{ $json.price > 10 && $json.stock > 0 }}

// OR
{{ $json.email || $json.phone }}
{{ $json.preferredName || $json.firstName }}

// NOT
{{ !$json.disabled }}

// Nullish coalescing (only if null/undefined)
{{ $json.value ?? 'default' }}

// Short circuit
{{ $json.user && $json.user.email }}
{{ $json.items && $json.items[0] }}
```

### Comparison Operators
```javascript
// Equality
{{ $json.status === 'active' }}
{{ $json.count !== 0 }}

// Numeric comparison
{{ $json.age >= 18 }}
{{ $json.price < 100 }}
{{ $json.score > 50 }}
{{ $json.value <= $json.max }}

// String comparison
{{ $json.name === 'John' }}
{{ $json.email.includes('@gmail.com') }}
{{ $json.status.toLowerCase() === 'active' }}
```

## Date and Time Operations

### Creating Dates
```javascript
// Current date
{{ $now }}

// Parse date string
{{ $json.dateString.toDateTime() }}

// From ISO string
{{ DateTime.fromISO($json.isoDate) }}

// From specific format
{{ DateTime.fromFormat($json.date, 'MM/dd/yyyy') }}

// From timestamp
{{ DateTime.fromMillis($json.timestamp) }}
{{ DateTime.fromSeconds($json.unixTimestamp) }}
```

### Formatting Dates
```javascript
// Common formats
{{ $now.format('YYYY-MM-DD') }} // 2025-01-15
{{ $now.format('MM/DD/YYYY') }} // 01/15/2025
{{ $now.format('DD MMM YYYY') }} // 15 Jan 2025
{{ $now.format('YYYY-MM-DD HH:mm:ss') }} // 2025-01-15 14:30:00
{{ $now.format('h:mm a') }} // 2:30 PM

// ISO format
{{ $now.toISO() }}

// Unix timestamp
{{ $now.toMillis() }}
{{ $now.toSeconds() }}

// Relative
{{ $now.toRelative() }} // "in 2 hours", "2 days ago"
```

### Date Arithmetic
```javascript
// Add time
{{ $now.plus({days: 7}) }}
{{ $now.plus({hours: 2, minutes: 30}) }}
{{ $now.plus({months: 1}) }}

// Subtract time
{{ $now.minus({days: 1}) }}
{{ $now.minus({weeks: 2}) }}

// Start/End of period
{{ $now.startOf('day') }}
{{ $now.endOf('month') }}
{{ $now.startOf('year') }}

// Get specific component
{{ $now.year }}
{{ $now.month }} // 1-12
{{ $now.day }} // 1-31
{{ $now.hour }} // 0-23
{{ $now.minute }}
{{ $now.second }}
{{ $now.weekday }} // 1-7 (Mon-Sun)
```

### Date Comparison
```javascript
// Difference
{{ $now.diff($json.startDate.toDateTime(), 'days').days }}
{{ $now.diff($json.created.toDateTime(), 'hours').hours }}

// Compare
{{ $json.date1.toDateTime() > $json.date2.toDateTime() }}
{{ $json.expiryDate.toDateTime() < $now }}
```

## JSON Operations

### Parsing and Stringifying
```javascript
// Parse JSON string to object
{{ JSON.parse($json.jsonString) }}

// Stringify object to JSON
{{ JSON.stringify($json.object) }}

// Pretty print JSON
{{ JSON.stringify($json.object, null, 2) }}

// Stringify with specific properties
{{ JSON.stringify($json.object, ['prop1', 'prop2']) }}
```

## Regular Expressions

### Pattern Matching
```javascript
// Test if pattern matches
{{ /pattern/.test($json.text) }}
{{ /^\d{3}-\d{3}-\d{4}$/.test($json.phone) }}

// Match
{{ $json.text.match(/\d+/) }} // First number
{{ $json.text.match(/\d+/g) }} // All numbers

// Replace with regex
{{ $json.text.replace(/\s+/g, '-') }} // Replace spaces with dashes
{{ $json.email.replace(/.*@/, '') }} // Get domain

// Split with regex
{{ $json.text.split(/\s*,\s*/) }} // Split by comma, trim spaces

// Extract groups
{{ $json.text.match(/(\d{4})-(\d{2})-(\d{2})/) }}
```

### Common Patterns
```javascript
// Email validation
{{ /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($json.email) }}

// Phone number (US)
{{ /^\d{3}-\d{3}-\d{4}$/.test($json.phone) }}

// URL
{{ /^https?:\/\//.test($json.url) }}

// Extract numbers
{{ $json.text.match(/\d+/g) }}

// Remove non-alphanumeric
{{ $json.text.replace(/[^a-zA-Z0-9]/g, '') }}
```

## Type Checking and Conversion

### Type Checking
```javascript
{{ typeof $json.value }} // "string", "number", "boolean", "object"
{{ Array.isArray($json.items) }}
{{ $json.value === null }}
{{ $json.value === undefined }}
{{ $json.value == null }} // Checks both null and undefined
```

### Type Conversion
```javascript
// To string
{{ String($json.value) }}
{{ $json.number.toString() }}
{{ `${$json.value}` }}

// To number
{{ Number($json.stringValue) }}
{{ parseInt($json.stringNumber) }}
{{ parseFloat($json.stringDecimal) }}
{{ +$json.stringNumber }} // Unary plus

// To boolean
{{ Boolean($json.value) }}
{{ !!$json.value }} // Double negation

// To array
{{ Array.from($json.arrayLike) }}
{{ [...$json.items] }}
```

## Advanced Patterns

### Chaining Methods
```javascript
{{ $json.text
  .trim()
  .toLowerCase()
  .replace(/\s+/g, '-')
  .slice(0, 50)
}}

{{ $json.emails
  .map(e => e.toLowerCase())
  .filter(e => e.endsWith('@gmail.com'))
  .join(', ')
}}
```

### Complex Transformations
```javascript
// Extract and transform nested data
{{ $json.orders
  .filter(o => o.status === 'completed')
  .map(o => ({
    id: o.id,
    total: o.items.reduce((sum, item) => sum + item.price, 0)
  }))
}}

// Group by property
{{ $json.items.reduce((groups, item) => {
  const category = item.category;
  groups[category] = groups[category] || [];
  groups[category].push(item);
  return groups;
}, {}) }}
```

### Error-Safe Access
```javascript
// Use optional chaining to avoid errors
{{ $json.deeply?.nested?.property ?? 'default' }}

// Check existence before access
{{ $json.array && $json.array.length > 0 ? $json.array[0] : null }}

// Type check before operation
{{ typeof $json.value === 'string' ? $json.value.toLowerCase() : $json.value }}
```

## Common Mistakes to Avoid

❌ **Don't use old syntax:**
```javascript
{{ $('Node Name').json.field }} // OLD - Don't use
```

✅ **Use new syntax:**
```javascript
{{ $node["Node Name"].json.field }} // NEW - Use this
```

❌ **Don't forget null checks:**
```javascript
{{ $json.user.email }} // May error if user is null
```

✅ **Use optional chaining:**
```javascript
{{ $json.user?.email ?? 'no-email@example.com' }}
```

❌ **Don't stringify then parse unnecessarily:**
```javascript
{{ JSON.parse(JSON.stringify($json)) }} // Redundant
```

✅ **Access directly:**
```javascript
{{ $json }}
```

❌ **Don't use expressions for everything:**
```javascript
// Complex logic in expressions becomes hard to read
{{ $json.items.filter(...).map(...).reduce(...) }}
```

✅ **Use Code node for complex logic:**
```javascript
// In Code node
const result = items.map(item => {
  // Complex transformation logic
  return transformed;
});
return result;
```

## Performance Tips

1. **Cache repeated calculations** - If you use the same expression multiple times, calculate once in a Set node
2. **Use Code node for complex operations** - Expressions are parsed on each use
3. **Minimize nested expressions** - Break into multiple Set nodes for clarity
4. **Avoid expensive operations in loops** - Move outside the loop when possible
5. **Use appropriate data structures** - Objects for lookups, arrays for ordered data

## Resources

- Official n8n Expression Docs: https://docs.n8n.io/code/expressions/
- DateTime (Luxon) Docs: https://moment.github.io/luxon/
- JavaScript Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript
