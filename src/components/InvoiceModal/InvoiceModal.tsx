import { CSSProperties } from 'react';
import { useOrderStore } from '../../store/useOrderStore';

interface InvoiceModalProps {
    isOpen: boolean;
    onClose: () => void;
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
    invoiceModalBox: {
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '28px',
        width: '90%',
        maxWidth: '600px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
    },
    invoiceHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    invoiceHeaderTitle: {
        color: '#0f172a',
        fontSize: '20px',
        marginBottom: '6px',
    },
    invoiceMeta: {
        color: '#64748b',
        fontSize: '13px',
        marginBottom: '2px',
    },
    statusBadgePaid: {
        backgroundColor: '#dcfce7',
        color: '#166534',
        padding: '4px 12px',
        borderRadius: '20px',
        fontWeight: 'bold',
        fontSize: '13px',
    },
    closeBtn: {
        background: 'none',
        border: 'none',
        fontSize: '24px',
        cursor: 'pointer',
        color: '#999',
    },
    divider: {
        border: 'none',
        borderTop: '1px solid #e2e8f0',
        margin: '20px 0',
    },
    invoiceTableWrapper: {
        maxHeight: '280px',
        overflowY: 'auto',
    },
    invoiceTable: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    invoiceTh: {
        textAlign: 'left',
        padding: '10px 12px',
        backgroundColor: '#f8fafc',
        color: '#475569',
        fontSize: '13px',
        borderBottom: '2px solid #e2e8f0',
    },
    invoiceTd: {
        padding: '12px',
        borderBottom: '1px solid #f1f5f9',
        color: '#334155',
        fontSize: '14px',
    },
    invoiceFooter: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    totalRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#0f172a',
    },
    totalAmount: {
        fontSize: '22px',
        color: '#ff6b6b',
    },
    invoiceActions: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px',
    },
    primaryBtn: {
        backgroundColor: '#ff6b6b',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '14px',
    },
    secondaryBtn: {
        backgroundColor: '#f1f5f9',
        color: '#334155',
        border: '1px solid #cbd5e1',
        padding: '10px 20px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '14px',
    },
    orderChips: {
        display: 'flex',
        gap: '8px',
        flexWrap: 'wrap',
        marginTop: '8px',
    },
    chip: {
        backgroundColor: '#f1f5f9',
        border: '1px solid #cbd5e1',
        borderRadius: '20px',
        padding: '4px 12px',
        cursor: 'pointer',
        fontSize: '12px',
        color: '#475569',
    },
    chipActive: {
        backgroundColor: '#1e293b',
        color: 'white',
        borderColor: '#1e293b',
    },
};

export function InvoiceModal({ isOpen, onClose }: InvoiceModalProps) {
    const { currentOrder, orders, setCurrentOrder } = useOrderStore();

    if (!isOpen) return null;

    if (orders.length === 0 && !currentOrder) {
        return (
            <div style={styles.dialogOverlay} onClick={onClose}>
                <div style={styles.invoiceModalBox} onClick={(e) => e.stopPropagation()}>
                    <div style={styles.invoiceHeader}>
                        <h2 style={styles.invoiceHeaderTitle}>尚未有任何訂單紀錄</h2>
                        <button style={styles.closeBtn} onClick={onClose}>×</button>
                    </div>
                    <p style={{ margin: '20px 0', color: '#64748b' }}>您目前還沒有完成任何購物結帳。</p>
                    <button style={{ ...styles.primaryBtn, width: '100%' }} onClick={onClose}>
                        關閉
                    </button>
                </div>
            </div>
        );
    }

    const orderToDisplay = currentOrder || orders[0];

    return (
        <div style={styles.dialogOverlay} onClick={onClose}>
            <div style={styles.invoiceModalBox} onClick={(e) => e.stopPropagation()}>
                <div style={styles.invoiceHeader}>
                    <div>
                        <h2 style={styles.invoiceHeaderTitle}>購買收據 / 發票 (Invoice)</h2>
                        <p style={styles.invoiceMeta}>訂單編號: #{orderToDisplay.id}</p>
                        <p style={styles.invoiceMeta}>交易時間: {orderToDisplay.createdAt}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={styles.statusBadgePaid}>已完成付款</span>
                        <button style={styles.closeBtn} onClick={onClose}>×</button>
                    </div>
                </div>

                {orders.length > 1 && (
                    <div style={{ marginTop: 16 }}>
                        <div style={styles.orderChips}>
                            {orders.map((o) => (
                                <button
                                    key={o.id}
                                    style={{
                                        ...styles.chip,
                                        ...(o.id === orderToDisplay.id ? styles.chipActive : {}),
                                    }}
                                    onClick={() => setCurrentOrder(o)}
                                >
                                    #{o.id}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <hr style={styles.divider} />

                <div style={styles.invoiceTableWrapper}>
                    <table style={styles.invoiceTable}>
                        <thead>
                            <tr>
                                <th style={styles.invoiceTh}>商品名稱</th>
                                <th style={styles.invoiceTh}>單價</th>
                                <th style={styles.invoiceTh}>數量</th>
                                <th style={{ ...styles.invoiceTh, textAlign: 'right' }}>小計</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orderToDisplay.items.map((item) => (
                                <tr key={item.product.id}>
                                    <td style={styles.invoiceTd}>
                                        <span>{item.product.name}</span>
                                    </td>
                                    <td style={styles.invoiceTd}>NT$ {item.product.price.toLocaleString()}</td>
                                    <td style={styles.invoiceTd}>x {item.quantity}</td>
                                    <td style={{ ...styles.invoiceTd, textAlign: 'right' }}>
                                        NT$ {item.subtotal.toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <hr style={styles.divider} />

                <div style={styles.invoiceFooter}>
                    <div style={styles.totalRow}>
                        <span>總計金額:</span>
                        <span style={styles.totalAmount}>NT$ {orderToDisplay.totalAmount.toLocaleString()}</span>
                    </div>

                    <div style={styles.invoiceActions}>
                        <button style={styles.secondaryBtn} onClick={() => window.print()}>
                            🖨️ 列印
                        </button>
                        <button style={styles.primaryBtn} onClick={onClose}>
                            關閉
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
