export default function StartNode({ data }) {
  return (
    <div
      style={{
        padding: 10,
        background: '#b2f2bb',
        borderRadius: 8,
        border: '1px solid green',
        fontSize: 12,
        boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
      }}
    >
      <div style={{ pointerEvents: 'none' }}>
        <strong>Start</strong>
        <div>{data.title || 'Start Workflow'}</div>
      </div>
    </div>
  );
}