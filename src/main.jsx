import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
const QC = new QueryClient()

import store from './Redux/Store.js'
import { Provider } from "react-redux"
createRoot(document.getElementById('root')).render(
  <StrictMode>

    <Provider store={store}>
      
      <QueryClientProvider client={QC}>

        <App />

      </QueryClientProvider>

    </Provider>

  </StrictMode>,
)
