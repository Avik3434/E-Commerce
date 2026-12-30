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

  const socials = [
    { name: "GitHub", icon: "/github.png", url: "#" },
    { name: "Facebook", icon: "/facebook.png", url: "#" },
    { name: "Google", icon: "/google.png", url: "#" },
    { name: "X", icon: "/x.png", url: "#" },
  ]

  return (
    <footer className="w-full bg-[#F8F7F0] text-[#173F2B]">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          <div className="flex flex-col justify-between gap-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                OnYourDoor
              </h2>
              <p className="mt-3 text-sm text-[#66816D]">
                Freshness delivered right to your doorstep.
              </p>
            </div>

            <div className="relative min-h-40 overflow-hidden rounded-2xl bg-[#E5F0E8]">
              <div className="absolute -bottom-20 -left-10 w-72 h-40 rounded-[50%] bg-[#A8C9A8]" />
              <div className="absolute -bottom-28 left-24 w-72 h-48 rounded-[50%] bg-[#6F9F78]" />
              <div className="absolute -bottom-36 right-0 w-64 h-48 rounded-[50%] bg-[#315C45]" />
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col justify-between gap-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              {navigation.map((section) => (
                <div key={section.title} className="flex flex-col gap-4">
                  <h3 className="font-semibold text-base">
                    {section.title}
                  </h3>

                  <div className="flex flex-col items-start gap-2">
                    {section.links.map((link) => (
                      <Link
                        key={link.name}
                        to={link.path}
                        className="text-sm text-[#66816D] transition-colors duration-200 hover:text-[#173F2B]"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-semibold text-base">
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
                    <RoundedButton
                      icon={
                        <img
                          src={social.icon}
                          alt=""
                          className="w-5 h-5 object-contain"
                        />
                      }
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-[#DCE6DC] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#66816D]">
            © {new Date().getFullYear()} OnYourDoor. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-xs font-medium text-[#66816D]">
            <span>VISA</span>
            <span>Mastercard</span>
            <span>UPI</span>
            <span>RuPay</span>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer