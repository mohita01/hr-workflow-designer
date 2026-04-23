export default function ApprovalNode({ data }) {
  return (
    <div
      style={{
        padding: 10,
        background: '#ffe066',
        borderRadius: 8,
        minWidth: 150,
        border: '1px solid #f59f00',
        fontSize: 12,
        boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
      }}
    >
      <div style={{ pointerEvents: 'none' }}>
        <strong>Approval</strong>

        <div>
          <b>Title:</b> {data.title || 'Approval'}
        </div>

        {data.role && (
          <div>
            <b>Role:</b> {data.role}
          </div>
        )}
      </div>
    </div>
  );
}