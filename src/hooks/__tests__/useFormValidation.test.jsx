import { renderHook, act } from '@testing-library/react';
import { vi } from 'vitest';
import { useFormValidation } from '../useFormValidation';

describe('useFormValidation', () => {
  const initialValues = {
    username: '',
    email: '',
    rememberMe: false,
  };

  const validate = (values) => {
    const errors = {};
    if (!values.username) {
      errors.username = 'Username is required';
    }
    if (!values.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      errors.email = 'Email is invalid';
    }
    return errors;
  };

  it('should initialize with initial values', () => {
    const { result } = renderHook(() =>
      useFormValidation(initialValues, validate)
    );

    expect(result.current.values).toEqual(initialValues);
    expect(result.current.errors).toEqual({});
    expect(result.current.isSubmitting).toBe(false);
  });

  it('should update values on handleChange', () => {
    const { result } = renderHook(() =>
      useFormValidation(initialValues, validate)
    );

    act(() => {
      result.current.handleChange({
        target: { name: 'username', value: 'testuser' },
      });
    });

    expect(result.current.values.username).toBe('testuser');
  });

  it('should validate on handleChange when validate function is provided', () => {
    const { result } = renderHook(() =>
      useFormValidation(initialValues, validate)
    );

    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'invalid-email' },
      });
    });

    expect(result.current.errors.email).toBe('Email is invalid');
  });

  it('should handle checkbox inputs', () => {
    const { result } = renderHook(() =>
      useFormValidation(initialValues, validate)
    );

    act(() => {
      result.current.handleChange({
        target: { name: 'rememberMe', type: 'checkbox', checked: true },
      });
    });

    expect(result.current.values.rememberMe).toBe(true);
  });

  it('should set touched state on handleBlur', () => {
    const { result } = renderHook(() =>
      useFormValidation(initialValues, validate)
    );

    act(() => {
      result.current.handleBlur({
        target: { name: 'username' },
      });
    });

    expect(result.current.touched.username).toBe(true);
  });

  it('should validate on submit and call callback if no errors', () => {
    const mockSubmit = vi.fn();
    const { result } = renderHook(() =>
      useFormValidation(
        { username: 'test', email: 'test@example.com' },
        validate
      )
    );

    act(() => {
      const submitHandler = result.current.handleSubmit(mockSubmit);
      submitHandler({ preventDefault: vi.fn() });
    });

    expect(mockSubmit).toHaveBeenCalledWith({
      username: 'test',
      email: 'test@example.com',
    });
  });

  it('should not call callback if validation fails on submit', () => {
    const mockSubmit = vi.fn();
    const { result } = renderHook(() =>
      useFormValidation(initialValues, validate)
    );

    act(() => {
      const submitHandler = result.current.handleSubmit(mockSubmit);
      submitHandler({ preventDefault: vi.fn() });
    });

    expect(mockSubmit).not.toHaveBeenCalled();
    expect(result.current.errors.username).toBe('Username is required');
    expect(result.current.errors.email).toBe('Email is required');
  });

  it('should mark all fields as touched on submit with errors', () => {
    const mockSubmit = vi.fn();
    const { result } = renderHook(() =>
      useFormValidation(initialValues, validate)
    );

    act(() => {
      const submitHandler = result.current.handleSubmit(mockSubmit);
      submitHandler({ preventDefault: vi.fn() });
    });

    expect(result.current.touched.username).toBe(true);
    expect(result.current.touched.email).toBe(true);
    expect(result.current.touched.rememberMe).toBe(true);
  });

  it('should reset form to initial values', () => {
    const { result } = renderHook(() =>
      useFormValidation(initialValues, validate)
    );

    // Change some values
    act(() => {
      result.current.handleChange({
        target: { name: 'username', value: 'testuser' },
      });
      result.current.handleChange({
        target: { name: 'email', value: 'test@example.com' },
      });
    });

    // Reset form
    act(() => {
      result.current.resetForm();
    });

    expect(result.current.values).toEqual(initialValues);
    expect(result.current.errors).toEqual({});
    expect(result.current.touched).toEqual({});
  });

  it('should set field value using setFieldValue', () => {
    const { result } = renderHook(() =>
      useFormValidation(initialValues, validate)
    );

    act(() => {
      result.current.setFieldValue('username', 'newuser');
    });

    expect(result.current.values.username).toBe('newuser');
  });
});
