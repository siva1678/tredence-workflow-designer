# Code Examples & Implementation Patterns

This document contains practical code examples for common tasks in the Tredence Workflow Designer.

## Table of Contents

1. [Using the Workflow Store](#using-the-workflow-store)
2. [Working with Forms](#working-with-forms)
3. [Validation](#validation)
4. [Mock API](#mock-api)
5. [Adding Custom Components](#adding-custom-components)

---

## Using the Workflow Store

### Basic Usage

```typescript
import { useWorkflowStore } from './store/workflowStore'

export const MyComponent = () => {
  const { nodes, edges, addNode } = useWorkflowStore()
  
  return (
    <div>
      <p>Total nodes: {nodes.length}</p>
      <button onClick={() => addNode('task', { x: 100, y: 100 })}>
        Add Task
      </button>
    </div>
  )
}
```

### Selecting a Node

```typescript
const { selectedNodeId, selectNode } = useWorkflowStore()

const handleNodeClick = (nodeId) => {
  selectNode(nodeId)  // Select
  selectNode(null)    // Deselect
}
```

### Updating Node Data

```typescript
const { updateNode } = useWorkflowStore()

// Update node label
updateNode('task-123', {
  data: {
    label: 'New Title',
    description: 'Updated description'
  }
})
```

### Working with Edges

```typescript
const { addEdge, deleteEdge } = useWorkflowStore()

// Create connection
addEdge('node-1', 'node-2')

// Remove connection
deleteEdge('edge-123')
```

### Batch Operations

```typescript
const { setNodes, setEdges } = useWorkflowStore()

// Import workflow
const importedWorkflow = JSON.parse(jsonString)
setNodes(importedWorkflow.nodes)
setEdges(importedWorkflow.edges)
```

---

## Working with Forms

### Using useNodeForm Hook

```typescript
import { useNodeForm } from './hooks/useNodeForm'

export const NodeFormPanel = () => {
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId)
  const { register, formConfig, node } = useNodeForm(selectedNodeId)

  if (!node) return <div>Select a node to edit</div>

  return (
    <form>
      {formConfig.fields.map((field) => (
        <div key={field.name}>
          <label>{field.label}</label>
          <input {...register(field.name)} />
        </div>
      ))}
    </form>
  )
}
```

### Adding a New Form Field Type

**Step 1: Update FormInput component**

```typescript
// src/components/Forms/FormInput.tsx
case 'email':
  return (
    <input
      type="email"
      placeholder={field.placeholder}
      {...register(field.name)}
      className={baseClasses}
    />
  )
```

**Step 2: Use in form config**

```typescript
// src/api/formConfigs.ts
task: {
  fields: [
    {
      name: 'notificationEmail',
      label: 'Notification Email',
      type: 'email',
      required: true
    }
  ]
}
```

### Form with Custom Validation

```typescript
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const taskSchema = z.object({
  label: z.string().min(1, 'Title required'),
  assignee: z.string().email('Valid email required')
})

export const ValidatedForm = () => {
  const { register, formState: { errors } } = useForm({
    resolver: zodResolver(taskSchema)
  })

  return (
    <form>
      <input {...register('label')} />
      {errors.label && <p>{errors.label.message}</p>}
    </form>
  )
}
```

---

## Validation

### Validating a Workflow

```typescript
import { validateWorkflow } from './utils/validation'

const workflow = {
  nodes: [
    { id: 'start', type: 'start', data: { label: 'Start' } },
    { id: 'task1', type: 'task', data: { label: 'Task' } }
  ],
  edges: [
    { id: 'e1', source: 'start', target: 'task1' }
  ]
}

const result = validateWorkflow(workflow)
console.log(result)
// {
//   isValid: true,
//   errors: [],
//   warnings: []
// }
```

### Creating Custom Validators

```typescript
export const validateNodeLabel = (label: string): boolean => {
  return label && label.trim().length > 0
}

export const validateWorkflowName = (name: string): boolean => {
  return name.match(/^[a-zA-Z0-9_\s-]+$/) !== null
}

// Usage
if (!validateNodeLabel(node.data.label)) {
  addError('Node title cannot be empty')
}
```

### Async Validation (for API checks)

```typescript
export const validateNodeExists = async (nodeId: string): Promise<boolean> => {
  const response = await fetch(`/api/nodes/${nodeId}`)
  return response.ok
}

// In a form
const validateAsync = async (nodeId) => {
  const exists = await validateNodeExists(nodeId)
  if (!exists) {
    throw new Error('Node not found')
  }
}
```

---

## Mock API

### Creating Mock Endpoints

```typescript
// src/api/mockApi.ts

export const fetchNodeTypes = async (): Promise<string[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(['start', 'task', 'approval', 'automated', 'end'])
    }, 300)
  })
}

export const mockExecuteWorkflow = async (workflow: Workflow) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        executionTime: 1234,
        results: []
      })
    }, 1000)
  })
}
```

### Simulating API Errors

```typescript
export const fetchWithError = async () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject(new Error('API Error: Server unavailable'))
    }, 300)
  })
}

// Usage with error handling
try {
  const result = await fetchWithError()
} catch (error) {
  console.error(error.message)
}
```

### Replacing Mock API with Real API

**Before (Mock):**
```typescript
export const simulateWorkflow = async (workflow) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, steps: [] })
    }, 500)
  })
}
```

**After (Real API):**
```typescript
export const simulateWorkflow = async (workflow) => {
  const response = await fetch('/api/workflows/simulate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    },
    body: JSON.stringify(workflow)
  })
  
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`)
  }
  
  return response.json()
}
```

---

## Adding Custom Components

### Creating a Custom Node Type

**Step 1: Create the node component**

```typescript
// src/components/Nodes/CustomNode.tsx
import React from 'react'
import { Handle, Position } from 'reactflow'

export const CustomNode = ({ data, id }) => {
  return (
    <div className="px-4 py-2 border-2 border-pink-500 rounded">
      <div className="font-bold">{data.label}</div>
      <div className="text-xs text-gray-600">{data.customField}</div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}
```

**Step 2: Register the node type**

```typescript
// src/components/Nodes/index.ts
import { CustomNode } from './CustomNode'

export const nodeTypes = {
  start: BaseNode,
  custom: CustomNode,  // Add here
  // ... other nodes
}
```

**Step 3: Add to workflow types**

```typescript
// src/types/workflow.ts
export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end' | 'custom'
```

**Step 4: Add form config**

```typescript
// src/api/formConfigs.ts
custom: {
  fields: [
    {
      name: 'label',
      label: 'Title',
      type: 'text',
      required: true
    },
    {
      name: 'customField',
      label: 'Custom Field',
      type: 'text'
    }
  ]
}
```

### Creating a Custom Hook

```typescript
// src/hooks/useWorkflowExport.ts
import { useWorkflowStore } from '../store/workflowStore'

export const useWorkflowExport = () => {
  const { nodes, edges } = useWorkflowStore()

  const exportAsJson = () => {
    const workflow = { nodes, edges }
    const json = JSON.stringify(workflow, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `workflow-${Date.now()}.json`
    a.click()
  }

  const exportAsYaml = () => {
    // Convert to YAML format
    // Implementation...
  }

  const exportAsXml = () => {
    // Convert to XML format
    // Implementation...
  }

  return { exportAsJson, exportAsYaml, exportAsXml }
}

// Usage
const MyComponent = () => {
  const { exportAsJson } = useWorkflowExport()
  return <button onClick={exportAsJson}>Export as JSON</button>
}
```

### Creating a Plugin System

```typescript
// src/plugins/pluginSystem.ts
type Plugin = {
  name: string
  version: string
  onNodeCreate?: (node: WorkflowNode) => void
  onNodeDelete?: (nodeId: string) => void
  onEdgeCreate?: (edge: WorkflowEdge) => void
}

class PluginManager {
  private plugins: Plugin[] = []

  register(plugin: Plugin) {
    this.plugins.push(plugin)
  }

  onNodeCreate(node: WorkflowNode) {
    this.plugins.forEach((p) => p.onNodeCreate?.(node))
  }

  onNodeDelete(nodeId: string) {
    this.plugins.forEach((p) => p.onNodeDelete?.(nodeId))
  }
}

// Usage
const analyticsPlugin: Plugin = {
  name: 'Analytics',
  version: '1.0.0',
  onNodeCreate: (node) => {
    console.log('Node created:', node.id)
    // Send analytics event
  }
}

const pluginManager = new PluginManager()
pluginManager.register(analyticsPlugin)
```

---

## Advanced Patterns

### Debounced Form Saving

```typescript
import { useCallback, useRef } from 'react'

export const useDebouncedSave = (
  callback: () => void,
  delay: number = 500
) => {
  const timeoutRef = useRef<NodeJS.Timeout>()

  const debouncedSave = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      callback()
    }, delay)
  }, [callback, delay])

  return debouncedSave
}

