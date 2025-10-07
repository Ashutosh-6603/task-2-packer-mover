import Button from "../common/Button";

export default function MiddleFooter() {
  const usefulLinksLeft = [
    { text: "Property", href: "#" },
    { text: "Property List", href: "#" },
    { text: "User blog", href: "#" },
    { text: "Contact us", href: "#" },
    { text: "About us", href: "#" },
  ];

  const usefulLinksRight = [
    { text: "Privacy Policy", href: "#" },
    { text: "Typography", href: "#" },
    { text: "Socialist", href: "#" },
    { text: "Person Boost", href: "#" },
    { text: "Agent", href: "#" },
  ];

  return (
    <footer className="container-size text-white py-8 md:py-12 px-4 sm:px-6 lg:px-0">
      <div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          <div className="space-y-4 text-center lg:text-left">
            <h3 className="text-lg sm:text-xl font-bold mb-4">About Us</h3>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              Low on forum dolor sit amet, consectetur adipiscid elit. Nusconex
              venenatis, augue nec pretiumo ante mauris congue dui; eu porttitor
              enim io non purus ellentesque sit amet.
            </p>
          </div>

          <div className="space-y-4 text-center lg:text-left">
            <h3 className="text-lg sm:text-xl font-bold mb-4">Useful Links</h3>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              <div className="space-y-2">
                <ul className="space-y-2">
                  {usefulLinksLeft.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-gray-300 hover:text-yellow-400 transition-colors text-sm sm:text-base"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <ul className="space-y-2">
                  {usefulLinksRight.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-gray-300 hover:text-yellow-400 transition-colors text-sm sm:text-base"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-4 text-center lg:text-left">
            <h3 className="text-lg sm:text-xl font-bold mb-4">
              Our Newsletter
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              Vestibulum maximus orci in ante convallis egestas: Nulla a ex eget
              ex suscipit pulvinar.
            </p>
            <div className="space-y-3 max-w-md mx-auto lg:mx-0">
              <input
                type="email"
                placeholder="Type Your Email"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
              />
              <Button
                size="sm"
                variant="outline"
                className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-[#ffb118] text-white hover:border-[#ffb118] hover:text-white rounded-none text-sm sm:text-base"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
