import React from 'react';
import { useWorkflowStore } from '../../store/workflowStore';
import { Download, RotateCcw } from 'lucide-react';

export const CanvasToolbar: React.FC = () => {
  const { nodes, edges, setNodes, setEdges } = useWorkflowStore();

  const exportWorkflow = () => {
    const workflow = { nodes, edges };
    const json = JSON.stringify(workflow, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workflow-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetWorkflow = () => {
    if (confirm('Reset workflow? This cannot be undone.')) {
      setNodes([
        {
          id: 'start-1',
          type: 'start',
          data: { label: 'Start' },
          position: { x: 250, y: 50 },
        },
      ]);
      setEdges([]);
    }
  };

  return (
    <div className="absolute top-4 right-4 flex gap-2 bg-white rounded-lg shadow-lg p-2 z-10 border border-gray-200">
      <button
        onClick={exportWorkflow}
        title="Export workflow as JSON"
        className="p-2 hover:bg-gray-100 rounded transition flex items-center gap-1 text-sm text-gray-700 hover:text-gray-900"
      >
        <Download size={16} />
        <span className="hidden sm:inline">Export</span>
      </button>
      <div className="w-px bg-gray-200"></div>
      <button
        onClick={resetWorkflow}
        title="Reset workflow"
        className="p-2 hover:bg-gray-100 rounded transition flex items-center gap-1 text-sm text-gray-700 hover:text-gray-900"
      >
        <RotateCcw size={16} />
        <span className="hidden sm:inline">Reset</span>
      </button>
    </div>
  );
};
