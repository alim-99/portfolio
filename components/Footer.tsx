import React from 'react'

const Footer = () => {
  const date = new Date();

  return (
    <footer id="contact" className="py-12 px-6 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            Let's Work Together
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <a
            href="mailto:alim16097side@gmail.com"
            className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all transform hover:scale-105"
          >
            Get in Touch
          </a>

          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
            <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">
              © {date.getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
