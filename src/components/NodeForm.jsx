import { useState, useEffect } from 'react';

export default function NodeForm({ node, updateNodeData, deleteNode}) {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (node) {
      setFormData(node.data || {});
    }
  }, [node]);

  if (!node) {
    return <div style={{ padding: 10 }}>Select a node</div>;
  }

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    updateNodeData(node.id, formData);
  };

  return (
    <div style={{ padding: 10 }}>
      <h3>Edit {node.type} Node</h3>

      {/* START NODE */}
      {node.type === 'start' && (
        <>
          <input
            placeholder="Start Title"
            value={formData.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
          />
        </>
      )}

      {/* TASK NODE */}
      {node.type === 'task' && (
        <>
          <input
            placeholder="Title"
            value={formData.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
          />
          <input
            placeholder="Description"
            value={formData.description || ''}
            onChange={(e) => handleChange('description', e.target.value)}
          />
          <input
            placeholder="Assignee"
            value={formData.assignee || ''}
            onChange={(e) => handleChange('assignee', e.target.value)}
          />
          <input
            placeholder="Due Date"
            value={formData.dueDate || ''}
            onChange={(e) => handleChange('dueDate', e.target.value)}
          />
        </>
      )}

      {/* APPROVAL NODE */}
      {node.type === 'approval' && (
        <>
          <input
            placeholder="Title"
            value={formData.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
          />
          <input
            placeholder="Approver Role"
            value={formData.role || ''}
            onChange={(e) => handleChange('role', e.target.value)}
          />
        </>
      )}

      {/* END NODE */}
      {node.type === 'end' && (
        <>
          <input
            placeholder="End Message"
            value={formData.message || ''}
            onChange={(e) => handleChange('message', e.target.value)}
          />
        </>
      )}

      <button onClick={handleSave}>Save</button>

      <button
  onClick={() => deleteNode(node.id)}
  style={{
    padding: '8px',
    background: '#ff6b6b',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    color: 'white',
    marginTop: '10px'
  }}
>
  🗑 Delete Node
</button>
    </div>

  );
}