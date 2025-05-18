// import React, { useState, useEffect, createContext, useContext, useRef, Children, } from 'react'

// const ThemeContext = createContext();

// function Setting() {
//         // ThemeProvider inside this file for self-containment
//         function ThemeProvider({ children }) {
//           const [darkMode, setDarkMode] = useState(() => {
//             const stored = localStorage.getItem("darkMode");
//             if (stored !== null) return stored === "true";
//             return true;
//           });

//           const [accentColor, setAccentColor] = useState(() => {
//             const stored = localStorage.getItem("accentColor");
//             if (stored) return stored;
//             return "blue";
//           });

//           useEffect(() => {
//             localStorage.setItem("darkMode", darkMode);
//             if (darkMode) {
//               document.documentElement.classList.add("dark");
//             } else {
//               document.documentElement.classList.remove("dark");
//             }
//           }, [darkMode]);

//           useEffect(() => {
//             localStorage.setItem("accentColor", accentColor);
//             const root = document.documentElement;
//             const colors = {
//               blue: "#3b82f6",
//               purple: "#8b5cf6",
//               green: "#22c55e",
//               pink: "#ec4899",
//               orange: "#f97316",
//             };
//             root.style.setProperty("--accent-color", colors[accentColor]);
//             root.style.setProperty(
//               "--accent-color-hover",
//               colors[accentColor] + "cc"
//             );
//           }, [accentColor]);

//           return (
//             <ThemeContext.Provider
//               value={{ darkMode, setDarkMode, accentColor, setAccentColor }}
//             >
//               {children}
//             </ThemeContext.Provider>
//           );
//         }

//         function useTheme() {
//           return useContext(ThemeContext);
//         }

//         // Modal Component
//         function Modal({ isOpen, onClose, onConfirm, title, description }) {
//           const modalRef = useRef();

//           useEffect(() => {
//             function onKeyDown(e) {
//               if (e.key === "Escape") onClose();
//             }
//             if (isOpen) {
//               document.addEventListener("keydown", onKeyDown);
//             } else {
//               document.removeEventListener("keydown", onKeyDown);
//             }
//             return () => document.removeEventListener("keydown", onKeyDown);
//           }, [isOpen, onClose]);

//           if (!isOpen) return null;

//           return (
//             <div
//               className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
//               aria-modal="true"
//               role="dialog"
//               aria-labelledby="modal-title"
//               aria-describedby="modal-description"
//               onClick={(e) => {
//                 if (e.target === modalRef.current) onClose();
//               }}
//               ref={modalRef}
//             >
//               <div className="bg-gray-900 dark:bg-black rounded-lg max-w-md w-full p-6 shadow-lg text-white">
//                 <h3 id="modal-title" className="text-lg font-semibold mb-4">
//                   {title}
//                 </h3>
//                 <p id="modal-description" className="mb-6 text-gray-300">
//                   {description}
//                 </p>
//                 <div className="flex justify-end space-x-4">
//                   <button
//                     onClick={onClose}
//                     className="px-4 py-2 rounded-md border border-gray-600 hover:border-gray-400 transition"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={() => {
//                       onConfirm();
//                       onClose();
//                     }}
//                     className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 transition"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </div>
//             </div>
//           );
//         }
    


// // Light/Dark Mode Toggle Component

// function DarkModeToggle() {
//     const { darkMode, setDarkMode } = useTheme();

//     return (
//         <div className='flex items-center space-x-4'>
//             <span className='text-gray-300 text-sm sm:text-base'>Light</span>
//             <button
//                 aria-label="Toggle Dark Mode"
//                 onClick={() => setDarkMode(!darkMode)}
//                 className={`relative inline-flex items-center h-6 rounded-full w-11 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent-color)]`}
//                 style={{
//                     backgroundColor: darkMode ? "var(--accent-color)" : "#374151",
//                 }}
//             >
//                 <span
//                     className={`transform transition ease-in-out duration-200 inline-block w-5 h-5 bg-white rounded-full ${darkMode ? "translate-x-6" : "translate-x-1"
//                         }`}
//                 />
//             </button>
//             <span className='text-gray-300 text-sm sm:text-base'>Dark</span>
//         </div>
//     );
// }

// // Accent color selector component
// function AccentColorSelector() {
//     const { accentColor, setAccentColor } = useTheme();

