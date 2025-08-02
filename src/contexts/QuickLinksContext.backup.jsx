import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from './AuthContext';
import { getQuickLinks, addQuickLink as addQuickLinkService, updateQuickLink as updateQuickLinkService, deleteQuickLink as deleteQuickLinkService } from '../services/quickLinksService';
import { defaultCategories } from '../services/quickLinksService';

export const QuickLinksContext = createContext();

export const QuickLinksProvider = ({ children }) => {
  const { user } = useAuth();
  const userRef = useRef(user);
  
  const [quickLinks, setQuickLinks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchQuickLinks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      if (!userRef.current) {
        console.log('[fetchQuickLinks] userRef.current is null, aborting fetch');
        return [];
      }
      
      const links = await getQuickLinks(userRef.current.id);
      const allCategories = [
        ...defaultCategories,
        ...links
          .map(item => item.category)
          .filter(cat => !defaultCategories.includes(cat))
      ];
      
      setQuickLinks(links);
      setCategories(Array.from(new Set(allCategories)));
      return links;
    } catch (err) {
      console.error('Error fetching quick links:', err);
      setError(err.message || 'Failed to load quick links');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    userRef.current = user;
    // Only fetch quick links if user is available
    if (user) {
      fetchQuickLinks();
    }
  }, [user, fetchQuickLinks]);

  const addQuickLink = useCallback(async (link) => {
    try {
      setLoading(true);
      setError(null);
      
      if (!userRef.current) {
        throw new Error('User not authenticated');
      }
      
      const newLink = await addQuickLinkService({
        ...link,
        user_id: userRef.current.id,
        is_shared: link.is_shared || false
      });
      
      setQuickLinks(prev => [...prev, newLink]);
      return newLink;
    } catch (err) {
      console.error('Error adding quick link:', err);
      setError(err.message || 'Failed to add quick link');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateQuickLink = useCallback(async (id, updates) => {
    try {
      setLoading(true);
      setError(null);
      
      if (!userRef.current) {
        throw new Error('User not authenticated');
      }
      
      const updatedLink = await updateQuickLinkService(id, updates, userRef.current.id);
      setQuickLinks(prev => prev.map(link => 
        link.id === id ? updatedLink : link
      ));
      return updatedLink;
    } catch (err) {
      console.error('Error updating quick link:', err);
      setError(err.message || 'Failed to update quick link');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteQuickLink = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      
      if (!userRef.current) {
        throw new Error('User not authenticated');
      }
      
      await deleteQuickLinkService(id, userRef.current.id);
      setQuickLinks(prev => prev.filter(link => link.id !== id));
    } catch (err) {
      console.error('Error deleting quick link:', err);
      setError(err.message || 'Failed to delete quick link');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <QuickLinksContext.Provider value={{
      quickLinks,
      categories,
      loading,
      error,
      fetchQuickLinks,
      addQuickLink,
      updateQuickLink,
      deleteQuickLink
    }}>
      {children}
    </QuickLinksContext.Provider>
  );
};

export const useQuickLinks = () => {
  const context = useContext(QuickLinksContext);
  if (context === undefined) {
    throw new Error('useQuickLinks must be used within a QuickLinksProvider');
  }
  return context;
};
