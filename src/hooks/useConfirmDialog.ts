import { useCallback, useRef, useState } from 'react';

interface ConfirmDialogState {
    isOpen: boolean;
    title: string;
    message: string;
}

export function useConfirmDialog() {
    const [state, setState] = useState<ConfirmDialogState>({
        isOpen: false,
        title: '',
        message: '',
    });
    const onConfirmRef = useRef<(() => void) | null>(null);

    const confirm = useCallback((title: string, message: string, onConfirm: () => void) => {
        onConfirmRef.current = onConfirm;
        setState({ isOpen: true, title, message });
    }, []);

    const close = useCallback(() => {
        setState((prev) => ({ ...prev, isOpen: false }));
        onConfirmRef.current = null;
    }, []);

    const handleConfirm = useCallback(() => {
        const callback = onConfirmRef.current;
        close();
        callback?.();
    }, [close]);

    return { ...state, confirm, close, handleConfirm };
}

