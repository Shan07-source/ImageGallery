import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import EmptyState from '@components/common/EmptyState/EmptyState';

describe('EmptyState Component', () => {
  it('renders default title, message, and icon', () => {
    // test: ensures default props are displayed when nothing is passed
    const { getByText } = render(<EmptyState />);

    expect(getByText('Nothing here yet')).toBeTruthy();
    expect(
      getByText('Pull down to refresh and check for new content.'),
    ).toBeTruthy();
    expect(getByText('📭')).toBeTruthy();
  });

  it('renders custom title, message, and icon', () => {
    // test: verifies custom props override defaults
    const { getByText } = render(
      <EmptyState
        title="No posts"
        message="Start following people"
        icon="🚀"
      />,
    );

    expect(getByText('No posts')).toBeTruthy();
    expect(getByText('Start following people')).toBeTruthy();
    expect(getByText('🚀')).toBeTruthy();
  });

  it('renders container with default testID', () => {
    // test: default testID fallback works
    const { getByTestId } = render(<EmptyState />);

    expect(getByTestId('empty-state-container')).toBeTruthy();
  });

  it('uses custom testID when provided', () => {
    // test: ensures testID override works
    const { getByTestId } = render(<EmptyState testID="custom-empty" />);

    expect(getByTestId('custom-empty')).toBeTruthy();
  });

  it('renders action button when onAction is provided', () => {
    // test: button should appear only when action exists
    const { getByText } = render(
      <EmptyState onAction={jest.fn()} actionLabel="Reload" />,
    );

    expect(getByText('Reload')).toBeTruthy();
  });

  it('does NOT render action button when onAction is missing', () => {
    // test: ensures optional UI is truly conditional
    const { queryByText } = render(<EmptyState />);

    expect(queryByText('Refresh')).toBeNull();
  });

  it('calls onAction when button is pressed', () => {
    // test: verifies user interaction works
    const onActionMock = jest.fn();

    const { getByText } = render(
      <EmptyState onAction={onActionMock} actionLabel="Retry" />,
    );

    fireEvent.press(getByText('Retry'));

    expect(onActionMock).toHaveBeenCalledTimes(1);
  });

  it('renders correct default action label', () => {
    // test: default button label when no prop passed
    const { getByText } = render(<EmptyState onAction={jest.fn()} />);

    expect(getByText('Refresh')).toBeTruthy();
  });

  it('renders all main UI elements together', () => {
    // test: full component render sanity check
    const { getByText } = render(
      <EmptyState
        title="Empty"
        message="No data found"
        icon="📦"
        onAction={jest.fn()}
        actionLabel="Try again"
      />,
    );

    expect(getByText('Empty')).toBeTruthy();
    expect(getByText('No data found')).toBeTruthy();
    expect(getByText('📦')).toBeTruthy();
    expect(getByText('Try again')).toBeTruthy();
  });
});
