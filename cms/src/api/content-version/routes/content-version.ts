// Custom routes for the Content History feature. We deliberately do NOT
// use createCoreRouter — content-version is admin-only and we expose a
// narrow surface: list versions for an entry + restore one.
//
// `auth: false` here means we skip the users-permissions guard (which
// would require explicit role permissions on the API role). The
// controller itself enforces admin authentication by checking for a valid
// admin JWT via the Authorization header — the admin panel attaches it
// to every request via fetch interceptor.

export default {
  routes: [
    {
      method: 'GET',
      path: '/content-version/list',
      handler: 'content-version.list',
      config: { auth: false, policies: ['global::is-admin-authenticated'] },
    },
    {
      method: 'POST',
      path: '/content-version/:id/restore',
      handler: 'content-version.restore',
      config: { auth: false, policies: ['global::is-admin-authenticated'] },
    },
  ],
};
