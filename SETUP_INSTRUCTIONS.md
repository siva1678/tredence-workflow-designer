# Tredence HR Workflow Designer - Setup Instructions

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd tredence-workflow-designer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - Navigate to `http://localhost:5173`
   - You should see the workflow designer loaded

## 🎯 Usage Guide

### Creating Your First Workflow

1. **Drag nodes onto the canvas:**
   - Left sidebar shows available node types
   - Drag "Task", "Approval", "Automated Step", or "End" nodes
   - Start node is already on canvas

2. **Connect nodes:**
   - Click and hold on the bottom handle (circle) of a node
   - Drag to the top handle of another node
   - Release to create a connection

3. **Edit node properties:**
   - Click on any node to select it
   - Right panel shows the form for that node type
   - Fill in the fields - changes auto-save
   - Click the X to deselect

4. **Test your workflow:**
   - Click the "Test" button (floating button, bottom-right)
   - See validation errors or execution timeline
   - Errors will tell you what's wrong
   - Success shows step-by-step execution

5. **Export your workflow:**
   - Click "Export" button (top-right of canvas)
   - Saves workflow as JSON file

### Example: Simple Approval Flow

```
Start → Task (Collect Info) → Approval (Manager) → Automated (Send Email) → End
```

**Steps:**
1. Drag a "Task" node - label it "Collect Info"
2. Drag an "Approval" node - label it "Manager Approval"
3. Drag an "Automated Step" node - label it "Send Email"
4. Drag an "End" node
5. Connect them in order
6. Click "Test" to validate
7. Click "Export" to save

## 📋 Node Types Reference

### Start Node
- Entry point of workflow
- Required: Workflow Title
- Optional: Metadata (JSON)

### Task Node
- Represents a human task
- Required: Task Title
- Optional: Description, Assignee, Due Date, Custom Fields

### Approval Node
- Requires approval/review
- Required: Approval Title
- Optional: Approver Role, Auto-Approve Threshold

### Automated Step Node
- System-triggered action
- Required: Action Title
- Optional: Action Type, Parameters (JSON)

### End Node
- Workflow completion point
- Required: End Message
- Optional: Show Summary flag

## 🔧 Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check (TypeScript)
npm run build

# Lint (if ESLint added)
npm run lint
```

## 📂 Project Structure

```
tredence-workflow-designer/
├── src/
│   ├── components/          # React components
│   ├── hooks/               # Custom React hooks
│   ├── api/                 # Mock API & configs
│   ├── types/               # TypeScript definitions
│   ├── utils/               # Utilities
│   ├── store/               # Zustand store
│   ├── App.tsx              # Main app component
│   ├── index.css            # Global styles
│   └── main.tsx             # Entry point
├── dist/                    # Built files (after npm run build)
├── node_modules/            # Dependencies
├── package.json             # Project metadata
├── tsconfig.json            # TypeScript config
├── vite.config.ts           # Vite config
├── tailwind.config.js       # Tailwind config
├── postcss.config.js        # PostCSS config
└── README.md                # Full documentation
```

## 🐛 Troubleshooting

### Port 5173 already in use?
```bash
npm run dev -- --port 3000
```

### Dependencies not installing?
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build fails?
```bash
npm run build
```
If errors persist, check that Node.js version is 16+:
```bash
node --version
```

### Changes not reflecting?
- Hard refresh browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Clear browser cache if needed

## 📚 Key Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **React Flow** - Workflow canvas
- **React Hook Form** - Form management
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## 🎨 Customization

### Adding a New Node Type

1. Add to `src/types/workflow.ts`:
   ```typescript
   export type NodeType = '...' | 'newType';
   ```

2. Add form config in `src/api/formConfigs.ts`:
   ```typescript
   newType: {
     fields: [
       { name: 'label', label: 'Title', type: 'text', required: true },
       // ... more fields
     ]
   }
   ```

3. Update node colors in `BaseNode.tsx`:
   ```typescript
   newType: 'border-blue-500 bg-blue-50',
   ```

### Styling Changes

- Tailwind CSS classes in components
- Global styles in `src/index.css`
- React Flow styles in `src/index.css`

## 💡 Tips & Tricks

1. **Multi-select nodes:** Not implemented, but can be added
2. **Keyboard shortcuts:** Can add with event listeners
3. **Undo/Redo:** Available as extension (use Immer)
4. **Auto-layout:** Can use Dagre algorithm
5. **Dark mode:** Can be added with Tailwind theme toggle

## 🔗 Useful Links

- [React Flow Documentation](https://reactflow.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [React Hook Form Documentation](https://react-hook-form.com/)
- [Zustand Documentation](https://zustand-demo.vercel.app/)

## 📞 Support

For issues or questions:
1. Check the README.md for detailed architecture
2. Review component comments for implementation details
3. Look at form configs for node type specifications

## 🎯 Next Steps

1. Explore the UI and get familiar with the workflow designer
2. Create test workflows to understand the flow
3. Review the code to understand the architecture
4. Customize for your specific needs
5. Deploy to production when ready

---

Happy workflow designing! 🎉
