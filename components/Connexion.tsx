// 'use client';

// import React, { useState } from 'react';
// import Link from 'next/link';

// export default function LoginForm() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [errors, setErrors] = useState<Record<string, string>>({});
//   const [isLoading, setIsLoading] = useState(false);

//   const validateForm = () => {
//     const newErrors: Record<string, string> = {};

//     if (!formData.email) {
//       newErrors.email = 'L\'email est requis';
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//       newErrors.email = 'Format d\'email invalide';
//     }

//     if (!formData.password) {
//       newErrors.password = 'Le mot de passe est requis';
//     } else if (formData.password.length < 6) {
//       newErrors.password = 'Mot de passe trop court';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (validateForm()) {
//       setIsLoading(true);
      
      
//       setTimeout(() => {
//         console.log('Connexion réussie !', { ...formData, rememberMe });
//         alert('Connexion réussie ! ✨');
//         setIsLoading(false);
       
//       }, 1500);
//     }
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value, type, checked } = e.target;
//     if (type === 'checkbox') {
//       setRememberMe(checked);
//     } else {
//       setFormData(prev => ({ ...prev, [name]: value }));
      
//       if (errors[name]) {
//         setErrors(prev => {
//           const newErrors = { ...prev };
//           delete newErrors[name];
//           return newErrors;
//         });
//       }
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
//             <p className="text-gray-500 text-sm mt-1">Connectez-vous à votre espace</p>
//           </div>

//           <form onSubmit={handleSubmit} className="fieldset bg-base-200 border-base-300 rounded-box border p-6 ">
            
           
//             <fieldset className="fieldset mb-4 ">
//               <label className="label">
//                 <span className="label-text font-medium flex items-center gap-1">
//                   <span className="text-pink-500">✉️</span> Email
//                 </span>
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className={`input w-full ${errors.email ? 'input-error' : 'input-bordered'}`}
//                 placeholder="exemple@email.com"
//               />
//               {errors.email && (
//                 <span className="text-error text-xs mt-1 flex items-center gap-1">
//                   <span className="text-lg">◈</span> {errors.email}
//                 </span>
//               )}
//             </fieldset>

          

//             <fieldset className="fieldset mb-4">
//               <label className="label">
//                 <span className="label-text font-medium flex items-center gap-1">
//                   <span className="text-purple-500">🔒</span> Mot de passe
//                 </span>
//               </label>
//               <div className="relative">
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   className={`input w-full pr-10 ${errors.password ? 'input-error' : 'input-bordered'}`}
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
//               {errors.password && (
//                 <span className="text-error text-xs mt-1 flex items-center gap-1">
//                   <span className="text-lg">✦</span> {errors.password}
//                 </span>
//               )}
//             </fieldset>

           
//             <div className="flex justify-between items-center mb-6">
//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={rememberMe}
//                   onChange={handleChange}
//                   className="checkbox checkbox-primary checkbox-sm"
//                 />
//                 <span className="text-sm">Se souvenir de moi</span>
//               </label>
              
//               <Link href="/forgot-password" className="text-sm text-primary hover:underline">
//                 Mot de passe oublié ?
//               </Link>
//             </div>

          
//             <div className="flex flex-col gap-2">
//               <Link href="/create"><button 
//                 className="btn btn-primary" 
//                 type="submit"
//                 disabled={isLoading}
//               >
//                 {isLoading ? (
//                   <span className="flex items-center gap-2">
//                     <span className="loading loading-spinner loading-sm"></span>
//                     Connexion...
//                   </span>
//                 ) : (
//                   <span className="flex items-center gap-2">
//                     🔐 Se connecter
//                   </span>
//                 )}
//               </button></Link>
              
