<template>
  <div class="z-layout-default">
    <SiteHeader />
    <main class="z-layout-default__main">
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
.z-layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.z-layout-default__main {
  flex: 1;
}
</style>
