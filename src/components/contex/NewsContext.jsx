import { createContext, useContext, useState } from "react";
import api from "../../config/axios";

const NewsContext = createContext();

const NewsProvider = ({ children }) => {
  const [news, setNews] = useState([]);

  const fetchNews = async (url="/everything?q=india") => {
    try {
      const res = await api.get(
        url + '&apiKey=' + import.meta.env.VITE_API_KEY
      );
      setNews(res.data.articles);
    } catch (err) {
      console.log(err);
    }
  };  

  const value = {
    news,
    setNews,
    fetchNews,
  };

  return (
    <NewsContext.Provider value={value}>
      {children}
    </NewsContext.Provider>
  );
};

const useNewsContex = () => {
  return useContext(NewsContext);
};

export { NewsProvider, useNewsContex };
