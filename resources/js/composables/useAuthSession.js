import axios from "axios";
import { ref } from "vue";

export const LOGIN_PATH = "/login/superadmin";
export const CUSTOMER_LOGIN_PATH = "/login";
export const DASHBOARD_PATH = "/dashboard";

export function useAuthSession() {
  const isAuthenticated = ref(false);
  const isChecking = ref(true);
  const currentUser = ref(null);
  const userType = ref(null);

  const redirectTo = (path) => {
    if (window.location.pathname !== path) {
      window.location.replace(path);
    }
  };

  const getCustomerLandingPath = () =>
    window.location.pathname === CUSTOMER_LOGIN_PATH ? CUSTOMER_LOGIN_PATH : "/";

  const getStoredToken = () => {
    const savedToken = localStorage.getItem("access_token");
    if (savedToken) return savedToken;

    const sessionToken = sessionStorage.getItem("access_token");
    if (sessionToken) {
      localStorage.setItem("access_token", sessionToken);
      sessionStorage.removeItem("access_token");
    }

    return sessionToken;
  };

  const applyToken = (token) => {
    localStorage.setItem("access_token", token);
    sessionStorage.removeItem("access_token");
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    isAuthenticated.value = true;
  };

  const clearSession = (redirect = true) => {
    localStorage.removeItem("access_token");
    sessionStorage.removeItem("access_token");
    delete axios.defaults.headers.common.Authorization;
    currentUser.value = null;
    userType.value = null;
    isAuthenticated.value = false;

    if (redirect) {
      redirectTo(LOGIN_PATH);
    }
  };

  const authenticate = (token, type, user) => {
    applyToken(token);
    userType.value = type;
    currentUser.value = user;

    if (type === "admin") {
      redirectTo(DASHBOARD_PATH);
    }
  };

  const logout = async () => {
    const redirectPath = userType.value === "customer"
      ? getCustomerLandingPath()
      : LOGIN_PATH;

    try {
      await axios.post("/api/auth/logout");
    } catch {
      window.alert("The server could not revoke this token. Your local session has been cleared.");
    } finally {
      clearSession(false);
      redirectTo(redirectPath);
    }
  };

  const checkSession = async () => {
    const token = getStoredToken();

    if (!token) {
      clearSession(false);
      isChecking.value = false;
      if (![ "/", CUSTOMER_LOGIN_PATH, LOGIN_PATH ].includes(window.location.pathname)) {
        redirectTo(LOGIN_PATH);
      }
      return;
    }

    applyToken(token);

    try {
      const response = await axios.get("/api/auth/current-user");
      currentUser.value = response.data.data;
      userType.value = response.data.user_type;
      isChecking.value = false;
      const redirectPath = userType.value === "admin"
        ? DASHBOARD_PATH
        : getCustomerLandingPath();
      redirectTo(redirectPath);
    } catch {
      clearSession(false);
      isChecking.value = false;
      if (![ "/", CUSTOMER_LOGIN_PATH, LOGIN_PATH ].includes(window.location.pathname)) {
        redirectTo(LOGIN_PATH);
      }
    }
  };

  return {
    isAuthenticated,
    isChecking,
    currentUser,
    userType,
    authenticate,
    checkSession,
    clearSession,
    logout,
  };
}
