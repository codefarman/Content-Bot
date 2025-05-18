import React from 'react'

const Footer = () => {
  return (
    <div className=' text-gray-300 '>
        <footer class="max-w-7xl mx-auto px-6 py-12">
    <div class="flex flex-col md:flex-row md:justify-between md:space-x-20">
      <div class="mb-10 md:mb-0 max-w-xs">
        <h2 class="font-semibold text-base mb-3">ContentBot</h2>
        <p class="text-sm leading-relaxed mb-5">
          Revolutionizing content creation with AI-powered solutions for social media managers, marketers, and creators.
        </p>
        <div class="flex space-x-5 text-white text-lg">
          <a href="#" aria-label="Twitter" class="hover:text-gray-400 transition-colors duration-200">
            <i class="fab fa-twitter"></i>
          </a>
          <a href="#" aria-label="Instagram" class="hover:text-gray-400 transition-colors duration-200">
            <i class="fab fa-instagram"></i>
          </a>
          <a href="#" aria-label="LinkedIn" class="hover:text-gray-400 transition-colors duration-200">
            <i class="fab fa-linkedin-in"></i>
          </a>
          <a href="#" aria-label="GitHub" class="hover:text-gray-400 transition-colors duration-200">
            <i class="fab fa-github"></i>
          </a>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 gap-x-20 gap-y-8 text-sm">
        <div>
          <h3 class="font-semibold mb-3 text-base">Product</h3>
          <ul class="space-y-2 text-gray-300">
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">Features</a></li>
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">Pricing</a></li>
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">Integrations</a></li>
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">Enterprise</a></li>
            <li>
              <a href="#" class="hover:text-gray-400 transition-colors duration-200 flex items-center">
                What's New <svg class="ml-1 w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="font-semibold mb-3 text-base">Resources</h3>
          <ul class="space-y-2 text-gray-300">
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">Documentation</a></li>
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">Guides</a></li>
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">API Reference</a></li>
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">Blog</a></li>
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">Community</a></li>
          </ul>
        </div>

        <div>
          <h3 class="font-semibold mb-3 text-base">Company</h3>
          <ul class="space-y-2 text-gray-300">
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">About</a></li>
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">Careers</a></li>
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">Contact</a></li>
            <li><a href="#" class="hover:text-gray-400 transition-colors duration-200">Partners</a></li>
          </ul>
        </div>
      </div>
    </div>

    <hr class="border-gray-700 my-8" />

    <div class="flex flex-col sm:flex-row justify-between text-xs text-gray-300 space-y-3 sm:space-y-0">
      <p>© 2025 ContentBot. All rights reserved.</p>
      <div class="flex space-x-6 justify-center sm:justify-start">
        <a href="#" class="hover:text-gray-400 transition-colors duration-200">Terms</a>
        <a href="#" class="hover:text-gray-400 transition-colors duration-200">Privacy</a>
        <a href="#" class="hover:text-gray-400 transition-colors duration-200">Cookies</a>
      </div>
    </div>
  </footer>
    </div>
  )
}

export default Footer