// import { createContext, useState,  } from "react";

// const UserContext = createContext();

// export const UserProvider = ({ children }) => {
//     const [user, setUser] = useState(() => {
//         const saved = localStorage.getItem('user');
//         return saved ? JSON.parse(saved) : null;
//     });

//     return (
//         <UserContext.Provider value={{ user, setUser }}>
//             {children}
//         </UserContext.Provider>
//     );
// };

// Removed useUser hook to comply with Fast Refresh requirements.
