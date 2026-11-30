'use client';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="h-8 w-32 flex items-center">
              <img src="/logo.svg" alt="Flâner" className="h-full w-full object-contain" />
            </div>
            <p className="text-14 text-neutral-600">
              Discover and explore NYC's vibrant art scene.
            </p>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h4 className="text-16 font-medium text-neutral-900">Product</h4>
            <ul className="space-y-2 text-14">
              <li><a href="/galleries" className="text-neutral-600 hover:text-neutral-900 transition-colors">Galleries</a></li>
              <li><a href="/explore" className="text-neutral-600 hover:text-neutral-900 transition-colors">Explore</a></li>
              <li><a href="/map" className="text-neutral-600 hover:text-neutral-900 transition-colors">Map</a></li>
              <li><a href="/dashboard" className="text-neutral-600 hover:text-neutral-900 transition-colors">Dashboard</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="text-16 font-medium text-neutral-900">Company</h4>
            <ul className="space-y-2 text-14">
              <li><a href="/about" className="text-neutral-600 hover:text-neutral-900 transition-colors">About</a></li>
              <li><a href="/blog" className="text-neutral-600 hover:text-neutral-900 transition-colors">Blog</a></li>
              <li><a href="/careers" className="text-neutral-600 hover:text-neutral-900 transition-colors">Careers</a></li>
              <li><a href="/contact" className="text-neutral-600 hover:text-neutral-900 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-16 font-medium text-neutral-900">Legal</h4>
            <ul className="space-y-2 text-14">
              <li><a href="/privacy" className="text-neutral-600 hover:text-neutral-900 transition-colors">Privacy</a></li>
              <li><a href="/terms" className="text-neutral-600 hover:text-neutral-900 transition-colors">Terms</a></li>
              <li><a href="/cookies" className="text-neutral-600 hover:text-neutral-900 transition-colors">Cookies</a></li>
              <li><a href="/support" className="text-neutral-600 hover:text-neutral-900 transition-colors">Support</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-200 py-8 space-y-6">
          {/* Social Links */}
          <div className="flex gap-3 justify-center w-full">
            {[
              { name: 'Twitter', icon: 'twitter' },
              { name: 'Instagram', icon: 'instagram' },
              { name: 'Facebook', icon: 'facebook' },
              { name: 'LinkedIn', icon: 'linkedin' },
            ].map((social) => (
              <a
                key={social.name}
                href={`https://${social.icon}.com`}
                className="w-10 h-10 border border-neutral-200 hover:border-neutral-900 hover:bg-neutral-50 flex items-center justify-center transition-colors"
                title={social.name}
              >
                <svg className="w-4 h-4 text-neutral-600" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="1" />
                </svg>
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-14 text-neutral-600 flex flex-col items-center justify-center gap-2">
            <p>&copy; 2026 Flaner. All rights reserved.</p>
            <p>Made in New York</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
