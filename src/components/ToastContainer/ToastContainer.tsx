import { CSSProperties } from 'react';
import { useToastStore } from '../../store/useToastStore';

const styles: Record<string, CSSProperties> = {
    toastContainer: {
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 3000,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    toast: {
        backgroundColor: '#333',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '6px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
        cursor: 'pointer',
    },
};

export function ToastContainer() {
    const toasts = useToastStore((state) => state.toasts);
    const removeToast = useToastStore((state) => state.removeToast);

    return (
        <div style={styles.toastContainer}>
            {toasts.map((toast) => (
                <div key={toast.id} style={styles.toast} onClick={() => removeToast(toast.id)}>
                    {toast.message}
                </div>
            ))}
        </div>
    );
}
