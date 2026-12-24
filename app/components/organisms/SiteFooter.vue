<script setup lang="ts">
import { ref } from 'vue';
import { isValidEmail } from '~/utils/validators';

const newsletterEmail = ref('');
const toast = useToast();

function submitNewsletter(): void {
  if (!isValidEmail(newsletterEmail.value)) {
    toast.error('Lütfen geçerli bir e-posta adresi giriniz.');
    return;
  }
  toast.success('Bülten aboneliğiniz onaylandı', newsletterEmail.value);
  newsletterEmail.value = '';
}
</script>

<template>
  <footer class="z-footer">
    <div class="z-container">
      <div class="z-footer__newsletter">
        <p class="z-eyebrow">BÜLTENİMİZE KATILIN</p>
        <h2 class="z-footer__news-title">YENİ KOLEKSİYONLAR VE EDİTÖRYAL SEÇKİLER</h2>
        <form class="z-footer__form" @submit.prevent="submitNewsletter">
          <AppInput
            v-model="newsletterEmail"
            type="email"
            placeholder="E-POSTA ADRESİNİZİ GİRİNİZ"
          />
          <AppButton type="submit" variant="primary">
            ABONE OL
          </AppButton>
        </form>
      </div>

      <AppDivider spacing="lg" />

      <div class="z-footer__grid">
        <div>
          <h3 class="z-footer__col-title">ALIŞVERİŞ</h3>
          <ul class="z-footer__list">
            <li><NuxtLink to="/category/woman-coats">Kadın Kaban & Trençkot</NuxtLink></li>
            <li><NuxtLink to="/category/woman-dresses">Kadın Elbise & Tulum</NuxtLink></li>
            <li><NuxtLink to="/category/man-outerwear">Erkek Dış Giyim</NuxtLink></li>
            <li><NuxtLink to="/category/shoes">Ayakkabı & Bot</NuxtLink></li>
            <li><NuxtLink to="/campaigns">Kampanyalar</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h3 class="z-footer__col-title">MÜŞTERİ HİZMETLERİ</h3>
          <ul class="z-footer__list">
            <li><NuxtLink to="/faq">Sıkça Sorulan Sorular</NuxtLink></li>
            <li><NuxtLink to="/returns">İade ve Değişim Koşulları</NuxtLink></li>
            <li><NuxtLink to="/contact">İletişim</NuxtLink></li>
            <li><NuxtLink to="/account/orders">Sipariş Takibi</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h3 class="z-footer__col-title">KURUMSAL</h3>
          <ul class="z-footer__list">
            <li><NuxtLink to="/about">Hakkımızda</NuxtLink></li>
            <li><NuxtLink to="/brands">Markalar & Kapsüller</NuxtLink></li>
            <li><NuxtLink to="/privacy">Gizlilik Politikası</NuxtLink></li>
            <li><NuxtLink to="/terms">Kullanım Koşulları</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h3 class="z-footer__col-title">HESABIM</h3>
          <ul class="z-footer__list">
            <li><NuxtLink to="/account">Profilim</NuxtLink></li>
            <li><NuxtLink to="/favorites">Favorilerim</NuxtLink></li>
            <li><NuxtLink to="/cart">Alışveriş Sepeti</NuxtLink></li>
            <li><NuxtLink to="/login">Giriş Yap / Üye Ol</NuxtLink></li>
          </ul>
        </div>
      </div>

      <AppDivider spacing="lg" />

      <div class="z-footer__bottom">
        <span class="z-footer__wordmark">ZARÉ</span>
        <p class="z-footer__copy">
          © 2026 ZARÉ STUDIO — Web Programlama Dersi Eğitim Projesi (Simülasyon).
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.z-footer {
  border-top: 1px solid var(--color-border);
  padding-top: 56px;
  padding-bottom: 40px;
  margin-top: 72px;
  background-color: var(--color-bg);
}

.z-footer__newsletter {
  max-width: 540px;
  margin-inline: auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.z-footer__news-title {
  font-size: var(--text-md);
  font-weight: 400;
  letter-spacing: 0.14em;
}

.z-footer__form {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.z-footer__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
}

@media (min-width: 1024px) {
  .z-footer__grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.z-footer__col-title {
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.14em;
  margin-bottom: 14px;
}

.z-footer__list {
  display: flex;
  flex-direction: column;
  gap: 9px;
  font-size: var(--text-xs);
  color: var(--color-ink-secondary);
}

.z-footer__list a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.z-footer__bottom {
  display: flex;
  flex-direction: column;
  gap: 10px;
  justify-content: space-between;
  align-items: center;
  text-align: center;
}

@media (min-width: 768px) {
  .z-footer__bottom {
    flex-direction: row;
    text-align: left;
  }
}

.z-footer__wordmark {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  letter-spacing: 0.25em;
}

.z-footer__copy {
  font-size: var(--text-xs);
  color: var(--color-muted);
}
</style>
