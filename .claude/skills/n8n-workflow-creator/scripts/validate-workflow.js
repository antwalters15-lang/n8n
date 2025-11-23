#!/usr/bin/env node

/**
 * n8n Workflow JSON Validator
 *
 * Validates n8n workflow JSON structure to ensure it can be imported successfully.
 *
 * Usage:
 *   node validate-workflow.js <workflow.json>
 *   node validate-workflow.js < workflow.json (from stdin)
 */

const fs = require('fs');

function validateWorkflow(workflowJson) {
  const errors = [];
  const warnings = [];

  try {
    const workflow = typeof workflowJson === 'string'
      ? JSON.parse(workflowJson)
      : workflowJson;

    // Required top-level fields
    if (!workflow.name) {
      errors.push('Missing required field: name');
    }

    if (!workflow.nodes || !Array.isArray(workflow.nodes)) {
      errors.push('Missing or invalid required field: nodes (must be array)');
    } else {
      // Validate each node
      workflow.nodes.forEach((node, index) => {
        if (!node.name) {
          errors.push(`Node ${index}: Missing required field 'name'`);
        }
        if (!node.type) {
          errors.push(`Node ${index} (${node.name || 'unnamed'}): Missing required field 'type'`);
        }
        if (node.position && !Array.isArray(node.position)) {
          errors.push(`Node ${index} (${node.name || 'unnamed'}): 'position' must be array`);
        }
        if (node.position && node.position.length !== 2) {
          warnings.push(`Node ${index} (${node.name || 'unnamed'}): 'position' should be [x, y] array with 2 elements`);
        }
        if (!node.parameters) {
          warnings.push(`Node ${index} (${node.name || 'unnamed'}): Missing 'parameters' field`);
        }
      });

      // Check for duplicate node names
      const nodeNames = workflow.nodes.map(n => n.name);
      const duplicates = nodeNames.filter((name, index) => nodeNames.indexOf(name) !== index);
      if (duplicates.length > 0) {
        errors.push(`Duplicate node names found: ${[...new Set(duplicates)].join(', ')}`);
      }
    }

    if (!workflow.connections || typeof workflow.connections !== 'object') {
      warnings.push('Missing or invalid field: connections (should be object)');
    } else {
      // Validate connections
      const nodeNames = workflow.nodes ? workflow.nodes.map(n => n.name) : [];

      Object.keys(workflow.connections).forEach(sourceNode => {
        if (!nodeNames.includes(sourceNode)) {
          errors.push(`Connection from unknown node: ${sourceNode}`);
        }

        const outputs = workflow.connections[sourceNode];
        if (outputs.main && Array.isArray(outputs.main)) {
          outputs.main.forEach((connections, outputIndex) => {
            if (!Array.isArray(connections)) {
              errors.push(`Invalid connection format for ${sourceNode} output ${outputIndex}`);
            } else {
              connections.forEach((conn, connIndex) => {
                if (!conn.node) {
                  errors.push(`Connection ${sourceNode}[${outputIndex}][${connIndex}]: Missing 'node' field`);
                } else if (!nodeNames.includes(conn.node)) {
                  errors.push(`Connection ${sourceNode}[${outputIndex}][${connIndex}]: References unknown node '${conn.node}'`);
                }
                if (conn.type === undefined) {
                  warnings.push(`Connection ${sourceNode} -> ${conn.node}: Missing 'type' field`);
                }
                if (conn.index === undefined) {
                  warnings.push(`Connection ${sourceNode} -> ${conn.node}: Missing 'index' field`);
                }
              });
            }
          });
        }
      });
    }

    // Check for trigger nodes
    if (workflow.nodes && workflow.nodes.length > 0) {
      const triggerTypes = [
        'n8n-nodes-base.webhook',
        'n8n-nodes-base.cron',
        'n8n-nodes-base.manualTrigger',
        'n8n-nodes-base.emailReadImap',
        'n8n-nodes-base.errorTrigger'
      ];

      const hasTrigger = workflow.nodes.some(node =>
        triggerTypes.some(type => node.type && node.type.includes('Trigger')) ||
        triggerTypes.includes(node.type)
      );

      if (!hasTrigger) {
        warnings.push('No trigger node found - workflow may not execute automatically');
      }
    }

    // Check for orphaned nodes (not connected)
    if (workflow.nodes && workflow.connections) {
      const connectedNodes = new Set();

      // Find all connected nodes
      workflow.nodes.forEach(node => {
        const nodeConnections = workflow.connections[node.name];
        if (nodeConnections && nodeConnections.main) {
          nodeConnections.main.forEach(outputs => {
            outputs.forEach(conn => {
              connectedNodes.add(conn.node);
            });
          });
        }
      });

      // Add trigger nodes as they don't need incoming connections
      workflow.nodes.forEach(node => {
        if (node.type && (
          node.type.includes('Trigger') ||
          node.type.includes('trigger')
        )) {
          connectedNodes.add(node.name);
        }
      });

      // Check for orphaned nodes
      workflow.nodes.forEach(node => {
        const hasOutgoing = workflow.connections[node.name];
        const hasIncoming = connectedNodes.has(node.name);

        if (!hasOutgoing && !hasIncoming) {
          warnings.push(`Orphaned node (no connections): ${node.name}`);
        }
      });
    }

    // Optional but recommended fields
    if (!workflow.settings) {
      warnings.push("Missing 'settings' field (recommended)");
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      stats: {
        nodeCount: workflow.nodes ? workflow.nodes.length : 0,
        connectionCount: workflow.connections ? Object.keys(workflow.connections).length : 0
      }
    };

  } catch (error) {
    return {
      valid: false,
      errors: [`JSON parse error: ${error.message}`],
      warnings: [],
      stats: null
    };
  }
}

function printResults(results) {
  console.log('\n=== n8n Workflow Validation ===\n');

  if (results.stats) {
    console.log(`Nodes: ${results.stats.nodeCount}`);
    console.log(`Connections: ${results.stats.connectionCount}\n`);
  }

  if (results.errors.length > 0) {
    console.log('❌ ERRORS:');
    results.errors.forEach(error => {
      console.log(`  - ${error}`);
    });
    console.log('');
  }

  if (results.warnings.length > 0) {
    console.log('⚠️  WARNINGS:');
    results.warnings.forEach(warning => {
      console.log(`  - ${warning}`);
    });
    console.log('');
  }

  if (results.valid) {
    console.log('✅ Workflow is valid and ready to import!\n');
    process.exit(0);
  } else {
    console.log('❌ Workflow has errors and may fail to import.\n');
    process.exit(1);
  }
}

// Main execution
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length === 0 || args[0] === '-h' || args[0] === '--help') {
    console.log(`
Usage: node validate-workflow.js <workflow.json>
       cat workflow.json | node validate-workflow.js

Validates n8n workflow JSON structure.
    `);
    process.exit(args.length === 0 ? 1 : 0);
  }

  let workflowJson;

  if (args[0] === '-') {
    // Read from stdin
    let input = '';
    process.stdin.on('data', chunk => input += chunk);
    process.stdin.on('end', () => {
      const results = validateWorkflow(input);
      printResults(results);
    });
  } else {
    // Read from file
    const filePath = args[0];

    if (!fs.existsSync(filePath)) {
      console.error(`Error: File not found: ${filePath}`);
      process.exit(1);
    }

    try {
      workflowJson = fs.readFileSync(filePath, 'utf8');
      const results = validateWorkflow(workflowJson);
      printResults(results);
    } catch (error) {
      console.error(`Error reading file: ${error.message}`);
      process.exit(1);
    }
  }
}

// Export for use as module
module.exports = { validateWorkflow };
