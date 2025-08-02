import { useState, useEffect } from 'react';
import { useDeals } from '../../hooks/useDeals';
import { useAuth } from '../../contexts/AuthContext';
import DealForm from './DealForm';
import DealList from './DealList';
import DealStats from './DealStats';

const Deals = () => {
  const { user } = useAuth();
  const { deals, loading, error, addDeal, updateDeal, logTableStructure } = useDeals();
  
  useEffect(() => {
    // Log the table structure when the component mounts
    logTableStructure();
  }, []);

  const [showForm, setShowForm] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  const [formError, setFormError] = useState(null);

  const handleSubmit = async (formData) => {
    try {
      if (!user) {
        throw new Error('User not authenticated');
      }
      
      console.log('Form data:', formData);
      
      const dealData = {
        name: formData.name,
        description: formData.description || '',
        status: formData.status || 'active',
        value: formData.value ? parseFloat(formData.value) : null,
        close_date: formData.close_date || null,
        user_id: user.id,
        account: formData.account || null,
        contact: formData.contact || null,
        updated_at: new Date().toISOString()
      };
      
      console.log('Submitting deal with data:', dealData);
      
      if (editingDeal) {
        // Update existing deal
        const updatedDeal = await updateDeal({ ...editingDeal, ...dealData });
        console.log('Deal updated successfully:', updatedDeal);
      } else {
        // Create new deal
        const newDeal = await addDeal(dealData);
        console.log('Deal created successfully:', newDeal);
      }
      
      // Reset form state
      setShowForm(false);
      setEditingDeal(null);
    } catch (error) {
      console.error('Error saving deal:', error);
      setFormError(error.message);
    }
  };

  if (loading && !deals?.length) return <div className="p-4">Loading deals...</div>;
  if (error) return <div className="p-4 text-red-600">Error: {error.message}</div>;

  return (
    <div className="deals-container p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Deal Updates</h2>
        {!showForm && (
          <button
            onClick={() => {
              setEditingDeal(null);
              setShowForm(true);
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Add New Deal
          </button>
        )}
      </div>
      
      {showForm && (
        <div className="mb-6 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Create New Deal</h3>
            <button
              onClick={() => setShowForm(false)}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              ✕
            </button>
          </div>
          <DealForm 
            deal={editingDeal || {}}
            onSubmit={handleSubmit} 
            onCancel={() => {
              setShowForm(false);
              setEditingDeal(null);
            }}
            error={formError}
          />
        </div>
      )}
      
      <div className="mt-6">
        <DealStats deals={deals || []} className="mb-6" />
        <DealList 
          deals={deals || []} 
          className="mt-4" 
          onEdit={(deal) => {
            setEditingDeal(deal);
            setShowForm(true);
          }}
        />
      </div>
    </div>
  );
};

export default Deals;
