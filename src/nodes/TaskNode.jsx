export default function TaskNode({ data }) {
  return (
    <div
      style={{
        padding: 10,
        background: '#d0ebff',
        borderRadius: 8,
        minWidth: 150,
        border: '1px solid #339af0',
        fontSize: 12,
        boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
      }}
    >
      <div style={{ pointerEvents: 'none' }}>
        <strong>Task</strong>

        <div>
          <b>Title:</b> {data.title || 'Untitled'}
        </div>

        {data.assignee && (
          <div>
            <b>Assignee:</b> {data.assignee}
          </div>
        )}

        {data.dueDate && (
          <div>
            <b>Due:</b> {data.dueDate}
          </div>
        )}
      </div>
    </div>
  );
}