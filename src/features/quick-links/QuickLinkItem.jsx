import { Link2, ExternalLink, Pencil, Trash2, Users, User } from 'lucide-react';

import { Button } from "../../components/ui/Button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../components/ui/tooltip";

export const QuickLinkItem = ({ link, onEdit, onDelete, canEdit = false }) => {
  const handleClick = (e) => {
    // Prevent navigation if clicking on action buttons
    if (e.target.closest('button, a[href^="#"]')) {
      e.stopPropagation();
    }
  };

  return (
    <div 
      className="group relative p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
      onClick={handleClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <Link2 className="h-4 w-4 text-gray-400 flex-shrink-0" />
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 dark:text-blue-400 hover:underline truncate"
              title={link.name}
            >
              {link.name}
            </a>
            <ExternalLink className="h-3 w-3 text-gray-400 flex-shrink-0" />
          </div>
          
          <div className="mt-1 flex items-center text-sm text-gray-500 dark:text-gray-400 space-x-2">
            <span className="truncate" title={link.url || 'No URL provided'}>
              {(() => {
                try {
                  return link.url ? new URL(link.url).hostname : 'Invalid URL';
                } catch (e) {
                  console.error('Invalid URL:', link.url, e);
                  return link.url || 'Invalid URL';
                }
              })()}
            </span>
            
            {link.is_shared ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="inline-flex items-center">
                    <Users className="h-3.5 w-3.5 mr-1" />
                    Shared
                  </span>
                </TooltipTrigger>
                <TooltipContent>Visible to all users</TooltipContent>
              </Tooltip>
            ) : canEdit ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="inline-flex items-center">
                    <User className="h-3.5 w-3.5 mr-1" />
                    Private
                  </span>
                </TooltipTrigger>
                <TooltipContent>Only visible to you</TooltipContent>
              </Tooltip>
            ) : null}
          </div>
        </div>
        
        {/* Edit and Delete buttons - only show if canEdit is true */}
        {canEdit && (onEdit || onDelete) && (
          <div className="absolute top-3 right-3 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {onEdit && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(link);
                }}
              >
                <Pencil className="h-3.5 w-3.5" />
                <span className="sr-only">Edit</span>
              </Button>
            )}
            {onDelete && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400"
                onClick={(e) => {
                  e.stopPropagation();
                  if (window.confirm('Are you sure you want to delete this link?')) {
                    onDelete(link.id);
                  }
                }}
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="sr-only">Delete</span>
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