//     const colors = [
//         { name: "Blue", value: "blue", hex: "#3b82f6" },
//         { name: "Purple", value: "purple", hex: "#8b5cf6" },
//         { name: "Green", value: "green", hex: "#22c55e" },
//         { name: "Pink", value: "pink", hex: "#ec4899" },
//         { name: "Orange", value: "orange", hex: "#f97316" },
//     ];

//     return (
//         <div className='flex flex-wrap gap-3 justify-center sm:justify-start'>
//             {colors.map(({ name, value, hex }) => (
//                 <button
//                     key={value}
//                     aria-label={`Select ${name} accent color`}
//                     onClick={() => setAccentColor(value)}
//                     className={`w-10 h-10 rounded-full border-4 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent-color)] transition-shadow ${accentColor === value
//                             ? "border-white shadow-[0_0_8px_2px_var(--accent-color)]"
//                             : "border-transparent"
//                         }`}
//                     style={{
//                         backgroundColor: hex,
//                     }}
//                 />
//             ))}
//         </div>
//     );
// }


// // change password component
//  function ChangePassword() {
//           const [currentPassword, setCurrentPassword] = useState("");
//           const [newPassword, setNewPassword] = useState("");
//           const [confirmPassword, setConfirmPassword] = useState("");
//           const [errors, setErrors] = useState({});
//           const [success, setSuccess] = useState("");

//           function validate() {
//             const errs = {};
//             if (!currentPassword) errs.currentPassword = "Current password is required";
//             if (!newPassword) errs.newPassword = "New password is required";
//             else if (newPassword.length < 8)
//               errs.newPassword = "New password must be at least 8 characters";
//             if (newPassword !== confirmPassword)
//               errs.confirmPassword = "Passwords do not match";
//             return errs;
//           }

//           function handleSubmit(e) {
//             e.preventDefault();
//             setSuccess("");
//             const errs = validate();
//             setErrors(errs);
//             if (Object.keys(errs).length === 0) {
//               setTimeout(() => {
//                 setSuccess("Password changed successfully.");
//                 setCurrentPassword("");
//                 setNewPassword("");
//                 setConfirmPassword("");
//               }, 800);
//             }
//           }

//           return (
//             <form onSubmit={handleSubmit} noValidate className="modal-scroll">
//               <div className="mb-4">
//                 <label
//                   htmlFor="currentPassword"
//                   className="block text-gray-300 mb-1 font-medium"
//                 >
//                   Current Password
//                 </label>
//                 <input
//                   id="currentPassword"
//                   type="password"
//                   value={currentPassword}
//                   onChange={(e) => setCurrentPassword(e.target.value)}
//                   className={`w-full rounded-md px-3 py-2 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)] ${
//                     errors.currentPassword ? "ring-2 ring-red-600" : ""
//                   }`}
//                   placeholder="Enter current password"
//                   autoComplete="current-password"
//                 />
//                 {errors.currentPassword && (
//                   <p className="text-red-500 text-sm mt-1">{errors.currentPassword}</p>
//                 )}
//               </div>
//               <div className="mb-4">
//                 <label
//                   htmlFor="newPassword"
//                   className="block text-gray-300 mb-1 font-medium"
//                 >
//                   New Password
//                 </label>
//                 <input
//                   id="newPassword"
//                   type="password"
//                   value={newPassword}
//                   onChange={(e) => setNewPassword(e.target.value)}
//                   className={`w-full rounded-md px-3 py-2 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)] ${
//                     errors.newPassword ? "ring-2 ring-red-600" : ""
//                   }`}
//                   placeholder="Enter new password"
//                   autoComplete="new-password"
//                 />
//                 {errors.newPassword && (
//                   <p className="text-red-500 text-sm mt-1">{errors.newPassword}</p>
//                 )}
//               </div>
//               <div className="mb-4">
//                 <label
//                   htmlFor="confirmPassword"
//                   className="block text-gray-300 mb-1 font-medium"
//                 >
//                   Confirm New Password
//                 </label>
//                 <input
//                   id="confirmPassword"
//                   type="password"
//                   value={confirmPassword}
//                   onChange={(e) => setConfirmPassword(e.target.value)}
//                   className={`w-full rounded-md px-3 py-2 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)] ${
//                     errors.confirmPassword ? "ring-2 ring-red-600" : ""
//                   }`}
//                   placeholder="Confirm new password"
//                   autoComplete="new-password"
//                 />
//                 {errors.confirmPassword && (
//                   <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
//                 )}
//               </div>
//               <button
//                 type="submit"
//                 className="bg-[var(--accent-color)] hover:bg-[var(--accent-color-hover)] text-black font-semibold rounded-md px-4 py-2 transition-colors w-full"
//               >
//                 Change Password
//               </button>
//               {success && (
//                 <p className="text-green-400 mt-3 text-center font-medium">{success}</p>
//               )}
//             </form>
//           );
//         }


