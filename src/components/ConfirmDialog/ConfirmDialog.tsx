import { CSSProperties } from 'react';

interface ConfirmDialogProps {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

const styles: Record<string, CSSProperties> = {
    dialogOverlay: {
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
    },
    dialogBox: {
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '25px',
        width: '90%',
        maxWidth: '360px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
    },
    dialogTitle: {
        marginBottom: '10px',
        color: '#333',
    },
    dialogMessage: {
        color: '#555',
        marginBottom: '20px',
        lineHeight: 1.5,
    },
    dialogActions: {
        display: 'flex',
        gap: '10px',
    },
    dialogBtn: {
        flex: 1,
        padding: '10px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold',
    },
    dialogBtnCancel: {
        backgroundColor: '#f0f0f0',
        color: '#333',
    },
    dialogBtnConfirm: {
        backgroundColor: '#ff6b6b',
        color: 'white',
    },
};

export function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel }: ConfirmDialogProps) {
    if (!isOpen) return null;

    return (
        <div style={styles.dialogOverlay} onClick={onCancel}>
            <div style={styles.dialogBox} onClick={(e) => e.stopPropagation()}>
                <h3 style={styles.dialogTitle}>{title}</h3>
                <p style={styles.dialogMessage}>{message}</p>
                <div style={styles.dialogActions}>
                    <button
                        style={{ ...styles.dialogBtn, ...styles.dialogBtnCancel }}
                        onClick={onCancel}
                    >
                        取消
                    </button>
                    <button
                        style={{ ...styles.dialogBtn, ...styles.dialogBtnConfirm }}
                        onClick={onConfirm}
                    >
                        確認
                    </button>
                </div>
            </div>
        </div>
    );
}
