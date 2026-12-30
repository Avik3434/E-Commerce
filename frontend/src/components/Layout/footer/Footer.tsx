
import { RoundedButtons, FooterButtons, FooterTitles } from "./Components"
import { Link } from "react-router-dom"

function Footer() {
  const navigation = [
    {
      title: "Explore",
      links: [
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop" },
        { name: "Contact", path: "/contact" },
      ]
    },
    {
      title: "My Account",
      links: [
        { name: "Account", path: "/account" },
        { name: "Cart", path: "/cart" },
        { name: "Orders", path: "/orders" },
      ]
    },
    {
      title: "Support & Info",
      links: [
        { name: "Help & Support", path: "/support" },
        { name: "Payments", path: "/payments" },
      ]
    }
  ]

  const imageParentPath = "/images/footer/"

  const socials = [
    { name: "GitHub", icon: `${imageParentPath}/github-logo.png`, url: "#" },
    { name: "Facebook", icon: `${imageParentPath}/facebook-logo.png`, url: "#" },
    { name: "Google", icon: `${imageParentPath}/google-logo.png`, url: "#" },
    { name: "X", icon: `${imageParentPath}/X-logo.png`, url: "#" },
  ]

  const logoPath = "/images/logo/OnYourDoor.svg"

  return (
    <footer className="w-full border-t border-[#DCE3D8] bg-[#F1F2E9] text-[#173F2B]">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1.5fr_1fr] lg:gap-12">

          <div className="flex flex-col gap-5">
            <Link to="/" className="w-fit">
              <img
                src="/images/logo/OnYourDoor.svg"
                alt="OnYourDoor"
                className="h-auto w-56 max-w-full object-contain"
              />
            </Link>

            <p className="max-w-sm text-sm leading-7 text-[#66816D]">
              Freshness delivered right to your doorstep. We bring quality
              products closer to you, making everyday shopping simple and
              convenient.
            </p>

            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-[#173F2B]">
                Follow Us
              </h3>

              <div className="flex items-center gap-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <RoundedButtons
                      type="button"
                      icon={
                        <img
                          src={social.icon}
                          alt=""
                          className="h-5 w-5 object-contain"
                        />
                      }
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <nav aria-label="Explore">
              <FooterTitles>Explore</FooterTitles>
              <ul className="flex flex-col gap-2">
                <li><FooterButtons to="/">Home</FooterButtons></li>
                <li><FooterButtons to="/shop">Shop</FooterButtons></li>
                <li><FooterButtons to="/categories">Categories</FooterButtons></li>
                <li><FooterButtons to="/offers">Offers</FooterButtons></li>
              </ul>
            </nav>

            <nav aria-label="My Account">
              <FooterTitles>My Account</FooterTitles>
              <ul className="flex flex-col gap-2">
                <li><FooterButtons to="/account">Account</FooterButtons></li>
                <li><FooterButtons to="/cart">Cart</FooterButtons></li>
                <li><FooterButtons to="/orders">Orders</FooterButtons></li>
              </ul>
            </nav>

            <nav aria-label="Support and Information">
              <FooterTitles>Support & Info</FooterTitles>
              <ul className="flex flex-col gap-2">
                <li><FooterButtons to="/support">Help & Support</FooterButtons></li>
                <li><FooterButtons to="/payments">Payments</FooterButtons></li>
                <li><FooterButtons to="/contact">Contact</FooterButtons></li>
                <li><FooterButtons to="/privacy-policy">Privacy Policy</FooterButtons></li>
              </ul>
            </nav>
          </div>

          <div className="flex flex-col gap-5">
            <FooterTitles>Contact Us</FooterTitles>

            <div className="flex items-start gap-3">
              <span className="mt-1 text-[#315C45]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">Our Location</p>
                <p className="text-sm leading-6 text-[#66816D]">
                  Kolkata, West Bengal, India - 700065
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="mt-1 text-[#315C45]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
                </svg>
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">Phone</p>
                <a href="tel:+910000000000" className="text-sm text-[#66816D] transition-colors hover:text-[#173F2B]">
                  +91 00000 00000
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="mt-1 text-[#315C45]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">Email</p>
                <a href="mailto:hello@onyourdoor.example" className="text-sm text-[#66816D] transition-colors hover:text-[#173F2B]">
                  hello@onyourdoor.example
                </a>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-[#DCE3D8] pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-[#66816D]">
              © {new Date().getFullYear()} OnYourDoor. All rights reserved.
            </p>

            <div className="flex items-center gap-5">
              <Link to="/privacy-policy" className="text-xs text-[#66816D] transition-colors hover:text-[#173F2B]">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-xs text-[#66816D] transition-colors hover:text-[#173F2B]">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
