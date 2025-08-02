import { supabase } from '../lib/supabase';

/**
 * Deal Service for managing tiger_deals table operations
 * Handles all CRUD operations with proper error handling and user authentication
 */
const dealService = {
  /**
   * Fetches all deals for the authenticated user
   * @returns {Promise<Array>} Array of deal objects
   */
  async getDeals() {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) return [];

      const { data, error } = await supabase
        .from('tiger_deals')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error in getDeals:', error);
      throw error;
    }
  },
  
  /**
   * Get a single deal by ID
   * @param {string} dealId - The ID of the deal to fetch
   * @returns {Promise<Object>} The deal object
   */
  async getDealById(dealId) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('tiger_deals')
        .select('*')
        .eq('id', dealId)
        .eq('user_id', user.id)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error in getDealById:', error);
      throw error;
    }
  },

  /**
   * Create a new deal
   * @param {Object} dealData - The deal data to create
   * @param {string} dealData.deal_name - The name of the deal (required)
   * @param {string} [dealData.deal_update] - Update about the deal
   * @param {string} [dealData.account] - Account associated with the deal
   * @param {string} [dealData.contact] - Contact person for the deal
   * @returns {Promise<Object>} The created deal object
   */
  async createDeal(dealData) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not authenticated');

      // Validate required fields
      if (!dealData.deal_name) {
        throw new Error('Deal name is required');
      }

      const dealWithDefaults = {
        ...dealData,
        user_id: user.id,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { data, error } = await supabase
        .from('tiger_deals')
        .insert(dealWithDefaults)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error in createDeal:', error);
      throw error;
    }
  },

  /**
   * Update an existing deal
   * @param {string} dealId - The ID of the deal to update
   * @param {Object} updateData - The fields to update
   * @returns {Promise<Object>} The updated deal object
   */
  async updateDeal(dealId, updateData) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not authenticated');

      // Don't allow updating user_id or created_at
      const { user_id, created_at, ...safeUpdateData } = updateData;
      
      const updateWithTimestamp = {
        ...safeUpdateData,
        updated_at: new Date().toISOString()
      };

      const { data, error } = await supabase
        .from('tiger_deals')
        .update(updateWithTimestamp)
        .eq('id', dealId)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error in updateDeal:', error);
      throw error;
    }
  },

  /**
   * Delete a deal
   * @param {string} dealId - The ID of the deal to delete
   * @returns {Promise<boolean>} True if successful
   */
  async deleteDeal(dealId) {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      if (!user) throw new Error('User not authenticated');

      const { error } = await supabase
        .from('tiger_deals')
        .delete()
        .eq('id', dealId)
        .eq('user_id', user.id);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error in deleteDeal:', error);
      throw error;
    }
  },

  /**
   * Add an update to a deal
   * @param {string} dealId - The ID of the deal to update
   * @param {string} updateText - The update text to add
   * @returns {Promise<Object>} The updated deal object
   */
  async addDealUpdate(dealId, updateText) {
    try {
      const deal = await this.getDealById(dealId);
      const update = `[${new Date().toLocaleString()}] ${updateText}\n${deal.deal_update || ''}`;
      
      return this.updateDeal(dealId, {
        deal_update: update
      });
    } catch (error) {
      console.error('Error adding deal update:', error);
      throw error;
    }
  }
};

export default dealService;