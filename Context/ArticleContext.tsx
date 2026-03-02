// context/ArticleContext.tsx
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Article {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  image: string | null;
  author: string;
  date: string;
  featured: boolean;
  likes: number;
  likedBy: string[];
  comments: number;
}

interface ArticleContextType {
  articles: Article[];
  addArticle: (article: Omit<Article, 'id' | 'date' | 'likes' | 'likedBy' | 'comments'>) => void;
  likeArticle: (articleId: number, userName: string) => void;
  deleteArticle: (articleId: number) => void;
  getArticleById: (id: number) => Article | undefined;
}

const ArticleContext = createContext<ArticleContextType | undefined>(undefined);

// Données initiales pour le blog
const initialArticles: Article[] = [
  {
    id: 1,
    title: "Les tendances accessoires de l'été 2026",
    content: "Découvrez les must-have de la saison...",
    excerpt: "Sacs en rotin, lunettes oversize et bijoux coquillage : voici ce qui fera votre été !",
    category: "accessoires",
    tags: ["tendance", "été2026", "accessoires"],
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    author: "Sophie Martin",
    date: "2026-02-15",
    featured: true,
    likes: 45,
    likedBy: [],
    comments: 12
  },
  {
    id: 2,
    title: "Le retour du denim : comment le porter",
    content: "Le jean fait son grand retour...",
    excerpt: "Du jean brut au denim coloré, toutes les façons de porter cette pièce incontournable.",
    category: "mode",
    tags: ["denim", "tendance", "lookbook"],
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600",
    author: "Thomas Dubois",
    date: "2026-02-10",
    featured: false,
    likes: 32,
    likedBy: [],
    comments: 8
  },
  {
    id: 3,
    title: "Streetwear : les sneakers à avoir",
    content: "Notre sélection des meilleures sneakers...",
    excerpt: "Des classiques aux pépites rares, guide des sneakers tendance de l'année.",
    category: "streetwear",
    tags: ["sneakers", "streetwear", "mode"],
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600",
    author: "Julie Lefebvre",
    date: "2026-02-05",
    featured: true,
    likes: 67,
    likedBy: [],
    comments: 15
  },
  {
    id: 4,
    title: "Mode durable : upcycling et seconde main",
    content: "Comment adopter une garde-robe éthique...",
    excerpt: "Donnez une seconde vie à vos vêtements avec nos astuces upcycling.",
    category: "durable",
    tags: ["durable", "upcycling", "ethique"],
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
    author: "Emma Petit",
    date: "2026-01-28",
    featured: false,
    likes: 28,
    likedBy: [],
    comments: 6
  }
];

export function ArticleProvider({ children }: { children: React.ReactNode }) {
  const [articles, setArticles] = useState<Article[]>([]);

  // Charger les articles depuis localStorage au démarrage
  useEffect(() => {
    const savedArticles = localStorage.getItem('articles');
    if (savedArticles) {
      setArticles(JSON.parse(savedArticles));
    } else {
      setArticles(initialArticles);
      localStorage.setItem('articles', JSON.stringify(initialArticles));
    }
  }, []);

  // Sauvegarder dans localStorage à chaque modification
  useEffect(() => {
    if (articles.length > 0) {
      localStorage.setItem('articles', JSON.stringify(articles));
    }
  }, [articles]);

  const addArticle = (newArticle: Omit<Article, 'id' | 'date' | 'likes' | 'likedBy' | 'comments'>) => {
    const article: Article = {
      ...newArticle,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      likes: 0,
      likedBy: [],
      comments: 0
    };
    setArticles(prev => [article, ...prev]);
  };

  const likeArticle = (articleId: number, userName: string = 'visitor') => {
    setArticles(prev => prev.map(article => {
      if (article.id === articleId) {
        const hasLiked = article.likedBy.includes(userName);
        return {
          ...article,
          likes: hasLiked ? article.likes - 1 : article.likes + 1,
          likedBy: hasLiked 
            ? article.likedBy.filter(name => name !== userName)
            : [...article.likedBy, userName]
        };
      }
      return article;
    }));
  };

  const deleteArticle = (articleId: number) => {
    setArticles(prev => prev.filter(article => article.id !== articleId));
  };

  const getArticleById = (id: number) => {
    return articles.find(article => article.id === id);
  };

  return (
    <ArticleContext.Provider value={{ 
      articles, 
      addArticle, 
      likeArticle, 
      deleteArticle,
      getArticleById 
    }}>
      {children}
    </ArticleContext.Provider>
  );
}

export function useArticles() {
  const context = useContext(ArticleContext);
  if (context === undefined) {
    throw new Error('useArticles must be used within an ArticleProvider');
  }
  return context;
}