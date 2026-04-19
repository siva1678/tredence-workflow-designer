import { create } from 'zustand';
import type { WorkflowNode, WorkflowEdge, NodeType } from '../types/workflow';

interface WorkflowState {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodeId: string | null;
  
  // Node operations
  addNode: (type: NodeType, position: { x: number; y: number }) => void;
  updateNode: (id: string, data: Partial<WorkflowNode>) => void;
  deleteNode: (id: string) => void;
  selectNode: (id: string | null) => void;
  
  // Edge operations
  addEdge: (source: string, target: string) => void;
  deleteEdge: (edgeId: string) => void;
  
  // Batch operations
  setNodes: (nodes: WorkflowNode[]) => void;
  setEdges: (edges: WorkflowEdge[]) => void;
}

export const useWorkflowStore = create<WorkflowState>((set) => ({
  nodes: [
    {
      id: 'start-1',
      type: 'start',
      data: { label: 'Start' },
      position: { x: 250, y: 50 },
    },
  ],
  edges: [],
  selectedNodeId: null,

  addNode: (type, position) =>
    set((state) => {
      const newNode: WorkflowNode = {
        id: `${type}-${Date.now()}`,
        type,
        data: { label: type.charAt(0).toUpperCase() + type.slice(1) },
        position,
      };
      return { nodes: [...state.nodes, newNode] };
    }),

  updateNode: (id, data) =>
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === id ? { ...node, ...data } : node
      ),
    })),

  deleteNode: (id) =>
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== id),
      edges: state.edges.filter(
        (edge) => edge.source !== id && edge.target !== id
      ),
    })),

  selectNode: (id) => set({ selectedNodeId: id }),

  addEdge: (source, target) =>
    set((state) => ({
      edges: [
        ...state.edges,
        {
          id: `edge-${source}-${target}-${Date.now()}`,
          source,
          target,
        },
      ],
    })),

  deleteEdge: (edgeId) =>
    set((state) => ({
      edges: state.edges.filter((edge) => edge.id !== edgeId),
    })),

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
}));
