<template>
  <div class="z-layout-home">
    <SiteHeader landing />
    <main class="z-layout-home__main">
      <slot />
    </main>
    <SiteFooter />
    <MobileMenuDrawer />
    <MiniCartDrawer />
    <SearchOverlay />
    <QuickViewModal />
    <AuthModal />
    <ToastContainer />
  </div>
</template>

<style scoped>
.z-layout-home {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.z-layout-home__main {
  flex: 1;
}
</style>
