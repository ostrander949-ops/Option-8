
import '../styles/globals.css'

export const metadata = {
  title: 'Discovery Science — Healthcare Sales Training',
  description: 'Grow referrals in one month. Healthcare sales training and GTM execution for hospice & home health teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site">
          <div className="container nav">
            <div className="brand">
              <span>Discovery Science</span>
            </div>
            <nav>
              <a href="/">Home</a>
              <a href="#offerings">Offerings</a>
              <a href="#pricing">Pricing</a>
              <a href="/contact">Contact</a>
            </nav>
          </div>
        </header>
        {children}
        <footer>
          <div className="container">
            © {new Date().getFullYear()} Discovery Science — All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  )
}
