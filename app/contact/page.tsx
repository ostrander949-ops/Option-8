
export const metadata = { title: 'Contact — Discovery Science' }

export default function ContactPage(){
  return (
    <main className="container section contact">
      <h1>Contact</h1>
      <p>Ready to move? Book <strong>IGNITE</strong>:</p>
      <p><a className="ds-btn ds-btn-primary" href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">Book IGNITE</a></p>
      <p>Prefer email/phone? Reach out and we’ll respond promptly.</p>
      <ul>
        <li>Email: <a href="mailto:hello@discovery-science.com">hello@discovery-science.com</a></li>
        <li>Calendly: <a href="https://calendly.com/montgomery-ostrander-sandler" target="_blank" rel="noopener">calendly.com/montgomery-ostrander-sandler</a></li>
      </ul>
    </main>
  )
}
