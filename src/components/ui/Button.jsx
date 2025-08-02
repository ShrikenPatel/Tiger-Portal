import React from 'react';
import { cloneElement, isValidElement } from 'react';
import { Loader2 } from 'lucide-react';

export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  asChild = false,
  isLoading = false,
  loadingText = 'Loading...',
  leftIcon,
  rightIcon,
  ...props
}) {
  const variants = {
    primary: 'bg-primary-500 hover:bg-primary-600 text-white',
    secondary: 'bg-background-lighter hover:bg-background-dark text-text-light',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    success: 'bg-green-500 hover:bg-green-600 text-white',
    warning: 'bg-yellow-500 hover:bg-yellow-600 text-white',
    ghost: 'hover:bg-background-lighter text-text-light',
    link: 'text-primary-500 hover:underline bg-transparent hover:bg-transparent',
    outline: 'bg-transparent border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const baseStyles = 'inline-flex items-center justify-center rounded-md font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]';
  
  // Add disabled state styles when loading
  const disabledStyles = isLoading ? 'opacity-70 cursor-wait' : '';

  const buttonClasses = `${baseStyles} ${variants[variant] || variants.primary} ${sizes[size]} ${disabledStyles} ${className}`.trim();

  if (asChild) {
    // If asChild is true, clone the child and add our button styles
    return isValidElement(children) ? (
      cloneElement(children, {
        className: `${children.props.className || ''} ${buttonClasses}`.trim(),
        ...props
      })
    ) : (
      <span className={buttonClasses} {...props}>
        {children}
      </span>
    );
  }


  const renderContent = () => (
    <>
      {isLoading && (
        <Loader2 className={`animate-spin ${children ? 'mr-2' : ''} ${size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'}`} />
      )}
      {leftIcon && !isLoading && (
        <span className={`${children ? 'mr-2' : ''}`}>
          {leftIcon}
        </span>
      )}
      {isLoading && loadingText ? loadingText : children}
      {rightIcon && !isLoading && (
        <span className={`${children ? 'ml-2' : ''}`}>
          {rightIcon}
        </span>
      )}
    </>
  );

  return (
    <button
      {...props}
      className={buttonClasses}
      onClick={onClick}
      disabled={isLoading || props.disabled}
      aria-busy={isLoading}
    >
      {renderContent()}
    </button>
  );
};

export default Button;
