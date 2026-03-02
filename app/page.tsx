
'use client';
import React from 'react'

import Hero from '@/components/Hero';
import ArticleCard from '@/components/ArticleCard';
import { mockArticles } from '@/lib/mockData'; 
import Sidebar from '@/components/Sidebar';
import Stats from '@/components/Stats';

function page() {
  
  return (
    <div className="min-h-screen bg-base-200">
      
      <Hero />
      
      
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Articles récents</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
<Sidebar />
<Stats />
    </div>
  )                  
}

export default page

