import { CSSProperties } from 'react';
import { useCartStore } from '../../store/useCartStore';

interface HeaderProps {
    onToggleCart: () => void;
    onOpenInvoice: () => void;
}

const styles: Record<string, CSSProperties> = {
    header: {
        backgroundColor: '#333',
        color: 'white',
        padding: '20px',
        marginBottom: '30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: '6px',
    },
    title: {
        display: 'inline-block',
        fontSize: '24px',
    },
    headerActions: {
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
    },
    navBtn: {
        background: 'transparent',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        color: '#cbd5e1',
        padding: '8px 16px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '14px',
        transition: 'all 0.2s ease',
    },
    cartIcon: {
        float: 'right',
        cursor: 'pointer',
        backgroundColor: '#ff6b6b',
        padding: '10px 16px',
        borderRadius: '5px',
        position: 'relative',
        fontWeight: 'bold',
    },
    cartCount: {
        position: 'absolute',
        top: '-5px',
        right: '-5px',
        backgroundColor: '#fff',
        color: '#ff6b6b',
        borderRadius: '50%',
        width: '25px',
        height: '25px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '12px',
        fontWeight: 'bold',
    },
};

export function Header({ onToggleCart, onOpenInvoice }: HeaderProps) {
    const totalQuantity = useCartStore((state) => state.totalQuantity());

    return (
        <header style={styles.header}>
            <h1 style={styles.title}>精品商店</h1>
            <div style={styles.headerActions}>
                <button style={styles.navBtn} onClick={onOpenInvoice}>
                    🧾 訂單發票
                </button>
                <div style={styles.cartIcon} onClick={onToggleCart}>
                    🛒 購物車
                    <div style={styles.cartCount}>{totalQuantity}</div>
                </div>
            </div>
        </header>
    );
}
