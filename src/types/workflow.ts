export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface NodeData {
  label?: string;
  [key: string]: any;
}

export interface WorkflowNode {
  id: string;
  type: NodeType;
  data: NodeData;
  position?: { x: number; y: number };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}

export interface Workflow {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface FormFieldConfig {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'date' | 'number' | 'select' | 'checkbox';
  required?: boolean;
  options?: { label: string; value: string }[];
  placeholder?: string;
}

export interface NodeFormConfig {
  fields: FormFieldConfig[];
  validation?: Record<string, any>;
}
