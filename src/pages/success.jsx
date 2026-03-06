import { useEffect, useState } from "react"

const START_DATE = new Date(2025, 6, 12) // 12 July 2025

function SuccessPage() {
  const [time, setTime] = useState({ months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const update = () => {
      const now = new Date()
      const diff = now - START_DATE
      if (diff <= 0) {
        setTime({ months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      const totalSeconds = Math.floor(diff / 1000)
      const seconds = totalSeconds % 60
      const totalMinutes = Math.floor(totalSeconds / 60)
      const minutes = totalMinutes % 60
      const totalHours = Math.floor(totalMinutes / 60)
      const hours = totalHours % 24
      const totalDays = Math.floor(totalHours / 24)
      const days = totalDays % 30
      const months = Math.floor(totalDays / 30)
      setTime({ months, days, hours, minutes, seconds })
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  const photos = [
    { id: 1, src: './assets/rawan-1.jpeg', caption: " احلى ذكريات 💕" },
    { id: 2, src: './assets/rawan-2.jpeg', caption: "أحلى يوم 💖" },
    { id: 4, src: './assets/rawan-4.jpeg', caption: "مع بعض دايمًا 💝" },
    { id: 5, src: './assets/rawan-5.jpeg', caption: " المزه بتاعتي💕" },
    { id: 6, src: './assets/rawan-6.jpeg', caption: " ربنا يخليكي ليا 😍" },
    { id: 7, src: './assets/rawan-7.jpeg', caption: "ذكرياتنا 💗" },
    { id: 8, src: './assets/rawan-8.jpeg', caption: "بحبك ❤️" },
    { id: 9, src: './assets/rawan-9.jpeg', caption: " لقانا بعد بُعد💕" },
    { id: 10, src: './assets/rawan-10.jpeg', caption: "Forever 💖" },
  ]

  return (
    <div className="success-page">
      <div className="success-header">
        <h1>Yay!💕</h1>
        <p className="subtitle">Happy Birthday ya Roro! 🎉</p>

        <div className="hearts">
          <span className="heart">💕</span>
          <span className="heart">💖</span>
          <span className="heart">💗</span>
          <span className="heart">💝</span>
          <span className="heart">💕</span>
        </div>
      </div>

      <section className="photo-album-section">
        <h2>📸💕 ذكرياتنا</h2>

        <div className="photo-grid">
          {photos.map((photo) => (
            <div className="photo-card" key={photo.id}>
              <div className="photo-wrapper">
                <img src={photo.src} alt="memory" />
                <div className="photo-overlay">💕</div>
              </div>
              <p className="photo-caption">{photo.caption}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="timer-card">
        <h2>⏱️ من يوم اعترافي ليكي وكل شويه هيزيد لحد اخر العمر ي ريــو💝 12/7/2025</h2>
        <div className="timer-grid">
          <div className="timer-unit">
            <span className="timer-value">{time.months}</span>
            <span className="timer-label">شهور</span>
          </div>
          <div className="timer-unit">
            <span className="timer-value">{time.days}</span>
            <span className="timer-label">أيام</span>
          </div>
          <div className="timer-unit">
            <span className="timer-value">{String(time.hours).padStart(2, '0')}</span>
            <span className="timer-label">ساعات</span>
          </div>
          <div className="timer-unit">
            <span className="timer-value">{String(time.minutes).padStart(2, '0')}</span>
            <span className="timer-label">دقائق</span>
          </div>
          <div className="timer-unit">
            <span className="timer-value">{String(time.seconds).padStart(2, '0')}</span>
            <span className="timer-label">ثواني</span>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SuccessPage
