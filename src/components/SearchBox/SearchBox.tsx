import { CSSProperties } from 'react';

interface SearchBoxProps {
    value: string;
    onChange: (value: string) => void;
}

const styles: Record<string, CSSProperties> = {
    searchBox: {
        marginBottom: '20px',
    },
    searchInput: {
        width: '100%',
        padding: '12px 15px',
        fontSize: '15px',
        border: '1px solid #ddd',
        borderRadius: '6px',
        boxSizing: 'border-box',
    },
};

export function SearchBox({ value, onChange }: SearchBoxProps) {
    return (
        <div style={styles.searchBox}>
            <input
                type="text"
                style={styles.searchInput}
                placeholder="搜尋商品..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}
