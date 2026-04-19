import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useWorkflowStore } from '../store/workflowStore';
import { nodeFormConfigs } from '../api/formConfigs';
import type { NodeType } from '../types/workflow';

export const useNodeForm = (nodeId: string | null) => {
  const { nodes, updateNode } = useWorkflowStore();
  const node = nodes.find((n) => n.id === nodeId);
  const nodeType = (node?.type as NodeType) || 'task';
  const formConfig = nodeFormConfigs[nodeType];

  const { register, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      label: node?.data?.label || '',
      ...node?.data,
    },
  });

  // Update form values when node changes
  useEffect(() => {
    if (node) {
      setValue('label', node.data.label || '');
      Object.keys(node.data).forEach((key) => {
        setValue(key as any, node.data[key]);
      });
    }
  }, [node, setValue]);

  // Auto-save on blur
  useEffect(() => {
    const subscription = watch((data) => {
      if (nodeId) {
        const timer = setTimeout(() => {
          updateNode(nodeId, { data });
        }, 500);
        return () => clearTimeout(timer);
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, nodeId, updateNode]);

  return {
    register,
    handleSubmit,
    watch,
    setValue,
    formConfig,
    nodeType,
    node,
    onSubmit: (formData: any) => {
      if (nodeId) {
        updateNode(nodeId, { data: formData });
      }
    },
  };
};
