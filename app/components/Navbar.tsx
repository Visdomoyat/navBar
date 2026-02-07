import path from 'path'
import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
    const menuItems = [
        { name: 'File', path: '/file' },
        { name: 'Home', path: '/home' },
        { name: 'Insert', path: '/insert' },
        { name: 'Draw', path: '/draw' },
        { name: 'Design', path: '/design' },
        { name: 'Layout', path: '/layout' },
        { name: 'References', path: '/references' },
       
    ]
    return (
        <nav className="bg-gradient-to-b from-gray-900 to-gray-800 border-b border-gray-700 shadow-md">
            <div className="flex items-cente h-10 px-2 ">
                {/* Main Menu Items */}
                <div className="flex space-x-1">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path} to={item.path}
                            className="px-3 py-1 text-xs font-medium text-gray-200 hover:bg-gray-700 hover:text-white rounded-sm transition-colors flex items-center "
                        >
                            {item.name}
                        </Link>
                    ))}

                    {/* Dropdown Menus */}
                    <div className = "relative group">
                        <button className="px-3 py-3 text-xs font-medium text-gray-200 hover:bg-gray-700 text-white rounded-sm transition-colors flex items-center">
                            Review
                            <svg className="ml-1 w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                        <div className="absolute left-0 mt-1 w-44 bg-gray-900 border border-gray-700 rounded-md shadow-lg py-1 opacity-0 invinsible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                            <Link
                            to="/comments"
                            className="block px-4 py-1.5 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors"
                            >
                            Comments
                            </Link>
                            <Link
                            to="/editing"
                            className="block px-4 py-1.5 text-sm text-gray-300 hover:bg-blue-600 hover:text-white transition-colors"
                            >
                            Editing
                            </Link>
                        </div>
                    </div>
                    {['View', 'Help'].map((item) => (
                        <Link 
                        key={item}
                        to={`/${item.toLowerCase()}`}
                            className="px-3 py-1 text-xs font-medium text-gray-200 hover:bg-gray-700 hover:text-white rounded-sm transition-colors flex items-center "
                        >
                        {item}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    )
}

export default Navbar