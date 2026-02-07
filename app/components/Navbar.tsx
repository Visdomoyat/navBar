import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
    const menuItems = ['File', 'Home', 'Insert', 'Draw', 'Design', 'Layout', 'References', 'Mailings', 'Review', 'View', 'Help']

    return (
        <nav className="bg-gradient-to-b from-gray-900 to-gray-800 border-b border-gray-700 shadow-md">
            <div className="flex items-cente h-10 px-2 ">
                {/* Main Menu Items */}
                <div className="flex space-x-1">
                  {menuItems.map((item) => (
                    <Link
                     key={item} to={`/${item.toLowerCase()}`}
                     className="px-3 py-1 text-xs font-medium text-gray-200 hover:bg-gray-700 hover:text-white rounded-sm transition-colors flex items-center "
                    >
                    {item}
                    </Link>
                  ))}
                </div>
                <div>
                    <Link to="/">Comments</Link>
                    <Link to="/">Editing</Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar