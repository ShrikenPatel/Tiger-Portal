import { useState, useEffect } from 'react';
import { useDeals } from '../contexts/DealContext';
import DealCard from '../components/deals/DealCard';
import DealForm from '../components/deals/DealForm';

export default function Deals() {
  const { 
    deals, 
    loading, 
    error: contextError, 
    fetchDeals, 
    createDeal, 
    updateDeal, 
    deleteDeal,
    addDealUpdate
  } = useDeals();
  
  const [showForm, setShowForm] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    fetchDeals();
  }, [fetchDeals]);

  const handleCreateDeal = async (dealData) => {
    try {
      setFormError('');
      setIsSubmitting(true);
      await createDeal(dealData);
      setShowForm(false);
      setFormError('');
      return true;
    } catch (error) {
      console.error('Error creating deal:', error);
      setFormError(error.message || 'Failed to create deal. Please try again.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateDeal = async (dealData) => {
    if (!editingDeal) return false;
    
    try {
      setFormError('');
      setIsSubmitting(true);
      await updateDeal(editingDeal.id, dealData);
      setEditingDeal(null);
      setFormError('');
      return true;
    } catch (error) {
      console.error('Error updating deal:', error);
      setFormError(error.message || 'Failed to update deal. Please try again.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteDeal = async (dealId) => {
    if (!window.confirm('Are you sure you want to delete this deal? This action cannot be undone.')) {
      return false;
    }
    
    try {
      setIsSubmitting(true);
      await deleteDeal(dealId);
      return true;
    } catch (error) {
      console.error('Error deleting deal:', error);
      alert(`Failed to delete deal: ${error.message || 'Please try again.'}`);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddUpdate = async (dealId, updateText) => {
    try {
      await addDealUpdate(dealId, updateText);
      return true;
    } catch (error) {
      console.error('Error adding update:', error);
      throw error;
    }
  };

  if (loading && !deals.length) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (contextError) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="bg-red-100 dark:bg-red-900 border-l-4 border-red-500 text-red-700 dark:text-red-100 p-4 rounded-md" role="alert">
          <p className="font-bold">Error loading deals</p>
          <p>{contextError.message || 'Please try again later.'}</p>
          <button
            onClick={fetchDeals}
            className="mt-2 px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Deals</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {deals.length} deal{deals.length !== 1 ? 's' : ''} in total
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          disabled={isSubmitting}
          className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Add New Deal
        </button>
      </div>

      {(showForm || editingDeal) && (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 mb-8 border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {editingDeal ? 'Edit Deal' : 'Create New Deal'}
          </h2>
          <DealForm
            deal={editingDeal}
            onSubmit={async (dealData) => {
              const success = editingDeal 
                ? await handleUpdateDeal(dealData)
                : await handleCreateDeal(dealData);
              
              if (success) {
                setEditingDeal(null);
                setShowForm(false);
              }
              return success;
            }}
            onCancel={() => {
              setFormError('');
              setEditingDeal(null);
              setShowForm(false);
            }}
            isSubmitting={isSubmitting}
            error={formError}
          />
        </div>
      )}

      {deals.length === 0 && !showForm ? (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-8 text-center border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No deals yet</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Get started by creating your first deal
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Create Your First Deal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deals.map((deal) => (
            <DealCard
              key={deal.id}
              deal={deal}
              onEdit={setEditingDeal}
              onDelete={handleDeleteDeal}
              onUpdate={handleAddUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}
