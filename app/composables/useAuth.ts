import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth';
import { useFavoritesStore } from '~/stores/favorites';
import { useUiStore } from '~/stores/ui';

export function useAuth() {
  const authStore = useAuthStore();
  const favoritesStore = useFavoritesStore();
  const uiStore = useUiStore();
  const toast = useToast();

  const { user, isAuthenticated, loading, initialized, addresses, orders, defaultAddress } =
    storeToRefs(authStore);

  async function login(email: string, password: string): Promise<boolean> {
    try {
      await authStore.loginWithEmail(email, password);
      uiStore.closeAuthModal();
      toast.success('Hoş geldiniz', authStore.user?.displayName);
      return true;
    } catch (err) {
      toast.error('Giriş başarısız', err instanceof Error ? err.message : undefined);
      return false;
    }
  }

  async function register(name: string, email: string, password: string): Promise<boolean> {
    try {
      await authStore.registerWithEmail(name, email, password);
      uiStore.closeAuthModal();
      toast.success('Hesabınız oluşturuldu', name);
      return true;
    } catch (err) {
      toast.error('Kayıt başarısız', err instanceof Error ? err.message : undefined);
      return false;
    }
  }

  async function loginGoogle(): Promise<boolean> {
    try {
      await authStore.loginWithGoogle();
      uiStore.closeAuthModal();
      toast.success('Google ile giriş yapıldı');
      return true;
    } catch {
      toast.error('Google ile giriş başarısız');
      return false;
    }
  }

  async function logout(): Promise<void> {
    await authStore.logout();
    toast.info('Oturumunuz kapatıldı');
  }

  async function toggleFavorite(productId: string): Promise<boolean> {
    const added = await favoritesStore.toggleFavorite(productId, authStore.uid);
    toast.info(added ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı');
    return added;
  }

  return {
    user,
    isAuthenticated,
    loading,
    initialized,
    addresses,
    orders,
    defaultAddress,
    login,
    register,
    loginGoogle,
    logout,
    toggleFavorite,
  };
}
