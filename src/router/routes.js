const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },

      {
        path: 'launches',
        component: () => import('layouts/RouteViewLayout.vue'),
        children: [
          { path: '', component: () => import('pages/launches/LaunchesPage.vue') },
          { path: 'upcoming', component: () => import('pages/launches/UpcomingLaunchesPage.vue') },
          { path: ':id', component: () => import('pages/launches/LaunchDetailPage.vue') },
        ],
      },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
