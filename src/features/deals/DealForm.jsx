import { useState, useEffect } from 'react';

export default function DealForm({ deal, onSubmit, onCancel, isSubmitting, error: propError }) {
  const [formData, setFormData] = useState(() => ({
    name: deal?.name || '',
    description: deal?.description || '',
    status: deal?.status || 'active',
    value: deal?.value || '',
    close_date: deal?.close_date || '',
    account: deal?.account || '',
    contact: deal?.contact || ''
  }));
  const [errors, setErrors] = useState({});
  const [isTouched, setIsTouched] = useState({});

  // Initialize form data when deal prop changes
  useEffect(() => {
    if (deal) {
      setFormData({
        name: deal.name || '',
        description: deal.description || '',
        status: deal.status || 'active',
        value: deal.value || '',
        close_date: deal.close_date ? deal.close_date.split('T')[0] : '',
        account: deal.account || '',
        contact: deal.contact || ''
      });
    } else {
      setFormData({
        name: '',
        description: '',
        status: 'active',
        value: '',
        close_date: '',
        account: '',
        contact: ''
      });
    }
    
    // Reset errors and touched state when deal changes
    setErrors({});
    setIsTouched({});
  }, [deal]);

  const validateField = (name, value) => {
    const newErrors = { ...errors };
    
    if (name === 'name') {
      if (!value.trim()) {
        newErrors.name = 'Deal name is required';
      } else if (value.length > 255) {
        newErrors.name = 'Deal name must be less than 255 characters';
      } else {
        delete newErrors.name;
      }
    }
    
    if (name === 'description' && value.length > 1000) {
      newErrors.description = 'Description must be less than 1000 characters';
    } else if (name === 'description') {
      delete newErrors.description;
    }
    
    if (name === 'contact' && value.length > 100) {
      newErrors.contact = 'Contact name must be less than 100 characters';
    } else if (name === 'contact') {
      delete newErrors.contact;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
    
    if (isTouched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setIsTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Deal name is required';
    }
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      const dealData = {
        name: formData.name,
        description: formData.description || '',
        status: formData.status || 'active',
        value: formData.value ? parseFloat(formData.value) : null,
        close_date: formData.close_date || null,
        account: formData.account || null,
        contact: formData.contact || null
      };
      
      // If we're editing, include the deal ID
      if (deal?.id) {
        dealData.id = deal.id;
      }
      
      onSubmit(dealData);
    }
  };

  const getInputClass = (fieldName) => {
    const baseClasses = 'w-full px-3 py-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white';
    const errorClasses = 'border-red-500 focus:ring-red-500 focus:border-red-500';
    const normalClasses = 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-blue-500';
    
    return `${baseClasses} ${isTouched[fieldName] && errors[fieldName] ? errorClasses : normalClasses}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {propError && (
        <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 dark:bg-red-900 dark:text-red-100 rounded-md">
          {propError}
        </div>
      )}
      
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Deal Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={getInputClass('name')}
            disabled={isSubmitting}
            aria-invalid={isTouched.name && !!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {isTouched.name && errors.name && (
            <p id="name-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={getInputClass('status')}
            disabled={isSubmitting}
          >
            <option value="prospect">Prospect</option>
            <option value="qualified">Qualified</option>
            <option value="proposal">Proposal</option>
            <option value="negotiation">Negotiation</option>
            <option value="closed_won">Closed Won</option>
            <option value="closed_lost">Closed Lost</option>
          </select>
        </div>

        <div>
          <label htmlFor="value" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Value ($)
          </label>
          <input
            type="number"
            id="value"
            name="value"
            value={formData.value}
            onChange={handleChange}
            onBlur={handleBlur}
            className={getInputClass('value')}
            disabled={isSubmitting}
            min="0"
            step="0.01"
          />
        </div>

        <div>
          <label htmlFor="close_date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Expected Close Date
          </label>
          <input
            type="date"
            id="close_date"
            name="close_date"
            value={formData.close_date}
            onChange={handleChange}
            className={getInputClass('close_date')}
            disabled={isSubmitting}
          />
        </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="account" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Account
          </label>
          <input
            type="text"
            id="account"
            name="account"
            value={formData.account}
            onChange={handleChange}
            onBlur={handleBlur}
            className={getInputClass('account')}
            disabled={isSubmitting}
            aria-invalid={isTouched.account && !!errors.account}
            aria-describedby={errors.account ? 'account-error' : undefined}
          />
          {isTouched.account && errors.account && (
            <p id="account-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.account}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Contact
          </label>
          <input
            type="text"
            id="contact"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            onBlur={handleBlur}
            className={getInputClass('contact')}
            disabled={isSubmitting}
            aria-invalid={isTouched.contact && !!errors.contact}
            aria-describedby={errors.contact ? 'contact-error' : undefined}
          />
          {isTouched.contact && errors.contact && (
            <p id="contact-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.contact}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="deal_update" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Initial Update
        </label>
        <textarea
          id="deal_update"
          name="deal_update"
          rows={3}
          value={formData.deal_update}
          onChange={handleChange}
          onBlur={handleBlur}
          className={getInputClass('deal_update')}
          disabled={isSubmitting}
          placeholder="Add any initial notes or updates about this deal..."
          aria-invalid={isTouched.deal_update && !!errors.deal_update}
          aria-describedby={errors.deal_update ? 'deal_update-error' : undefined}
        />
        {isTouched.deal_update && errors.deal_update && (
          <p id="deal_update-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.deal_update}
          </p>
        )}
      </div>

      <div className="flex justify-end space-x-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          disabled={!formData.name || isSubmitting}
        >
          {isSubmitting ? 'Saving...' : (deal ? 'Update Deal' : 'Create Deal')}
        </button>
      </div>
      </div>
    </form>
  );
}
