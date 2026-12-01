import { useState } from 'react';

export function CollapsibleCard({ title, children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section style={styles.card}>
      <header style={styles.header}>
        <h2 style={styles.title}>{title}</h2>
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
          style={styles.button}
        >
          {isOpen ? 'Ocultar' : 'Mostrar'}
        </button>
      </header>
      {isOpen && <div style={styles.body}>{children}</div>}
    </section>
  );
}

const styles = {
  card: {
    backgroundColor: '#1f2937',
    border: '1px solid #374151',
    borderRadius: '12px',
    padding: '20px',
    maxWidth: '450px',
    margin: '16px auto',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
    color: '#f9fafb',
    textAlign: 'left',
  },
  header: {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderBottom: '1px solid #374151',
    paddingBottom: '12px',
    marginBottom: '16px',
  },
  button: {
    backgroundColor: '#3b82f6',
    color: '#fff',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  body: {
    lineHeight: '1.5',
  },
};