//               <button 
//                 className="btn btn-ghost btn-sm" 
//                 type="reset"
//                 onClick={() => {
//                   setFormData({ email: '', password: '' });
//                   setErrors({});
//                 }}
//               >
//                 Réinitialiser
//               </button>
//             </div>

            
//             <div className="divider text-xs text-gray-400 my-4">OU</div>

            
//             <p className="text-center text-sm">
//               Pas encore de compte ?{' '}
//               <Link href="/Inscription" className="text-primary font-medium hover:underline">
//                 Créer un compte
//               </Link>
//             </p>
//           </form>

          
//           <div className="mt-4">
//             <p className="text-center text-xs text-gray-400 mb-2">Connexion rapide avec</p>
//             <div className="flex justify-center gap-3">
//               <button className="btn btn-circle btn-sm btn-outline">
//                 <span className="text-lg">G</span>
//               </button>
//               <button className="btn btn-circle btn-sm btn-outline">
//                 <span className="text-lg">f</span>
//               </button>
//               <button className="btn btn-circle btn-sm btn-outline">
//                 <span className="text-lg">𝕏</span>
//               </button>
//             </div>
//           </div>

         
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

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
    }

    if (!formData.password) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Mot de passe trop court';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      
      
      setTimeout(() => {
        console.log('Connexion réussie !', { ...formData, rememberMe });
        alert('Connexion réussie ! ✨');
        setIsLoading(false);
       
      }, 1500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setRememberMe(checked);
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
      
      if (errors[name]) {
        setErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors[name];
          return newErrors;
        });
      }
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
            <p className="text-gray-500 text-xs sm:text-sm mt-1">Connectez-vous à votre espace</p>
          </div>

          <form onSubmit={handleSubmit} className="fieldset bg-base-200 border-base-300 rounded-box border p-4 sm:p-6">
            
           
            <fieldset className="fieldset mb-3 sm:mb-4">
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium flex items-center gap-1 text-sm sm:text-base">
                  <span className="text-pink-500">✉️</span> Email
                </span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`input w-full text-sm sm:text-base ${errors.email ? 'input-error' : 'input-bordered'}`}
                placeholder="exemple@email.com"
              />
              {errors.email && (
                <span className="text-error text-xs mt-1 flex items-center gap-1">
                  <span className="text-base sm:text-lg">◈</span> {errors.email}
                </span>
              )}
            </fieldset>

            <fieldset className="fieldset mb-3 sm:mb-4">
              <label className="label py-1 sm:py-2">
                <span className="label-text font-medium flex items-center gap-1 text-sm sm:text-base">
                  <span className="text-purple-500">🔒</span> Mot de passe
                </span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`input w-full text-sm sm:text-base pr-10 ${errors.password ? 'input-error' : 'input-bordered'}`}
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
              {errors.password && (
                <span className="text-error text-xs mt-1 flex items-center gap-1">
                  <span className="text-base sm:text-lg">✦</span> {errors.password}
                </span>
              )}
            </fieldset>

           
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 mb-4 sm:mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={handleChange}
                  className="checkbox checkbox-primary checkbox-sm"
                />
                <span className="text-xs sm:text-sm">Se souvenir de moi</span>
              </label>
              
              <Link href="/forgot-password" className="text-xs sm:text-sm text-primary hover:underline">
                Mot de passe oublié ?
              </Link>
            </div>

          
            <div className="flex flex-col gap-2">
              <Link href="/create" className="w-full">
                <button 
                  className="btn btn-primary w-full text-sm sm:text-base" 
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2 justify-center">
                      <span className="loading loading-spinner loading-sm"></span>
                      <span className="text-xs sm:text-sm">Connexion...</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-2 justify-center">
                      🔐 <span className="text-xs sm:text-sm">Se connecter</span>
                    </span>
                  )}
                </button>
              </Link>
              
              <button 
                className="btn btn-ghost btn-sm text-xs sm:text-sm" 
                type="reset"
                onClick={() => {
                  setFormData({ email: '', password: '' });
                  setErrors({});
                }}
              >
                Réinitialiser
              </button>
            </div>

            
            <div className="divider text-xs text-gray-400 my-3 sm:my-4">OU</div>

            
            <p className="text-center text-xs sm:text-sm">
              Pas encore de compte ?{' '}
              <Link href="/Inscription" className="text-primary font-medium hover:underline">
                Créer un compte
              </Link>
            </p>
          </form>

          
          <div className="mt-3 sm:mt-4">
            <p className="text-center text-xs text-gray-400 mb-2">Connexion rapide avec</p>
            <div className="flex justify-center gap-2 sm:gap-3">
              <button className="btn btn-circle btn-xs sm:btn-sm btn-outline">
                <span className="text-base sm:text-lg">G</span>
              </button>
              <button className="btn btn-circle btn-xs sm:btn-sm btn-outline">
                <span className="text-base sm:text-lg">f</span>
              </button>
              <button className="btn btn-circle btn-xs sm:btn-sm btn-outline">
                <span className="text-base sm:text-lg">𝕏</span>
              </button>
            </div>
          </div>

         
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