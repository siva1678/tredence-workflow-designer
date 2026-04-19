import { useCallback, useEffect } from 'react';
import ReactFlow, {
  type Connection,
  useNodesState,
  useEdgesState,
  Background,
  Controls,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowStore } from '../../store/workflowStore';
import { nodeTypes } from '../Nodes';
import { CanvasToolbar } from './CanvasToolbar';

export const WorkflowCanvas: React.FC = () => {
  const {
    nodes: storeNodes,
    edges: storeEdges,
    addNode,
    addEdge: addEdgeToStore,
    setNodes: setStoreNodes,
  } = useWorkflowStore();

  const [nodes, setNodes, onNodesChange] = useNodesState(
    storeNodes.map((n) => ({
      ...n,
      position: n.position || { x: 0, y: 0 },
    }))
  );
  const [edges, setEdges, onEdgesChange] = useEdgesState(
    storeEdges as any
  );

  // Sync store with React Flow when store changes
  useEffect(() => {
    setNodes(
      storeNodes.map((n) => ({
        ...n,
        position: n.position || { x: 0, y: 0 },
      }))
    );
  }, [storeNodes, setNodes]);

  useEffect(() => {
    setEdges(storeEdges as any);
  }, [storeEdges, setEdges]);

  // Sync React Flow changes back to store
  const handleNodesChange = useCallback(
    (changes: any) => {
      onNodesChange(changes);
      // Update store with new positions
      const updatedNodes = nodes.map((n) => ({
        ...storeNodes.find((sn) => sn.id === n.id) || storeNodes[0],
        position: n.position,
      }));
      setStoreNodes(updatedNodes);
    },
    [onNodesChange, nodes, storeNodes, setStoreNodes]
  );

  const handleEdgesChange = useCallback(
    (changes: any) => {
      onEdgesChange(changes);
    },
    [onEdgesChange]
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      if (connection.source && connection.target) {
        addEdgeToStore(connection.source, connection.target);
      }
    },
    [addEdgeToStore]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');

      if (!type) return;

      const reactFlowBounds = event.currentTarget.getBoundingClientRect();
      const position = {
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      };

      addNode(type as any, position);
    },
    [addNode]
  );

  return (
    <div className="relative w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={onConnect}
        onDragOver={onDragOver}
        onDrop={onDrop}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
      <CanvasToolbar />
    </div>
  );
};
