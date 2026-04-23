export default function EndNode({ data }) {
  return (
    <div
      style={{
        padding: 10,
        background: '#ffa8a8',
        borderRadius: 8,
        border: '1px solid red',
        fontSize: 12,
        boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
      }}
    >
      <div style={{ pointerEvents: 'none' }}>
        <strong>End</strong>
        <div>{data.message || 'End Workflow'}</div>
      </div>
    </div>
  );
}