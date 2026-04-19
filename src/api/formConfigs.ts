import type { NodeFormConfig, NodeType } from '../types/workflow';

export const nodeFormConfigs: Record<NodeType, NodeFormConfig> = {
  start: {
    fields: [
      {
        name: 'label',
        label: 'Workflow Title',
        type: 'text',
        required: true,
        placeholder: 'e.g., Employee Onboarding',
      },
      {
        name: 'metadata',
        label: 'Metadata (JSON)',
        type: 'textarea',
        placeholder: '{"key": "value"}',
      },
    ],
  },
  task: {
    fields: [
      {
        name: 'label',
        label: 'Task Title',
        type: 'text',
        required: true,
        placeholder: 'e.g., Collect Documents',
      },
      {
        name: 'description',
        label: 'Description',
        type: 'textarea',
        placeholder: 'Describe the task...',
      },
      {
        name: 'assignee',
        label: 'Assignee',
        type: 'text',
        placeholder: 'HR Admin, Manager, etc.',
      },
      {
        name: 'dueDate',
        label: 'Due Date',
        type: 'date',
      },
      {
        name: 'customFields',
        label: 'Custom Fields (JSON)',
        type: 'textarea',
        placeholder: '{"fieldName": "fieldValue"}',
      },
    ],
  },
  approval: {
    fields: [
      {
        name: 'label',
        label: 'Approval Title',
        type: 'text',
        required: true,
        placeholder: 'e.g., Manager Approval',
      },
      {
        name: 'approverRole',
        label: 'Approver Role',
        type: 'select',
        options: [
          { label: 'Manager', value: 'manager' },
          { label: 'HRBP', value: 'hrbp' },
          { label: 'Director', value: 'director' },
          { label: 'Custom', value: 'custom' },
        ],
      },
      {
        name: 'autoApproveThreshold',
        label: 'Auto-Approve Threshold (%)',
        type: 'number',
        placeholder: '100',
      },
    ],
  },
  automated: {
    fields: [
      {
        name: 'label',
        label: 'Action Title',
        type: 'text',
        required: true,
        placeholder: 'e.g., Send Email Notification',
      },
      {
        name: 'actionId',
        label: 'Select Action',
        type: 'select',
        options: [
          { label: 'Send Email', value: 'send_email' },
          { label: 'Generate Document', value: 'generate_doc' },
          { label: 'Create Task', value: 'create_task' },
          { label: 'Send Slack Notification', value: 'slack_notify' },
        ],
      },
      {
        name: 'actionParams',
        label: 'Action Parameters (JSON)',
        type: 'textarea',
        placeholder: '{"to": "user@example.com", "subject": "..."}',
      },
    ],
  },
  end: {
    fields: [
      {
        name: 'label',
        label: 'End Message',
        type: 'text',
        required: true,
        placeholder: 'e.g., Onboarding Complete',
      },
      {
        name: 'showSummary',
        label: 'Show Summary',
        type: 'checkbox',
      },
    ],
  },
};
