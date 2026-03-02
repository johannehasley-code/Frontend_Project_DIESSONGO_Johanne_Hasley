
'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

function Sidebar() {
  const [hoveredItem, setHoveredItem] = React.useState<string | null>(null);

  const categories = [
    { 
      name: 'Tendances', 
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d',
      pattern: '◈',
      color: 'from-pink-500',
      description: 'Ce qui fait vibrer'
    },
    { 
      name: 'Mode Durable', 
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b',
      pattern: '♻︎',
      color: 'from-green-500',
      description: 'Éthique & style'
    },
    { 
      name: 'Accessoires', 
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3',
      pattern: '◉',
      color: 'from-purple-500',
      description: 'Les détails qui comptent'
    },
    { 
      name: 'Streetwear', 
      image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b',
      pattern: '✦',
      color: 'from-blue-500',
      description: 'L\'esprit de la rue'
    },
  ];

  return (
    <div className="drawer fixed top-10 z-55">
      <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />
      
      <div className="drawer-content">
        <label 
          htmlFor="my-drawer-1" 
          className="btn btn-circle btn-primary m-4 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </label>
      </div>

      <div className="drawer-side">
        <label htmlFor="my-drawer-1" className="drawer-overlay"></label>
        
        <div className="menu p-6 w-80 min-h-full bg-base-200 text-base-content relative overflow-y-auto">
          
          
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute top-10 left-5 text-8xl text-gray-700 rotate-12">☀︎</div>
            <div className="absolute bottom-20 right-5 text-7xl text-gray-700 -rotate-12">☾</div>
            <div className="absolute top-40 right-10 text-6xl text-gray-700">✻</div>
            <div className="absolute bottom-40 left-10 text-6xl text-gray-700 rotate-45">◈</div>
            <div className="absolute top-60 left-20 text-5xl text-gray-700">❀</div>
            <div className="absolute bottom-60 right-20 text-5xl text-gray-700">⚘</div>
         

            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #9ca3af 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}></div>
          </div>
          
         
          <div className="relative z-10">
           
            <div className="mb-8 relative">
              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">
                ModeBlog
              </h2>
              <div className="flex gap-1 mt-2">
                <span className="text-primary text-lg">◈</span>
                <span className="text-secondary text-lg">✦</span>
                <span className="text-accent text-lg">◉</span>
                <span className="text-primary text-lg">❖</span>
              </div>
            </div>

           
            <div className="grid grid-cols-2 gap-3 mb-8">
              {categories.map((cat) => (
                <div 
                  key={cat.name}
                  className="relative h-24 rounded-lg overflow-hidden group cursor-pointer border-2 border-transparent hover:border-primary/30 transition-all"
                  onMouseEnter={() => setHoveredItem(cat.name)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <Image
                    src={`${cat.image}?w=200&h=150&fit=crop`}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} to-transparent opacity-60`}></div>
                  
                 
                  <span className="absolute top-1 right-1 text-white text-xl opacity-50 group-hover:opacity-100 transition-opacity">
                    {cat.pattern}
                  </span>
                  
                  <div className="absolute bottom-2 left-2">
                    <span className="text-white font-bold text-sm block">{cat.name}</span>
                    <span className="text-white/80 text-[10px] hidden group-hover:block transition-all">
                      {cat.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
                <span className="text-primary">◈</span> NAVIGATION <span className="text-primary">◈</span>
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/50 transition-all duration-300 group">
                    <span className="text-2xl group-hover:rotate-12 transition-transform duration-300">⌂</span>
                    <span>Accueil</span>
                    <span className="ml-auto text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">◈</span>
                  </Link>
                </li>
                <li>
                  <Link href="/articles" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/50 transition-all duration-300 group">
                    <span className="text-2xl group-hover:rotate-12 transition-transform duration-300">◈</span>
                    <span>Tous les articles</span>
                    <span className="ml-auto text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">◈</span>
                  </Link>
                </li>
                <li>
                  <Link href="/Connexion" className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/50 transition-all duration-300 group">
                    <span className="text-2xl group-hover:rotate-12 transition-transform duration-300">✎</span>
                    <span>Écrire un article</span>
                    <span className="ml-auto text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">◈</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="mb-6 py-2 border-y border-gray-300/30">
              <div className="flex justify-between text-xs text-gray-500">
                <span>✦</span>
                <span>❖</span>
                <span>◈</span>
                <span>◉</span>
                <span>✧</span>
                <span>◈</span>
              </div>
            </div>

           
            <div className="mt-4 p-4 bg-white/50 rounded-xl backdrop-blur-sm border border-white/50 relative overflow-hidden">
            
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 text-4xl">☾</div>
                <div className="absolute bottom-0 left-0 text-4xl">☀︎</div>
              </div>
              
              <div className="relative z-10 flex items-center gap-3">
                <div className="avatar placeholder">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-neutral-content rounded-full w-12 relative">
                    <span className="text-2xl">☺</span>
                    <span className="absolute -top-1 -right-1 text-xs bg-white rounded-full w-4 h-4 flex items-center justify-center text-primary">◈</span>
                  </div>
                </div>
                <div>
                  <p className="font-bold flex items-center gap-1">
                    Invité <span className="text-primary text-xs">✦</span>
                  </p>
                  <p className="text-xs text-gray-600 flex items-center gap-1">
                    Connectez-vous <span className="text-primary">◈</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center text-xs text-gray-400">
              <div className="flex justify-center gap-2 mb-2">
                <span>◈</span>
                <span>✦</span>
                <span>◉</span>
                <span>❖</span>
                <span>✧</span>
              </div>
              <p>© 2026 • ModeBlog</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;