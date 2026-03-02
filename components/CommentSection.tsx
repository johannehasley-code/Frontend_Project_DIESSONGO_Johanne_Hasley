
'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Comment {
  id: number;
  author: string;
  text: string;
  date: string;
  avatar?: string;
  likes?: number;
}

interface CommentSectionProps {
  comments: Comment[];
  onAddComment: (comment: Omit<Comment, 'id' | 'date'>) => void;
}

export default function CommentSection({ comments, onAddComment }: CommentSectionProps) {
  const [newComment, setNewComment] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [likedComments, setLikedComments] = useState<number[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() && authorName.trim()) {
      onAddComment({
        author: authorName,
        text: newComment,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=random&color=fff&size=128`,
        likes: 0
      });
      setNewComment('');
      setAuthorName('');
    }
  };

  const handleLike = (commentId: number) => {
    setLikedComments(prev => 
      prev.includes(commentId) 
        ? prev.filter(id => id !== commentId)
        : [...prev, commentId]
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
    
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">
            Commentaires
          </h3>
          <div className="badge badge-secondary badge-outline gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
            </svg>
            {comments.length} commentaires
          </div>
        </div>
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="btn btn-ghost btn-sm gap-2"
        >
          {isExpanded ? '⬆️ Voir moins' : '⬇️ Voir tous'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="bg-base-200 rounded-2xl p-6 mb-8">
        <div className="flex items-start gap-4">
  
          <div className="avatar placeholder hidden md:block">
            <div className="bg-gradient-to-r from-pink-500 to-blue-500 text-neutral-content rounded-full w-12">
              <span className="text-2xl">
                {authorName ? authorName.charAt(0).toUpperCase() : '👤'}
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Votre nom *"
              className="input input-bordered w-full bg-base-100"
              required
            />
            
            <div className="relative">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Partagez votre avis sur cet article..."
                className="textarea textarea-bordered w-full bg-base-100 min-h-[100px]"
                required
              />
              <span className="absolute bottom-2 right-3 text-xs text-gray-400">
                {newComment.length}/500
              </span>
            </div>

           
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button type="button" className="btn btn-xs btn-ghost" title="Gras">
                  <span className="font-bold">B</span>
                </button>
                <button type="button" className="btn btn-xs btn-ghost" title="Italique">
                  <span className="italic">I</span>
                </button>
                <button type="button" className="btn btn-xs btn-ghost" title="Lien">
                  <span>🔗</span>
                </button>
                <button type="button" className="btn btn-xs btn-ghost" title="Émoji">
                  <span>😊</span>
                </button>
              </div>
              <button 
                type="submit" 
                className="btn btn-primary gap-2"
                disabled={!newComment.trim() || !authorName.trim()}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
                Publier
              </button>
            </div>
          </div>
        </div>
      </form>

    
      <div className={`space-y-4 transition-all duration-300 ${isExpanded ? '' : 'max-h-96 overflow-hidden relative'}`}>
        {comments.length > 0 ? (
          comments.map((comment, index) => (
            <div 
              key={comment.id} 
              className="bg-base-100 rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 border border-base-200"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
              
                <div className="avatar">
                  {comment.avatar ? (
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={comment.avatar}
                        alt={comment.author}
                        width={48}
                        height={48}
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="bg-gradient-to-br from-pink-500 to-purple-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">
                      {comment.author.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>

               
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-3">
                      <h4 className="font-bold text-base">{comment.author}</h4>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {new Date(comment.date).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-base-content/80 text-sm leading-relaxed mb-3">
                    {comment.text}
                  </p>

                  <div className="flex items-center gap-4 text-xs">
                    <button 
                      onClick={() => handleLike(comment.id)}
                      className={`flex items-center gap-1 transition-colors ${
                        likedComments.includes(comment.id) ? 'text-pink-500' : 'text-gray-400 hover:text-pink-500'
                      }`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill={likedComments.includes(comment.id) ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                      </svg>
                      {likedComments.includes(comment.id) ? (comment.likes || 0) + 1 : comment.likes || 0}
                    </button>
                    
                    <button className="flex items-center gap-1 text-gray-400 hover:text-primary transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
                      </svg>
                      Répondre
                    </button>
                    
                    <button className="flex items-center gap-1 text-gray-400 hover:text-warning transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                      </svg>
                      Signaler
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-base-200 rounded-2xl">
            <div className="text-6xl mb-4 opacity-30">💬</div>
            <p className="text-gray-500">Soyez le premier à commenter cet article !</p>
          </div>
        )}

        {!isExpanded && comments.length > 3 && (
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-base-100 to-transparent flex items-end justify-center pb-4">
            <button 
              onClick={() => setIsExpanded(true)}
              className="btn btn-sm btn-primary gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
              Voir tous les commentaires
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