//          // Delete Account Component
//         function DeleteAccount() {
//           const [modalOpen, setModalOpen] = useState(false);
//           const [deleted, setDeleted] = useState(false);

//           function handleDelete() {
//             setDeleted(true);
//             setTimeout(() => {
//               alert("Account deleted (mock). You would be logged out.");
//               setDeleted(false);
//             }, 1000);
//           }

//           return (
//             <>
//               <p className="text-gray-400 mb-4 text-sm sm:text-base">
//                 Deleting your account is irreversible. All your data will be lost.
//               </p>
//               <button
//                 onClick={() => setModalOpen(true)}
//                 disabled={deleted}
//                 className="bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-md px-4 py-2 transition-colors w-full sm:w-auto"
//               >
//                 {deleted ? "Deleting..." : "Delete Account"}
//               </button>
//               <Modal
//                 isOpen={modalOpen}
//                 onClose={() => setModalOpen(false)}
//                 onConfirm={handleDelete}
//                 title="Confirm Account Deletion"
//                 description="Are you sure you want to delete your account? This action cannot be undone."
//               />
//             </>
//           );
//         }


        
//         // Linked Accounts Component
//         function LinkedAccounts() {
//           const accountsInitial = {
//             google: false,
//             instagram: false,
//             facebook: false,
//             linkedin: false,
//           };

//           const [linkedAccounts, setLinkedAccounts] = useState(() => {
//             const stored = localStorage.getItem("linkedAccounts");
//             if (stored) return JSON.parse(stored);
//             return accountsInitial;
//           });

//           useEffect(() => {
//             localStorage.setItem("linkedAccounts", JSON.stringify(linkedAccounts));
//           }, [linkedAccounts]);

//           function toggleLink(account) {
//             setLinkedAccounts((prev) => ({
//               ...prev,
//               [account]: !prev[account],
//             }));
//           }

//           const accountsData = [
//             {
//               key: "google",
//               name: "Google",
//               icon: (
//                 <img
//                   src="https://placehold.co/24x24/png?text=G"
//                   alt="Google logo, stylized G letter in multi-color"
//                   className="w-6 h-6"
//                 />
//               ),
//             },
//             {
//               key: "instagram",
//               name: "Instagram",
//               icon: (
//                 <img
//                   src="https://placehold.co/24x24/png?text=IG"
//                   alt="Instagram logo, camera icon with gradient colors"
//                   className="w-6 h-6"
//                 />
//               ),
//             },
//             {
//               key: "facebook",
//               name: "Facebook",
//               icon: (
//                 <img
//                   src="https://placehold.co/24x24/png?text=F"
//                   alt="Facebook logo, stylized letter F in blue"
//                   className="w-6 h-6"
//                 />
//               ),
//             },
//             {
//               key: "linkedin",
//               name: "LinkedIn",
//               icon: (
//                 <img
//                   src="https://placehold.co/24x24/png?text=IN"
//                   alt="LinkedIn logo, letters IN in blue square"
//                   className="w-6 h-6"
//                 />
//               ),
//             },
//           ];

//           return (
//             <ul className="space-y-4 modal-scroll max-h-[60vh] overflow-y-auto">
//               {accountsData.map(({ key, name, icon }) => {
//                 const linked = linkedAccounts[key];
//                 return (
//                   <li
//                     key={key}
//                     className="flex items-center justify-between bg-gray-800 rounded-md p-3"
//                   >
//                     <div className="flex items-center space-x-3">
//                       {icon}
//                       <span className="text-white font-medium">{name}</span>
//                     </div>
//                     <button
//                       onClick={() => toggleLink(key)}
//                       className={`px-4 py-1 rounded-md font-semibold transition-colors whitespace-nowrap ${
//                         linked
//                           ? "bg-red-600 hover:bg-red-700 text-white"
//                           : "bg-[var(--accent-color)] hover:bg-[var(--accent-color-hover)] text-black"
//                       }`}
//                       aria-pressed={linked}
//                       aria-label={`${linked ? "Unlink" : "Link"} ${name} account`}
//                     >
//                       {linked ? "Unlink" : "Link"}
//                     </button>
//                   </li>
//                 );
//               })}
//             </ul>
//           );
//         }


