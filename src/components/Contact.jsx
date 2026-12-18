import { useState } from 'react'
import { useTitle } from '../hooks/useTitle'
import { CONTACT_EMAIL } from './Ui'

export function Contact() {
  useTitle('Kontakt')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [opened, setOpened] = useState(false)

  const handleSubmit = event => {
    event.preventDefault()
    const subject = encodeURIComponent(`Wiadomość ze strony od ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setOpened(true)
  }

  
  return (
    <section className="contact-page page">
      <div className="page-title"><h1>KONTAKT</h1><span>Odpowiadamy bez filtrów.</span></div>
      <div className="contact-grid">
        <div className="contact-copy"><h2>Napisz.<br />Drukujemy.</h2><p>Wypełnij formularz — aplikacja pocztowa otworzy gotową wiadomość do {CONTACT_EMAIL}.</p></div>
        {opened ? (
          <div className="form-success" role="status">
            <h2>OTWORZYLIŚMY POCZTĘ.</h2>
            <p>Wiadomość nie została wysłana automatycznie. Sprawdź aplikację pocztową i kliknij „Wyślij”.</p>
            <button type="button" onClick={() => setOpened(false)}>Wróć do formularza</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label>Imię i nazwisko<input required autoComplete="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></label>
            <label>E-mail<input required type="email" autoComplete="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></label>
            <label>Wiadomość<textarea required rows="6" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /></label>
            <button type="submit">PRZYGOTUJ WIADOMOŚĆ ↗</button>
          </form>
        )}
      </div>
    </section>
  )
}
