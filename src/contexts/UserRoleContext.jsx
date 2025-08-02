import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { supabase } from '../lib/supabaseClient';

export const UserRoleContext = createContext();

export const UserRoleProvider = ({ children }) => {
  const { user } = useAuth();
  const [role, setRole] = useState('viewer');
  const [loading, setLoading] = useState(true);

  const fetchUserRole = async (userId) => {
    if (!userId) {
      console.log('No user ID provided, setting to viewer');
      setRole('viewer');
      setLoading(false);
      return;
    }

    console.log('Fetching role for user ID:', userId);
    
    try {
      // Try to get role using the database function
      console.log('Calling get_user_role function...');
      const { data: roleData, error: roleError } = await supabase.rpc('get_user_role', {
        user_id: userId
      });
      
      console.log('Role data from function:', { roleData, roleError });
      
      let userRole = 'viewer';
      
      if (roleError) {
        console.error('Error calling get_user_role:', roleError);
        
        // Fallback to direct query if function fails
        console.log('Falling back to direct query...');
        const { data, error } = await supabase
          .from('user_roles')
          .select('role')
          .eq('id', userId)
          .single();
          
        if (error && error.code !== 'PGRST116') {
          console.error('Error in direct query:', error);
          throw error;
        }
        
        if (data) {
          userRole = data.role;
        }
      } else if (roleData) {
        userRole = roleData.role;
      }
      
      console.log('Final user role:', userRole);
      setRole(userRole);
      
    } catch (error) {
      console.error('Error in fetchUserRole:', error);
      setRole('viewer');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log('User changed:', user?.id);
    if (user?.id) {
      console.log('Fetching role for user:', user.id);
      fetchUserRole(user.id);
    } else {
      console.log('No user, setting to viewer');
      setRole('viewer');
      setLoading(false);
    }
  }, [user]);

  const canEdit = ['admin', 'editor'].includes(role);
  const isAdmin = role === 'admin';

  return (
    <UserRoleContext.Provider value={{ role, loading, canEdit, isAdmin }}>
      {children}
    </UserRoleContext.Provider>
  );
};

export const useUserRole = () => {
  const context = useContext(UserRoleContext);
  if (context === undefined) {
    throw new Error('useUserRole must be used within a UserRoleProvider');
  }
  return context;
};
