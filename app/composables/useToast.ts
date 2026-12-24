import { useUiStore } from '~/stores/ui';

export function useToast() {
  const ui = useUiStore();

  return {
    success(title: string, description?: string) {
      ui.pushToast({ type: 'success', title, description });
    },
    error(title: string, description?: string) {
      ui.pushToast({ type: 'error', title, description });
    },
    info(title: string, description?: string) {
      ui.pushToast({ type: 'info', title, description });
    },
    warning(title: string, description?: string) {
      ui.pushToast({ type: 'warning', title, description });
    },
  };
}
