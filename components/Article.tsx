
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useArticles } from '@/Context/ArticleContext';

export default function ArticlesPage() {
  const { articles, likeArticle, deleteArticle } = useArticles();
  const [selectedCategory, setSelectedCategory] = useState('tous');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [currentUser] = useState('visitor_' + Math.random().toString(36).substr(2, 9));

  
  const categories = [
    { id: 'tous', name: 'Tous', icon: '📰' },
    { id: 'mode', name: 'Mode', icon: '👗' },
    { id: 'accessoires', name: 'Accessoires', icon: '👜' },
    { id: 'beaute', name: 'Beauté', icon: '💄' },
    { id: 'streetwear', name: 'Streetwear', icon: '👟' },
    { id: 'luxe', name: 'Luxe', icon: '💎' },
    { id: 'durable', name: 'Mode Durable', icon: '♻️' },
  ];


  const filteredArticles = articles
    .filter(article => {
      const matchesCategory = selectedCategory === 'tous' || article.category === selectedCategory;
      const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           article.author.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'recent') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else if (sortBy === 'popular') {
        return b.likes - a.likes;
      } else if (sortBy === 'comments') {
        return b.comments - a.comments;
      }
      return 0;
    });

  return (
    <div className="min-h-screen bg-base-200">
     
      <div className="hero bg-gradient-to-r from-pink-500 to-purple-600 text-white py-16">
        <div className="hero-content text-center">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-4">📚 Notre Blog Mode</h1>
            <p className="text-xl mb-8">
              Découvrez les dernières tendances, conseils et inspirations 
              pour votre garde-robe et vos accessoires
            </p>
            <Link href="/Connexion">
              <button className="btn btn-lg bg-white text-purple-600 hover:bg-gray-100 border-none gap-2">
                ✍️ Écrire un article
              </button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
      
        <div className="bg-base-100 rounded-2xl shadow-xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
           
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Rechercher</span>
              </label>
              <input
                type="text"
                placeholder="Titre, auteur, contenu..."
                className="input input-bordered w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

          
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Catégorie</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Trier par</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recent">📅 Plus récents</option>
                <option value="popular">❤️ Plus populaires</option>
                <option value="comments">💬 Plus commentés</option>
              </select>
            </div>
          </div>
        </div>

        <div className="stats shadow mb-8 w-full bg-base-100">
          <div className="stat">
            <div className="stat-figure text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <div className="stat-title">Articles publiés</div>
            <div className="stat-value text-primary">{articles.length}</div>
            <div className="stat-desc">Depuis la création</div>
          </div>
          
          <div className="stat">
            <div className="stat-figure text-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <div className="stat-title">Total des likes</div>
            <div className="stat-value text-secondary">
              {articles.reduce((acc, article) => acc + article.likes, 0)}
            </div>
            <div className="stat-desc">❤️ Likes reçus</div>
          </div>

          <div className="stat">
            <div className="stat-figure text-accent">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div className="stat-title">Nouveautés</div>
            <div className="stat-value text-accent">
              {articles.filter(a => {
                const daysDiff = (new Date().getTime() - new Date(a.date).getTime()) / (1000 * 3600 * 24);
                return daysDiff < 7;
              }).length}
            </div>
            <div className="stat-desc">↗️ Cette semaine</div>
          </div>
        </div>

        
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map(article => (
              <div key={article.id} className="card card-compact bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 group">
                
                <figure className="relative h-48 overflow-hidden">
                  <Image
                    src={article.image || 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600'}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {article.featured && (
                    <div className="absolute top-2 left-2">
                      <div className="badge badge-warning gap-1 py-3">
                        ⭐ À la une
                      </div>
                    </div>
                  )}
               
                  <div className="absolute top-2 right-2">
                    <div className="badge badge-primary badge-outline bg-white/80 backdrop-blur-sm">
                      {categories.find(c => c.id === article.category)?.icon} {article.category}
                    </div>
                  </div>
                </figure>

                <div className="card-body">
                  
                  <div className="flex justify-between items-center text-sm text-gray-500 mb-2">
                    <span>Par {article.author}</span>
                    <span>{new Date(article.date).toLocaleDateString('fr-FR')}</span>
                  </div>

                  
                  <h2 className="card-title text-lg font-bold line-clamp-2">
                    <Link href={`/articles/${article.id}`} className="hover:text-primary transition-colors">
                      {article.title}
                    </Link>
                  </h2>

               
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                    {article.excerpt}
                  </p>

                 
                  <div className="flex flex-wrap gap-1 mb-4">
                    {article.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="badge badge-ghost badge-sm">#{tag}</span>
                    ))}
                    {article.tags.length > 3 && (
                      <span className="badge badge-ghost badge-sm">+{article.tags.length - 3}</span>
                    )}
                  </div>

                  
                  <div className="card-actions justify-between items-center border-t pt-4">
                    <div className="flex gap-2">
                     
                      <button 
                        className={`btn btn-sm btn-ghost gap-1 ${article.likedBy.includes(currentUser) ? 'text-red-500' : ''}`}
                        onClick={() => likeArticle(article.id, currentUser)}
                      >
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          fill={article.likedBy.includes(currentUser) ? "currentColor" : "none"} 
                          viewBox="0 0 24 24" 
                          strokeWidth={1.5} 
                          stroke="currentColor" 
                          className="w-5 h-5"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                        {article.likes}
                      </button>

                     
                      <Link href={`/articles/${article.id}#comments`}>
                        <button className="btn btn-sm btn-ghost gap-1">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                          </svg>
                          {article.comments}
                        </button>
                      </Link>

                     
                      <Link href={`/articles/${article.id}`}>
                        <button className="btn btn-sm btn-ghost gap-1">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                          </svg>
                          Lire
                        </button>
                      </Link>
                    </div>

                    
                    <button 
                      className="btn btn-xs btn-circle btn-ghost text-gray-400 hover:text-error"
                      onClick={() => {
                        if (confirm('Supprimer cet article ?')) {
                          deleteArticle(article.id);
                        }
                      }}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          
          <div className="text-center py-16 bg-base-100 rounded-2xl shadow-xl">
            <span className="text-8xl mb-4 block">📭</span>
            <h3 className="text-2xl font-bold mb-2">Aucun article trouvé</h3>
            <p className="text-gray-600 mb-6">Essayez de modifier vos filtres ou publiez votre premier article !</p>
            <Link href="/create">
              <button className="btn btn-primary gap-2">
                ✍️ Créer un article
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}