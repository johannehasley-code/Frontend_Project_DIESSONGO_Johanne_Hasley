'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useArticles } from '@/Context/ArticleContext';

interface Article {
  id?: number;
  title: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  image: string | null;
  author: string;
  date?: string;
  featured: boolean;
}

interface FormErrors {
  title?: string;
  content?: string;
  excerpt?: string;
  author?: string;
  image?: string;
  tags?: string;
}

export default function CreateArticle() {
  const router = useRouter();
  const { addArticle } = useArticles();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());

  const [article, setArticle] = useState<Article>({
    title: '',
    content: '',
    excerpt: '',
    category: 'mode',
    tags: [],
    image: null,
    author: 'Rédacteur Mode',
    featured: false,
  });

  const categories = [
    { id: 'mode', name: 'Mode', icon: '👗', description: 'Tendances et styles' },
    { id: 'accessoires', name: 'Accessoires', icon: '👜', description: 'Sacs, bijoux, chapeaux' },
    { id: 'beaute', name: 'Beauté', icon: '💄', description: 'Maquillage et soins' },
    { id: 'streetwear', name: 'Streetwear', icon: '👟', description: 'Mode urbaine' },
    { id: 'luxe', name: 'Luxe', icon: '💎', description: 'Créateurs et haute couture' },
    { id: 'durable', name: 'Mode Durable', icon: '♻️', description: 'Éthique et éco-responsable' },
  ];

  const suggestedTags = [
    'tendance', 'été2026', 'minimaliste', 'vintage', 'luxe', 
    'accessoires', 'bijoux', 'sacs', 'chaussures', 'streetwear',
    'durable', 'upcycling', 'créateurs', 'défilé', 'lookbook'
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!article.title.trim()) {
      newErrors.title = 'Le titre est requis';
    } else if (article.title.length < 5) {
      newErrors.title = 'Le titre doit contenir au moins 5 caractères';
    } else if (article.title.length > 100) {
      newErrors.title = 'Le titre ne peut pas dépasser 100 caractères';
    }

    if (!article.excerpt.trim()) {
      newErrors.excerpt = 'L\'extrait est requis';
    } else if (article.excerpt.length < 20) {
      newErrors.excerpt = 'L\'extrait doit contenir au moins 20 caractères';
    } else if (article.excerpt.length > 300) {
      newErrors.excerpt = 'L\'extrait ne peut pas dépasser 300 caractères';
    }

    if (!article.content.trim()) {
      newErrors.content = 'Le contenu est requis';
    } else if (article.content.length < 20) {
      newErrors.content = 'Le contenu doit contenir au moins 20 caractères';
    }
    
    if (!article.author.trim()) {
      newErrors.author = 'Le nom de l\'auteur est requis';
    } else if (article.author.length < 3) {
      newErrors.author = 'Le nom doit contenir au moins 3 caractères';
    }

    if (!imagePreview) {
      newErrors.image = 'Une image de couverture est requise';
    }

    if (article.tags.length === 0) {
      newErrors.tags = 'Ajoutez au moins un tag pour mieux référencer votre article';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateField = (fieldName: string, value: string) => {
    const fieldErrors: FormErrors = {};

    switch (fieldName) {
      case 'title':
        if (!value.trim()) {
          fieldErrors.title = 'Le titre est requis';
        } else if (value.length < 5) {
          fieldErrors.title = 'Minimum 5 caractères';
        }
        break;
      case 'excerpt':
        if (!value.trim()) {
          fieldErrors.excerpt = 'L\'extrait est requis';
        } else if (value.length < 20) {
          fieldErrors.excerpt = 'Minimum 20 caractères';
        }
        break;
      case 'content':
        if (!value.trim()) {
          fieldErrors.content = 'Le contenu est requis';
        } else if (value.length < 50) {
          fieldErrors.content = 'Minimum 50 caractères';
        }
        break;
      case 'author':
        if (!value.trim()) {
          fieldErrors.author = 'L\'auteur est requis';
        } else if (value.length < 3) {
          fieldErrors.author = 'Minimum 3 caractères';
        }
        break;
    }

    setErrors(prev => ({ ...prev, ...fieldErrors }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setArticle(prev => ({ ...prev, [name]: value }));
    setTouchedFields(prev => new Set(prev).add(name));
    validateField(name, value);
  };

  const handleTagToggle = (tag: string) => {
    setArticle(prev => {
      const newTags = prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag];
      
      if (newTags.length === 0) {
        setErrors(prev => ({ ...prev, tags: 'Ajoutez au moins un tag' }));
      } else {
        setErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors.tags;
          return newErrors;
        });
      }
      
      return { ...prev, tags: newTags };
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, image: 'L\'image ne doit pas dépasser 5MB' }));
        return;
      }

      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, image: 'Format accepté : JPEG, PNG, GIF, WEBP' }));
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setArticle(prev => ({ ...prev, image: reader.result as string }));
        setErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors.image;
          return newErrors;
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      const allFields = ['title', 'excerpt', 'content', 'author'];
      setTouchedFields(new Set(allFields));
      
      const firstError = document.querySelector('.text-error');
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setIsSubmitting(true);

    try {
      addArticle({
        title: article.title,
        content: article.content,
        excerpt: article.excerpt,
        category: article.category,
        tags: article.tags,
        image: imagePreview,
        author: article.author,
        featured: article.featured,
      });

      console.log('Article créé:', article);
      
      setShowSuccessModal(true);
      
      setTimeout(() => {
        setShowSuccessModal(false);
        router.push('/articles');
      }, 2000);

    } catch (error) {
      console.error('Erreur:', error);
      setIsSubmitting(false);
    }
  };

  const hasError = (fieldName: string): boolean => {
    return touchedFields.has(fieldName) && !!errors[fieldName as keyof FormErrors];
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-base-200 to-base-100 py-4 sm:py-6 lg:py-8 m-0 sm:m-4 lg:m-20">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 max-w-6xl">
        
        {showSuccessModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="modal modal-open">
              <div className="modal-box relative bg-gradient-to-br from-base-100 to-base-200 max-w-[90%] sm:max-w-md">
                <button 
                  className="btn btn-sm btn-circle absolute right-2 top-2"
                  onClick={() => setShowSuccessModal(false)}
                >✕</button>
                
                <div className="text-center py-4 sm:py-6">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-success/20 flex items-center justify-center animate-bounce">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 sm:h-12 sm:w-12 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-xl sm:text-2xl mb-2 bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">
                    Article publié !
                  </h3>
                  
                  <p className="text-sm sm:text-base text-gray-600 mb-4">
                    Votre article a été publié avec succès.
                  </p>
                  
                  <div className="w-full bg-base-300 rounded-full h-2 mb-4">
                    <div 
                      className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full animate-pulse"
                      style={{ width: '100%' }}
                    ></div>
                  </div>
                  
                  <p className="text-xs sm:text-sm text-gray-500">
                    Redirection vers la page des articles...
                  </p>
                  
                  <div className="flex justify-center gap-2 mt-4 text-pink-300">
                    <span>◈</span>
                    <span>✦</span>
                    <span>◉</span>
                    <span>❖</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Header responsive */}
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">
              ✍️ Nouvel Article
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2">
              Partagez votre passion pour la mode et les accessoires
            </p>
          </div>
          
          <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setPreviewMode(!previewMode)}
              className="btn btn-outline gap-1 sm:gap-2 btn-sm sm:btn-md flex-1 sm:flex-none"
            >
              {previewMode ? '✎ Éditer' : '👁️ Aperçu'}
            </button>
            
            <Link href="/articles" className="btn btn-ghost gap-1 sm:gap-2 btn-sm sm:btn-md flex-1 sm:flex-none">
              ← Annuler
            </Link>
          </div>
        </div>

        {previewMode ? (
          <div className="bg-base-100 rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6">
              Aperçu de l'article
            </h2>
            
            {imagePreview && (
              <div className="relative h-48 sm:h-64 lg:h-80 w-full rounded-lg sm:rounded-xl overflow-hidden mb-4 sm:mb-6">
                <Image
                  src={imagePreview}
                  alt={article.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
              <span className="badge badge-sm sm:badge-lg badge-primary">
                {categories.find(c => c.id === article.category)?.icon} {article.category}
              </span>
              {article.tags.map(tag => (
                <span key={tag} className="badge badge-sm sm:badge-md badge-ghost">#{tag}</span>
              ))}
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              {article.title || 'Titre de l\'article'}
            </h1>
            
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 italic mb-4 sm:mb-6">
              {article.excerpt || 'Extrait de l\'article...'}
            </p>

            <div className="prose prose-sm sm:prose-base max-w-none">
              <p className="whitespace-pre-wrap text-sm sm:text-base">
                {article.content || 'Contenu de l\'article...'}
              </p>
            </div>

            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="avatar placeholder">
                  <div className="bg-primary text-primary-content rounded-full w-8 sm:w-10">
                    <span className="text-sm sm:text-base">{article.author.charAt(0)}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm sm:text-base font-medium">{article.author}</p>
                  <p className="text-xs sm:text-sm text-gray-500">{new Date().toLocaleDateString('fr-FR')}</p>
                </div>
              </div>
              {article.featured && (
                <span className="badge badge-warning gap-1 badge-sm sm:badge-md">⭐ À la une</span>
              )}
            </div>
          </div>
        ) : (
          
          <form onSubmit={handleSubmit} className="bg-base-100 rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8">
            
            {/* Upload image responsive - CORRIGÉ */}
            <div className="mb-6 sm:mb-8">
              <label className="label py-1 sm:py-2">
                <span className="label-text font-bold text-base sm:text-lg flex items-center gap-2">
                  <span className="text-pink-500">📸</span> Image de couverture *
                </span>
              </label>
              <div 
                className={`border-2 border-dashed rounded-lg sm:rounded-xl p-4 sm:p-6 lg:p-8 text-center transition-all ${
                  imagePreview ? 'border-primary' : hasError('image') ? 'border-error' : 'border-gray-300 hover:border-primary'
                }`}
              >
                {imagePreview ? (
                  <div className="relative">
                    <div className="relative h-40 sm:h-48 lg:h-64 w-full rounded-lg overflow-hidden">
                      <Image
                        src={imagePreview}
                        alt="Preview"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview(null);
                        setArticle(prev => ({ ...prev, image: null }));
                      }}
                      className="btn btn-circle btn-xs sm:btn-sm btn-error absolute top-2 right-2"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="flex flex-col items-center gap-2 sm:gap-3">
                      <span className="text-4xl sm:text-5xl lg:text-6xl">📸</span>
                      <span className="text-sm sm:text-base font-medium">Cliquez pour ajouter une image</span>
                      <span className="text-xs sm:text-sm text-gray-500">PNG, JPG, GIF (max 5MB)</span>
                    </div>
                  </label>
                )}
              </div>
              {hasError('image') && (
                <div className="text-error text-xs sm:text-sm mt-1 sm:mt-2 flex items-center gap-1">
                  <span>⚠️</span> {errors.image}
                </div>
              )}
            </div>


            {/* Grid responsive */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              {/* Colonne principale */}
              <div className="lg:col-span-2 space-y-4 sm:space-y-6">
                {/* Titre */}
                <div>
                  <label className="label py-1">
                    <span className="label-text font-bold flex items-center gap-2 text-sm sm:text-base">
                      <span className="text-pink-500">◈</span> Titre de l'article *
                    </span>
                    <span className="label-text-alt text-xs sm:text-sm">{article.title.length}/100</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={article.title}
                    onChange={handleInputChange}
                    onBlur={() => setTouchedFields(prev => new Set(prev).add('title'))}
                    placeholder="Ex: Les tendances accessoires de l'été 2026"
                    className={`input input-bordered w-full text-sm sm:text-base ${hasError('title') ? 'input-error' : ''}`}
                  />
                  {hasError('title') && (
                    <div className="text-error text-xs sm:text-sm mt-1 flex items-center gap-1">
                      <span>⚠️</span> {errors.title}
                    </div>
                  )}
                </div>

                {/* Extrait */}
                <div>
                  <label className="label py-1">
                    <span className="label-text font-bold flex items-center gap-2 text-sm sm:text-base">
                      <span className="text-purple-500">✦</span> Extrait (résumé) *
                    </span>
                    <span className="label-text-alt text-xs sm:text-sm">{article.excerpt.length}/300</span>
                  </label>
                  <textarea
                    name="excerpt"
                    value={article.excerpt}
                    onChange={handleInputChange}
                    onBlur={() => setTouchedFields(prev => new Set(prev).add('excerpt'))}
                    placeholder="Un bref résumé qui donne envie de lire..."
                    className={`textarea textarea-bordered w-full h-16 sm:h-20 lg:h-24 text-sm sm:text-base ${hasError('excerpt') ? 'textarea-error' : ''}`}
                  />
                  {hasError('excerpt') && (
                    <div className="text-error text-xs sm:text-sm mt-1 flex items-center gap-1">
                      <span>⚠️</span> {errors.excerpt}
                    </div>
                  )}
                </div>

                {/* Contenu */}
                <div>
                  <label className="label py-1">
                    <span className="label-text font-bold flex items-center gap-2 text-sm sm:text-base">
                      <span className="text-blue-500">◉</span> Contenu de l'article *
                    </span>
                    <span className="label-text-alt text-xs sm:text-sm">{article.content.length} caractères</span>
                  </label>
                  <textarea
                    name="content"
                    value={article.content}
                    onChange={handleInputChange}
                    onBlur={() => setTouchedFields(prev => new Set(prev).add('content'))}
                    placeholder="Rédigez votre article ici..."
                    className={`textarea textarea-bordered w-full h-48 sm:h-56 lg:h-64 text-sm sm:text-base ${hasError('content') ? 'textarea-error' : ''}`}
                  />
                  {hasError('content') && (
                    <div className="text-error text-xs sm:text-sm mt-1 flex items-center gap-1">
                      <span>⚠️</span> {errors.content}
                    </div>
                  )}
                </div>
              </div>

              {/* Colonne latérale */}
              <div className="space-y-4 sm:space-y-6">
                {/* Catégorie */}
                <div>
                  <label className="label py-1">
                    <span className="label-text font-bold flex items-center gap-2 text-sm sm:text-base">
                      <span className="text-green-500">❖</span> Catégorie
                    </span>
                  </label>
                  <select
                    name="category"
                    value={article.category}
                    onChange={handleInputChange}
                    className="select select-bordered w-full text-sm sm:text-base"
                  >
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>
                        {cat.icon} {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tags */}
                <div>
                  <label className="label py-1">
                    <span className="label-text font-bold flex items-center gap-2 text-sm sm:text-base">
                      <span className="text-orange-500">#</span> Tags
                    </span>
                  </label>
                  <div className={`flex flex-wrap gap-1 sm:gap-2 p-2 sm:p-3 border rounded-lg bg-base-200/30 max-h-[200px] overflow-y-auto ${hasError('tags') ? 'border-error' : ''}`}>
                    {suggestedTags.map(tag => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleTagToggle(tag)}
                        className={`badge badge-sm sm:badge-md cursor-pointer transition-all ${
                          article.tags.includes(tag)
                            ? 'badge-primary'
                            : 'badge-ghost hover:badge-primary'
                        }`}
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                  {hasError('tags') && (
                    <div className="text-error text-xs sm:text-sm mt-1 flex items-center gap-1">
                      <span>⚠️</span> {errors.tags}
                    </div>
                  )}
                </div>

                {/* Auteur */}
                <div>
                  <label className="label py-1">
                    <span className="label-text font-bold flex items-center gap-2 text-sm sm:text-base">
                      <span className="text-indigo-500">👤</span> Nom de l'auteur *
                    </span>
                  </label>
                  <input
                    type="text"
                    name="author"
                    value={article.author}
                    onChange={handleInputChange}
                    onBlur={() => setTouchedFields(prev => new Set(prev).add('author'))}
                    className={`input input-bordered w-full text-sm sm:text-base ${hasError('author') ? 'input-error' : ''}`}
                  />
                  {hasError('author') && (
                    <div className="text-error text-xs sm:text-sm mt-1 flex items-center gap-1">
                      <span>⚠️</span> {errors.author}
                    </div>
                  )}
                </div>

                {/* Featured */}
                <div className="p-3 sm:p-4 bg-base-200/30 rounded-lg sm:rounded-xl">
                  <label className="label cursor-pointer py-1">
                    <span className="label-text font-bold text-sm sm:text-base">⭐ Mettre à la une</span>
                    <input
                      type="checkbox"
                      checked={article.featured}
                      onChange={(e) => setArticle(prev => ({ ...prev, featured: e.target.checked }))}
                      className="checkbox checkbox-primary checkbox-sm sm:checkbox-md"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Boutons d'action responsifs */}
            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-end gap-2 sm:gap-4">
              <Link href="/" className="btn btn-ghost btn-sm sm:btn-md w-full sm:w-auto">
                Annuler
              </Link>
              
              <button
                type="submit"
                className="btn btn-primary gap-2 btn-sm sm:btn-md w-full sm:w-auto min-w-[200px]"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    <span className="text-xs sm:text-sm">Publication...</span>
                  </>
                ) : (
                  <>
                    <span className="text-xs sm:text-sm">✨ Publier l'article</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}