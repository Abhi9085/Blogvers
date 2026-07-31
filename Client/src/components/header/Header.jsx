// import React from 'react'
// import { Container, Logo, LogOutBtn } from '../index'
// import { Link } from 'react-router-dom'
// import { useSelector } from 'react-redux'
// import { useNavigate } from 'react-router-dom'

// function Header() {
//   const authStatus = useSelector((state) => state.auth.status)
//   const navigate = useNavigate()
  
//   const navItems = [
//     {
//       name: "Home",
//       slug: "/",
//       active: true
//     },
//     {
//       name: "Login",
//       slug: "/login",
//       active: !authStatus
//     },
//     {
//       name: "Signup",
//       slug: "/signup",
//       active: !authStatus
//     },
//     {
//       name: "All Posts",
//       slug: "/all-posts",
//       active: authStatus
//     },
//     {
//       name: "Add Posts",
//       slug: "/add-posts",
//       active: authStatus
//     },
//   ]

//   return (
//     <header className="py-4 shadow-sm bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
//       <Container>
//         <nav className="flex items-center justify-between">
          
//           {/* Logo Section */}
//           <div className="col-span-1 md:col-span-1">
//             <Link to="/" className="flex items-center gap-2 mb-4">
//               <div>
//                 <Logo /> {/* LOGO */}
//               </div>
//               <span className="text-xl font-bold text-gray-900 dark:text-white">BlogVerse</span>
//             </Link>
//           </div>
          

//           {/* Navigation Links */}
//           <ul className="flex items-center space-x-1 sm:space-x-2 md:space-x-4">
//             {navItems.map((item) => 
//               item.active ? (
//                 <li key={item.name}>
//                   <button
//                     onClick={() => navigate(item.slug)}
//                     className="px-3 py-2 sm:px-4 text-sm font-medium text-gray-700 dark:text-gray-200 bg-transparent rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-700 transition-colors duration-200"
//                   >
//                     {item.name}
//                   </button>
//                 </li>
//               ) : null
//             )}
            
//             {/* Conditional Logout Button */}
//             {authStatus && (
//               <li className="ml-2">
//                 <LogOutBtn />
//               </li>
//             )}
//           </ul>
          
//         </nav>
//       </Container>
//     </header>
//   )
// }

// export default Header

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Container, Logo, LogOutBtn } from '../index'; 

function Header() {
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();

  const navItems = [
    { name: 'Home', slug: '/', active: true },
    { name: 'Login', slug: '/login', active: !authStatus },
    { name: 'Signup', slug: '/signup', active: !authStatus },
    { name: 'All Posts', slug: '/all-posts', active: authStatus },
    { name: 'Add Posts', slug: '/add-posts', active: authStatus },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md transition-all duration-200">
      <Container>
        <nav className="flex items-center justify-between h-16">
          
          {/* Brand & Logo */}
          <div className="shrink-0">
            <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md">
              <Logo width="40px" />
              <span className="text-xl font-bold text-gray-900 tracking-tight hidden sm:block">
                BlogVerse
              </span>
            </Link>
          </div>

          {/* Dynamic Navigation */}
          <ul className="flex items-center space-x-1 sm:space-x-2">
            {navItems.map(
              (item) =>
                item.active && (
                  <li key={item.name}>
                    <button
                      onClick={() => navigate(item.slug)}
                      className="px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-colors duration-200"
                    >
                      {item.name}
                    </button>
                  </li>
                )
            )}
            
            {/* Conditional Logout Button */}
            {authStatus && (
              <li className="ml-2 pl-2 sm:ml-4 sm:pl-4 border-l border-gray-200">
                <LogOutBtn />
              </li>
            )}
          </ul>

        </nav>
      </Container>
    </header>
  );
}

export default Header;