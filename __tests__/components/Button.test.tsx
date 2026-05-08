import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Button from '@components/common/Button/Button';

describe('Button Component', () => {
  it('renders label correctly', () => {
    // test: does the button show the correct text?
    const { getByText } = render(
      <Button label="Click Me" onPress={jest.fn()} />,
    );

    expect(getByText('Click Me')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    // test: does button respond to user tap?
    const onPressMock = jest.fn();

    const { getByText } = render(
      <Button label="Press Me" onPress={onPressMock} />,
    );

    fireEvent.press(getByText('Press Me'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    // test: disabled button should not respond
    const onPressMock = jest.fn();

    const { getByTestId } = render(
      <Button label="Disabled" onPress={onPressMock} isDisabled testID="btn" />,
    );

    fireEvent.press(getByTestId('btn'));
    expect(onPressMock).not.toHaveBeenCalled();
  });

  it('shows loader when isLoading is true', () => {
    // test: loader replaces text during loading
    const { queryByText, getByTestId } = render(
      <Button label="Loading" onPress={jest.fn()} isLoading />,
    );

    expect(queryByText('Loading')).toBeNull();
    expect(getByTestId('loader')).toBeTruthy();
  });

  it('uses correct loader color for primary variant', () => {
    // test: loader styling based on variant
    const { getByTestId } = render(
      <Button
        label="Loading"
        onPress={jest.fn()}
        isLoading
        variant="primary"
      />,
    );

    const loader = getByTestId('loader');
    expect(loader.props.color).toBeDefined();
  });

  it('disables button when loading', () => {
    // test: loading state should disable interaction
    const { getByTestId } = render(
      <Button label="Loading" onPress={jest.fn()} isLoading testID="btn" />,
    );

    const button = getByTestId('btn');
    expect(button.props.accessibilityState.disabled).toBe(true);
  });

  it('does not trigger onPress when loading', () => {
    // test: loading button should not be clickable
    const onPressMock = jest.fn();

    const { getByTestId } = render(
      <Button label="Loading" onPress={onPressMock} isLoading testID="btn" />,
    );

    fireEvent.press(getByTestId('btn'));
    expect(onPressMock).not.toHaveBeenCalled();
  });

  it('applies accessibility props correctly', () => {
    // test: accessibility compliance
    const { getByTestId } = render(
      <Button label="Accessible" onPress={jest.fn()} isLoading testID="btn" />,
    );

    const button = getByTestId('btn');

    expect(button.props.accessibilityRole).toBe('button'); // correct role for screen readers
    expect(button.props.accessibilityLabel).toBe('Accessible'); // label announced to users
    expect(button.props.accessibilityState).toEqual({
      disabled: true, // reflects loading state
      busy: true, // indicates loading activity
    });
  });

  it('renders custom styles', () => {
    // test: custom container styles are applied
    const customStyle = { backgroundColor: 'red' };

    const { getByTestId } = render(
      <Button
        label="Styled"
        onPress={jest.fn()}
        style={customStyle} // pass custom style
        testID="btn"
      />,
    );

    const button = getByTestId('btn');

    expect(button.props.style).toMatchObject(customStyle);
  });

  it('renders text with custom textStyle', () => {
    // test: custom text styles are applied
    const customTextStyle = { color: 'blue' };

    const { getByText } = render(
      <Button
        label="Styled Text"
        onPress={jest.fn()}
        textStyle={customTextStyle}
      />,
    );

    const text = getByText('Styled Text');

    expect(text.props.style).toEqual(
      expect.arrayContaining([expect.objectContaining(customTextStyle)]),
    );
  });
});
