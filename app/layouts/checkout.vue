<template>
  <div class="z-layout-checkout">
    <header class="z-layout-checkout__header">
      <div class="z-container z-layout-checkout__inner">
        <NuxtLink to="/" class="z-layout-checkout__logo">ZARÉ</NuxtLink>
        <span class="z-layout-checkout__secure">GÜVENLİ ÖDEME SİMÜLASYONU</span>
        <NuxtLink to="/cart" class="z-layout-checkout__cart">SEPETE DÖN</NuxtLink>
      </div>
    </header>
    <main class="z-layout-checkout__main z-container">
      <slot />
    </main>
    <AddressFormModal />
    <ToastContainer />
  </div>
</template>

<style scoped>
.z-layout-checkout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.z-layout-checkout__header {
  height: var(--header-height);
  border-bottom: 1px solid var(--color-border);
}

.z-layout-checkout__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.z-layout-checkout__logo {
  font-family: var(--font-serif);
  font-size: 1.6rem;
  letter-spacing: 0.25em;
}

.z-layout-checkout__secure {
  font-size: var(--text-2xs);
  letter-spacing: 0.16em;
  color: var(--color-muted);
}

.z-layout-checkout__cart {
  font-size: var(--text-2xs);
  letter-spacing: 0.14em;
  text-decoration: underline;
}

.z-layout-checkout__main {
  flex: 1;
  padding-block: 36px;
}
</style>
