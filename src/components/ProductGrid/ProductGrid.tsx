import { CSSProperties } from 'react';
import type { Product } from '../../types';
import { ProductCard } from '../ProductCard';

interface ProductGridProps {
    products: Product[];
    isLoading: boolean;
    onAddToCart: (product: Product) => void;
}

const styles: Record<string, CSSProperties> = {
    productsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        marginBottom: '30px',
    },
};

export function ProductGrid({ products, isLoading, onAddToCart }: ProductGridProps) {
    if (isLoading) {
        return <div style={{ textAlign: 'center', padding: 20, color: '#999' }}>載入商品中...</div>;
    }

    if (products.length === 0) {
        return <div style={{ textAlign: 'center', padding: 20, color: '#999' }}>找不到符合的商品</div>;
    }

    return (
        <div style={styles.productsGrid}>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
        </div>
    );
}
