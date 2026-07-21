import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { Product } from '../types';

async function fetchProducts(): Promise<Product[]> {
    const res = await fetch('/data/products.json');
    if (!res.ok) {
        throw new Error('Failed to fetch products');
    }
    return res.json();
}

export function useProducts() {
    const [searchTerm, setSearchTerm] = useState('');

    const { data: products = [], isLoading, error } = useQuery({
        queryKey: ['products'],
        queryFn: fetchProducts,
    });

    const filteredProducts = useMemo(() => {
        if (!searchTerm.trim()) return products;
        return products.filter((product) =>
            product.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
        );
    }, [products, searchTerm]);

    return { products: filteredProducts, isLoading, error, searchTerm, setSearchTerm };
}

