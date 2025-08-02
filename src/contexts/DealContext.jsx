import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getDeals } from '../services/dealService';
import { useAuth } from './AuthContext';

const DealContext = createContext();

export function DealProvider({ children }) {
  const { user } = useAuth();
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDeal, setSelectedDeal] = useState(null);

  // Fetch all deals
  const fetchDeals = useCallback(async () => {
    try {
      if (!user) {
        return [];
      }
      
      setLoading(true);
      setError(null);
      const data = await getDeals(user.id);
      setDeals(data || []);
      return data || [];
    } catch (err) {
      console.error('Error fetching deals:', err);
      setError(err);
      setDeals([]);
      return [];
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchDeals();
    }
  }, [user, fetchDeals]);

  // Get a single deal by ID
  const getDealById = useCallback(async (dealId) => {
    try {
      setLoading(true);
      const deal = await dealService.getDealById(dealId);
      setSelectedDeal(deal);
      return deal;
    } catch (err) {
      console.error(`Error fetching deal ${dealId}:`, err);
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new deal
  const createDeal = async (dealData) => {
    if (!user?.email) {
      throw new Error('You must be logged in to create deals');
    }

    // Client-side validation
    if (!dealData.deal_name?.trim()) {
      throw new Error('Deal name is required');
    }

    try {
      setLoading(true);
      setError(null);
      
      const newDeal = await dealService.createDeal({
        ...dealData,
        user_email: user.email,
        status: 'active',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
      
      // Optimistically update the UI
      setDeals(prevDeals => [newDeal, ...prevDeals]);
      return newDeal;
    } catch (err) {
      console.error('Error creating deal:', err);
      // Re-fetch to ensure we have the latest data
      await fetchDeals();
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update an existing deal
  const updateDeal = async (dealId, updateData) => {
    try {
      setLoading(true);
      setError(null);
      
      // Optimistically update the UI
      setDeals(prevDeals => 
        prevDeals.map(deal => 
          deal.id === dealId 
            ? { ...deal, ...updateData, updated_at: new Date().toISOString() } 
            : deal
        )
      );
      
      const updatedDeal = await dealService.updateDeal(dealId, updateData);
      
      // Update the deals list with the server response
      setDeals(prevDeals => 
        prevDeals.map(deal => deal.id === dealId ? updatedDeal : deal)
      );
      
      // Update selected deal if it's the one being updated
      if (selectedDeal && selectedDeal.id === dealId) {
        setSelectedDeal(updatedDeal);
      }
      
      return updatedDeal;
    } catch (err) {
      console.error('Error updating deal:', err);
      // Revert the optimistic update on error
      await fetchDeals();
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete a deal
  const deleteDeal = async (dealId) => {
    try {
      setLoading(true);
      setError(null);
      
      // Optimistically update the UI
      const dealToDelete = deals.find(deal => deal.id === dealId);
      setDeals(prevDeals => prevDeals.filter(deal => deal.id !== dealId));
      
      await dealService.deleteDeal(dealId);
      
      // Clear selected deal if it's the one being deleted
      if (selectedDeal && selectedDeal.id === dealId) {
        setSelectedDeal(null);
      }
      
      return true;
    } catch (err) {
      console.error('Error deleting deal:', err);
      // Revert the optimistic update on error
      await fetchDeals();
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Initial data load
  useEffect(() => {
    fetchDeals();
  }, [fetchDeals]);

  return (
    <DealContext.Provider
      value={{
        deals,
        selectedDeal,
        loading,
        error,
        fetchDeals,
        createDeal,
        updateDeal,
        deleteDeal,
        getDealById,
        setSelectedDeal,
      }}
    >
      {children}
    </DealContext.Provider>
  );
}

export function useDeals() {
  const context = useContext(DealContext);
  if (context === undefined) {
    throw new Error('useDeals must be used within a DealProvider');
  }
  return context;
}
