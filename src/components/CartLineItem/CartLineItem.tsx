import { CSSProperties } from 'react';
import type { CartItem } from '../../types';

interface CartLineItemProps {
    item: CartItem;
    onUpdateQuantity: (productId: number, change: number) => void;
    onSetQuantity: (productId: number, quantity: number) => void;
    onRemove: (productId: number) => void;
}

const styles: Record<string, CSSProperties> = {
    cartItem: {
        display: 'flex',
        alignItems: 'center',
        padding: '15px 0',
        borderBottom: '1px solid #eee',
    },
    cartItemImage: {
        width: '60px',
        height: '60px',
        backgroundColor: '#eee',
        borderRadius: '4px',
        marginRight: '15px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#999',
        fontSize: '12px',
    },
    cartItemDetails: {
        flex: 1,
    },
    cartItemTitle: {
        fontSize: '14px',
        marginBottom: '5px',
    },
    cartItemPrice: {
        color: '#ff6b6b',
        fontWeight: 'bold',
    },
    quantityControls: {
        display: 'flex',
        alignItems: 'center',
        marginTop: '5px',
    },
    quantityBtn: {
        backgroundColor: '#f0f0f0',
        border: 'none',
        width: '25px',
        height: '25px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantityInput: {
        width: '50px',
        margin: '0 8px',
        textAlign: 'center',
        fontWeight: 'bold',
        border: '1px solid #ddd',
        borderRadius: '4px',
        padding: '4px',
    },
    removeBtn: {
        marginLeft: 'auto',
        background: 'none',
        border: 'none',
        color: '#ff6b6b',
        cursor: 'pointer',
        fontSize: '13px',
        textDecoration: 'underline',
    },
};

export function CartLineItem({ item, onUpdateQuantity, onSetQuantity, onRemove }: CartLineItemProps) {
    return (
        <div style={styles.cartItem}>
            <div style={styles.cartItemImage}>圖片</div>
            <div style={styles.cartItemDetails}>
                <div style={styles.cartItemTitle}>{item.product.name}</div>
                <div style={styles.cartItemPrice}>NT$ {item.product.price.toLocaleString()}</div>
                <div style={styles.quantityControls}>
                    <button style={styles.quantityBtn} onClick={() => onUpdateQuantity(item.product.id, -1)}>
                        -
                    </button>
                    <input
                        type="number"
                        min={1}
                        style={styles.quantityInput}
                        value={item.quantity}
                        onChange={(e) => {
                            const val = parseInt(e.target.value, 10);
                            onSetQuantity(item.product.id, isNaN(val) ? 0 : val);
                        }}
                    />
                    <button style={styles.quantityBtn} onClick={() => onUpdateQuantity(item.product.id, 1)}>
                        +
                    </button>
                    <button style={styles.removeBtn} onClick={() => onRemove(item.product.id)}>
                        移除
                    </button>
                </div>
            </div>
        </div>
    );
}
