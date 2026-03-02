// 'use client';

// import React, { useState } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';

// export default function RegisterForm() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     confirmPassword: '',
//     acceptTerms: false
//   });
//   const [errors, setErrors] = useState<Record<string, string>>({});

//   const validateForm = () => {
//     const newErrors: Record<string, string> = {};

//     if (!formData.name) {
//       newErrors.name = 'Le nom est requis';
//     } else if (formData.name.length < 2) {
//       newErrors.name = 'Le nom doit contenir au moins 2 caractères';
//     }

//     if (!formData.email) {
//       newErrors.email = 'L\'email est requis';
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//       newErrors.email = 'Email invalide';
//     }

//     if (!formData.password) {
//       newErrors.password = 'Le mot de passe est requis';
//     } else if (formData.password.length < 8) {
//       newErrors.password = '8 caractères minimum';
//     } else if (!/[A-Z]/.test(formData.password)) {
//       newErrors.password = 'Une majuscule requise';
//     } else if (!/[0-9]/.test(formData.password)) {
//       newErrors.password = 'Un chiffre requis';
//     }

//     if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
//     }

//     if (!formData.acceptTerms) {
//       newErrors.acceptTerms = 'Vous devez accepter les conditions';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (validateForm()) {
//       console.log('Inscription réussie !', formData);
//       // Ici vous feriez l'appel API
//       alert('Inscription réussie ! Bienvenue sur ModeBlog ✨');
//     }
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
   
//     if (errors[name]) {
//       setErrors(prev => {
//         const newErrors = { ...prev };
//         delete newErrors[name];
//         return newErrors;
//       });
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-base-200 via-base-100 to-base-200 flex items-center justify-center p-4 m-20">
//       <div className="card w-full max-w-md bg-base-100 shadow-2xl">
        
       
//         <div className="card-body">
//           <div className="text-center mb-6">
//             <div className="flex justify-center gap-2 text-3xl mb-2">
//               <span className="text-pink-500">◈</span>
//               <span className="text-purple-500">✦</span>
//               <span className="text-pink-500">◈</span>
//             </div>
//             <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">
//               ModeBlog
//             </h2>
//             <p className="text-gray-500 text-sm mt-1">Rejoignez la communauté fashion</p>
//           </div>

         
//           <form onSubmit={handleSubmit} className="fieldset bg-base-200 border-base-300 rounded-box border p-6">
            
         
//             <fieldset className="fieldset mb-3">
//               <label className="label">
//                 <span className="label-text font-medium flex items-center gap-1">
//                   <span className="text-pink-500">◈</span> Nom complet
//                 </span>
//               </label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 className={`input w-full ${errors.name ? 'input-error' : ''}`}
//                 placeholder="Votre nom"
//               />
//               {errors.name && (
//                 <span className="text-error text-xs mt-1 flex items-center gap-1">
//                   <span className="text-lg">◈</span> {errors.name}
//                 </span>
//               )}
//               <p className="validator-hint hidden">Required</p>
//             </fieldset>

          
//             <fieldset className="fieldset mb-3">
//               <label className="label">
//                 <span className="label-text font-medium flex items-center gap-1">
//                   <span className="text-purple-500">✦</span> Email
//                 </span>
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className={`input w-full ${errors.email ? 'input-error' : ''}`}
//                 placeholder="exemple@email.com"
//               />
//               {errors.email && (
//                 <span className="text-error text-xs mt-1 flex items-center gap-1">
//                   <span className="text-lg">✦</span> {errors.email}
//                 </span>
//               )}
//               <p className="validator-hint hidden">Required</p>
//             </fieldset>

          
//             <fieldset className="fieldset mb-3">
//               <label className="label">
//                 <span className="label-text font-medium flex items-center gap-1">
//                   <span className="text-blue-500">◉</span> Mot de passe
//                 </span>
//               </label>
//               <div className="relative">
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   className={`input w-full pr-10 ${errors.password ? 'input-error' : ''}`}
//                   placeholder="••••••••"
//                 />
//                 <button
//                   type="button"
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
//                   onClick={() => setShowPassword(!showPassword)}
//                 >
//                   {showPassword ? "👁️" : "👁️‍🗨️"}
//                 </button>
//               </div>
//               {errors.password ? (
//                 <span className="text-error text-xs mt-1 flex items-center gap-1">
//                   <span className="text-lg">◉</span> {errors.password}
//                 </span>
//               ) : (
//                 <div className="flex flex-wrap gap-2 mt-1">
//                   <span className={`text-xs flex items-center gap-1 ${formData.password.length >= 8 ? 'text-success' : 'text-gray-400'}`}>
//                     {formData.password.length >= 8 ? '✅' : '◉'} 8 caractères
//                   </span>
//                   <span className={`text-xs flex items-center gap-1 ${/[A-Z]/.test(formData.password) ? 'text-success' : 'text-gray-400'}`}>
//                     {/[A-Z]/.test(formData.password) ? '✅' : '◉'} Majuscule
//                   </span>
//                   <span className={`text-xs flex items-center gap-1 ${/[0-9]/.test(formData.password) ? 'text-success' : 'text-gray-400'}`}>
//                     {/[0-9]/.test(formData.password) ? '✅' : '◉'} Chiffre
//                   </span>
//                 </div>
//               )}
//             </fieldset>

