import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useQuickLinks } from '../../contexts/QuickLinksContext';
import { useSidebar } from '../../hooks/useSidebar';

import { 
  LayoutDashboard, 
  BookMarked, 
  CheckSquare, 
  HandCoins,
  Link2,
  Calendar,
  Clock,
  ChevronLeft,
  ChevronDown,
  LogOut,
  Settings,
  User,
  Plus,
  Home,
  Users,
  Lock,
  FileText,
  Mail,
  MessageSquare,
  PieChart,
  BarChart2,
  FileSpreadsheet,
  FileBarChart2,
  FileSearch,
  FileCheck,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useThemeContext } from '../../context/ThemeContext';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './Accordion';
import { QuickLinkForm } from '../../features/quick-links/QuickLinkForm';


// Simple glow effect component for active sidebar items
const GlowEffect = () => (
  <div className="absolute inset-0 rounded-md border pointer-events-none animate-pulse-slow bg-primary/10 border-primary/30 shadow-[0_0_10px_2px_rgba(31,111,235,0.2)]" />
);

// Hover glow effect for interactive elements
const HoverGlow = ({ isActive = false }) => (
  <div 
    className={`absolute inset-0 rounded-md pointer-events-none transition-all duration-300 ${
      isActive 
        ? 'bg-primary/5 shadow-[0_0_15px_2px_rgba(31,111,235,0.15)]'
        : 'opacity-0 group-hover:opacity-100 group-hover:bg-primary/5 group-hover:shadow-[0_0_15px_2px_rgba(31,111,235,0.1)]'
    }`}
  />
);

const navigation = [
  { 
    name: 'Dashboard', 
    href: '/dashboard', 
    icon: <LayoutDashboard size={18} />,
    category: 'main',
    description: 'Overview of your activities',
    isNew: false
  },
  { 
    name: 'Quick Links', 
    href: '/links', 
    icon: <Link2 size={18} />,
    category: 'links',
    description: 'Your saved links',
    isNew: false
  },
  { 
    name: 'Notes', 
    href: '/notes', 
    icon: <BookMarked size={18} />,
    category: 'notes',
    description: 'Personal and shared notes',
    isNew: true
  },
  { 
    name: 'Todos', 
    href: '/todos', 
    icon: <CheckSquare size={18} />,
    category: 'todos',
    description: 'Manage your tasks',
    isNew: false
  },
  { 
    name: 'Deal Updates', 
    href: '/deals', 
    icon: <HandCoins size={18} />,
    category: 'deals',
    description: 'Track your deals',
    badge: 0,
    isNew: false
  }
];

// Group navigation items by category
const groupedNavigation = navigation.reduce((acc, item) => {
  if (!acc[item.category]) {
    acc[item.category] = [];
  }
  acc[item.category].push(item);
  return acc;
}, {});

// Category labels
const categoryLabels = {
  main: 'Main',
  links: 'Quick Links',
  notes: 'Notes',
  todos: 'Tasks',
  deals: 'Deals'
};