//         // Region & Language Selector Component
//         function RegionLanguageSelector() {
//           const languages = [
//             { code: "en", label: "English" },
//             { code: "hi", label: "Hindi" },
//             { code: "es", label: "Spanish" },
//             { code: "fr", label: "French" },
//             { code: "de", label: "German" },
//           ];

//           const [language, setLanguage] = useState(() => {
//             const stored = localStorage.getItem("language");
//             if (stored) return stored;
//             return "en";
//           });

//           useEffect(() => {
//             localStorage.setItem("language", language);
//           }, [language]);

//           return (
//             <select
//               id="language-select"
//               value={language}
//               onChange={(e) => setLanguage(e.target.value)}
//               className="w-full rounded-md bg-gray-800 text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]"
//             >
//               {languages.map(({ code, label }) => (
//                 <option key={code} value={code}>
//                   {label}
//                 </option>
//               ))}
//             </select>
//           );
//         }

//          function AccordionButton({ title, icon, isOpen, onClick, children }) {
//         return (
//           <div className="w-full max-w-xl mx-auto mb-4 rounded-lg shadow-md bg-gray-900 dark:bg-black">
//             <button
//               onClick={onClick}
//               className="w-full flex justify-between items-center p-4 focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)] transition-colors"
//               aria-expanded={isOpen}
//               aria-controls={`${title.replace(/\s+/g, "-").toLowerCase()}-content`}
//             >
//               <div className="flex items-center space-x-3">
//                 {icon}
//                 <span className="text-white text-lg font-semibold">{title}</span>
//               </div>
//               <svg
//                 className={`w-5 h-5 text-gray-400 transform transition-transform duration-300 ${
//                   isOpen ? "rotate-180" : "rotate-0"
//                 }`}
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 viewBox="0 0 24 24"
//                 xmlns="http://www.w3.org/2000/svg"
//                 aria-hidden="true"
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
//               </svg>
//             </button>
//             {isOpen && (
//               <div
//                 id={`${title.replace(/\s+/g, "-").toLowerCase()}-content`}
//                 className="p-6 border-t border-gray-700"
//               >
//                 {children}
//               </div>
//             )}
//           </div>
//         );
//     }
    
// }

// export default Setting;

import React, { useState, useEffect, useRef } from "react";
import { FaGoogle, FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";

// Modal Component
function Modal({ isOpen, onClose, onConfirm, title, description }) {
  const modalRef = useRef();

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    if (isOpen) {
      document.addEventListener("keydown", onKeyDown);
    }
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      onClick={(e) => {
        if (e.target === modalRef.current) onClose();
      }}
      ref={modalRef}
    >
      <div className="bg-black dark:bg-gray-100 rounded-lg max-w-md w-full p-6 shadow-lg text-white dark:text-black">
        <h3 className="text-lg font-semibold mb-4" id="modal-title">
          {title}
        </h3>
        <p className="mb-6 text-gray-300 dark:text-gray-600" id="modal-description">
          {description}
        </p>
        <div className="flex justify-end space-x-4">
          <button
            className="px-4 py-2 rounded-md border border-gray-600 hover:border-gray-400 hover:shadow-[0_0_8px_2px_rgba(255,255,255,0.6)] dark:border-gray-300 dark:hover:border-gray-500 transition"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 hover:shadow-[0_0_8px_2px_rgba(255,255,255,0.6)] dark:bg-red-500 dark:hover:bg-red-600 transition"
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function validate() {
    const errs = {};
    if (!currentPassword) errs.currentPassword = "Current password is required";
    if (!newPassword) errs.newPassword = "New password is required";
    else if (newPassword.length < 8) errs.newPassword = "New password must be at least 8 characters";
    if (newPassword !== confirmPassword) errs.confirmPassword = "Passwords do not match";
    return errs;
  }

  function handleSubmit() {
    setSuccess("");
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setTimeout(() => {
        setSuccess("Password changed successfully.");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }, 800);
    }
  }

  return (
    <div className="modal-scroll">
      <div className="mb-4">
        <label className="block text-gray-300 dark:text-gray-600 mb-1 font-medium" htmlFor="currentPassword">
          Current Password
        </label>
        <input
          id="currentPassword"
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className={`w-full rounded-md px-3 py-2 bg-gray-800 dark:bg-gray-200 text-white dark:text-black placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white hover:shadow-[0_0_8px_2px_rgba(255,255,255,0.6)] ${
            errors.currentPassword ? "ring-2 ring-red-600" : ""
          }`}
          placeholder="Enter current password"
          autoComplete="current-password"
        />
        {errors.currentPassword && (
          <p className="text-red-500 dark:text-red-600 text-sm mt-1">{errors.currentPassword}</p>
        )}
      </div>
      <div className="mb-4">
        <label className="block text-gray-300 dark:text-gray-600 mb-1 font-medium" htmlFor="newPassword">
          New Password
        </label>
        <input
          id="newPassword"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className={`w-full rounded-md px-3 py-2 bg-gray-800 dark:bg-gray-200 text-white dark:text-black placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white hover:shadow-[0_0_8px_2px_rgba(255,255,255,0.6)] ${
            errors.newPassword ? "ring-2 ring-red-600" : ""
          }`}
          placeholder="Enter new password"
          autoComplete="new-password"
        />
        {errors.newPassword && (
          <p className="text-red-500 dark:text-red-600 text-sm mt-1">{errors.newPassword}</p>
        )}
      </div>
      <div className="mb-4">
        <label className="block text-gray-300 dark:text-gray-600 mb-1 font-medium" htmlFor="confirmPassword">
          Confirm New Password
        </label>
        <input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className={`w-full rounded-md px-3 py-2 bg-gray-800 dark:bg-gray-200 text-white dark:text-black placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white hover:shadow-[0_0_8px_2px_rgba(255,255,255,0.6)] ${
            errors.confirmPassword ? "ring-2 ring-red-600" : ""
          }`}
          placeholder="Confirm new password"
          autoComplete="new-password"
        />
        {errors.confirmPassword && (
          <p className="text-red-500 dark:text-red-600 text-sm mt-1">{errors.confirmPassword}</p>
        )}
      </div>
      <button
        className="bg-white dark:bg-black text-black dark:text-white font-semibold rounded-md px-4 py-2 hover:shadow-[0_0_8px_2px_rgba(255,255,255,0.6)] transition-colors w-full"
        onClick={handleSubmit}
      >
        Change Password
      </button>
      {success && (
        <p className="text-green-400 dark:text-green-600 mt-3 text-center font-medium">{success}</p>
      )}
    </div>
  );
}

