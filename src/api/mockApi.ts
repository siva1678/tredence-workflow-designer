import type { AutomationAction } from '../types/workflow';

// Mock automation actions
const automationActions: AutomationAction[] = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject', 'body'],
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient', 'format'],
  },
  {
    id: 'create_task',
    label: 'Create Task',
    params: ['title', 'assignee', 'dueDate'],
  },
  {
    id: 'slack_notify',
    label: 'Send Slack Notification',
    params: ['channel', 'message'],
  },
];

/**
 * GET /automations
 * Returns list of available automation actions
 */
export const fetchAutomationActions = async (): Promise<
  AutomationAction[]
> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(automationActions), 300);
  });
};

export interface SimulationStep {
  nodeId: string;
  nodeType: string;
  nodeName: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  timestamp: string;
  details?: string;
}

/**
 * POST /simulate
 * Accepts workflow JSON and returns step-by-step execution
 */
export const simulateWorkflow = async (workflow: {
  nodes: any[];
  edges: any[];
}): Promise<{ steps: SimulationStep[]; success: boolean; errors: string[] }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const errors: string[] = [];
      const steps: SimulationStep[] = [];

      // Validate workflow structure
      if (workflow.nodes.length === 0) {
        resolve({
          steps: [],
          success: false,
          errors: ['No nodes in workflow'],
        });
        return;
      }

      // Check for start node
      const hasStart = workflow.nodes.some((n) => n.type === 'start');
      if (!hasStart) {
        errors.push('Workflow must have a Start node');
      }

      // Check for end node
      const hasEnd = workflow.nodes.some((n) => n.type === 'end');
      if (!hasEnd) {
        errors.push('Workflow must have an End node');
      }

      // Simulate execution
      workflow.nodes.forEach((node, index) => {
        steps.push({
          nodeId: node.id,
          nodeType: node.type,
          nodeName: node.data?.label || `${node.type} Node`,
          status: 'completed',
          timestamp: new Date(Date.now() + index * 1000).toISOString(),
          details: `Step ${index + 1}: ${node.data?.label || node.type}`,
        });
      });

      resolve({
        steps,
        success: errors.length === 0,
        errors,
      });
    }, 500);
  });
};
