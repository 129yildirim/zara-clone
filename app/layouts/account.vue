<template>
  <div class="z-layout-account">
    <SiteHeader />
    <main class="z-layout-account__main z-container">
      <slot />
    </main>
    <SiteFooter />
    <MobileMenuDrawer />
    <MiniCartDrawer />
    <SearchOverlay />
    <AddressFormModal />
    <ToastContainer />
  </div>
</template>

<style scoped>
.z-layout-account {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.z-layout-account__main {
  flex: 1;
  padding-top: 28px;
}
</style>
