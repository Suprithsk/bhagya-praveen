export default function GoldDivider() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, margin: '1.5rem 0' }}>
      <span style={{ display: 'block', height: 1, width: 64, background: 'var(--gold-soft)' }} />
      <span style={{ color: 'var(--gold)', fontSize: '1.125rem' }}>❀</span>
      <span style={{ display: 'block', height: 1, width: 64, background: 'var(--gold-soft)' }} />
    </div>
  );
}
