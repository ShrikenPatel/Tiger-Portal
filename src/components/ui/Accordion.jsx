import { useState, createContext, useContext } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const AccordionContext = createContext({
  openItems: [],
  toggleItem: () => {},
  multiple: false,
});

const Accordion = ({ 
  children, 
  className, 
  multiple = false, 
  defaultOpen = [],
  ...props 
}) => {
  const [openItems, setOpenItems] = useState(defaultOpen);

  const toggleItem = (value) => {
    if (multiple) {
      setOpenItems(prev => 
        prev.includes(value) 
          ? prev.filter(item => item !== value)
          : [...prev, value]
      );
    } else {
      setOpenItems(prev => 
        prev.includes(value) ? [] : [value]
      );
    }
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem, multiple }}>
      <div className={cn('space-y-1', className)} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

const AccordionItem = ({ 
  value, 
  children, 
  className,
  ...props 
}) => {
  return (
    <div className={cn('border-b border-border/50 last:border-b-0', className)} {...props}>
      {children}
    </div>
  );
};

const AccordionTrigger = ({ 
  children, 
  value, 
  className,
  showChevron = true,
  ...props 
}) => {
  const { openItems, toggleItem } = useContext(AccordionContext);
  const isOpen = openItems.includes(value);

  return (
    <button
      type="button"
      className={cn(
        'flex items-center justify-between w-full py-3 px-4 text-sm font-medium transition-colors hover:bg-background-light/10',
        'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-background-darker',
        'text-left',
        className
      )}
      onClick={() => toggleItem(value)}
      {...props}
    >
      <span className="flex-1">{children}</span>
      {showChevron && (
        <span className="ml-2 text-muted-foreground">
          {isOpen ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </span>
      )}
    </button>
  );
};

const AccordionContent = ({ 
  children, 
  className,
  ...props 
}) => {
  return (
    <div 
      className={cn(
        'overflow-hidden text-sm transition-all',
        'data-[state=open]:animate-accordion-down',
        'data-[state=closed]:animate-accordion-up',
        className
      )}
      {...props}
    >
      <div className="pb-4 pt-0">
        {children}
      </div>
    </div>
  );
};

const useAccordion = () => {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error('useAccordion must be used within an Accordion');
  }
  return context;
};

export { 
  Accordion, 
  AccordionItem, 
  AccordionTrigger, 
  AccordionContent, 
  useAccordion 
};
