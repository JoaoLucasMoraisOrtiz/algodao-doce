import { Component, useEffect } from 'react'
import { ThemeProvider } from 'styled-components'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { theme } from './styles/theme'
import GlobalStyles from './styles/GlobalStyles'

import Navbar from './components/NavBar'
import Hero from './components/Hero'
import DiferenciaisSection from './components/DiferenciaisSection'
import OcasioesSections from './components/OcasioesSections'
import GaleriaSection from './components/GaleriaSection'
import DepoimentosSection from './components/DepoimentosSection'
import SobreSection from './components/SobreSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
            padding: '24px',
            backgroundColor: '#FAF6F0',
            color: '#1E2022',
            fontFamily: 'Georgia, serif',
            textAlign: 'center',
          }}
        >
          <p style={{ margin: 0, fontSize: '18px' }}>Não foi possível carregar a página.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 20px',
              borderRadius: '3px',
              border: '1px solid #C8A882',
              background: '#C8A882',
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            Recarregar
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  useEffect(() => {
    let active = true
    const refresh = () => {
      if (active) ScrollTrigger.refresh()
    }
    window.addEventListener('load', refresh)
    document.fonts?.ready?.then(refresh).catch(() => {})
    return () => {
      active = false
      window.removeEventListener('load', refresh)
    }
  }, [])

  return (
    <AppErrorBoundary>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <Navbar />
        <main>
          <Hero />
          <DiferenciaisSection />
          <OcasioesSections />
          <GaleriaSection />
          <DepoimentosSection />
          <SobreSection />
          <CTASection />
        </main>
        <Footer />
      </ThemeProvider>
    </AppErrorBoundary>
  )
}