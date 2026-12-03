<template>
  <main>
    <LoadingScreen v-if="isChecking" />

    <LandingPage
      v-else-if="isLandingPage"
      :customer-user="userType === 'customer' ? currentUser : null"
      @logout="logout"
      @authenticated="authenticate"
    />

    <Login
      v-else-if="!isAuthenticated"
      :portal="isAdminLoginPage ? 'admin' : 'customer'"
      @authenticated="authenticate"
    />

    <DashboardShell v-else-if="userType === 'admin'" :admin-user="currentUser" @logout="logout">
      <Users @logout="clearSession" />
    </DashboardShell>

    <LandingPage
      v-else
      :customer-user="userType === 'customer' ? currentUser : null"
      @logout="logout"
      @authenticated="authenticate"
    />
  </main>
</template>

<script setup>
import { onMounted } from "vue";
import DashboardShell from "./Components/Dashboard/DashboardShell.vue";
import LandingPage from "./Components/LandingPage/LandingPage.vue";
import LoadingScreen from "./Components/LoadingScreen.vue";
import Login from "./Components/Login/Login.vue";
import Users from "./Components/Dashboard/Users.vue";
import { useAuthSession } from "./composables/useAuthSession";

const isLandingPage = ["/", "/login"].includes(window.location.pathname);
const isAdminLoginPage = window.location.pathname === "/login/superadmin"
  || window.location.pathname === "/login/admin"
  || window.location.pathname === "/dashboard";

const {
  isAuthenticated,
  isChecking,
  currentUser,
  userType,
  authenticate,
  checkSession,
  clearSession,
  logout,
} = useAuthSession();

onMounted(checkSession);
</script>
