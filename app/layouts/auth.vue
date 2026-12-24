<template>
  <div class="z-layout-auth">
    <header class="z-layout-auth__header">
      <div class="z-container z-layout-auth__inner">
        <NuxtLink to="/" class="z-layout-auth__logo">ZARÉ</NuxtLink>
        <NuxtLink to="/" class="z-layout-auth__back">
          MAĞAZAYA DÖN
        </NuxtLink>
      </div>
    </header>
    <main class="z-layout-auth__main z-container">
      <slot />
    </main>
    <ToastContainer />
  </div>
</template>

<style scoped>
.z-layout-auth {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-surface);
}

.z-layout-auth__header {
  height: var(--header-height);
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.z-layout-auth__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.z-layout-auth__logo {
  font-family: var(--font-serif);
  font-size: 1.75rem;
  letter-spacing: 0.28em;
}

.z-layout-auth__back {
  font-size: var(--text-2xs);
  letter-spacing: 0.14em;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.z-layout-auth__main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-block: 48px;
}
</style>
