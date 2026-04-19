import React from 'react';
import { useWorkflowStore } from '../../store/workflowStore';
import { useNodeForm } from '../../hooks/useNodeForm';
import { FormInput } from './FormInput';
import { X, Trash2 } from 'lucide-react';

export const NodeFormPanel: React.FC = () => {
  const selectedNodeId = useWorkflowStore((state) => state.selectedNodeId);
  const deleteNode = useWorkflowStore((state) => state.deleteNode);
  const selectNode = useWorkflowStore((state) => state.selectNode);

  const { register, formConfig, nodeType, node } = useNodeForm(selectedNodeId);

  if (!selectedNodeId || !node) {
    return (
      <div className="w-96 border-l border-gray-200 bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center text-gray-400">
          <p className="text-sm">👈 Select a node to edit</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-96 border-l border-gray-200 bg-white overflow-y-auto shadow-lg flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 flex justify-between items-center">
        <div>
          <h3 className="font-bold text-base capitalize">
            {nodeType} Node
          </h3>
          <p className="text-xs text-blue-100 mt-1">{selectedNodeId}</p>
        </div>
        <button
          onClick={() => selectNode(null)}
          className="p-1 hover:bg-blue-600 rounded transition"
        >
          <X size={18} />
        </button>
      </div>

      {/* Form */}
      <form className="p-6 space-y-4 flex-1">
        {formConfig.fields.map((field) => (
          <div key={field.name}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <FormInput field={field} register={register} />
          </div>
        ))}
      </form>

      {/* Footer */}
      <div className="border-t border-gray-200 p-4 bg-gray-50">
        <button
          onClick={() => {
            deleteNode(selectedNodeId);
            selectNode(null);
          }}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg font-medium transition"
        >
          <Trash2 size={16} />
          Delete Node
        </button>
      </div>
    </div>
  );
};
