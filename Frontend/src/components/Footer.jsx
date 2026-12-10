import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer className="bg-white w-full dark:bg-black border-t border-gray-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-blue-600 dark:text-white">
              Real-Estate
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Building the future, one step at a time.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6">
            <a
              href="#Header"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
            >
              Home
            </a>
            <a
              href="#About"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
            >
              About
            </a>
            <a
              href="#Projects"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
            >
              Projects
            </a>
            <a
              href="#Contact"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="pt-8 border-t border-gray-200 dark:border-zinc-800 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
             &copy; {new Date().getFullYear()} Yogesh Rasaily(Owner). All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
    </div>
  )
}

export default Footer
