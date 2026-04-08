import { Calendar } from '@/components/Calendar';

export default function Home() {
  return (
    <main style={{
      display: 'flex',
      minHeight: '100vh',
      padding: '24px',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--muted)',
    }}>
      <Calendar />
    </main>
  );
}
