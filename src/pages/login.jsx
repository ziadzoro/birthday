import { useState } from 'react'

const PASSWORD = '1272025'

function LoginPage({ onSuccess }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password === PASSWORD) {
      setError(false)
      onSuccess()
    } else {
      setError(true)
    }
  }

  return (
    <div className="login-page">

      <h1>Welcome In Our Website Ya <span>REO</span></h1>

      <form onSubmit={handleSubmit} className="login-form">
        <label htmlFor="password">Enter Your Password</label>

        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            setError(false)
          }}
          placeholder="💞 اكتبي يا قمر"
          autoComplete="off"
        />

        <button type="submit">يلا بينا</button>
      </form>

      {error && (
        <div className="error-card">
          <p>🥺 غلط يا روحي</p>
        </div>
      )}

    </div>
  )
}

export default LoginPage