import { useState } from 'react'
import LoginPage from './pages/login.jsx'
import ProposePage from './pages/main.jsx'
import SuccessPage from './pages/success.jsx'
import './App.css'

function App() {
  const [step, setStep] = useState('login')

  return (
    <>
      {step === 'login' && <LoginPage onSuccess={() => setStep('question')} />}
      {step === 'question' && (
        <ProposePage onYes={() => setStep('success')} />
      )}
      {step === 'success' && <SuccessPage />}
    </>
  )
}

export default App
