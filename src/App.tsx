import { WorkflowCanvas } from './components/Canvas/WorkflowCanvas';
import { NodePalette } from './components/Sidebar/NodePalette';
import { NodeFormPanel } from './components/Forms/NodeFormPanel';
import { WorkflowSimulator } from './components/Sandbox/WorkflowSimulator';
import './App.css';

function App() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar with node palette */}
      <NodePalette />

      {/* Main canvas area */}
      <div className="flex-1 flex">
        {/* Canvas */}
        <div className="flex-1">
          <WorkflowCanvas />
        </div>

        {/* Form editing panel */}
        <NodeFormPanel />
      </div>

      {/* Workflow simulator (floating button) */}
      <WorkflowSimulator />
    </div>
  );
}

export default App;
