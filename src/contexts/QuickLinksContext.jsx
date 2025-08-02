import { createContext, useContext, useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useAuth } from './AuthContext';
import { useUserRole } from './UserRoleContext';
import { supabase } from '../lib/supabaseClient';
import { getQuickLinks, addQuickLink as addQuickLinkService, updateQuickLink as updateQuickLinkService, deleteQuickLink as deleteQuickLinkService } from '../services/quickLinksService';
import { defaultCategories } from '../services/quickLinksService';

export const QuickLinksContext = createContext();

export const QuickLinksProvider = ({ children }) => {
  const { user } = useAuth();
  const { canEdit } = useUserRole();
  const userRef = useRef(user);
  
  // Update user reference when auth state changes
  useEffect(() => {
    userRef.current = user;
  }, [user]);
  
  const [quickLinks, setQuickLinks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchQuickLinks = useCallback(async () => {
    console.log('[fetchQuickLinks] Starting to fetch quick links...');
    try {
      setLoading(true);
      setError(null);
      
      const userId = userRef.current?.id;
      console.log('[fetchQuickLinks] Current user ID:', userId);
      
      if (!userId) {
        console.log('[fetchQuickLinks] No user ID available, fetching only shared links');
      }
      
      console.log('[fetchQuickLinks] Calling getQuickLinks with userId:', userId);
      const links = await getQuickLinks(userId);
      console.log('[fetchQuickLinks] Received quick links from API:', links);
      
      if (!Array.isArray(links)) {
        console.error('[fetchQuickLinks] Expected array of links but got:', links);
        setQuickLinks([]);
        return [];
      }
      
      // Convert database response to frontend format
      const formattedLinks = links.map(link => {
        const formattedLink = {
          ...link,
          isShared: Boolean(link.is_shared || link.isShared || false)
        };
        console.log('[fetchQuickLinks] Formatted link:', formattedLink);
        return formattedLink;
      });
      
      console.log('[fetchQuickLinks] Total formatted links:', formattedLinks.length);
      
      // Extract unique categories from links
      const linkCategories = formattedLinks
        .map(item => (item.category || 'Other').trim())
        .filter(Boolean);
      
      const allCategories = [
        ...defaultCategories,
        ...linkCategories
      ].filter((value, index, self) => 
        self.findIndex(cat => 
          String(cat).toLowerCase() === String(value).toLowerCase()
        ) === index
      );
      
      console.log('[fetchQuickLinks] Setting quick links:', formattedLinks);
      console.log('[fetchQuickLinks] Setting categories:', allCategories);
      
      setQuickLinks(formattedLinks);
      setCategories(prevCategories => {
        const newCategories = Array.from(new Set([...prevCategories, ...allCategories]));
        console.log('[fetchQuickLinks] Updated categories:', newCategories);
        return newCategories;
      });
      
      return formattedLinks;
    } catch (err) {
      console.error('Error fetching quick links:', err);
      setError(err.message || 'Failed to load quick links');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const addQuickLink = useCallback(async (link) => {
    try {
      setLoading(true);
      
      // Only check for admin if trying to create a shared link
      if (link.isShared) {
        const { data: roleData, error: roleError } = await supabase
          .from('user_roles')
          .select('role')
          .eq('id', userRef.current?.id)
          .single();

        if (roleError || !roleData || roleData.role !== 'admin') {
          const error = new Error('Only administrators can add shared links');
          error.code = 'PERMISSION_DENIED';
          throw error;
        }
      }

      // Proceed with adding the link
      const newLink = await addQuickLinkService({
        ...link,
        userId: userRef.current?.id
      });
      
      setQuickLinks(prev => [newLink, ...prev]);
      return newLink;
    } catch (err) {
      console.error('Error in addQuickLink:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [canEdit]);

  const updateQuickLink = useCallback(async (id, updates) => {
    if (!canEdit) {
      const error = new Error('You do not have permission to update quick links');
      error.code = 'PERMISSION_DENIED';
      throw error;
    }
    
    try {
      setLoading(true);
      const updatedLink = await updateQuickLinkService(id, updates, userRef.current?.id);
      
      setQuickLinks(prev => 
        prev.map(link => link.id === id ? { ...link, ...updatedLink } : link)
      );
      
      return updatedLink;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [canEdit]);

  const deleteQuickLink = useCallback(async (id) => {
    if (!canEdit) {
      const error = new Error('You do not have permission to delete quick links');
      error.code = 'PERMISSION_DENIED';
      throw error;
    }
    
    try {
      setLoading(true);
      await deleteQuickLinkService(id, userRef.current?.id);
      
      setQuickLinks(prev => prev.filter(link => link.id !== id));
      return true;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [canEdit]);

  // Handle user authentication changes
  useEffect(() => {
    console.log('Auth state changed in QuickLinksProvider, user:', user?.email);
    userRef.current = user;
    
    // Only fetch quick links if user is available and we don't have data yet
    if (user) {
      console.log('User is authenticated, fetching quick links...');
      fetchQuickLinks().catch(err => {
        console.error('Error in QuickLinksProvider useEffect:', err);
      });
    } else {
      console.log('No user, resetting quick links');
      setQuickLinks([]);
      setCategories([...defaultCategories]);
    }
  }, [user, fetchQuickLinks]);

  const contextValue = useMemo(() => ({
    quickLinks,
    categories,
    loading,
    error,
    canEdit,
    fetchQuickLinks,
    addQuickLink,
    updateQuickLink,
    deleteQuickLink
  }), [quickLinks, categories, loading, error, canEdit, fetchQuickLinks, addQuickLink, updateQuickLink, deleteQuickLink]);

  return (
    <QuickLinksContext.Provider value={contextValue}>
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