//             <fieldset className="fieldset mb-4">
//               <label className="label">
//                 <span className="label-text font-medium flex items-center gap-1">
//                   <span className="text-green-500">❖</span> Confirmer
//                 </span>
//               </label>
//               <div className="relative">
//                 <input
//                   type={showConfirmPassword ? "text" : "password"}
//                   name="confirmPassword"
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                   className={`input w-full pr-10 ${errors.confirmPassword ? 'input-error' : ''}`}
//                   placeholder="••••••••"
//                 />
//                 <button
//                   type="button"
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
//                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                 >
//                   {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
//                 </button>
//               </div>
//               {errors.confirmPassword && (
//                 <span className="text-error text-xs mt-1 flex items-center gap-1">
//                   <span className="text-lg">❖</span> {errors.confirmPassword}
//                 </span>
//               )}
//             </fieldset>

          
//             <fieldset className="fieldset mb-4">
//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   name="acceptTerms"
//                   checked={formData.acceptTerms}
//                   onChange={handleChange}
//                   className="checkbox checkbox-primary checkbox-sm"
//                 />
//                 <span className="text-sm">
//                   J'accepte les{' '}
//                   <Link href="/terms" className="text-primary hover:underline">
//                     conditions d'utilisation
//                   </Link>
//                 </span>
//               </label>
//               {errors.acceptTerms && (
//                 <span className="text-error text-xs mt-1 flex items-center gap-1">
//                   <span className="text-lg">◈</span> {errors.acceptTerms}
//                 </span>
//               )}
//             </fieldset>

          
//             <div className="flex flex-col gap-2 mt-6">
//               <button className="btn btn-primary" type="submit">
//                 <span className="flex items-center gap-2">
//                   ✨ S'inscrire
//                 </span>
//               </button>
              
//               <button className="btn btn-ghost btn-sm" type="reset">
//                 Réinitialiser
//               </button>
//             </div>

        
//             <div className="divider text-xs text-gray-400 my-4">OU</div>

