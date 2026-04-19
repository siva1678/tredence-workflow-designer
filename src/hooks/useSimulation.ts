import { useState } from 'react';
import { simulateWorkflow } from '../api/mockApi';
import { validateWorkflow } from '../utils/validation';
import type { Workflow } from '../types/workflow';

export interface SimulationResult {
  steps: any[];
  success: boolean;
  errors: string[];
  validationErrors: string[];
  validationWarnings: string[];
  isRunning: boolean;
}

export const useSimulation = () => {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const runSimulation = async (workflow: Workflow) => {
    setIsLoading(true);

    // First validate
    const validation = validateWorkflow(workflow);

    if (!validation.isValid) {
      setResult({
        steps: [],
        success: false,
        errors: [],
        validationErrors: validation.errors,
        validationWarnings: validation.warnings,
        isRunning: false,
      });
      setIsLoading(false);
      return;
    }

    try {
      // Simulate execution
      const simulationResult = await simulateWorkflow({
        nodes: workflow.nodes,
        edges: workflow.edges,
      });

      setResult({
        ...simulationResult,
        validationErrors: [],
        validationWarnings: validation.warnings,
        isRunning: false,
      });
    } catch (error) {
      setResult({
        steps: [],
        success: false,
        errors: ['Failed to simulate workflow'],
        validationErrors: [],
        validationWarnings: validation.warnings,
        isRunning: false,
      });
    }

    setIsLoading(false);
  };

  const reset = () => {
    setResult(null);
  };

  return { result, isLoading, runSimulation, reset };
};