// Usage
const debouncedSave = useDebouncedSave(() => {
  updateNode(nodeId, nodeData)
}, 500)
```

### Undo/Redo Implementation

```typescript
// src/hooks/useHistory.ts
export const useHistory = () => {
  const [history, setHistory] = useState<Workflow[]>([])
  const [currentIndex, setCurrentIndex] = useState(-1)

  const push = (workflow: Workflow) => {
    const newHistory = history.slice(0, currentIndex + 1)
    newHistory.push(workflow)
    setHistory(newHistory)
    setCurrentIndex(newHistory.length - 1)
  }

  const undo = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const redo = () => {
    if (currentIndex < history.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  return {
    push,
    undo,
    redo,
    current: history[currentIndex] || null
  }
}
```

### Global Event Bus

```typescript
// src/utils/eventBus.ts
type Listener = (data: any) => void

class EventBus {
  private listeners: Map<string, Listener[]> = new Map()

  on(event: string, listener: Listener) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, [])
    }
    this.listeners.get(event)!.push(listener)
  }

  off(event: string, listener: Listener) {
    const listeners = this.listeners.get(event)
    if (listeners) {
      const index = listeners.indexOf(listener)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }

  emit(event: string, data?: any) {
    const listeners = this.listeners.get(event)
    if (listeners) {
      listeners.forEach((l) => l(data))
    }
  }
}

