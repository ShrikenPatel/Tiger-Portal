import { supabase } from '../lib/supabaseClient';

export const defaultCategories = ['Recruitment', 'Sales', 'Forms', 'Documentation', 'Tools', 'Other'];

export const getQuickLinks = async (userId) => {
  try {
    console.log('Fetching quick links for user:', userId);
    
    // First get shared links
    const { data: sharedLinks, error: sharedError } = await supabase
      .from('quick_links')
      .select('*')
      .eq('is_shared', true);
      
    if (sharedError) {
      console.error('Error fetching shared links:', sharedError);
      throw sharedError;
    }
    
    // If user is authenticated, get their personal links too
    let userLinks = [];
    if (userId) {
      const { data: userData, error: userError } = await supabase
        .from('quick_links')
        .select('*')
        .eq('user_id', userId);
        
      if (userError) {
        console.error('Error fetching user links:', userError);
        throw userError;
      }
      userLinks = userData || [];
    }
    
    // Combine and deduplicate links
    const allLinks = [...(sharedLinks || []), ...(userLinks || [])];
    const uniqueLinks = Array.from(new Map(allLinks.map(link => [link.id, link])).values());
    
    console.log('Fetched quick links:', uniqueLinks);
    return uniqueLinks;
  } catch (err) {
    console.error('Error in getQuickLinks:', err);
    throw err;
  }
};

export const addQuickLink = async (link) => {
  try {
    // First, verify we have a valid user session
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError || !session) {
      throw new Error('Not authenticated');
    }
    
    const userId = session.user.id;
    
    // Prepare the data for insertion
    const linkData = {
      name: link.name,
      url: link.url,
      category: link.category || 'Other',
      user_id: userId,
      is_shared: link.isShared || false
    };
    
    console.log('Inserting new link:', linkData);
    
    // Now perform the insert
    const { data, error } = await supabase
      .from('quick_links')
      .insert([linkData])
      .select()
      .single();
      
    if (error) {
      console.error('Supabase error details:', error);
      throw error;
    }
    
    return data;
  } catch (err) {
    console.error('Error in addQuickLink:', {
      message: err.message,
      code: err.code,
      details: err.details,
      hint: err.hint,
      stack: err.stack
    });
    throw err;
  }
};

export const updateQuickLink = async (id, updates, userId) => {
  try {
    // Convert isShared to is_shared for the database
    const dbUpdates = { ...updates };
    if ('isShared' in updates) {
      dbUpdates.is_shared = updates.isShared;
      delete dbUpdates.isShared;
    }
    
    const { data, error } = await supabase
      .from('quick_links')
      .update(dbUpdates)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Error updating quick link:', {
      error,
      updates,
      dbUpdates,
      userId,
      id
    });
    throw error;
  }
};

export const deleteQuickLink = async (id, userId) => {
  try {
    const { error } = await supabase
      .from('quick_links')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);
      
    if (error) throw error;
  } catch (err) {
    console.error('Error deleting quick link:', err);
    throw err;
  }
  return true;
};
