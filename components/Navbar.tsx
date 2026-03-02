// 'use client';
// import React from 'react'
// import Link from 'next/link';

// function Navbar() {
//   return (
//     <div><div className="navbar bg-base-100 shadow-sm fixed top-0 z-50">
//   <div className="flex-1">
//     <Link href='/'className="btn btn-ghost text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">ModeBlog</Link>
//   </div>
//   <div className="flex-none">
//     <ul className="menu menu-horizontal px-1">
//       <li><Link href="/">Accueil</Link></li>
//         <li><Link href="/articles">Articles</Link></li>
//           <li><Link href="/Connexion">Créer un article</Link></li>
//             <li><Link href="/Contacts">Contact</Link></li>
//       <li>
        
//       </li>
//     </ul>
//   </div>
// </div></div>
//   )
// }

// export default Navbar

'use client';
import React from 'react'
import Link from 'next/link';

function Navbar() {
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm fixed top-0 z-50 min-h-[48px] sm:min-h-[64px] px-2 sm:px-4">
        <div className="flex-1">
          <Link 
            href='/' 
            className="btn btn-ghost text-lg sm:text-2xl lg:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600 px-1 sm:px-2 min-h-[40px] h-auto"
          >
            ModeBlog
          </Link>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-0 sm:px-1 gap-0 sm:gap-1">
            <li>
              <Link 
                href="/" 
                className="text-xs sm:text-sm lg:text-base py-1 sm:py-2 px-1 sm:px-2 lg:px-3 min-h-[32px] h-auto"
              >
                Accueil
              </Link>
            </li>
            <li>
              <Link 
                href="/articles" 
                className="text-xs sm:text-sm lg:text-base py-1 sm:py-2 px-1 sm:px-2 lg:px-3 min-h-[32px] h-auto"
              >
                Articles
              </Link>
            </li>
            <li>
              <Link 
                href="/Connexion" 
                className="text-xs sm:text-sm lg:text-base py-1 sm:py-2 px-1 sm:px-2 lg:px-3 min-h-[32px] h-auto"
              >
                Créer
              </Link>
            </li>
            <li>
              <Link 
                href="/Contacts" 
                className="text-xs sm:text-sm lg:text-base py-1 sm:py-2 px-1 sm:px-2 lg:px-3 min-h-[32px] h-auto"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
      {/* Espace pour compenser la navbar fixe */}
      <div className="h-[48px] sm:h-[64px]"></div>
    </div>
  )
}

export default Navbar