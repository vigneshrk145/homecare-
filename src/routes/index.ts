export const routes = {
  home: '/',
  services: '/services',
  about: '/about',
  contact: '/contact',
  login: '/login',
  register: '/register',
} as const;

export type RouteKey = keyof typeof routes;

export interface RouteConfig {
  path: string;
  title: string;
  description?: string;
  requiresAuth?: boolean;
  roles?: string[];
}

export const routeConfigs: Record<RouteKey, RouteConfig> = {
  home: {
    path: routes.home,
    title: 'Home',
    description: 'Home page with all services',
  },
  services: {
    path: routes.services,
    title: 'Services',
    description: 'Our service offerings',
  },
  about: {
    path: routes.about,
    title: 'About Us',
    description: 'Learn more about our company',
  },
  contact: {
    path: routes.contact,
    title: 'Contact',
    description: 'Get in touch with us',
  },
  login: {
    path: routes.login,
    title: 'Login',
    description: 'Sign in to your account',
  },
  register: {
    path: routes.register,
    title: 'Register',
    description: 'Create a new account',
  },
};

export const getRouteConfig = (key: RouteKey): RouteConfig => {
  return routeConfigs[key];
};

export const checkRoutePermission = (
  routeKey: RouteKey,
  userRoles: string[] = [],
  isAuthenticated: boolean = false
): boolean => {
  const config = getRouteConfig(routeKey);
  
  if (config.requiresAuth && !isAuthenticated) {
    return false;
  }
  
  if (config.roles && config.roles.length > 0) {
    return config.roles.some(role => userRoles.includes(role));
  }
  
  return true;
};