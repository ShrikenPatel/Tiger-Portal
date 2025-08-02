import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { supabase } from '../lib/supabase';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [initialized, setInitialized] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    console.log('AuthProvider mounted');
    
    // Check for existing session
    const checkSession = async () => {
      try {
        console.log('Checking for existing session...');
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error('Error getting session:', sessionError);
          setError(sessionError);
          setLoading(false);
          setInitialized(true);
          return;
        }
        
        if (session?.user) {
          console.log('User is signed in:', session.user.email);
          setUser({
            id: session.user.id,
            email: session.user.email,
            ...session.user.user_metadata
          });
        } else {
          console.log('No active session');
          setUser(null);
        }
      } catch (err) {
        console.error('Error in checkSession:', err);
        setError(err);
        setUser(null);
      } finally {
        setLoading(false);
        setInitialized(true);
      }
    };
    
    checkSession();

    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('Auth state changed:', event);
        
        if (session?.user) {
          setUser({
            id: session.user.id,
            email: session.user.email,
            ...session.user.user_metadata
          });
        } else {
          setUser(null);
        }
        setInitialized(true);
      }
    );

    // Cleanup
    return () => {
      console.log('AuthProvider unmounting');
      subscription?.unsubscribe();
      window.removeEventListener('storage', checkSession);
    };
  }, []);

  const signIn = async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw signInError;
      
      return data.user;
    } catch (err) {
      console.error('Sign in error:', err);
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError) throw signUpError;
      
      return data.user;
    } catch (err) {
      console.error('Sign up error:', err);
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) throw signOutError;
      
      setUser(null);
    } catch (err) {
      console.error('Sign out error:', err);
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email) => {
    try {
      setLoading(true);
      setError(null);
      
      const { data, error: resetPasswordError } = await supabase.auth.api.resetPasswordForEmail(email);
      if (resetPasswordError) throw resetPasswordError;
      
      return data;
    } catch (err) {
      console.error('Reset password error:', err);
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updatePassword = async (password) => {
    try {
      setLoading(true);
      setError(null);
      
      const { data, error: updatePasswordError } = await supabase.auth.updateUser({ password });
      if (updatePasswordError) throw updatePasswordError;
      
      return data;
    } catch (err) {
      console.error('Update password error:', err);
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Memoize the context value to prevent unnecessary re-renders
  const value = useMemo(
    () => ({
      user,
      loading,
      error,
      initialized,
      signIn,
      signUp,
      signOut,
      resetPassword,
      updatePassword,
    }),
    [user, loading, error, initialized, signIn, signUp, signOut, resetPassword, updatePassword]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

