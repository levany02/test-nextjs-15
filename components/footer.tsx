import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-xl mb-4">wanderlust</h3>
            <p className="text-sm opacity-80">Inspiring travelers to explore the world and share their stories</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="#" className="hover:opacity-100 transition">
                  All Stories
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition">
                  Categories
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="#" className="hover:opacity-100 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="#" className="hover:opacity-100 transition">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition">
                  Twitter
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:opacity-100 transition">
                  Pinterest
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2025 Wanderlust. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
