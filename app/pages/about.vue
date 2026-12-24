<script setup lang="ts">
useSeoMeta({
  title: 'Hakkımızda',
  description: 'ZARÉ Studio tasarım felsefesi, sürdürülebilir üretim yaklaşımı ve editöryal vizyonu.',
});
</script>

<template>
  <div class="z-container z-static-page">
    <AppBreadcrumb :items="[{ label: 'HAKKIMIZDA' }]" />
    <article class="z-static-article">
      <p class="z-eyebrow">KURUMSAL</p>
      <h1 class="z-heading-display z-static-article__title">ZARÉ STUDIO HAKKINDA</h1>
      <p class="z-static-article__lead">
        ZARÉ, yalın tipografi, mimari oranlar ve zamansız monokrom palet etrafında şekillenen çağdaş bir moda evidir.
      </p>
      <AppDivider />
      <section class="z-static-article__section">
        <h2>TASARIM ANLAYIŞIMIZ</h2>
        <p>
          Her koleksiyon, gereksiz süslemelerden arındırılmış net kesimler ve dokunsal kumaş kalitesi üzerine kuruludur.
          Kadın, erkek, çocuk ve aksesuar kapsüllerimiz sezonlar arası uyumu hedefler.
        </p>
      </section>
      <section class="z-static-article__section">
        <h2>SÜRDÜRÜLEBİLİRLİK VE EĞİTİM PROJESİ</h2>
        <p>
          Bu uygulama, Web Programlama Dersi dönem projesi kapsamında Nuxt 4, Vue 3 Composition API, Pinia,
          TypeScript, özel Express JSON API ve Firebase mimarisiyle eğitim amaçlı geliştirilmiştir.
        </p>
      </section>
    </article>
  </div>
</template>

<style scoped>
.z-static-page {
  padding-bottom: 64px;
}

.z-static-article {
  max-width: 760px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.z-static-article__title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
}

.z-static-article__lead {
  font-size: var(--text-md);
  color: var(--color-ink-secondary);
}

.z-static-article__section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.z-static-article__section h2 {
  font-size: var(--text-xs);
  letter-spacing: 0.14em;
}

.z-static-article__section p {
  font-size: var(--text-sm);
  color: var(--color-ink-secondary);
  line-height: 1.65;
}
</style>
