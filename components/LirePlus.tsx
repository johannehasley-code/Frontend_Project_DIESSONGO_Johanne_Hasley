
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import CommentSection from '@/components/CommentSection';
import { mockArticles, Comment } from '@/lib/mockData';

export default function ArticleDetail() {
  const params = useParams();
  const id = parseInt(params.id as string);
  
  const article = mockArticles.find(a => a.id === id);
  const [comments, setComments] = useState(article?.comments || []);

  if (!article) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-base-200 to-base-300">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            <div className="alert alert-error shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l-2-2m0 0l-2-2m2 2l2-2m-2 2l-2 2m2-2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="font-bold text-lg">Article non trouvé</h3>
                <div className="text-sm opacity-75">
                  L'article que vous recherchez n'existe pas ou a été déplacé.
                </div>
              </div>
              <Link href="/" className="btn btn-sm">
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleAddComment = (newCommentData: Omit<Comment, 'id' | 'date'>) => {
    const newComment: Comment = {
      ...newCommentData,
      id: comments.length + 1,
      date: new Date().toISOString().split('T')[0],
    };
    setComments([...comments, newComment]);
  };

  const relatedArticles = mockArticles
    .filter(a => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  const formattedDate = new Date(article.date).toLocaleDateString('fr-FR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-base-200 to-base-100">
     
      <div className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base-300 via-base-300/50 to-transparent" />
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="container mx-auto">
            <div className="max-w-4xl">
              <div className="flex flex-wrap gap-3 items-center mb-4">
                <span className="badge badge-lg badge-primary badge-outline px-4 py-3">
                  {article.category}
                </span>
                <span className="text-base-content/80 text-sm flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                  </svg>
                  {formattedDate}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-base-content mb-4 drop-shadow-lg">
                {article.title}
              </h1>
              <div className="flex items-center gap-4 text-base-content/90">
                <div className="avatar placeholder">
                  <div className="bg-primary text-primary-content rounded-full w-10">
                    <span className="text-lg">{article.author.charAt(0)}</span>
                  </div>
                </div>
                <div>
                  <p className="font-medium">Par {article.author}</p>
                  <p className="text-sm opacity-75">Auteur et contributeur</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         

          <div className="lg:col-span-8">
            <div className="prose prose-lg max-w-none">
              <div className="bg-base-100 rounded-2xl shadow-xl p-8 md:p-12 mb-8">
                <p className="text-xl leading-relaxed first-letter:text-7xl first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:float-left">
                  {article.content}
                </p>
              </div>
            </div>

            
            <div className="bg-base-100 rounded-2xl shadow-xl p-8">
              <CommentSection 
                comments={comments}
                onAddComment={handleAddComment}
              />
            </div>
          </div>

        
          <div className="lg:col-span-4 space-y-6">
           
            <div className="bg-base-100 rounded-2xl shadow-xl p-6 sticky top-4">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                À propos de l'auteur
              </h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="avatar placeholder">
                  <div className="bg-primary text-primary-content rounded-full w-16 h-16">
                    <span className="text-2xl">{article.author.charAt(0)}</span>
                  </div>
                </div>
                <div>
                  <p className="font-bold text-lg">{article.author}</p>
                  <p className="text-sm opacity-75">Auteur passionné</p>
                </div>
              </div>
              <p className="text-sm text-base-content/70 mb-6">
                Passionné par l'écriture et le partage de connaissances. 
                Contribue régulièrement au blog avec des articles approfondis et bien documentés.
              </p>
              <button className="btn btn-primary w-full gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
                Suivre
              </button>
            </div>

          
            {relatedArticles.length > 0 && (
              <div className="bg-base-100 rounded-2xl shadow-xl p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m5.231 13.481L15 17.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                  Articles connexes
                </h3>
                <div className="space-y-4">
                  {relatedArticles.map(relArticle => (
                    <Link 
                      key={relArticle.id}
                      href={`/articles/${relArticle.id}`}
                      className="group block"
                    >
                      <div className="flex gap-3 p-3 rounded-xl hover:bg-base-200 transition-all duration-300">
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={relArticle.image}
                            alt={relArticle.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                            {relArticle.title}
                          </p>
                          <p className="text-xs text-base-content/60 mt-1">
                            Par {relArticle.author}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Partage social */}
            <div className="bg-base-100 rounded-2xl shadow-xl p-6">
              <h3 className="text-sm font-semibold mb-3 text-base-content/70">Partager cet article</h3>
              <div className="flex gap-2">
                <button className="btn btn-circle btn-sm btn-outline">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" className="fill-current">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </button>
                <button className="btn btn-circle btn-sm btn-outline">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" className="fill-current">
                    <path d="M22.23 0H1.77C0.79 0 0 0.79 0 1.77v20.46C0 23.21 0.79 24 1.77 24h11.09v-9.11H9.98v-3.57h2.88V8.41c0-2.86 1.75-4.42 4.3-4.42 1.23 0 2.28 0.09 2.59 0.13v3.01l-1.78 0.01c-1.39 0-1.66 0.66-1.66 1.63v2.14h3.32l-0.43 3.57h-2.89V24h5.67c0.98 0 1.77-0.79 1.77-1.77V1.77C24 0.79 23.21 0 22.23 0z"/>
                  </svg>
                </button>
                <button className="btn btn-circle btn-sm btn-outline">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" className="fill-current">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

       
        <div className="mt-12 text-center">
          <Link href="/">
            <button className="btn btn-ghost gap-2 hover:scale-105 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              Retour à l'accueil
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}