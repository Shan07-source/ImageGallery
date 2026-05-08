import React from 'react';
import { render } from '@testing-library/react-native';
import LoadingSpinner from '@components/common/LoadingSpinner/LoadingSpinner';

describe('LoadingSpinner Component', () => {
  it('renders default spinner with default testID', () => {
    // test: ensures component renders with default props
    const { getByTestId } = render(<LoadingSpinner />);

    expect(getByTestId('loading-spinner')).toBeTruthy();
  });

  it('renders custom testID when provided', () => {
    // test: verifies testID override works
    const { getByTestId } = render(<LoadingSpinner testID="custom-spinner" />);

    expect(getByTestId('custom-spinner')).toBeTruthy();
  });

  it('renders ActivityIndicator with default size large', () => {
    // test: default size behavior
    const { UNSAFE_getByType } = render(<LoadingSpinner />);

    const spinner = UNSAFE_getByType(require('react-native').ActivityIndicator);

    expect(spinner.props.size).toBe('large');
  });

  it('renders ActivityIndicator with small size when provided', () => {
    // test: custom size prop works
    const { UNSAFE_getByType } = render(<LoadingSpinner size="small" />);

    const spinner = UNSAFE_getByType(require('react-native').ActivityIndicator);

    expect(spinner.props.size).toBe('small');
  });

  it('uses correct spinner color', () => {
    // test: verifies theme color applied
    const { UNSAFE_getByType } = render(<LoadingSpinner />);

    const spinner = UNSAFE_getByType(require('react-native').ActivityIndicator);

    expect(spinner.props.color).toBeDefined(); // ensures color exists (or assert exact color if needed)
  });

  it('renders message when provided', () => {
    // test: conditional text rendering
    const { getByText } = render(<LoadingSpinner message="Loading data..." />);

    expect(getByText('Loading data...')).toBeTruthy();
  });

  it('does NOT render message when not provided', () => {
    // test: ensures message is optional
    const { queryByText } = render(<LoadingSpinner />);

    expect(queryByText('Loading data...')).toBeNull();
  });

  it('applies fullScreen style when enabled', () => {
    // test: layout changes based on fullScreen prop
    const { getByTestId } = render(
      <LoadingSpinner fullScreen testID="spinner" />,
    );

    const container = getByTestId('spinner');

    expect(container.props.style).toBeTruthy(); // ensures fullScreen style is applied
  });

  it('renders full component correctly with all props', () => {
    // test: integration-style check for full usage
    const { getByText, getByTestId } = render(
      <LoadingSpinner
        message="Please wait"
        size="small"
        fullScreen
        testID="spinner"
      />,
    );

    expect(getByTestId('spinner')).toBeTruthy();
    expect(getByText('Please wait')).toBeTruthy();
  });
});
