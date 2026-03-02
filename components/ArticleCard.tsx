
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/lib/mockData';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  
  if (!article) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300">
      
      <figure className="h-64 overflow-hidden relative">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
      </figure>

      <div className="card-body">
        
        <h2 className="card-title justify-between text-xl font-bold">
          {article.title}
          <div className="badge badge-secondary badge-outline pd-4">
            {article.category}
          </div>
        </h2>

        
        <p className="text-sm opacity-80 line-clamp-3">
          {article.excerpt}
        </p>

      
        <div className="text-xs opacity-60 flex justify-between mt-4">
          <span className="font-medium">Par {article.author}</span>
          <span>
            {new Date(article.date).toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
          </span>
        </div>

      
        <div className="card-actions justify-end mt-6">
          <Link href={`/LirePlus/${article.id}`}>
            <button className="btn btn-secondary btn-sm">
              Lire la suite
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
