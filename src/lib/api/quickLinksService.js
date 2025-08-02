import { supabase } from '../lib/supabase';

export const quickLinksService = {
  // Default categories for quick links
  defaultCategories: [
    'Recruitment',
    'Sales',
    'Forms',
    'Documentation',
    'Tools',
    'Other'
  ],

  // Helper function to ensure URL has http/https
  ensureHttp(url) {
    if (!url) return '';
    if (!url.match(/^https?:\/\//)) {
      return `https://${url}`;
    }
    return url;
  },

  // Add a new quick link
  async addQuickLink({ name, url, category = 'Other', isShared = false }) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const linkData = {
        name,
        url: this.ensureHttp(url),
        category,
        user_id: user.id,
        is_shared: isShared,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { data, error } = await supabase
        .from('quick_links')
        .insert(linkData)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error adding quick link:', error);
      throw error;
    }
  },

  // Get all quick links for the current user and shared links
  async getQuickLinks() {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) return [];

      const { data, error } = await supabase
        .from('quick_links')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching quick links:', error);
      throw error;
    }
  },

  // Get quick links grouped by category
  async getQuickLinksByCategory() {
    try {
      const links = await this.getQuickLinks();
      const grouped = {};
      
      // Group links by category
      links.forEach(link => {
        const category = link.category || 'Uncategorized';
        if (!grouped[category]) {
          grouped[category] = [];
        }
        grouped[category].push(link);
      });

      // Sort links within each category
      Object.keys(grouped).forEach(category => {
        grouped[category].sort((a, b) => a.name.localeCompare(b.name));
      });

      // Convert to array of {category, links} objects and sort
      return Object.entries(grouped)
        .map(([category, links]) => ({
          category,
          links
        }))
        .sort((a, b) => {
          const aIndex = this.defaultCategories.indexOf(a.category);
          const bIndex = this.defaultCategories.indexOf(b.category);
          
          if (aIndex !== -1 && bIndex !== -1) {
            return aIndex - bIndex;
          } else if (aIndex !== -1) {
            return -1;
          } else if (bIndex !== -1) {
            return 1;
          } else {
            return a.category.localeCompare(b.category);
          }
        });
    } catch (error) {
      console.error('Error grouping quick links by category:', error);
      return [];
    }
  },

  // Update an existing quick link
  async updateQuickLink(id, updates) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      // Only allow updating specific fields
      const allowedUpdates = ['name', 'url', 'category', 'is_shared'];
      const filteredUpdates = Object.keys(updates)
        .filter(key => allowedUpdates.includes(key))
        .reduce((obj, key) => {
          obj[key] = updates[key];
          return obj;
        }, {});

      // If URL is being updated, ensure it has http/https
      if (filteredUpdates.url) {
        filteredUpdates.url = this.ensureHttp(filteredUpdates.url);
      }

      filteredUpdates.updated_at = new Date().toISOString();

      const { data, error } = await supabase
        .from('quick_links')
        .update(filteredUpdates)
        .eq('id', id)
        .eq('user_id', user.id) // Ensure user can only update their own links
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating quick link:', error);
      throw error;
    }
  },

  // Delete a quick link
  async deleteQuickLink(id) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('quick_links')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id); // Ensure user can only delete their own links

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error deleting quick link:', error);
      throw error;
    }
  }
};
