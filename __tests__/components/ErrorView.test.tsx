import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ErrorView from '@components/common/ErrorView/ErrorView';

describe('ErrorView Component', () => {
  it('renders default message, title and icon', () => {
    // test: ensures default UI appears when no props are passed
    const { getByText } = render(<ErrorView />);

    expect(getByText('Oops!')).toBeTruthy();
    expect(getByText('⚠️')).toBeTruthy();
    expect(getByText('Something went wrong. Please try again.')).toBeTruthy();
  });

  it('renders custom error message', () => {
    // test: verifies message override works
    const { getByText } = render(
      <ErrorView message="Network error occurred" />,
    );

    expect(getByText('Network error occurred')).toBeTruthy();
  });

  it('renders default testID when none provided', () => {
    // test: default container testID fallback
    const { getByTestId } = render(<ErrorView />);

    expect(getByTestId('error-view')).toBeTruthy();
  });

  it('uses custom testID when provided', () => {
    // test: ensures testID override works correctly
    const { getByTestId } = render(<ErrorView testID="custom-error" />);

    expect(getByTestId('custom-error')).toBeTruthy();
  });

  it('does NOT render retry button when onRetry is missing', () => {
    // test: ensures conditional UI behavior
    const { queryByText } = render(<ErrorView />);

    expect(queryByText('Try Again')).toBeNull();
  });

  it('renders retry button when onRetry is provided', () => {
    // test: button should appear only when retry handler exists
    const { getByText } = render(<ErrorView onRetry={jest.fn()} />);

    expect(getByText('Try Again')).toBeTruthy();
  });

  it('calls onRetry when retry button is pressed', () => {
    // test: verifies user interaction triggers callback
    const onRetryMock = jest.fn();

    const { getByText } = render(<ErrorView onRetry={onRetryMock} />);

    fireEvent.press(getByText('Try Again'));

    expect(onRetryMock).toHaveBeenCalledTimes(1);
  });

  it('renders full UI correctly with all props', () => {
    // test: full component integration sanity check
    const { getByText, getByTestId } = render(
      <ErrorView
        message="Server failed"
        onRetry={jest.fn()}
        testID="error-screen"
      />,
    );

    expect(getByTestId('error-screen')).toBeTruthy();
    expect(getByText('Oops!')).toBeTruthy();
    expect(getByText('Server failed')).toBeTruthy();
    expect(getByText('Try Again')).toBeTruthy();
  });
});
