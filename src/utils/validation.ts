import type { Workflow } from '../types/workflow';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export const validateWorkflow = (workflow: Workflow): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check for start node
  const startNodes = workflow.nodes.filter((n) => n.type === 'start');
  if (startNodes.length === 0) {
    errors.push('Workflow must have a Start node');
  } else if (startNodes.length > 1) {
    errors.push('Workflow can only have one Start node');
  }

  // Check for end node
  const endNodes = workflow.nodes.filter((n) => n.type === 'end');
  if (endNodes.length === 0) {
    errors.push('Workflow must have an End node');
  } else if (endNodes.length > 1) {
    errors.push('Workflow can only have one End node');
  }

  // Check for disconnected nodes
  const connectedNodes = new Set<string>();
  workflow.edges.forEach((edge) => {
    connectedNodes.add(edge.source);
    connectedNodes.add(edge.target);
  });

  workflow.nodes.forEach((node) => {
    if (node.type !== 'start' && !connectedNodes.has(node.id)) {
      warnings.push(`Node "${node.data.label}" is not connected`);
    }
  });

  // Check for cycles (simplified)
  if (hasCycle(workflow)) {
    errors.push('Workflow contains a cycle - this may cause infinite loops');
  }

  // Check for required fields
  workflow.nodes.forEach((node) => {
    if (!node.data.label || node.data.label.trim() === '') {
      errors.push(`Node ${node.id} is missing a label`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
};

// Simple cycle detection using DFS
const hasCycle = (workflow: Workflow): boolean => {
  const visited = new Set<string>();
  const recursionStack = new Set<string>();

  const dfs = (nodeId: string): boolean => {
    visited.add(nodeId);
    recursionStack.add(nodeId);

    const neighbors = workflow.edges
      .filter((e) => e.source === nodeId)
      .map((e) => e.target);

    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) return true;
      } else if (recursionStack.has(neighbor)) {
        return true;
      }
    }

    recursionStack.delete(nodeId);
    return false;
  };

  for (const node of workflow.nodes) {
    if (!visited.has(node.id)) {
      if (dfs(node.id)) return true;
    }
  }

  return false;
};

export const getWorkflowSerialized = (workflow: Workflow) => {
  return {
    nodes: workflow.nodes.map((n) => ({
      id: n.id,
      type: n.type,
      data: n.data,
    })),
    edges: workflow.edges.map((e) => ({
      source: e.source,
      target: e.target,
    })),
  };
};
