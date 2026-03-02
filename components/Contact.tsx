'use client';
import React, { useState } from 'react';
import Link from 'next/link';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  newsletter: boolean;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
    newsletter: false,
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});

  const validateForm = () => {
    const newErrors: Partial<ContactFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Le nom est requis';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Minimum 2 caractères';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Le sujet est requis';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Le message est requis';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Minimum 10 caractères';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    
    if (errors[name as keyof ContactFormData]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof ContactFormData];
        return newErrors;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

   
    setTimeout(() => {
      console.log('Formulaire soumis:', formData);
      setShowSuccess(true);
      setIsSubmitting(false);
      
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        newsletter: false,
      });

      
      setTimeout(() => setShowSuccess(false), 5000);
    }, 1500);
  };

  const subjects = [
    'Question générale',
    'Collaboration',
    'Devenir partenaire',
    'Publicité',
    'Signaler un problème',
    'Autre'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-200 via-base-100 to-base-200 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        
       
        {showSuccess && (
          <div className="fixed top-5 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
            <div className="alert alert-success shadow-lg">
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Message envoyé avec succès ! Nous vous répondrons rapidement.</span>
              </div>
            </div>
          </div>
        )}

       
        <div className="text-center mb-12">
          <div className="flex justify-center gap-2 text-3xl mb-4">
            <span className="text-pink-500">◈</span>
            <span className="text-purple-500">✦</span>
            <span className="text-pink-500">◈</span>
            <span className="text-purple-500">✦</span>
            <span className="text-pink-500">◈</span>
          </div>
          <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600 mb-4">
            Contactez-nous
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Une question, une suggestion ou une collaboration ? N'hésitez pas à nous écrire !
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1 space-y-6">
            
           
            <div className="bg-base-100 rounded-2xl shadow-xl p-6 border border-base-200">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="text-pink-500">◈</span>
                <span>Coordonnées</span>
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-pink-100 p-2 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <a href="mailto:contact@modeblog.com" className="text-sm text-gray-600 hover:text-pink-600">
                      contact@modeblog.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium">Téléphone</p>
                    <a href="tel:+33123456789" className="text-sm text-gray-600 hover:text-pink-600">
                      +33 1 23 45 67 89
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium">Adresse</p>
                    <p className="text-sm text-gray-600">
                      123 Rue de la Mode<br />
                      75001 Paris, France
                    </p>
                  </div>
                </div>
              </div>
            </div>

           
            <div className="bg-base-100 rounded-2xl shadow-xl p-6 border border-base-200">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="text-purple-500">✦</span>
                <span>Suivez-nous</span>
              </h2>
              
              <div className="flex gap-3">
                <button className="btn btn-circle btn-outline hover:bg-pink-500 hover:text-white hover:border-pink-500 transition-all">
                  <span className="text-lg">📷</span>
                </button>
                <button className="btn btn-circle btn-outline hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all">
                  <span className="text-lg">👤</span>
                </button>
                <button className="btn btn-circle btn-outline hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all">
                  <span className="text-lg">🐦</span>
                </button>
                <button className="btn btn-circle btn-outline hover:bg-pink-600 hover:text-white hover:border-pink-600 transition-all">
                  <span className="text-lg">📌</span>
                </button>
              </div>
            </div>

          
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6 border border-pink-100">
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                <span className="text-pink-500">⏰</span>
                <span>Horaires</span>
              </h2>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span className="text-gray-600">Lundi - Vendredi</span>
                  <span className="font-medium">9h - 18h</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-600">Samedi</span>
                  <span className="font-medium">10h - 16h</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-600">Dimanche</span>
                  <span className="font-medium">Fermé</span>
                </li>
              </ul>
            </div>
          </div>

         
          <div className="lg:col-span-2">
            <div className="bg-base-100 rounded-2xl shadow-xl p-8 border border-base-200">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">
                      <span className="label-text font-medium flex items-center gap-1">
                        <span className="text-pink-500">◈</span> Nom complet *
                      </span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Votre nom"
                      className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                    />
                    {errors.name && (
                      <span className="text-error text-xs mt-1 flex items-center gap-1">
                        <span>⚠️</span> {errors.name}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="label">
                      <span className="label-text font-medium flex items-center gap-1">
                        <span className="text-purple-500">✦</span> Email *
                      </span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="votre@email.com"
                      className={`input input-bordered w-full ${errors.email ? 'input-error' : ''}`}
                    />
                    {errors.email && (
                      <span className="text-error text-xs mt-1 flex items-center gap-1">
                        <span>⚠️</span> {errors.email}
                      </span>
                    )}
                  </div>
                </div>



                <div>
                  <label className="label">
                    <span className="label-text font-medium flex items-center gap-1">
                      <span className="text-blue-500">◉</span> Sujet *
                    </span>
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`select select-bordered w-full ${errors.subject ? 'select-error' : ''}`}
                  >
                    <option value="">Sélectionnez un sujet</option>
                    {subjects.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.subject && (
                    <span className="text-error text-xs mt-1 flex items-center gap-1">
                      <span>⚠️</span> {errors.subject}
                    </span>
                  )}
                </div>

             
                <div>
                  <label className="label">
                    <span className="label-text font-medium flex items-center gap-1">
                      <span className="text-green-500">❖</span> Message *
                    </span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Votre message..."
                    className={`textarea textarea-bordered w-full ${errors.message ? 'textarea-error' : ''}`}
                  />
                  {errors.message && (
                    <span className="text-error text-xs mt-1 flex items-center gap-1">
                      <span>⚠️</span> {errors.message}
                    </span>
                  )}
                  <div className="text-right text-xs text-gray-400 mt-1">
                    {formData.message.length} caractères
                  </div>
                </div>


                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="newsletter"
                    checked={formData.newsletter}
                    onChange={handleChange}
                    className="checkbox checkbox-primary checkbox-sm"
                  />
                  <span className="text-sm">
                    Je souhaite recevoir la newsletter et les actualités ModeBlog
                  </span>
                </div>

             
                <div className="flex gap-3 pt-4 border-t border-base-200">
                  <button
                    type="submit"
                    className="btn btn-primary flex-1 gap-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="loading loading-spinner"></span>
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <span>✉️</span>
                        Envoyer le message
                      </>
                    )}
                  </button>
                  <button
                    type="reset"
                    className="btn btn-ghost"
                    onClick={() => {
                      setFormData({
                        name: '',
                        email: '',
                        subject: '',
                        message: '',
                        newsletter: false,
                      });
                      setErrors({});
                    }}
                  >
                    Effacer
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

       
        <div className="flex justify-center gap-4 mt-12 text-gray-300 text-xl">
          <span>◈</span>
          <span>✦</span>
          <span>◉</span>
          <span>❖</span>
          <span>✧</span>
          <span>◈</span>
          <span>✦</span>
        </div>
      </div>
    </div>
  );
}