import { CSSProperties } from 'react';
import { useCartStore } from '../../store/useCartStore';
import { CartLineItem } from '../CartLineItem';

interface CartSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onCheckout: () => void;
    onRequestRemove: (productId: number, productName: string) => void;
}

const styles: Record<string, CSSProperties> = {
    cartSidebar: {
        position: 'fixed',
        top: 0,
        right: '-400px',
        width: '400px',
        height: '100vh',
        backgroundColor: 'white',
        boxShadow: '-2px 0 10px rgba(0,0,0,0.1)',
        transition: 'right 0.3s ease',
        zIndex: 1000,
        padding: '20px',
        overflowY: 'auto',
        boxSizing: 'border-box',
    },
    cartHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        borderBottom: '1px solid #ddd',
        paddingBottom: '15px',
    },
    closeCart: {
        background: 'none',
        border: 'none',
        fontSize: '24px',
        cursor: 'pointer',
        color: '#999',
    },
    cartTotal: {
        marginTop: '20px',
        paddingTop: '20px',
        borderTop: '2px solid #ddd',
    },
    totalPrice: {
        fontSize: '24px',
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
    },
    checkoutBtn: {
        backgroundColor: '#ff6b6b',
        color: 'white',
        border: 'none',
        padding: '15px',
        width: '100%',
        marginTop: '15px',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: 'bold',
    },
};

export function CartSidebar({ isOpen, onClose, onCheckout, onRequestRemove }: CartSidebarProps) {
    const items = useCartStore((state) => state.items);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const setQuantity = useCartStore((state) => state.setQuantity);
    const totalPrice = useCartStore((state) =>
        state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    );

    const sidebarStyle: CSSProperties = {
        ...styles.cartSidebar,
        right: isOpen ? 0 : '-400px',
    };

    return (
        <div style={sidebarStyle}>
            <div style={styles.cartHeader}>
                <h2>購物車</h2>
                <button style={styles.closeCart} onClick={onClose}>
                    ×
                </button>
            </div>
            <div>
                {items.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#999', marginTop: 50 }}>購物車是空的</p>
                ) : (
                    items.map((item) => (
                        <CartLineItem
                            key={item.product.id}
                            item={item}
                            onUpdateQuantity={updateQuantity}
                            onSetQuantity={setQuantity}
                            onRemove={(productId) => onRequestRemove(productId, item.product.name)}
                        />
                    ))
                )}
            </div>
            <div style={styles.cartTotal}>
                <div style={styles.totalPrice}>總計: NT$ {totalPrice.toLocaleString()}</div>
                <button style={styles.checkoutBtn} onClick={onCheckout}>
                    結帳
                </button>
            </div>
        </div>
    );
}
