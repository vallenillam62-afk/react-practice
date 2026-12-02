import { useState } from 'react';

export function Contact() {
    const [sent, setSent] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        setSent(true);
    }

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'left' }}>
            <h2>Contacto</h2>

            {sent && (
                <p style={{ color: '#86efac', marginBottom: '16px' }}>
                    Tu mensaje ha sido enviado.
                </p>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    Nombre
                    <input
                        type="text"
                        name="name"
                        required
                        style={styles.input}
                    />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    Correo electrónico
                    <input
                        type="email"
                        name="email"
                        required
                        style={styles.input}
                    />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    Mensaje
                    <textarea
                        name="message"
                        rows="5"
                        required
                        style={styles.input}
                    />
                </label>

                <button type="submit" style={styles.button}>
                    Enviar
                </button>
            </form>
        </div>
    );
}

const styles = {
    input: {
        boxSizing: 'border-box',
        width: '100%',
        padding: '10px',
        border: '1px solid #374151',
        borderRadius: '6px',
        backgroundColor: '#1f2937',
        color: '#f9fafb',
    },
    button: {
        alignSelf: 'flex-start',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '6px',
        backgroundColor: '#38bdf8',
        color: '#0f172a',
        fontWeight: 'bold',
        cursor: 'pointer',
    },
};
