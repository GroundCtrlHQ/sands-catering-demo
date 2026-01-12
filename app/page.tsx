import Link from "next/link"
import Image from "next/image"
import { ChefHat, Truck, LayoutDashboard, Settings, ArrowRight } from "lucide-react"

export default function HomePage() {
  const departments = [
    { name: "Salads", href: "/kitchen/salads", emoji: "🥗" },
    { name: "Platters", href: "/kitchen/platters", emoji: "🍱" },
    { name: "Hot Food", href: "/kitchen/hot_food", emoji: "🍲" },
    { name: "Desserts", href: "/kitchen/desserts", emoji: "🍰" },
    { name: "Beverages", href: "/kitchen/beverages", emoji: "☕" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section with background image - only place with overlay */}
      <div className="relative">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://www.sandscatering.co.uk/img/sands-header.webp"
            alt="Sands Catering spread"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(50,62,72,0.7)] via-[rgba(50,62,72,0.5)] to-transparent" />
        </div>

        {/* Top red bar */}
        <div className="relative z-10 bg-sands-red text-white text-center py-2 text-sm font-medium tracking-wide">
          <span className="mx-8 cursor-pointer hover:underline">Open an Account</span>
          <span className="mx-8 cursor-pointer hover:underline">Allergens & Ingredients</span>
          <span className="mx-8 cursor-pointer hover:underline">Download a Menu</span>
        </div>

        {/* Navigation */}
        <header className="relative z-10 bg-gradient-to-b from-[rgba(50,62,72,0.7)] to-transparent">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <nav className="hidden md:flex items-center gap-8 text-white font-medium">
                <span className="hover:underline cursor-pointer">Catering Services</span>
                <span className="hover:underline cursor-pointer">About Us</span>
                <span className="hover:underline cursor-pointer">Contact Us</span>
                <span className="hover:underline cursor-pointer">See our Menus</span>
              </nav>

              <div className="flex flex-col items-center">
                <h1 className="text-4xl font-medium text-white tracking-[0.3em]">S A N D S</h1>
                <div className="flex items-center gap-2 mt-1">
                  <div className="h-px w-8 bg-white/60" />
                  <span className="text-white text-sm tracking-widest">CATERING</span>
                  <div className="h-px w-8 bg-white/60" />
                </div>
                <p className="text-white/60 text-xs tracking-wider mt-1">OFFICE & BUSINESS EVENT CATERING SINCE 1972</p>
              </div>

              <div className="hidden md:flex items-center gap-4">
                <span className="border border-white px-4 py-2 text-white hover:bg-white hover:text-black transition-all cursor-pointer">
                  Order Now &gt;
                </span>
                <span className="border border-white px-4 py-2 text-white hover:bg-white hover:text-black transition-all cursor-pointer">
                  Login/Register &gt;
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Hero text */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl text-white font-normal leading-tight mb-8">
              Office and event catering
              <br />
              services in London.
              <br />
              <span className="text-sands-green">Sands makes it simple.</span>
            </h2>
            <Link
              href="/demo"
              className="inline-block px-6 py-3 text-white border border-white hover:bg-white hover:text-black transition-all"
            >
              Order Today &gt;
            </Link>
          </div>
        </div>
      </div>

      {/* Module Cards - Clean white/rose background per design.json */}
      <main className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-normal text-sands-red mb-2">Kitchen Command Center</h2>
            <p className="text-sands-grey">Real-time kitchen status & customer delivery tracking demo</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Kitchen KDS Card */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image
                  src="https://www.sandscatering.co.uk/img/services-bespoke-event.jpg"
                  alt="Kitchen display"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-sands-red flex items-center justify-center">
                    <ChefHat className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-medium text-sands-red">Kitchen Status Board</h3>
                </div>
                <p className="text-sands-grey text-sm mb-4">
                  iPad-mounted displays showing real-time order status by department. Dark mode UI optimised for kitchen
                  environments.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {departments.map((dept) => (
                    <Link key={dept.name} href={dept.href}>
                      <span className="inline-block px-3 py-1 bg-sands-rose text-sands-grey text-sm rounded hover:bg-sands-red hover:text-white transition-colors cursor-pointer">
                        {dept.emoji} {dept.name}
                      </span>
                    </Link>
                  ))}
                </div>
                <Link href="/kitchen/salads" className="btn-sands text-sm">
                  View Kitchen &gt;
                </Link>
              </div>
            </div>

            {/* Ops Dashboard Card */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image
                  src="https://www.sandscatering.co.uk/img/service-office-catering.jpg"
                  alt="Operations dashboard"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-sands-blue flex items-center justify-center">
                    <LayoutDashboard className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-medium text-sands-red">Ops Dashboard</h3>
                </div>
                <p className="text-sands-grey text-sm mb-4">
                  Ribs' consolidated view with draggable Kanban board. See all departments, filter by VIP, late orders,
                  and substitutions.
                </p>
                <Link href="/ops" className="btn-sands text-sm">
                  Open Dashboard &gt;
                </Link>
              </div>
            </div>

            {/* Customer Tracking Card */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image
                  src="https://www.sandscatering.co.uk/img/service-location-catering.jpg"
                  alt="Delivery tracking"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-sands-green flex items-center justify-center">
                    <Truck className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-medium text-sands-red">Customer Tracking</h3>
                </div>
                <p className="text-sands-grey text-sm mb-4">
                  Live order tracking page with progress timeline, ETA display, substitution alerts, and simulated
                  driver map.
                </p>
                <Link href="/track/ORD-001" className="btn-sands text-sm">
                  View Demo Order &gt;
                </Link>
              </div>
            </div>
          </div>

          {/* Demo Control Panel Banner */}
          <Link href="/demo" className="block mt-8">
            <div className="bg-sands-rose border border-sands-red/20 rounded-lg p-6 hover:shadow-lg transition-all group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-sands-grey flex items-center justify-center">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-sands-red">Demo Control Panel</h3>
                    <p className="text-sands-grey text-sm">
                      Simulate events: delays, substitutions, order progression & SMS notifications
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-sands-red group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>
      </main>

      {/* Footer per design.json */}
      <footer className="bg-sands-grey text-white py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">© 2026 Sands Catering. Office & Business Event Catering Since 1972</p>
          <p className="text-sm mt-2 text-white/70">sales@sandscatering.co.uk | 020 7619 7788</p>
        </div>
      </footer>
    </div>
  )
}