//             <p className="text-center text-sm">
//               Déjà membre ?{' '}
//               <Link href="/Connexion" className="text-primary font-medium hover:underline">
//                 Se connecter
//               </Link>
//             </p>
//           </form>

          
//           <div className="flex justify-center gap-4 mt-4 text-gray-300 text-sm">
//             <span>◈</span>
//             <span>✦</span>
//             <span>◉</span>
//             <span>❖</span>
//             <span>✧</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name) {
      newErrors.name = 'Le nom est requis';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Le nom doit contenir au moins 2 caractères';
    }

    if (!formData.email) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }

    if (!formData.password) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (formData.password.length < 8) {
      newErrors.password = '8 caractères minimum';
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = 'Une majuscule requise';
    } else if (!/[0-9]/.test(formData.password)) {
      newErrors.password = 'Un chiffre requis';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
    }

    if (!formData.acceptTerms) {
      newErrors.acceptTerms = 'Vous devez accepter les conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Inscription réussie !', formData);
      alert('Inscription réussie ! Bienvenue sur ModeBlog ✨');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
   
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-200 via-base-100 to-base-200 flex items-center justify-center p-3 sm:p-4 m-0 sm:m-4 lg:m-20">
      <div className="card w-full max-w-[95%] sm:max-w-md lg:max-w-lg bg-base-100 shadow-2xl mx-auto">
        
        <div className="card-body p-4 sm:p-6 lg:p-8">
          <div className="text-center mb-4 sm:mb-6">
            <div className="flex justify-center gap-1 sm:gap-2 text-2xl sm:text-3xl mb-2">
              <span className="text-pink-500">◈</span>
              <span className="text-purple-500">✦</span>
              <span className="text-pink-500">◈</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">
              ModeBlog
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-1">Rejoignez la communauté fashion</p>
          </div>

          <form onSubmit={handleSubmit} className="fieldset bg-base-200 border-base-300 rounded-box border p-4 sm:p-6">
            
            <fieldset className="fieldset mb-3">
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium flex items-center gap-1 text-sm sm:text-base">
                  <span className="text-pink-500">◈</span> Nom complet
                </span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`input w-full text-sm sm:text-base ${errors.name ? 'input-error' : ''}`}
                placeholder="Votre nom"
              />
              {errors.name && (
                <span className="text-error text-xs mt-1 flex items-center gap-1">
                  <span className="text-base sm:text-lg">◈</span> {errors.name}
                </span>
              )}
            </fieldset>

            <fieldset className="fieldset mb-3">
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium flex items-center gap-1 text-sm sm:text-base">
                  <span className="text-purple-500">✦</span> Email
                </span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`input w-full text-sm sm:text-base ${errors.email ? 'input-error' : ''}`}
                placeholder="exemple@email.com"
              />
              {errors.email && (
                <span className="text-error text-xs mt-1 flex items-center gap-1">
                  <span className="text-base sm:text-lg">✦</span> {errors.email}
                </span>
              )}
            </fieldset>

            <fieldset className="fieldset mb-3">
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium flex items-center gap-1 text-sm sm:text-base">
                  <span className="text-blue-500">◉</span> Mot de passe
                </span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`input w-full text-sm sm:text-base pr-10 ${errors.password ? 'input-error' : ''}`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 text-sm sm:text-base"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
              {errors.password ? (
                <span className="text-error text-xs mt-1 flex items-center gap-1">
                  <span className="text-base sm:text-lg">◉</span> {errors.password}
                </span>
              ) : (
                <div className="flex flex-wrap gap-2 mt-1">
                  <span className={`text-xs flex items-center gap-1 ${formData.password.length >= 8 ? 'text-success' : 'text-gray-400'}`}>
                    {formData.password.length >= 8 ? '✅' : '◉'} <span className="hidden xs:inline">8 caractères</span>
                  </span>
                  <span className={`text-xs flex items-center gap-1 ${/[A-Z]/.test(formData.password) ? 'text-success' : 'text-gray-400'}`}>
                    {/[A-Z]/.test(formData.password) ? '✅' : '◉'} <span className="hidden xs:inline">Majuscule</span>
                  </span>
                  <span className={`text-xs flex items-center gap-1 ${/[0-9]/.test(formData.password) ? 'text-success' : 'text-gray-400'}`}>
                    {/[0-9]/.test(formData.password) ? '✅' : '◉'} <span className="hidden xs:inline">Chiffre</span>
                  </span>
                </div>
              )}
            </fieldset>

            <fieldset className="fieldset mb-4">
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium flex items-center gap-1 text-sm sm:text-base">
                  <span className="text-green-500">❖</span> Confirmer
                </span>
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`input w-full text-sm sm:text-base pr-10 ${errors.confirmPassword ? 'input-error' : ''}`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 text-sm sm:text-base"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
              {errors.confirmPassword && (
                <span className="text-error text-xs mt-1 flex items-center gap-1">
                  <span className="text-base sm:text-lg">❖</span> {errors.confirmPassword}
                </span>
              )}
            </fieldset>

            <fieldset className="fieldset mb-4">
              <label className="flex items-start sm:items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  className="checkbox checkbox-primary checkbox-sm mt-1 sm:mt-0"
                />
                <span className="text-xs sm:text-sm">
                  J'accepte les{' '}
                  <Link href="/terms" className="text-primary hover:underline">
                    conditions d'utilisation
                  </Link>
                </span>
              </label>
              {errors.acceptTerms && (
                <span className="text-error text-xs mt-1 flex items-center gap-1">
                  <span className="text-base sm:text-lg">◈</span> {errors.acceptTerms}
                </span>
              )}
            </fieldset>

            <div className="flex flex-col gap-2 mt-6">
              <button className="btn btn-primary w-full text-sm sm:text-base" type="submit">
                <span className="flex items-center gap-2 justify-center">
                  ✨ <span className="text-xs sm:text-sm">S'inscrire</span>
                </span>
              </button>
              
              <button className="btn btn-ghost btn-sm text-xs sm:text-sm" type="reset">
                Réinitialiser
              </button>
            </div>

            <div className="divider text-xs text-gray-400 my-3 sm:my-4">OU</div>

            <p className="text-center text-xs sm:text-sm">
              Déjà membre ?{' '}
              <Link href="/Connexion" className="text-primary font-medium hover:underline">
                Se connecter
              </Link>
            </p>
          </form>

          <div className="flex justify-center gap-2 sm:gap-4 mt-3 sm:mt-4 text-gray-300 text-xs sm:text-sm">
            <span>◈</span>
            <span>✦</span>
            <span>◉</span>
            <span>❖</span>
            <span>✧</span>
          </div>
        </div>
      </div>
    </div>
  );
}