export const eventBus = new EventBus()

// Usage
eventBus.on('node:created', (node) => {
  console.log('Node created:', node)
})

eventBus.emit('node:created', newNode)
```

---

## Testing Examples

### Testing a Custom Hook

```typescript
import { renderHook, act } from '@testing-library/react'
import { useNodeForm } from './useNodeForm'

describe('useNodeForm', () => {
  test('should update form on node change', () => {
    const { result } = renderHook(() => useNodeForm('node-1'))

    expect(result.current.node).toBeDefined()
    expect(result.current.formConfig).toBeDefined()
  })
})
```

### Testing Validation

```typescript
import { validateWorkflow } from './validation'

describe('validateWorkflow', () => {
  test('should detect missing start node', () => {
    const workflow = {
      nodes: [{ id: '1', type: 'task', data: { label: 'Task' } }],
      edges: []
    }

    const result = validateWorkflow(workflow)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('Workflow must have a Start node')
  })

  test('should detect cycles', () => {
    const workflow = {
      nodes: [
        { id: '1', type: 'task', data: { label: 'Task 1' } },
        { id: '2', type: 'task', data: { label: 'Task 2' } }
      ],
      edges: [
        { id: 'e1', source: '1', target: '2' },
        { id: 'e2', source: '2', target: '1' }  // Cycle!
      ]
    }

    const result = validateWorkflow(workflow)
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('contains a cycle')
  })
})
```

---

## Performance Patterns

### Memoizing Components

```typescript
import React from 'react'

const NodeComponent = React.memo(
  ({ node, onSelect }) => (
    <div onClick={() => onSelect(node.id)}>
      {node.data.label}
    </div>
  ),
  (prevProps, nextProps) => {
    // Custom comparison
    return prevProps.node.id === nextProps.node.id
  }
)

export default NodeComponent
```

### Using useCallback

```typescript
import { useCallback } from 'react'

export const Canvas = () => {
  const handleNodeSelect = useCallback((nodeId) => {
    selectNode(nodeId)
  }, [selectNode])

  return (
    <ReactFlow>
      {nodes.map((node) => (
        <Node key={node.id} onClick={() => handleNodeSelect(node.id)} />
      ))}
    </ReactFlow>
  )
}
```

---

This guide covers the most common patterns and use cases. For more detailed information, refer to the ARCHITECTURE.md file and source code comments.

**Last Updated:** April 2026
