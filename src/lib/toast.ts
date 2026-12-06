type ToastListener = (message: string) => void;
let toastListener: ToastListener | null = null;

export function showToast(message: string) {
  toastListener?.(message);
}

export function bindToast(listener: ToastListener) {
  toastListener = listener;
  return () => {
    if (toastListener === listener) toastListener = null;
  };
}
