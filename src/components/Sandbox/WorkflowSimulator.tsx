import React, { useState } from 'react';
import { useWorkflowStore } from '../../store/workflowStore';
import { useSimulation } from '../../hooks/useSimulation';
import { Play, AlertCircle, CheckCircle, X } from 'lucide-react';

export const WorkflowSimulator: React.FC = () => {
  const { nodes, edges } = useWorkflowStore();
  const { result, isLoading, runSimulation, reset } = useSimulation();
  const [isOpen, setIsOpen] = useState(false);

  const handleSimulate = () => {
    const workflow = { nodes, edges };
    runSimulation(workflow);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-full p-4 shadow-lg transition hover:shadow-xl flex items-center gap-2 z-40"
      >
        <Play size={20} />
        {!isOpen && <span className="text-sm font-medium hidden sm:inline">Test</span>}
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50">
          <div className="bg-white w-full max-w-2xl rounded-t-lg shadow-2xl max-h-[80vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex justify-between items-center">
              <h2 className="text-xl font-bold">Workflow Test Sandbox</h2>
              <button
                onClick={() => {
                  setIsOpen(false);
                  reset();
                }}
                className="text-2xl hover:opacity-80 transition"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {!result ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">🧪</div>
                  <p className="text-gray-600 mb-6">
                    Click the button below to simulate your workflow execution
                  </p>
                  <button
                    onClick={handleSimulate}
                    disabled={isLoading}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-medium flex items-center gap-2 mx-auto transition"
                  >
                    <Play size={18} />
                    {isLoading ? 'Running...' : 'Run Simulation'}
                  </button>
                </div>
              ) : (
                <div>
                  {/* Validation Errors */}
                  {result.validationErrors.length > 0 && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                        <div>
                          <h4 className="font-semibold text-red-800 mb-2">
                            ❌ Validation Errors
                          </h4>
                          <ul className="space-y-1">
                            {result.validationErrors.map((error, idx) => (
                              <li key={idx} className="text-sm text-red-700">
                                • {error}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Validation Warnings */}
                  {result.validationWarnings.length > 0 && (
                    <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="text-yellow-600 flex-shrink-0 mt-0.5" size={20} />
                        <div>
                          <h4 className="font-semibold text-yellow-800 mb-2">
                            ⚠️ Warnings
                          </h4>
                          <ul className="space-y-1">
                            {result.validationWarnings.map((warning, idx) => (
                              <li key={idx} className="text-sm text-yellow-700">
                                • {warning}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Success Status */}
                  {result.success && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                      <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                      <div>
                        <p className="font-semibold text-green-800">
                          ✅ Validation Passed!
                        </p>
                        <p className="text-sm text-green-700">
                          Workflow structure is valid and executable.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Execution Steps */}
                  {result.steps.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-4">
                        ⏱️ Execution Timeline ({result.steps.length} steps)
                      </h3>
                      <div className="space-y-3">
                        {result.steps.map((step, idx) => (
                          <div
                            key={idx}
                            className="flex gap-4 pb-4 border-b border-gray-200 last:border-b-0"
                          >
                            <div className="flex flex-col items-center">
                              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                                {idx + 1}
                              </div>
                              {idx < result.steps.length - 1 && (
                                <div className="w-0.5 h-8 bg-blue-200 mt-2" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <span className="font-semibold text-gray-800">
                                  {step.nodeName}
                                </span>
                                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                                  {step.nodeType}
                                </span>
                                <span
                                  className={`text-xs px-2 py-1 rounded font-medium ${
                                    step.status === 'completed'
                                      ? 'bg-green-100 text-green-700'
                                      : 'bg-gray-100 text-gray-700'
                                  }`}
                                >
                                  {step.status}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600">
                                {step.details}
                              </p>
                              <p className="text-xs text-gray-400 mt-1">
                                {new Date(step.timestamp).toLocaleTimeString()}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-6 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => {
                        reset();
                      }}
                      className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition"
                    >
                      Clear
                    </button>
                    <button
                      onClick={handleSimulate}
                      disabled={isLoading}
                      className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition"
                    >
                      {isLoading ? 'Running...' : 'Run Again'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
