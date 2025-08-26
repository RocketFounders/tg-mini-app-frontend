;(window as any).global = window
import '@telegram-apps/telegram-ui/dist/styles.css'
import './main.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { init } from './init.ts'
import { retrieveLaunchParams } from '@telegram-apps/sdk-react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { EnvUnsupported } from './components/EnvUnsupported.tsx'
import { App } from './pages/App.tsx'
import { AppRoot } from '@telegram-apps/telegram-ui'
import { BrowserRouter } from 'react-router-dom'

// Create a client
const queryClient = new QueryClient()
const root = createRoot(document.getElementById('root')!)

try {
  init(retrieveLaunchParams().startParam === 'debug' || import.meta.env.DEV)
  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <AppRoot>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </AppRoot>
        {/*<ReactQueryDevtools initialIsOpen={false} />*/}
      </QueryClientProvider>
    </StrictMode>
  )
} catch (e) {
  console.error('Something went wrong mounting the viewport:', e)
  root.render(<EnvUnsupported />)
}