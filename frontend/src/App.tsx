import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from 'react-query'
import { Toaster } from 'react-hot-toast'
import { SecondPhaseDashboard } from './components/SecondPhaseDashboard'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

function App(): React.ReactElement {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <main>
            <Routes>
              <Route path="/" element={<div className="p-8 text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  Sistema de Soporte DEDTE
                </h1>
                <p className="text-gray-600 mb-6">
                  Configuración inicial completada ✅
                </p>
                <div className="space-x-4">
                  <a
                    href="/segunda-fase"
                    className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Ir a Segunda Fase
                  </a>
                </div>
              </div>} />
              <Route path="/segunda-fase" element={<SecondPhaseDashboard />} />
            </Routes>
          </main>
        </div>
        <Toaster position="top-right" />
      </Router>
    </QueryClientProvider>
  )
}

export default App