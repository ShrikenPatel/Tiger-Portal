import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function useDeals() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to log the table structure
  const logTableStructure = async () => {
    try {
      // This is a debug function that will help us see the table structure
      const { data, error } = await supabase
        .from('tiger_deals')
        .select('*')
        .limit(1);
      
      if (error) {
        console.error('Error getting table structure:', error);
        return;
      }
      
      if (data && data.length > 0) {
        console.log('First row of tiger_deals:', data[0]);
        console.log('Columns in tiger_deals:', Object.keys(data[0]));
      } else {
        console.log('No data in tiger_deals table');
      }
    } catch (err) {
      console.error('Error in logTableStructure:', err);
    }
  };

  // Fetch deals
  const fetchDeals = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching deals...');
      const { data, error } = await supabase
        .from('tiger_deals')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching deals:', error);
        throw error;
      }
      
      console.log('Raw deals data:', data);
      
      // Transform the data to match the expected format
      const formattedDeals = (data || []).map(deal => ({
        id: deal.id,
        // Map database fields to expected format
        deal_name: deal.name || deal.deal_name || 'Unnamed Deal',
        deal_update: deal.description || deal.deal_update || '',
        created_at: deal.created_at,
        updated_at: deal.updated_at,
        user_id: deal.user_id
      }));
      
      console.log('Formatted deals after mapping:', formattedDeals);
      
      console.log('Formatted deals:', formattedDeals);
      
      console.log('Formatted deals:', formattedDeals);
      setDeals(formattedDeals);
      return formattedDeals;
    } catch (err) {
      console.error('Error in fetchDeals:', err);
      setError(err);
      setDeals([]); // Ensure deals is always an array
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Add a new deal - simplified version with only essential fields
  const addDeal = async (dealData) => {
    try {
      setLoading(true);
      console.log('Attempting to add deal with data:', dealData);
      
      // Prepare the most basic deal data with database column names
      const newDeal = {
        name: dealData.deal_name || 'New Deal',
        description: dealData.deal_update || '',
        user_id: dealData.user_id,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      
      console.log('New deal data for database:', newDeal);
      
      console.log('Prepared deal data for insertion:', newDeal);
      
      // Insert the new deal with minimal fields
      const { data, error } = await supabase
        .from('tiger_deals')
        .insert([newDeal])
        .select('*')
        .single();

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }
      
      console.log('Successfully added deal:', data);
      
      // Transform the database response to match our frontend format
      const formattedDeal = {
        id: data.id,
        deal_name: data.name || data.deal_name,
        deal_update: data.description || data.deal_update || '',
        created_at: data.created_at,
        updated_at: data.updated_at,
        user_id: data.user_id
      };
      
      console.log('Formatted single deal:', formattedDeal);
      
      // Update the local state with the new deal
      setDeals(prevDeals => [formattedDeal, ...prevDeals]);
      
      console.log('Successfully added deal:', formattedDeal);
      
      return formattedDeal;
    } catch (err) {
      console.error('Error in addDeal:', err);
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update an existing deal
  const updateDeal = async (dealData) => {
    try {
      setLoading(true);
      console.log('Attempting to update deal with data:', dealData);
      
      if (!dealData.id) {
        throw new Error('Cannot update deal: No ID provided');
      }
      
      // Prepare the updated deal data with database column names
      const updatedDeal = {
        name: dealData.deal_name,
        description: dealData.deal_update || '',
        updated_at: new Date().toISOString()
      };
      
      console.log('Updated deal data for database:', updatedDeal);
      
      console.log('Prepared deal data for update:', updatedDeal);
      
      // Update the deal in the database
      const { data, error } = await supabase
        .from('tiger_deals')
        .update(updatedDeal)
        .eq('id', dealData.id)
        .select('*')
        .single();

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      // Transform the data to match our frontend format
      const formattedDeal = {
        id: data.id,
        deal_name: data.deal_name,
        deal_update: data.deal_update || '',
        created_at: data.created_at,
        updated_at: data.updated_at,
        user_id: data.user_id
      };
      
      console.log('Formatted deal for frontend:', formattedDeal);

      // Update local state
      setDeals(prevDeals => 
        prevDeals.map(deal => 
          deal.id === formattedDeal.id ? formattedDeal : deal
        )
      );
      
      console.log('Successfully updated deal:', formattedDeal);
      return formattedDeal;
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  // Delete a deal
  const deleteDeal = async (dealId) => {
    try {
      const { error } = await supabase
        .from('tiger_deals')
        .delete()
        .eq('id', dealId);

      if (error) throw error;
      setDeals(prev => prev.filter(deal => deal.id !== dealId));
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  // Initialize deals on mount
  useEffect(() => {
    fetchDeals();
  }, []);

  return {
    deals,
    loading,
    error,
    fetchDeals,
    addDeal,
    updateDeal,
    deleteDeal,
    logTableStructure // Expose the debug function
  };
}
