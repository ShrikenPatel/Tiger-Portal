import { useState, useEffect, useCallback, useMemo } from 'react';
import { useQuickLinks } from '../../contexts/QuickLinksContext';
import { useAuth } from '../../contexts/AuthContext';
import { useUserRole } from '../../contexts/UserRoleContext';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from "../../components/ui/Card";
import { Plus, Search, Link2, Users, User } from 'lucide-react';
import { QuickLinkForm } from './QuickLinkForm';
import { QuickLinkItem } from './QuickLinkItem';
import { Input } from "../../components/ui/Input";
import { Skeleton } from "../../components/ui/Skeleton";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../components/ui/Tabs";

export const QuickLinks = () => {
  const { quickLinks, categories, loading, error, fetchQuickLinks, deleteQuickLink } = useQuickLinks();
  const { user } = useAuth();
  const { isAdmin, role, loading: roleLoading } = useUserRole();
  
  // Debug logging
  useEffect(() => {
    console.log('QuickLinks - User role state:', { 
      userId: user?.id,
      role,
      isAdmin,
      roleLoading,
      timestamp: new Date().toISOString()
    });
    
    // Log the admin button visibility
    console.log('Add Link button should be visible:', isAdmin === true);
  }, [user, role, isAdmin, roleLoading]);
  const [showForm, setShowForm] = useState(false);
  const [editingLink, setEditingLink] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTab, setActiveTab] = useState('shared'); // 'shared' or 'mine'

  // Debug logging
  useEffect(() => {
    console.log('QuickLinks - Current state:', { 
      loading, 
      error, 
      quickLinksCount: quickLinks?.length,
      activeTab,
      activeCategory,
      searchTerm
    });
  }, [loading, error, quickLinks, activeTab, activeCategory, searchTerm]);

  // Fetch links when the component mounts or when the view changes
  useEffect(() => {
    console.log('QuickLinks - Fetching quick links...');
    const fetchData = async () => {
      try {
        await fetchQuickLinks();
      } catch (err) {
        console.error('Error in QuickLinks useEffect:', err);
      }
    };
    
    fetchData();
  }, [fetchQuickLinks]);

  const handleAddClick = useCallback(() => {
    setEditingLink(null);
    setShowForm(true);
  }, []);

  const handleFormSuccess = useCallback(() => {
    console.log('Form submitted successfully, closing modal and refreshing data');
    setShowForm(false);
    setEditingLink(null);
    fetchQuickLinks().catch(err => {
      console.error('Error refreshing quick links after form submission:', err);
    });
  }, [fetchQuickLinks]);

  const handleEdit = useCallback((link) => {
    setEditingLink(link);
    setShowForm(true);
  }, []);

  const handleDelete = async (id) => {
    const linkToDelete = quickLinks.find(link => link.id === id);
    if (!linkToDelete) {
      console.error('Link not found for deletion');
      return;
    }
    
    const confirmMessage = `Are you sure you want to delete the link "${linkToDelete.name}"?\n${linkToDelete.url}`;
    
    if (window.confirm(confirmMessage)) {
      try {
        await deleteQuickLink(id);
        // Refresh the list after successful deletion
        fetchQuickLinks();
      } catch (error) {
        console.error('Error deleting link:', error);
        alert(`Failed to delete link: ${error.message}`);
      }
    }
  };

  const filteredLinks = useCallback((tab = activeTab) => {
    console.log(`[QuickLinks] filteredLinks called for tab: ${tab}`, quickLinks);
    if (!Array.isArray(quickLinks)) {
      console.error('[QuickLinks] quickLinks is not an array:', quickLinks);
      return [];
    }

    // First filter by tab
    let result = [...quickLinks];
    
    if (tab === 'shared') {
      result = result.filter(link => link.isShared === true);
    } else if (tab === 'mine') {
      result = result.filter(link => link.user_id === user?.id);
    }
    
    // Then filter by category if not 'All'
    if (activeCategory !== 'All') {
      result = result.filter(link => {
        const linkCategory = (link.category || 'Other').trim();
        return linkCategory === activeCategory;
      });
    }
    
    // Finally filter by search term if present
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter(link => 
        link.name.toLowerCase().includes(searchLower) ||
        link.url.toLowerCase().includes(searchLower)
      );
    }
    
    return result;
  }, [quickLinks, activeCategory, searchTerm, user?.id, activeTab]);

  // Group links by category for better organization
  const groupLinksByCategory = (links) => {
    const grouped = links.reduce((acc, link) => {
      const category = (link.category || 'Other').trim();
      if (!acc[category]) {
        acc[category] = [];
      }
      const canEditLink = isAdmin || link.user_id === user?.id;
      
      acc[category].push({
        ...link,
        canEdit: canEditLink
      });
      return acc;
    }, {});
    
    // Sort categories alphabetically
    const sortedCategories = Object.keys(grouped).sort((a, b) => 
      a.localeCompare(b, undefined, {sensitivity: 'base'})
    );
    
    // Create a new object with sorted categories
    const result = {};
    sortedCategories.forEach(category => {
      result[category] = grouped[category];
    });
    
    return result;
  };

  // Get filtered and grouped links for shared tab
  const sharedLinks = useMemo(() => {
    const links = filteredLinks('shared');
    console.log(`[QuickLinks] ${links.length} shared links found`);
    return groupLinksByCategory(links);
  }, [filteredLinks]);

  // Get filtered and grouped links for my links tab
  const myLinks = useMemo(() => {
    const links = filteredLinks('mine');
    console.log(`[QuickLinks] ${links.length} personal links found`);
    return groupLinksByCategory(links);
  }, [filteredLinks]);
  
  // Get all unique categories from the current view based on the current tab and search term
  const visibleCategories = useMemo(() => {
    const cats = new Set(['All']);
    
    if (!Array.isArray(quickLinks)) return ['All'];
    
    // First filter by tab
    const tabFiltered = quickLinks.filter(link => {
      if (activeTab === 'mine') return link.user_id === user?.id;
      if (activeTab === 'shared') return link.isShared === true;
      return true;
    });
    
    // Then filter by search term if present
    const searchFiltered = searchTerm
      ? tabFiltered.filter(link => 
          link.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          link.url.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : tabFiltered;
    
    // Extract unique categories
    searchFiltered.forEach(link => {
      const category = (link.category || 'Other').trim();
      cats.add(category);
    });
    
    return Array.from(cats).sort();
  }, [quickLinks, activeTab, user?.id, searchTerm]);

  // Loading state
  if (loading && !quickLinks?.length) {
    return (
      <div className="space-y-4 p-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-20 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="p-4">
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
          <p>Error loading quick links: {error.message || 'An unknown error occurred'}</p>
          <button
            onClick={fetchQuickLinks}
            className="mt-2 px-4 py-2 bg-red-100 hover:bg-red-200 rounded-md text-red-700"
            disabled={loading}
          >
            {loading ? 'Retrying...' : 'Retry'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Quick Links</h1>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search links..."
              className="w-full pl-8 bg-background-lighter/50 border border-gray-800/50 text-text-primary placeholder-text-tertiary focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background-dark"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                // Reset category filter when searching
                if (e.target.value && activeCategory !== 'All') {
                  setActiveCategory('All');
                }
              }}
            />
          </div>
          
          <div className="flex gap-2">
            {isAdmin && (
              <Button 
                onClick={handleAddClick} 
                className="whitespace-nowrap"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Link
              </Button>
            )}
          </div>
        </div>
      </div>
      
      <Tabs 
        defaultValue="shared" 
        className="space-y-4"
        onValueChange={setActiveTab}
      >
        <TabsList>
          <TabsTrigger value="shared">
            <Users className="mr-2 h-4 w-4" />
            Shared Links
          </TabsTrigger>
          <TabsTrigger value="mine">
            <User className="mr-2 h-4 w-4" />
            My Links
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="shared">
          {Object.keys(sharedLinks).length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">
                  {searchTerm || activeCategory !== 'All'
                    ? 'No shared links match your current filters.'
                    : 'No shared links available yet'}
                </p>
                {isAdmin && (
                  <Button 
                    onClick={handleAddClick} 
                    className="mt-4"
                    disabled={loading}
                  >
                    <Plus className="mr-2 h-4 w-4" /> Add Link
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {Object.entries(sharedLinks).map(([category, links]) => (
                <div key={category} className="space-y-2">
                  <h2 className="text-lg font-semibold">{category}</h2>
                  <div className="grid gap-4">
                    {links.map((link) => (
                      <QuickLinkItem
                        key={link.id}
                        link={link}
                        onEdit={isAdmin || link.user_id === user?.id ? () => handleEdit(link) : undefined}
                        onDelete={isAdmin ? () => handleDelete(link.id) : undefined}
                        canEdit={isAdmin || link.user_id === user?.id}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="mine">
          {Object.keys(myLinks).length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">
                  {searchTerm || activeCategory !== 'All'
                    ? 'No personal links match your current filters.'
                    : 'You have no personal links yet'}
                </p>
                <Button 
                  onClick={handleAddClick} 
                  className="mt-4"
                  disabled={loading}
                >
                  <Plus className="mr-2 h-4 w-4" /> Add Link
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {Object.entries(myLinks).map(([category, links]) => (
                <div key={category} className="space-y-2">
                  <h2 className="text-lg font-semibold">{category}</h2>
                  <div className="grid gap-4">
                    {links.map((link) => (
                      <QuickLinkItem
                        key={link.id}
                        link={link}
                        onEdit={() => handleEdit(link)}
                        onDelete={() => handleDelete(link.id)}
                        canEdit={true}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
      
      {/* Category Filter */}
      {visibleCategories.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {visibleCategories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      )}
      
      {/* Add/Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200" style={{
          backgroundColor: 'rgba(15, 17, 25, 0.85)',
          backdropFilter: 'blur(4px)'
        }}>
          <div className="w-full max-w-md bg-background-light dark:bg-background-dark rounded-xl shadow-2xl transform transition-all duration-200 border border-gray-800">
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between p-4 border-b border-gray-800 bg-background-light dark:bg-background-dark rounded-t-xl">
              <h2 className="text-lg font-semibold text-text-primary">
                {editingLink ? 'Edit Link' : 'Add New Link'}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="p-1 rounded-full hover:bg-primary/10 text-text-tertiary hover:text-text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background-light dark:focus:ring-offset-background-dark"
                aria-label="Close"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            
            {/* Form Content */}
            <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 200px)' }}>
              <QuickLinkForm
                link={editingLink}
                defaultShared={activeTab === 'shared'}
                onSuccess={() => {
                  setShowForm(false);
                  fetchQuickLinks();
                }}
                onCancel={() => setShowForm(false)}
                onClose={() => setShowForm(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickLinks;
