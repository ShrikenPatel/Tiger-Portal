import { useState, useEffect } from 'react';
import { useQuickLinks } from '../../contexts/QuickLinksContext';
import { Button } from '../../components/ui/Button';
import { Input } from "../../components/ui/Input";
import { Label } from "../../components/ui/Label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/Select";
import { Switch } from "../../components/ui/Switch";

export const QuickLinkForm = ({ link, onSuccess, onCancel, defaultShared = false }) => {
  const { addQuickLink, updateQuickLink, categories, loading } = useQuickLinks();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: link?.name || '',
    url: link?.url || '',
    category: link?.category || 'Other',
    isShared: link ? link.is_shared : defaultShared,
    customCategory: ''
  });
  
  const [errors, setErrors] = useState({});
  const [showCustomCategory, setShowCustomCategory] = useState(false);

  useEffect(() => {
    if (link) {
      console.log('Setting form data from existing link:', {
        name: link.name || '',
        url: link.url || '',
        category: link.category || 'Other',
        isShared: link.is_shared || link.isShared || false, // Check both is_shared and isShared
        customCategory: categories.includes(link.category) ? '' : link.category
      });
      
      setFormData({
        name: link.name || '',
        url: link.url || '',
        category: link.category || 'Other',
        isShared: link.is_shared || link.isShared || false, // Check both is_shared and isShared
        customCategory: categories.includes(link.category) ? '' : link.category
      });
      setShowCustomCategory(link.category && !categories.includes(link.category));
    } else {
      console.log('Initializing new link form');
      setFormData({
        name: '',
        url: '',
        category: 'Other',
        isShared: defaultShared,
        customCategory: ''
      });
      setShowCustomCategory(false);
    }
  }, [link, categories, defaultShared]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handleCategoryChange = (value) => {
    const isCustom = value === '_custom';
    setShowCustomCategory(isCustom);
    
    setFormData(prev => ({
      ...prev,
      category: isCustom ? '' : value,
      customCategory: ''
    }));
    
    if (errors.category) {
      setErrors(prev => ({
        ...prev,
        category: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.url.trim()) {
      newErrors.url = 'URL is required';
    } else {
      try {
        new URL(formData.url.startsWith('http') ? formData.url : `https://${formData.url}`);
      } catch {
        newErrors.url = 'Please enter a valid URL';
      }
    }
    
    const category = showCustomCategory ? formData.customCategory.trim() : formData.category.trim();
    if (!category) {
      newErrors.category = 'Category is required';
    } else if (category.length > 50) {
      newErrors.category = 'Category must be less than 50 characters';
    } else if (showCustomCategory && category.length < 2) {
      newErrors.category = 'Custom category must be at least 2 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const category = showCustomCategory ? formData.customCategory : formData.category;
      const linkData = {
        name: formData.name.trim(),
        url: formData.url.trim(),
        category: category.trim(),
        isShared: formData.isShared
      };
      
      console.log('Submitting link data:', {
        ...linkData,
        isShared: linkData.isShared,
        is_shared: linkData.isShared // For debugging
      });
      
      if (link) {
        await updateQuickLink(link.id, linkData);
      } else {
        console.log('Adding new link with data:', linkData);
        await addQuickLink(linkData);
      }
      
      console.log('Link saved successfully, calling onSuccess');
      if (onSuccess) {
        onSuccess();
      } else {
        console.warn('onSuccess callback is not defined');
      }
      
      // Reset form
      setFormData({
        name: '',
        url: '',
        category: 'Other',
        isShared: defaultShared,
        customCategory: ''
      });
      setShowCustomCategory(false);
    } catch (err) {
      console.error('Error saving link:', err);
      setError(err.message || 'Failed to save link. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-4">
        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-400 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}
        
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-sm font-medium text-text-secondary">
            Link Name <span className="text-red-400">*</span>
          </Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Company Wiki"
            className={`w-full px-3 py-2 bg-background-lighter/50 border ${
              errors.name ? 'border-red-500/50' : 'border-gray-800/50'
            } rounded-md text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-colors`}
          />
          {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
        </div>
        
        <div className="space-y-1.5">
          <Label htmlFor="url" className="text-sm font-medium text-text-secondary">
            URL <span className="text-red-400">*</span>
          </Label>
          <Input
            id="url"
            name="url"
            type="url"
            value={formData.url}
            onChange={handleChange}
            placeholder="https://example.com"
            className={`w-full px-3 py-2 bg-background-lighter/50 border ${
              errors.url ? 'border-red-500/50' : 'border-gray-800/50'
            } rounded-md text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-colors`}
          />
          {errors.url && <p className="mt-1 text-sm text-red-400">{errors.url}</p>}
        </div>
        
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-text-secondary">
            Category
          </Label>
          <div className="flex gap-2">
            <Select 
              value={showCustomCategory ? '_custom' : formData.category} 
              onValueChange={handleCategoryChange}
            >
              <SelectTrigger className={`flex-1 bg-background-lighter/50 border ${
                errors.category ? 'border-red-500/50' : 'border-gray-800/50'
              } text-text-primary`}>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent className="bg-background-light border border-gray-800/50 shadow-lg">
                {categories.map((category) => (
                  <SelectItem 
                    key={category} 
                    value={category}
                    className="text-text-primary hover:bg-primary/10 focus:bg-primary/10 focus:text-primary cursor-pointer"
                  >
                    {category}
                  </SelectItem>
                ))}
                <SelectItem 
                  value="_custom"
                  className="text-text-primary hover:bg-primary/10 focus:bg-primary/10 focus:text-primary cursor-pointer"
                >
                  Custom category...
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {showCustomCategory && (
            <div className="space-y-1.5 mt-2">
              <Input
                name="customCategory"
                value={formData.customCategory}
                onChange={handleChange}
                placeholder="Enter category name"
                className={`w-full px-3 py-2 bg-background-lighter/50 border ${
                  errors.category ? 'border-red-500/50' : 'border-gray-800/50'
                } rounded-md text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-colors`}
              />
              {errors.category && <p className="mt-1 text-sm text-red-400">{errors.category}</p>}
            </div>
          )}
        </div>
        
        <div className="flex items-center justify-between p-4 bg-background-lighter/30 rounded-lg border border-gray-800/50">
          <div>
            <h4 className="font-medium text-sm text-text-primary">
              {formData.isShared ? 'Shared with team' : 'Private'}
            </h4>
            <p className="text-xs text-text-tertiary mt-0.5">
              {formData.isShared 
                ? 'All team members can view this link' 
                : 'Only you can see this link'}
            </p>
          </div>
          <Switch
            checked={formData.isShared}
            onCheckedChange={(checked) => {
              console.log('Toggling isShared to:', checked);
              setFormData(prev => ({ ...prev, isShared: checked }));
            }}
            className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-gray-700"
          />
        </div>
      </div>
      
      <div className="flex justify-end space-x-3 pt-2">
        <Button 
          type="button" 
          variant="outline"
          onClick={onCancel || onClose}
          disabled={isSubmitting}
          className="px-4 py-2 text-sm font-medium text-text-primary border border-gray-800/50 bg-transparent hover:bg-primary/10 hover:border-primary/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background-light dark:focus:ring-offset-background-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Cancel
        </Button>
        <Button 
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background-light dark:focus:ring-offset-background-dark transition-colors rounded-md disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Saving...
            </>
          ) : link ? 'Save Changes' : 'Add Link'}
        </Button>
      </div>
    </form>
  );
};
