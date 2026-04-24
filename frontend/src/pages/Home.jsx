import { useState } from 'react'
import Navbar        from '../components/Navbar'
import Hero          from '../components/Hero'
import ServicePills  from '../components/ServicePills'
import ChatBox       from '../components/ChatBox'
import ScanBox       from '../components/ScanBox'
import Footer        from '../components/Footer'
import LoginModal    from '../components/LoginModal'

export default function Home() {
  const [activeSvc, setActiveSvc]   = useState('ektp')
  const [loggedIn, setLoggedIn]     = useState(false)
  const [showScan, setShowScan]     = useState(false)
  const [showLogin, setShowLogin]   = useState(false)
  const [pendingAction, setPending] = useState(null)

  function handleLogin(provider) {
    setLoggedIn(true)
    setShowLogin(false)
    if (pendingAction === 'scan')   { setShowScan(true); setPending(null) }
    if (pendingAction === 'upload') { setPending(null) }
  }

  function handleNeedLogin(action) {
    setPending(action)
    setShowLogin(true)
  }

  function handleScanClick() {
    if (!loggedIn) { handleNeedLogin('scan'); return }
    setShowScan(prev => !prev)
  }

  return (
    <div className="min-h-screen flex flex-col bg-krem">
      <Navbar loggedIn={loggedIn} onLogin={handleLogin} />
      <Hero />
      <ServicePills active={activeSvc} onChange={setActiveSvc} />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-4 flex flex-col gap-3.5">
        <ChatBox
          activeSvc={activeSvc}
          onScan={(open) => setShowScan(open)}
          loggedIn={loggedIn}
          onNeedLogin={handleNeedLogin}
        />
        {showScan && (
          <ScanBox onUpload={() => {}} />
        )}
      </main>

      <Footer />

      {showLogin && (
        <LoginModal
          onLogin={handleLogin}
          onClose={() => { setShowLogin(false); setPending(null) }}
        />
      )}
    </div>
  )
}
