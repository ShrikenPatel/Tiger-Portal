import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { Dropdown, DropdownItem } from '../Dropdown';

describe('Dropdown Component', () => {
  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  const mockOnChange = vi.fn();

  const renderDropdown = (props = {}) => {
    return render(
      <Dropdown
        options={options}
        value={props.value || ''}
        onChange={mockOnChange}
        placeholder="Select an option"
        {...props}
      />
    );
  };

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('renders with placeholder when no value is selected', () => {
    renderDropdown();
    expect(screen.getByText('Select an option')).toBeInTheDocument();
  });

  it('shows selected option when value is provided', () => {
    renderDropdown({ value: 'option2' });
    expect(screen.getByText('Option 2')).toBeInTheDocument();
  });

  it('opens dropdown when clicked', () => {
    renderDropdown();
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    options.forEach(option => {
      expect(screen.getByText(option.label)).toBeInTheDocument();
    });
  });

  it('calls onChange when an option is selected', () => {
    renderDropdown();
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    const option = screen.getByText('Option 1');
    fireEvent.click(option);
    
    expect(mockOnChange).toHaveBeenCalledWith('option1');
  });

  it('closes dropdown after selecting an option', () => {
    renderDropdown();
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    const option = screen.getByText('Option 1');
    fireEvent.click(option);
    
    expect(screen.queryByText('Option 2')).not.toBeInTheDocument();
  });

  it('closes dropdown when clicking outside', () => {
    renderDropdown();
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    // Click outside the dropdown
    fireEvent.mouseDown(document.body);
    
    expect(screen.queryByText('Option 1')).not.toBeInTheDocument();
  });

  it('applies disabled state when disabled prop is true', () => {
    renderDropdown({ disabled: true });
    const button = screen.getByRole('button');
    
    expect(button).toBeDisabled();
    expect(button).toHaveClass('opacity-50');
    expect(button).toHaveClass('cursor-not-allowed');
  });

  it('applies custom className', () => {
    renderDropdown({ className: 'custom-class' });
    const dropdown = screen.getByRole('button').closest('.relative');
    
    expect(dropdown).toHaveClass('custom-class');
  });

  it('renders DropdownItem correctly', () => {
    render(
      <div role="menu">
        <DropdownItem onClick={mockOnChange}>
          Custom Item
        </DropdownItem>
      </div>
    );
    
    const item = screen.getByText('Custom Item');
    fireEvent.click(item);
    
    expect(item).toHaveClass('block w-full text-left px-4 py-2 text-sm');
    expect(mockOnChange).toHaveBeenCalledTimes(1);
  });
});
