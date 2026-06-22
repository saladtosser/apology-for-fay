import { Analytics } from '@vercel/analytics/react'
import { PixelWindow } from './components/PixelWindow'
import { Comparison } from './components/Comparison'
import { ForgivenessButton } from './components/ForgivenessButton'
import { FloatingHearts } from './components/FloatingHearts'

function App() {
  return (
    <>
      <FloatingHearts />
      
      <div style={{ textAlign: 'center', marginBottom: '40px', marginTop: '20px' }}>
        <h1 className="glitch" data-text="ERROR 404">ERROR 404</h1>
        <h2 style={{ color: 'var(--accent-pink)' }}>BOYFRIEND AWAKE NOT FOUND</h2>
      </div>

      <div className="marquee-container">
        <div className="marquee-content">
          ⚠️ ALERT: I AM SO SORRY FAY MY BELOVED FOR OVERSLEEPING ⚠️ ALERT: YOU DESERVE BETTER ⚠️ ALERT: PLEASE ACCEPT THIS APOLOGY ⚠️
        </div>
      </div>

      <PixelWindow title="apology.exe">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <p style={{ marginBottom: '15px' }}>
            To my beloved Fay,
          </p>
          <p>
            I messed up and slept right through our date. I am an absolute fool and I feel terrible. 
            To formally demonstrate my regret and your superiority, please review the following data:
          </p>
        </div>

        <Comparison />

        <div style={{ borderTop: '2px dashed #ccc', marginTop: '40px', paddingTop: '20px' }}>
          <ForgivenessButton />
        </div>
      </PixelWindow>

      <footer style={{ textAlign: 'center', marginTop: '50px', fontSize: '14px', color: '#666' }}>
        <p>Made with love (and regret) for Fay ✨</p>
      </footer>
      <Analytics />
    </>
  )
}

export default App
