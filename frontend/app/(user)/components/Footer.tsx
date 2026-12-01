import { RiInstagramLine, RiMapPinLine, RiWhatsappFill } from 'react-icons/ri';
import { getWhatsAppLink } from '@/lib/site';

export function Footer() {
  const instagramUrl =
    process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com/';

  return (
    <footer className="site-footer">
      <div className="site-footer-inner section-shell">
        <div className="footer-brand">
          <a className="footer-wordmark" href="/" aria-label="Sundas Beauty Parlour home">
            Sundas <span>Beauty Parlour</span>
          </a>
          <p>Considered beauty, warm care and effortless confidence for every occasion.</p>
          <div className="footer-socials" aria-label="Social links">
            <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
              <RiInstagramLine aria-hidden="true" />
            </a>
            <a
              href={getWhatsAppLink('Hello Sundas Beauty Parlour, I would like to book a visit.')}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <RiWhatsappFill aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <p className="footer-heading">Explore</p>
          <a href="/">Home</a>
          <a href="/#about">About</a>
          <a href="/#services">Services</a>
          <a href="/products">Products</a>
        </div>

        <div className="footer-column">
          <p className="footer-heading">Visit</p>
          <a href="/my-orders">Your Orders</a>
          <a href="/cart">Shopping Cart</a>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Sundas%20Beauty%20Parlour%2C%20Dastgir%20Colony%2C%20Rahim%20Yar%20Khan%2C%20Pakistan"
            target="_blank"
            rel="noreferrer"
          >
            Get Directions
          </a>
        </div>

        <div className="footer-contact">
          <p className="footer-heading">Find us</p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Sundas%20Beauty%20Parlour%2C%20Rahim%20Yar%20Khan"
            target="_blank"
            rel="noreferrer"
          >
            <RiMapPinLine aria-hidden="true" />
            <span>Dastgir Colony, Rahim Yar Khan, Punjab</span>
          </a>
          <p className="footer-hours">Monday - Saturday<br />10:00 AM - 8:00 PM</p>
        </div>
      </div>

      <div className="footer-bottom section-shell">
        <span>© {new Date().getFullYear()} Sundas Beauty Parlour</span>
        <span>Head: Naseem Akhtar</span>
        <a href="/#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
