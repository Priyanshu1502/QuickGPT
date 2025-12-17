import { createContext, use, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyChats, dummyUserData } from "../assets/assets";
const AppContext = createContext();
export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [chats, setChats] = useState([]);
  const [SelectedChat, setSelectedChat] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const fetchUser = async () => {
    setUser(dummyUserData);
  };
  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.className = theme;
  }, [theme]);
  useEffect(() => {
    fetchUser();
  }, []);
  useEffect(() => {
    if (user) {
      fetchUserChat();
    } else {
      setChats([]), setSelectedChat(null);
    }
  }, [user]);
  const fetchUserChat = async () => {
    setChats(dummyChats);
    setSelectedChat(dummyChats[0]);
  };
  const value = {
    navigate,
    user,
    setUser,
    chats,
    setChats,
    SelectedChat,
    setSelectedChat,
    theme,
    fetchUser,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
export const useAppContext = () => useContext(AppContext);
