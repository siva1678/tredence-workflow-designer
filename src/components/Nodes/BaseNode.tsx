import React from 'react';
import { Handle, Position } from 'reactflow';
import { useWorkflowStore } from '../../store/workflowStore';

interface BaseNodeProps {
  id: string;
  data: { label: string };
  type: string;
  isConnectable: boolean;
}

export const BaseNode: React.FC<BaseNodeProps> = ({
  id,
  data,
  type,
  isConnectable,
}) => {
  const selectNode = useWorkflowStore((state) => state.selectNode);
  const selectedNodeId = useWorkflowStore((state) => state.selectedNodeId);
  const isSelected = selectedNodeId === id;

  const getNodeColor = () => {
    const colors: Record<string, string> = {
      start: 'border-green-500 bg-green-50',
      task: 'border-blue-500 bg-blue-50',
      approval: 'border-orange-500 bg-orange-50',
      automated: 'border-purple-500 bg-purple-50',
      end: 'border-red-500 bg-red-50',
    };
    return colors[type] || 'border-gray-500 bg-gray-50';
  };

  const getNodeIcon = () => {
    const icons: Record<string, string> = {
      start: '▶️',
      task: '📋',
      approval: '✅',
      automated: '⚙️',
      end: '🏁',
    };
    return icons[type] || '◉';
  };

  return (
    <div
      className={`px-4 py-3 rounded-lg border-2 cursor-pointer transition-all min-w-[140px] ${getNodeColor()} ${
        isSelected ? 'ring-2 ring-red-400 shadow-lg' : 'shadow-md'
      }`}
      onClick={() => selectNode(isSelected ? null : id)}
    >
      <div className="text-xl mb-1">{getNodeIcon()}</div>
      <div className="text-sm font-semibold text-gray-800 truncate">
        {data.label || type}
      </div>
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
      />
    </div>
  );
};