function DeleteAccount() {
  const [modalOpen, setModalOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);

  function handleDelete() {
    setDeleted(true);
    setTimeout(() => {
      alert("Account deleted (mock). You would be logged out.");
      setDeleted(false);
    }, 1000);
  }

  return (
    <>
      <p className="text-gray-400 dark:text-gray-600 mb-4 text-sm sm:text-base">
        Deleting your account is irreversible. All your data will be lost.
      </p>
      <button
        onClick={() => setModalOpen(true)}
        disabled={deleted}
        className="bg-red-600 dark:bg-red-500 hover:bg-red-700 dark:hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white dark:text-black font-semibold rounded-md px-4 py-2 hover:shadow-[0_0_8px_2px_rgba(255,255,255,0.6)] transition-colors w-full sm:w-auto"
      >
        {deleted ? "Deleting..." : "Delete Account"}
      </button>
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleDelete}
        title="Confirm Account Deletion"
        description="Are you sure you want to delete your account? This action cannot be undone."
      />
    </>
  );
}

function LinkedAccounts() {
  const accountsInitial = {
    google: false,
    instagram: false,
    facebook: false,
    linkedin: false,
  };

  const [linkedAccounts, setLinkedAccounts] = useState(() => {
    try {
      const stored = localStorage.getItem("linkedAccounts");
      return stored ? JSON.parse(stored) : accountsInitial;
    } catch (e) {
      return (e);
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("linkedAccounts", JSON.stringify(linkedAccounts));
    } catch (e) {
      console.error(e);
    }
  }, [linkedAccounts]);

  function toggleLink(account) {
    setLinkedAccounts((prev) => ({
      ...prev,
      [account]: !prev[account],
    }));
  }

  const accountsData = [
    {
      key: "google",
      name: "Google",
      icon: <FaGoogle className="w-6 h-6 text-white dark:text-black" />,
    },
    {
      key: "instagram",
      name: "Instagram",
      icon: <FaInstagram className="w-6 h-6 text-white dark:text-black" />,
    },
    {
      key: "facebook",
      name: "Facebook",
      icon: <FaFacebook className="w-6 h-6 text-white dark:text-black" />,
    },
    {
      key: "linkedin",
      name: "LinkedIn",
      icon: <FaLinkedin className="w-6 h-6 text-white dark:text-black" />,
    },
  ];

  return (
    <ul className="space-y-4 modal-scroll max-h-[60vh] overflow-y-auto">
      {accountsData.map(({ key, name, icon }) => {
        const linked = linkedAccounts[key];
        return (
          <li key={key} className="flex items-center justify-between bg-gray-800 dark:bg-gray-200 rounded-md p-3 hover:shadow-[0_0_8px_2px_rgba(255,255,255,0.6)] transition">
            <div className="flex items-center space-x-3">
              {icon}
              <span className="text-white dark:text-black font-medium">{name}</span>
            </div>
            <button
              onClick={() => toggleLink(key)}
              className={`px-4 py-1 rounded-md font-semibold transition-colors whitespace-nowrap hover:shadow-[0_0_8px_2px_rgba(255,255,255,0.6)] ${
                linked
                  ? "bg-red-600 dark:bg-red-500 hover:bg-red-700 dark:hover:bg-red-600 text-white dark:text-black"
                  : "bg-white dark:bg-black hover:bg-gray-200 dark:hover:bg-gray-800 text-black dark:text-white"
              }`}
              aria-pressed={linked}
              aria-label={`${linked ? "Unlink" : "Link"} ${name} account`}
            >
              {linked ? "Unlink" : "Link"}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function RegionLanguageSelector() {
  const languages = [
    { code: "en", label: "English" },
    { code: "hi", label: "Hindi" },
    { code: "es", label: "Spanish" },
    { code: "fr", label: "French" },
    { code: "de", label: "German" },
  ];

  const [language, setLanguage] = useState(() => {
    try {
      const stored = localStorage.getItem("language");
      return stored || "en";
    } catch (e) {
      return (e);
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("language", language);
    } catch (e) {
      console.error(e);
    }
  }, [language]);

  return (
    <select
      id="language-select"
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
      className="w-full rounded-md bg-gray-800 dark:bg-gray-200 text-white dark:text-black px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white hover:shadow-[0_0_8px_2px_rgba(255,255,255,0.6)] transition"
    >
      {languages.map(({ code, label }) => (
        <option key={code} value={code}>
          {label}
        </option>
      ))}
    </select>
  );
}

function AccordionButton({ title, icon, isOpen, onClick, children }) {
  return (
    <div className="w-full max-w-xl mx-auto mb-4 rounded-lg shadow-md bg-black dark:bg-gray-100 hover:shadow-[0_0_8px_2px_rgba(255,255,255,0.6)] transition">
      <button
        className="w-full flex justify-between items-center p-4 focus:outline-none focus:ring-2 focus:ring-white transition-colors"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls={`${title.replace(/\s+/g, "-").toLowerCase()}-content`}
      >
        <div className="flex items-center space-x-3">
          {icon}
          <span className="text-white dark:text-black text-lg font-semibold">{title}</span>
        </div>
        <svg
          className={`w-5 h-5 text-gray-400 dark:text-gray-600 transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {isOpen && (
        <div
          className="p-6 border-t border-gray-700 dark:border-gray-300"
          id={`${title.replace(/\s+/g, "-").toLowerCase()}-content`}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default function Setting() {
  const [openIndex, setOpenIndex] = useState(null);

  const sections = [
    {
      title: "Change Password",
      icon: <i aria-hidden="true" className="fas fa-key text-white dark:text-black w-6 h-6"></i>,
      content: <ChangePassword />,
    },
    {
      title: "Delete Account",
      icon: <i aria-hidden="true" className="fas fa-user-slash text-white dark:text-black w-6 h-6"></i>,
      content: <DeleteAccount />,
    },
    {
      title: "Linked Accounts",
      icon: <i aria-hidden="true" className="fas fa-link text-white dark:text-black w-6 h-6"></i>,
      content: <LinkedAccounts />,
    },
    {
      title: "Region & Language",
      icon: <i aria-hidden="true" className="fas fa-globe text-white dark:text-black w-6 h-6"></i>,
      content: <RegionLanguageSelector />,
    },
  ];

  function toggleSection(index) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <div className="min-h-screen mt-25 py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto  text-white ">
      <h1 className="text-3xl font-bold mb-8 text-center">Settings</h1>
      {sections.map(({ title, icon, content }, i) => (
        <AccordionButton
          key={title}
          title={title}
          icon={icon}
          isOpen={openIndex === i}
          onClick={() => toggleSection(i)}
        >
          {content}
        </AccordionButton>
      ))}
    </div>
  );
}