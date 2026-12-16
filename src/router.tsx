import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from '@tanstack/react-router'
import { Navbar } from './components/Navbar'
import { ExploreX1Page } from './pages/ExploreX1Page'
import { HomePage } from './pages/HomePage'

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Navbar />
      <Outlet />
    </>
  ),
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

const exploreRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/x1',
  component: ExploreX1Page,
})

const routeTree = rootRoute.addChildren([indexRoute, exploreRoute])

export const router = createRouter({
  routeTree,
  scrollRestoration: true,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