function Sidebar({ 
  className = '',
  isCollapsed,
  toggleSidebar,
  expandedCategories,
  toggleCategory,
  ...props 
}) {
  const { theme } = useThemeContext();
  const isCyberpunk = theme === 'cyberpunk';
  
  // Sidebar width classes based on collapsed state
  const sidebarWidth = isCollapsed ? 'w-16' : 'w-64';
  
  // Sidebar background style
  const sidebarBgStyle = 'bg-background/95 backdrop-blur-sm border-r border-border';
    
  // Hover effect for sidebar items
  const getItemHoverStyle = (isActive = false) => {
    return isActive 
      ? 'bg-primary/10 text-primary' 
      : 'hover:bg-primary/5 hover:text-primary';
  };
  
  // Text style for collapsed state
  const getCollapsedTextStyle = (isActive = false) => {
    const baseStyle = isCollapsed ? 'sr-only' : 'group-hover:opacity-100';
    const textStyle = isActive ? 'opacity-100' : 'opacity-75';
    return `${baseStyle} ${textStyle}`;
  };
  
  // Get text color based on active state
  const getTextColor = (isActive = false) => {
    return isActive ? 'text-primary' : 'text-foreground';
  };
    
  
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { quickLinks } = useQuickLinks();
  const [activeItem, setActiveItem] = useState('');
  const [dealsCount, setDealsCount] = useState(0);
  const [showQuickLinks, setShowQuickLinks] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  
  // This would typically come from your deals context/API
  useEffect(() => {
    // Mock data - replace with actual API call
    const fetchDealsCount = async () => {
      try {
        // Simulate API call
        // const response = await fetch('/api/deals/count');
        // const data = await response.json();
        // setDealsCount(data.count);
        setDealsCount(5); // Mock count
      } catch (error) {
        console.error('Error fetching deals count:', error);
      }
    };
    
    fetchDealsCount();
  }, []);
  
  // Update the deals navigation item with the count
  const navigationWithCounts = useMemo(() => {
    return navigation.map(item => {
      if (item.href === '/deals') {
        return { ...item, badge: dealsCount };
      }
      return item;
    });
  }, [dealsCount]);
  
  // Group navigation items by category with updated counts
  const groupedNavigation = useMemo(() => {
    // Define the desired order of categories
    const categoryOrder = ['main', 'links', 'notes', 'todos', 'deals', 'calendar', 'reports', 'documents', 'communication', 'tools'];
    
    // First, group the items
    const grouped = navigationWithCounts.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    }, {});
    
    // Then sort the categories according to the desired order
    const sortedGroups = {};
    categoryOrder.forEach(category => {
      if (grouped[category]) {
        sortedGroups[category] = grouped[category];
      }
    });
    
    // Add any remaining categories that weren't in the order array
    Object.keys(grouped).forEach(category => {
      if (!sortedGroups[category]) {
        sortedGroups[category] = grouped[category];
      }
    });
    
    return sortedGroups;
  }, [navigationWithCounts]);


  // Get quick links separated by type
  const { sharedLinks, privateLinks } = useMemo(() => {
    if (!quickLinks) return { sharedLinks: [], privateLinks: [] };
    
    const links = [...quickLinks].sort((a, b) => a.name.localeCompare(b.name));
    return {
      sharedLinks: links.filter(link => link.is_shared),
      privateLinks: links.filter(link => !link.is_shared)
    };
  }, [quickLinks]);
  
  // State for expanded/collapsed sections
  const [expandedSections, setExpandedSections] = useState({
    quickLinks: false, // Quick Links closed by default
    shared: false,     // Shared Links closed by default
    private: false,    // My Links closed by default
    // Initialize other expandable sections as expanded by default
    notes: true,
    todos: true,
    deals: true
  });
  
  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  useEffect(() => {
    // Set active item based on current path
    const currentPath = location.pathname;
    const activeNav = navigation.find(nav => currentPath.startsWith(nav.href));
    if (activeNav) {
      setActiveItem(activeNav.name);
    } else {
      setActiveItem('');
    }
  }, [location]);

  // Handle keyboard navigation
  const handleKeyDown = (e, handler) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handler();
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const renderNavItem = (item, isSubItem = false) => {
    const hasSubItems = item.subItems && item.subItems.length > 0;
    
    if (isCollapsed && !isSubItem) {
      return (
        <div key={item.name} className="relative group">
          <Link
            key={item.name}
            to={item.href}
            className={`group relative flex items-center px-4 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
              getItemHoverStyle(isActive)
            } ${getTextColor(isActive)}`}
            onMouseEnter={() => setHoveredItem(item.name)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <span className={`flex-shrink-0 ${isActive ? 'opacity-100' : 'opacity-80'}`}>
              {React.cloneElement(item.icon, {
                className: `h-5 w-5 ${isActive ? 'text-current' : isCyberpunk ? 'text-cyber-text' : 'text-tactical-text'}`
              })}
            </span>
            {isActive && (
              <span className={`absolute left-0 top-1/2 -translate-y-1/2 h-4 w-1 rounded-r-full ${
                isCyberpunk ? 'bg-cyber-primary' : 'bg-tactical-primary'
              }`}></span>
            )}
            <div className={`absolute left-full ml-2 px-3 py-2 ${
              isCyberpunk 
                ? 'bg-cyber-surface border border-cyber-border text-cyber-text' 
                : 'bg-tactical-surface border border-tactical-border text-tactical-text'
            } text-sm rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50`}>
              <div className="font-medium">{item.name}</div>
              {item.subItems?.map(subItem => (
                <div key={subItem.name} className="text-xs opacity-80 mt-1">
                  {subItem.name}
                </div>
              ))}
            </div>
          </Link>
        </div>
      );
    }

    if (hasSubItems) {
      const sectionKey = item.name.toLowerCase().replace(/\s+/g, '');
      const isExpanded = expandedSections[sectionKey];
      
      return (
        <div key={item.name} className="space-y-1">
          <button 
            onClick={() => toggleSection(sectionKey)}
            className={`flex items-center justify-between w-full px-4 py-2.5 text-sm font-medium rounded-md transition-colors ${
              isCyberpunk 
                ? 'hover:bg-cyber-surface-light/50 text-cyber-text' 
                : 'hover:bg-tactical-surface-light/50 text-tactical-text'
            }`}
          >
            <div className="flex items-center">
              <span className={`${isCyberpunk ? 'text-cyber-primary' : 'text-tactical-primary'}`}>
                {item.icon}
              </span>
              <span className="ml-3 font-medium">{item.name}</span>
            </div>
            <ChevronDown 
              className={`h-4 w-4 transition-transform ${
                isExpanded ? 'transform rotate-180' : ''
              } ${isCyberpunk ? 'text-cyber-text/70' : 'text-tactical-text/70'}`} 
            />
          </button>
          {isExpanded && (
            <div className="pl-8 space-y-1">
              {item.subItems.map(subItem => renderNavItem(subItem, true))}
            </div>
          )}
        </div>
      );
    }

    const isItemActive = activeItem === item.name;
    const textColor = getTextColor(isItemActive);
    const hoverBg = isCyberpunk 
      ? 'hover:bg-cyber-surface-light/50' 
      : 'hover:bg-tactical-surface-light/50';
    const activeBg = isItemActive 
      ? (isCyberpunk ? 'bg-cyber-primary/10' : 'bg-tactical-primary/10') 
      : '';

    return (
      <Link
        key={item.name}
        to={item.href}
        className={`flex items-center w-full px-4 py-2.5 text-sm font-medium transition-all duration-200 rounded-md ${hoverBg} ${activeBg} ${textColor}`}
      >
        <div className="flex items-center">
          <span className={`${isItemActive ? (isCyberpunk ? 'text-cyber-primary' : 'text-tactical-primary') : (isCyberpunk ? 'text-cyber-text/80' : 'text-tactical-text/80')}`}>
            {React.cloneElement(item.icon, {
              className: `h-5 w-5 ${isItemActive ? 'opacity-100' : 'opacity-80'}`
            })}
          </span>
          <span className={`ml-3 font-medium ${isItemActive ? 'opacity-100' : 'opacity-90'}`}>
            {item.name}
          </span>
        </div>
        {activeItem === item.name ? (
          <span className="h-1.5 w-1.5 rounded-full bg-primary-500"></span>
        ) : item.badge > 0 ? (
          <span className="text-xs bg-background-light/20 rounded-full px-2 py-0.5">
            {item.badge}
          </span>
        ) : null}
      </Link>
    );
  };

  const renderCategory = (category, items) => {
    if (isCollapsed) {
      return (
        <div key={category} className="space-y-1">
          {items.map(item => renderNavItem(item))}
        </div>
      );
    }

    // For Quick Links category, render with dropdown sections
    if (category === 'links') {
      const totalLinks = sharedLinks.length + privateLinks.length;
      
      return (
        <div key="quick-links" className="space-y-1">
          <button 
            onClick={() => toggleSection('quickLinks')}
            className="flex items-center justify-between w-full px-4 py-2.5 text-sm font-medium text-left rounded-md hover:bg-background-light/10 transition-colors"
          >
            <div className="flex items-center">
              <Link2 size={18} className="text-primary-500 flex-shrink-0" />
              <span className="ml-3 font-medium text-white">Quick Links</span>
              {totalLinks > 0 && (
                <span className="ml-2 text-xs bg-background-light/20 rounded-full px-2 py-0.5">
                  {totalLinks}
                </span>
              )}
            </div>
            <ChevronDown 
              className={`h-4 w-4 transition-transform ${expandedSections.quickLinks ? 'transform rotate-180' : ''}`} 
            />
          </button>
          
          {expandedSections.quickLinks && (
            <div className="pl-8 space-y-1">
              <Link 
                to="/links" 
                className="flex items-center px-2 py-1.5 text-sm text-primary-500 hover:text-primary-400 rounded-md hover:bg-background-light/10 transition-colors"
              >
                <Settings size={14} className="mr-2 flex-shrink-0" />
                <span>Manage Quick Links</span>
              </Link>
              {/* Shared Links Section */}
              <div className="space-y-1">
                <button 
                  onClick={() => toggleSection('shared')}
                  className="flex items-center justify-between w-full px-2 py-1.5 text-sm font-medium text-left text-muted-foreground hover:text-foreground transition-colors rounded-md"
                >
                  <div className="flex items-center">
                    <Users size={16} className="mr-2" />
                    <span>Shared Links</span>
                    {sharedLinks.length > 0 && (
                      <span className="ml-2 text-xs bg-background-light/20 rounded-full px-2">
                        {sharedLinks.length}
                      </span>
                    )}
                  </div>
                  <ChevronDown 
                    className={`h-4 w-4 transition-transform ${expandedSections.shared ? 'transform rotate-180' : ''}`} 
                  />
                </button>
                
                {expandedSections.shared && sharedLinks.length > 0 && (
                  <div className="pl-6 pr-2 space-y-1">
                    {sharedLinks.map(link => (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center px-2 py-1.5 text-sm rounded-md hover:bg-background-light/10 transition-colors text-muted-foreground hover:text-foreground"
                        title={link.name}
                      >
                        <Link2 size={14} className="mr-2 flex-shrink-0" />
                        <span className="truncate">{link.name}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Private Links Section */}
              <div className="space-y-1">
                <button 
                  onClick={() => toggleSection('private')}
                  className="flex items-center justify-between w-full px-2 py-1.5 text-sm font-medium text-left text-muted-foreground hover:text-foreground transition-colors rounded-md"
                >
                  <div className="flex items-center">
                    <Lock size={16} className="mr-2" />
                    <span>My Links</span>
                    {privateLinks.length > 0 && (
                      <span className="ml-2 text-xs bg-background-light/20 rounded-full px-2">
                        {privateLinks.length}
                      </span>
                    )}
                  </div>
                  <ChevronDown 
                    className={`h-4 w-4 transition-transform ${expandedSections.private ? 'transform rotate-180' : ''}`} 
                  />
                </button>
                
                {expandedSections.private && privateLinks.length > 0 && (
                  <div className="pl-6 pr-2 space-y-1">
                    {privateLinks.map(link => (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center px-2 py-1.5 text-sm rounded-md hover:bg-background-light/10 transition-colors text-muted-foreground hover:text-foreground"
                        title={link.name}
                      >
                        <Link2 size={14} className="mr-2 flex-shrink-0" />
                        <span className="truncate">{link.name}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      );
    }

    // For other categories, just render the items without category headers
    return items.map(item => renderNavItem(item));
  };

  const sidebarClasses = `h-full flex flex-col transition-all duration-300 ease-in-out ${
    isCollapsed ? 'w-16' : 'w-64'
  } ${
    isCyberpunk
      ? 'bg-cyber-surface/95 border-r border-cyber-border/50 shadow-cyber-glow backdrop-blur-sm h-full'
      : 'bg-tactical-surface/95 border-r border-tactical-border/50 shadow-tactical-glow backdrop-blur-sm h-full'
  }`;
  
  // Log state changes for debugging
  useEffect(() => {
    console.log('Sidebar collapsed state:', isCollapsed);
  }, [isCollapsed]);

  // Theme transition class for smooth animations
  const themeTransition = 'transition-all duration-300 ease-in-out';
  
  return (
    <div
      className={`${sidebarClasses} ${themeTransition}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {isCyberpunk && <div className="cyber-grid-overlay" />}
      {/* Logo/Brand */}
      <div className={`p-4 border-b ${
        isCyberpunk 
          ? 'border-cyber-border/30 bg-cyber-surface/70' 
          : 'border-gray-800/50'
      } transition-all duration-300 relative overflow-hidden`}>
        {isCyberpunk && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyber-primary/5 via-transparent to-transparent opacity-30" />
        )}
        <div className={`${isCollapsed ? 'text-center' : ''} relative overflow-hidden`}>
          <div className="relative z-10">
            <h1 className={`text-xl font-bold transition-all duration-500 ${
              isCyberpunk 
                ? 'text-cyber-primary font-display tracking-wider' 
                : 'text-foreground'
            }`}>
              {isCollapsed ? 'TA' : 'TIGER ADVISORY'}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSidebar();
                }}
                className={`p-1.5 rounded-md transition-all duration-300 transform hover:scale-110 ${
                  isCyberpunk 
                    ? 'text-[#5C4A36] hover:bg-[#FF8C42]/20 hover:text-[#FF8C42] border border-[#FF8C42]/30 hover:border-[#FF8C42]/50' 
                    : 'text-[#5C4A36] hover:bg-[#FF8C42]/20 hover:text-[#FF8C42] border border-[#FF8C42]/30 hover:border-[#FF8C42]/50'
                }`}
                aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {isCollapsed ? (
                  <ChevronRight size={20} className="text-[#FF8C42]" />
                ) : (
                  <ChevronLeft size={20} className="text-[#FF8C42]" />
                )}
              </button>
            </h1>
            {!isCollapsed && (
              <p className="text-sm text-muted-foreground mt-1 animate-fade-in">
                <span className="inline-block transition-all duration-500 delay-150">
                  Welcome back, <span className="font-medium text-cyber-accent">{user?.email?.split('@')[0]}</span>
                </span>
              </p>
            )}
          </div>
          {isCyberpunk && (
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-cyber-primary/5 rounded-full filter blur-xl opacity-30" />
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-cyber-primary/30 scrollbar-track-transparent">
        <nav className="space-y-1 px-2 animate-fade-in" style={{ '--stagger': 1 }}>
          {isCyberpunk && (
            <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-cyber-bg/90 to-transparent pointer-events-none z-10" />
          )}
          {isCyberpunk && (
            <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-cyber-bg/90 to-transparent pointer-events-none z-10" />
          )}
          {Object.entries(groupedNavigation).map(([category, items]) => (
            <div key={category} className="mb-4">
              {!isCollapsed && (
                <h3 className={`px-4 text-xs font-semibold uppercase tracking-wider mb-2 ${
                  isCyberpunk 
                    ? 'text-cyber-primary/80 font-display tracking-widest' 
                    : 'text-muted-foreground'
                }`}>
                  {categoryLabels[category] || category}
                </h3>
              )}
              <ul className="space-y-1">
                {items.map((item) => {
                  const isActive = location.pathname === item.href;
                  const isHovered = hoveredItem === item.name;
                  
                  return (
                    <li 
                      key={item.name}
                      className="relative"
                      onMouseEnter={() => setHoveredItem(item.name)}
                      onMouseLeave={() => setHoveredItem(null)}
                    >
                      <Link
                        to={item.href}
                        className={`relative flex items-center px-4 py-2.5 text-sm font-medium rounded-md transition-all duration-300 group ${
                          isActive
                            ? isCyberpunk 
                              ? 'text-cyber-accent bg-orange-50/80 border-l-4 border-[#FF8C42] shadow-[0_0_15px_rgba(255,140,66,0.15)]' 
                              : 'bg-orange-50/80 text-[#FF6B00] border-l-4 border-[#FF8C42] shadow-[0_0_15px_rgba(255,140,66,0.1)]'
                            : isCyberpunk
                            ? 'text-cyber-text/90 hover:bg-cyber-surface-light/20 hover:text-cyber-accent hover:border-l-4 hover:border-cyber-accent/60 hover:shadow-[0_0_12px_rgba(0,240,255,0.1)]'
                            : 'text-[#5C4A36] hover:bg-[#FFF5EE] hover:text-[#FF8C42] hover:border-l-4 hover:border-[#FF8C42]/60 hover:shadow-[0_0_12px_rgba(255,140,66,0.2)]'
                        }`}
                        onClick={() => setActiveItem(item.name)}
                        aria-current={isActive ? 'page' : undefined}
                        title={item.description || item.name}
                      >
                        {!isActive && isCyberpunk && (
                          <div className="absolute inset-0 bg-cyber-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md" />
                        )}
                        {isActive && <GlowEffect />}
                        
                        {/* Icon with glow effect */}
                        <span className={`relative z-10 transition-all duration-300 ${
                          isActive 
                            ? isCyberpunk
                              ? 'scale-110 drop-shadow-[0_0_6px_rgba(255,140,66,0.5)]' 
                              : 'scale-110 drop-shadow-[0_0_6px_rgba(255,140,66,0.3)] text-[#FF8C42]'
                            : 'group-hover:scale-110'
                        }`}>
                          {React.cloneElement(item.icon, {
                            className: `h-5 w-5 ${isActive ? 'opacity-100' : 'opacity-85 group-hover:opacity-100'} text-[#FF8C42]`,
                            color: isActive ? '#FF6B00' : 'currentColor'
                          })}
                        </span>
                        
                        {!isCollapsed && (
                          <div className="ml-3 flex-1 flex items-center justify-between min-w-0">
                            <span className={`relative z-10 transition-all duration-300 truncate ${
                              isActive 
                                ? 'font-semibold tracking-wide text-[#FF6B00]' 
                                : 'group-hover:tracking-wide group-hover:font-medium group-hover:text-[#FF8C42] text-[#5C4A36]'
                            }`}>
                              {item.name}
                            </span>
                            
                            <div className="flex items-center space-x-1.5 ml-2">
                              {item.isNew && (
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                  isCyberpunk 
                                    ? 'bg-cyber-accent/20 text-cyber-accent' 
                                    : 'bg-tactical-primary/20 text-tactical-primary'
                                }`}>
                                  NEW
                                </span>
                              )}
                              {item.badge !== undefined && (
                                <span className={`text-xs px-1.5 py-0.5 rounded-full min-w-[20px] h-5 flex items-center justify-center ${
                                  isCyberpunk 
                                    ? 'bg-cyber-primary/20 text-cyber-accent' 
                                    : 'bg-tactical-primary/20 text-tactical-primary'
                                }`}>
                                  {item.badge}
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </Link>
                      {isHovered && !isActive && isCyberpunk && (
                        <div className="absolute inset-0 rounded-md bg-cyber-primary/5 border-l-4 border-cyber-primary/30 transition-all duration-200 pointer-events-none" />
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* User & Settings */}
      <div className="p-4 border-t border-[#FF8C42]/30 bg-[#FFF5EE]/30">
        {!isCollapsed ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 group flex-1 min-w-0">
                <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 bg-[#FF8C42]/10 border border-[#FF8C42]/30 group-hover:bg-[#FF8C42]/20 group-hover:border-[#FF8C42]/50 group-hover:shadow-[0_0_10px_rgba(255,140,66,0.2)]">
                  <User size={18} className="text-[#FF8C42]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate text-[#5C4A36]">
                    {user?.email?.split('@')[0] || 'User'}
                  </p>
                  <p className="text-xs truncate text-[#8A7B6A]">
                    {user?.role || 'User'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleLogout}
                  className="p-1.5 rounded-md transition-all text-[#8A7B6A] hover:text-[#FF8C42] hover:bg-[#FF8C42]/10 border border-[#FF8C42]/30 hover:border-[#FF8C42]/50"
                  title="Sign out"
                >
                  <LogOut size={16} />
                </button>
                <div className="flex items-center space-x-2">
                  <Link
                    to="/settings"
                    className="p-1.5 rounded-md transition-all text-[#8A7B6A] hover:text-[#FF8C42] hover:bg-[#FF8C42]/10 border border-[#FF8C42]/30 hover:border-[#FF8C42]/50"
                    title="Settings"
                  >
                    <Settings size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 bg-[#FF8C42]/10 border border-[#FF8C42]/30 hover:bg-[#FF8C42]/20 hover:border-[#FF8C42]/50 hover:shadow-[0_0_10px_rgba(255,140,66,0.2)]">
              <User size={18} className="text-[#FF8C42]" />
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-md transition-all text-[#8A7B6A] hover:text-[#FF8C42] hover:bg-[#FF8C42]/10 border border-[#FF8C42]/30 hover:border-[#FF8C42]/50"
              title="Sign out"
            >
              <LogOut size={16} />
            </button>
            <button
              onClick={() => setIsCollapsed(false)}
              className="p-1.5 rounded-md transition-all text-[#8A7B6A] hover:text-[#FF8C42] hover:bg-[#FF8C42]/10 border border-[#FF8C42]/30 hover:border-[#FF8C42]/50"
              title="Expand sidebar"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
      

    </div>
  );
}

export default Sidebar;
