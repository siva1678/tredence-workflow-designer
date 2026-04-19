import React from 'react';

const NODE_TYPES = [
  { type: 'task', label: 'Task', icon: '📋', color: 'bg-blue-100', description: 'Human task' },
  { type: 'approval', label: 'Approval', icon: '✅', color: 'bg-orange-100', description: 'Approval step' },
  { type: 'automated', label: 'Automated', icon: '⚙️', color: 'bg-purple-100', description: 'System action' },
  { type: 'end', label: 'End', icon: '🏁', color: 'bg-red-100', description: 'Workflow end' },
];

export const NodePalette: React.FC = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('application/reactflow', nodeType);
  };

  return (
    <div className="bg-white border-r border-gray-200 p-4 w-52 overflow-y-auto shadow-sm">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-gray-700 mb-1">Add Nodes</h3>
        <p className="text-xs text-gray-500">Drag to canvas</p>
      </div>
      <div className="space-y-2">
        {NODE_TYPES.map((node) => (
          <div
            key={node.type}
            draggable
            onDragStart={(e) => onDragStart(e, node.type)}
            className={`${node.color} p-3 rounded-lg cursor-grab active:cursor-grabbing border border-gray-300 hover:shadow-md transition hover:scale-105 transform`}
          >
            <div className="text-2xl mb-1">{node.icon}</div>
            <div className="text-xs font-semibold text-gray-800">{node.label}</div>
            <div className="text-xs text-gray-600">{node.description}</div>
          </div>
        ))}
      </div>

      {/* Info Box */}
      <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-xs text-gray-700">
          <span className="font-semibold">💡 Tip:</span> Every workflow needs a Start node and an End node.
        </p>
      </div>
    </div>
  );
};
