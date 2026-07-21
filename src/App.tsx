import { useState } from 'react';
import { Header } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import { SearchBox } from './components/SearchBox';
import { CartSidebar } from './components/CartSidebar';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ToastContainer } from './components/ToastContainer';
import { InvoiceModal } from './components/InvoiceModal';
import { useProducts } from './hooks/useProducts';
import { useConfirmDialog } from './hooks/useConfirmDialog';
import { useCartStore } from './store/useCartStore';
import { useToastStore } from './store/useToastStore';
import { useOrderStore } from './store/useOrderStore';
import type { Product, Order } from './types';

export function App() {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
    const { products, isLoading, searchTerm, setSearchTerm } = useProducts();
    const dialog = useConfirmDialog();

    const addToCart = useCartStore((state) => state.addToCart);
    const removeFromCart = useCartStore((state) => state.removeFromCart);
    const clearCart = useCartStore((state) => state.clearCart);
    const cartItems = useCartStore((state) => state.items);
    const totalPrice = useCartStore((state) => state.totalPrice());
    const showToast = useToastStore((state) => state.showToast);
    const addOrder = useOrderStore((state) => state.addOrder);

    function handleAddToCart(product: Product) {
        addToCart(product);
        showToast(`已將「${product.name}」加入購物車`);
    }

    function handleRequestRemove(productId: number, productName: string) {
        dialog.confirm('移除商品', `確定要將「${productName}」從購物車移除嗎？`, () => {
            removeFromCart(productId);
        });
    }

    function handleCheckout() {
        if (cartItems.length === 0) {
            showToast('購物車是空的');
            return;
        }
        dialog.confirm('確認結帳', '確定要結帳嗎？此動作將產生發票並清空購物車。', () => {
            const newOrder: Order = {
                id: `INV-${Date.now().toString().slice(-6)}`,
                createdAt: new Date().toLocaleString(),
                items: cartItems.map((item) => ({
                    product: item.product,
                    quantity: item.quantity,
                    subtotal: item.product.price * item.quantity,
                })),
                totalAmount: totalPrice,
            };

            addOrder(newOrder);
            clearCart();
            setIsCartOpen(false);
            setIsInvoiceOpen(true);
            showToast('結帳成功！已為您開立發票收據。');
        });
    }

    return (
        <>
            <div className="container">
                <Header
                    onToggleCart={() => setIsCartOpen((prev) => !prev)}
                    onOpenInvoice={() => setIsInvoiceOpen(true)}
                />
                <SearchBox value={searchTerm} onChange={setSearchTerm} />
                <ProductGrid products={products} isLoading={isLoading} onAddToCart={handleAddToCart} />
            </div>

            <CartSidebar
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                onCheckout={handleCheckout}
                onRequestRemove={handleRequestRemove}
            />

            <InvoiceModal
                isOpen={isInvoiceOpen}
                onClose={() => setIsInvoiceOpen(false)}
            />

            <ConfirmDialog
                isOpen={dialog.isOpen}
                title={dialog.title}
                message={dialog.message}
                onConfirm={dialog.handleConfirm}
                onCancel={dialog.close}
            />

            <ToastContainer />
        </>
    );
}


