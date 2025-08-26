import {
  backButton,
  viewport,
  themeParams,
  miniApp,
  initData,
  setDebug,
  init as initSDK,
  retrieveRawInitData,
  on
} from '@telegram-apps/sdk-react'
import { AxiosError } from 'axios'
import { api } from './services/axios.ts'

/**
 * Initializes the application and configures its dependencies.
 */
export function init(debug: boolean): void {
  // Set @telegram-apps/sdk-react debug mode.
  setDebug(debug)

  // Initialize special event handlers for Telegram Desktop, Android, iOS, etc.
  // Also, configure the package.
  initSDK()

  // Add Eruda if needed.
  if (debug) {
    import('eruda')
      .then(lib => {
        lib.default.init()
      })
      .catch(console.error)
  }

  // Check if all required components are supported.
  if (!backButton.isSupported() || !miniApp.isSupported()) {
    throw new Error('ERR_NOT_SUPPORTED')
  }

  // Mount all components used in the project.
  backButton.mount()
  miniApp.mountSync()
  themeParams.mountSync()
  initData.restore()
  const initDataRaw = retrieveRawInitData()

  // Update axios headers with Telegram initData
  api.interceptors.request.use(
    config => {
      if (initDataRaw) {
        config.headers['X-Telegram-Init-Data'] = initDataRaw
      } else {
        console.warn('Telegram initData is missing')
      }
      return config
    },
    error => Promise.reject(error)
  )

  api.interceptors.response.use(
    response => response,
    async (error: AxiosError) => {
      if (error.response?.status === 401) {
        window.location.reload()
      }
      return Promise.reject(error)
    }
  )

  void viewport
    .mount()
    .catch(e => {
      console.error('Something went wrong mounting the viewport', e)
    })
    .then(() => {
      viewport.bindCssVars()
      if (viewport.expand.isAvailable()) {
        viewport.expand()
      }
    })

  const bindCssVars = () => {
    // Define components-related CSS variables.
    if (miniApp.bindCssVars.isAvailable()) {
      miniApp.bindCssVars()
    }
    if (themeParams.bindCssVars.isAvailable()) {
      themeParams.bindCssVars()
    }
  }

  on('theme_changed', () => {
    bindCssVars()
  });
  bindCssVars()
}