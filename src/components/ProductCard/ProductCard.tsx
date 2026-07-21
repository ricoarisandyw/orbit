import { CSSProperties } from 'react';
import type { Product } from '../../types';

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
}

const styles: Record<string, CSSProperties> = {
    productCard: {
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '15px',
        backgroundColor: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s',
    },
    productImage: {
        width: '100%',
        height: '200px',
        backgroundColor: '#eee',
        marginBottom: '10px',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#999',
    },
    productTitle: {
        fontSize: '18px',
        fontWeight: 'bold',
        marginBottom: '8px',
        color: '#333',
    },
    productPrice: {
        fontSize: '20px',
        color: '#ff6b6b',
        fontWeight: 'bold',
        marginBottom: '15px',
    },
    addToCartBtn: {
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        padding: '10px 15px',
        borderRadius: '4px',
        cursor: 'pointer',
        width: '100%',
        fontSize: '14px',
    },
};

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
    return (
        <div style={styles.productCard}>
            <div style={styles.productImage}>圖片</div>
            <div style={styles.productTitle}>{product.name}</div>
            <div style={styles.productPrice}>NT$ {product.price.toLocaleString()}</div>
            <button style={styles.addToCartBtn} onClick={() => onAddToCart(product)}>
                加入購物車
            </button>
        </div>
    );
}
