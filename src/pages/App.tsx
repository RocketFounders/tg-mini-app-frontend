import { Route, Routes } from 'react-router-dom'
import { routes } from '../navigation/routes.tsx'
import { Layout } from '../layouts/Layout.tsx'

export const App = () => {
  return (
    <Layout>
      <Routes>
        {routes.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Routes>
    </Layout>
  )
}