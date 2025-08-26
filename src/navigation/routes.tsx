import { ProfilePage } from '../pages/ProfilePage.tsx'

type Route = {
  path: string
  Component: React.ComponentType
}

export const routes: Route[] = [
  {
    path: '/',
    Component: ProfilePage,
  },
]