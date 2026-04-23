export default function Sidebar() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const itemStyle = {
    padding: '10px',
    background: 'white',
    border: '1px solid #ddd',
    borderRadius: '8px',
    cursor: 'grab',
    textAlign: 'center',
    fontWeight: '500',
    transition: '0.2s',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      
      <div
        draggable
        onDragStart={(e) => onDragStart(e, 'start')}
        style={{ ...itemStyle, background: '#d3f9d8', borderColor: '#69db7c' }}
      >
        Start
      </div>

      <div
        draggable
        onDragStart={(e) => onDragStart(e, 'task')}
        style={{ ...itemStyle, background: '#d0ebff', borderColor: '#339af0' }}
      >
        Task
      </div>

      <div
        draggable
        onDragStart={(e) => onDragStart(e, 'approval')}
        style={{ ...itemStyle, background: '#fff3bf', borderColor: '#f59f00' }}
      >
        Approval
      </div>

      <div
        draggable
        onDragStart={(e) => onDragStart(e, 'end')}
        style={{ ...itemStyle, background: '#ffc9c9', borderColor: '#fa5252' }}
      >
        End
      </div>

    </div>
  );
}