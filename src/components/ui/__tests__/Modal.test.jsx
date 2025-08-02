import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { Modal, ModalFooter } from '../Modal';

describe('Modal Component', () => {
  const mockOnClose = vi.fn();
  
  const renderModal = (props = {}) => {
    return render(
      <Modal isOpen={true} onClose={mockOnClose} title="Test Modal" {...props}>
        <p>Modal content goes here</p>
        <ModalFooter>
          <button onClick={mockOnClose}>Close</button>
        </ModalFooter>
      </Modal>
    );
  };

  beforeEach(() => {
    mockOnClose.mockClear();
  });

  it('renders the modal when isOpen is true', () => {
    renderModal();
    
    expect(screen.getByText('Test Modal')).toBeInTheDocument();
    expect(screen.getByText('Modal content goes here')).toBeInTheDocument();
  });

  it('does not render when isOpen is false', () => {
    render(
      <Modal isOpen={false} onClose={mockOnClose} title="Test Modal">
        <p>Modal content goes here</p>
      </Modal>
    );
    
    expect(screen.queryByText('Test Modal')).not.toBeInTheDocument();
  });

  it('calls onClose when clicking the close button', () => {
    renderModal();
    
    const closeButton = screen.getByLabelText('Close modal');
    fireEvent.click(closeButton);
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when clicking outside the modal', () => {
    renderModal();
    
    const overlay = document.querySelector('.fixed.inset-0');
    fireEvent.mouseDown(overlay);
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when pressing Escape key', () => {
    renderModal();
    
    fireEvent.keyDown(document, { key: 'Escape' });
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('applies custom size classes', () => {
    render(<Modal isOpen={true} onClose={mockOnClose} title="Test Modal" size="lg">
      <p>Large modal</p>
    </Modal>);
    
    const modal = document.querySelector('.max-w-4xl');
    expect(modal).toBeInTheDocument();
  });

  it('renders ModalFooter with correct classes', () => {
    render(
      <Modal isOpen={true} onClose={mockOnClose} title="Test Modal">
        <p>Content</p>
        <ModalFooter>
          <button>Action</button>
        </ModalFooter>
      </Modal>
    );
    
    const footer = screen.getByRole('button', { name: 'Action' }).closest('div');
    expect(footer).toHaveClass('bg-gray-800');
    expect(footer).toHaveClass('border-t');
    expect(footer).toHaveClass('border-gray-700');
  });
});
