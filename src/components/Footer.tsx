'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg" />
              <span className="text-lg font-bold text-white">Flaner</span>
            </div>
            <p className="text-sm text-gray-400">
              Discover, explore, and invest in NYC's vibrant art scene.
            </p>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/galleries" className="hover:text-indigo-400 transition-colors">Galleries</a></li>
              <li><a href="/explore" className="hover:text-indigo-400 transition-colors">Explore</a></li>
              <li><a href="/map" className="hover:text-indigo-400 transition-colors">Map</a></li>
              <li><a href="/dashboard" className="hover:text-indigo-400 transition-colors">Dashboard</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/about" className="hover:text-indigo-400 transition-colors">About</a></li>
              <li><a href="/blog" className="hover:text-indigo-400 transition-colors">Blog</a></li>
              <li><a href="/careers" className="hover:text-indigo-400 transition-colors">Careers</a></li>
              <li><a href="/contact" className="hover:text-indigo-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/privacy" className="hover:text-indigo-400 transition-colors">Privacy</a></li>
              <li><a href="/terms" className="hover:text-indigo-400 transition-colors">Terms</a></li>
              <li><a href="/cookies" className="hover:text-indigo-400 transition-colors">Cookies</a></li>
              <li><a href="/support" className="hover:text-indigo-400 transition-colors">Support</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 py-8 space-y-4">
          {/* Social Links */}
          <div className="flex gap-4 mb-4">
            {[
              { name: 'Twitter', icon: 'twitter' },
              { name: 'Instagram', icon: 'instagram' },
              { name: 'Facebook', icon: 'facebook' },
              { name: 'LinkedIn', icon: 'linkedin' },
            ].map((social) => (
              <a
                key={social.name}
                href={`https://${social.icon}.com`}
                className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-indigo-600 flex items-center justify-center transition-colors"
                title={social.name}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="1" />
                </svg>
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center">
            <p>&copy; 2024 Flaner. All rights reserved.</p>
            <p>Made with ❤️ in New York</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
