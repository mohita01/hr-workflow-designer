import { useState, useCallback } from 'react';
import { ReactFlow, addEdge, useNodesState, useEdgesState } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import Sidebar from './Sidebar';
import StartNode from '../nodes/StartNode';
import TaskNode from '../nodes/TaskNode';
import ApprovalNode from '../nodes/ApprovalNode';
import EndNode from '../nodes/EndNode';
import NodeForm from './NodeForm';
import { simulateWorkflow } from '../api/mockApi';


let id = 0;
const getId = () => `${id++}`;

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  end: EndNode,
};

export default function Canvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [logs, setLogs] = useState([]);

  const deleteNode = (id) => {
    setNodes((nds) => nds.filter((node) => node.id !== id));

    setEdges((eds) =>
      eds.filter((edge) => edge.source !== id && edge.target !== id)
    );

    setSelectedNode(null);
  };

  const runWorkflow = () => {
    const result = simulateWorkflow(nodes, edges);
    setLogs(result);
};

  const onNodeClick = (_, node) => {
    setSelectedNode(node);
};

  const onConnect = (params) =>
    setEdges((eds) => addEdge(params, eds));

  const updateNodeData = (id, newData) => {
  setNodes((nds) =>
    nds.map((node) =>
      node.id === id
        ? { ...node, data: { ...node.data, ...newData } }
        : node
    )
  );
};

  const onDrop = useCallback((event) => {
  event.preventDefault();

  const type = event.dataTransfer.getData('application/reactflow');

  const bounds = event.currentTarget.getBoundingClientRect();

  const position = {
    x: event.clientX - bounds.left,
    y: event.clientY - bounds.top,
  };

  const newNode = {
    id: getId(),
    type: type,
    position,
    data: { label: type },
  };


  setNodes((nds) => [...nds, newNode]);
}, []);

  return (
  <div style={{ display: 'flex', height: '100vh', fontFamily: 'sans-serif' }}>
    
    {/* Sidebar */}
    <div style={{
      width: '180px',
      padding: '15px',
      borderRight: '1px solid #ddd',
      background: '#f8f9fa'
    }}>
      <Sidebar />
    </div>

    {/* Canvas */}
    <div
      style={{ flex: 1 }}
      onDrop={onDrop}
      onDragOver={(e) => e.preventDefault()}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        onNodeClick={onNodeClick}
        style={{ background: '#f8f9fa' }}
      />
    </div>

    {/* Right Panel */}
    <div style={{
      width: '280px',
      borderLeft: '1px solid #ddd',
      padding: '15px',
      background: '#f8f9fa'
    }}>

      <button
        onClick={runWorkflow}
        style={{
          width: '100%',
          padding: '10px',
          background: '#339af0',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          marginBottom: '15px',
          cursor: 'pointer'
        }}
      >
        ▶ Run Workflow
      </button>

      <NodeForm
        node={selectedNode}
        updateNodeData={updateNodeData}
        deleteNode={deleteNode}
      />

      <h4 style={{ marginTop: '20px' }}>Execution Log</h4>

      <div style={{
        background: 'white',
        padding: '10px',
        borderRadius: '6px',
        border: '1px solid #ddd',
        maxHeight: '200px',
        overflowY: 'auto'
      }}>
        <div style={{
  background: '#ffffff',
  padding: '12px',
  borderRadius: '8px',
  border: '1px solid #dee2e6',
  maxHeight: '220px',
  overflowY: 'auto'
}}>
  {logs.map((log) => (
    <div
      key={log.step}
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '8px 10px',
        borderBottom: '1px solid #f1f3f5',
        fontSize: '14px'
      }}
    >
      <span style={{ fontWeight: '600' }}>
        Step {log.step}
      </span>

      <span style={{ color: '#495057' }}>
        {log.message}
      </span>
    </div>
  ))}
</div>
      </div>

    </div>

  </div>
);
}