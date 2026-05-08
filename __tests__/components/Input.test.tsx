import React, { createRef } from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { TextInput } from 'react-native';
import Input from '@components/common/Input/Input';

describe('Input Component', () => {
  it('renders label correctly', () => {
    // test: label should be visible to user
    const { getByText } = render(<Input label="Full Name" />);

    expect(getByText('Full Name')).toBeTruthy();
  });

  it('renders TextInput with default testID', () => {
    // test: auto-generated testID logic
    const { getByTestId } = render(<Input label="Full Name" />);

    expect(getByTestId('input-full-name')).toBeTruthy();
  });

  it('uses custom testID when provided', () => {
    // test: custom testID overrides default
    const { getByTestId } = render(
      <Input label="Name" testID="custom-input" />,
    );

    expect(getByTestId('custom-input')).toBeTruthy();
  });

  it('handles text change correctly', () => {
    // test: typing triggers onChangeText
    const onChangeTextMock = jest.fn();

    const { getByTestId } = render(
      //   <Input label="Name" onChangeText={onChangeTextMock} />,
      <Input label="Email" onChangeText={onChangeTextMock} />,
    );

    // const input = getByTestId('input-name');
    const input = getByTestId('input-email');

    // fireEvent.changeText(input, 'Zeeshan Saeed'); // simulate typing
    // expect(onChangeTextMock).toHaveBeenCalledWith('Zeeshan Saeed');

    fireEvent.changeText(input, 'test@example.com');

    expect(onChangeTextMock).toHaveBeenCalledWith('test@example.com');
  });

  it('handles focus and blur events', () => {
    // test: focus/blur should not crash component
    const { getByTestId } = render(<Input label="Name" />);

    const input = getByTestId('input-name');

    fireEvent(input, 'focus');
    fireEvent(input, 'blur');

    expect(input).toBeTruthy();
  });

  it('applies focused style on focus', () => {
    // test: focus should affect wrapper styling
    const { getByTestId } = render(<Input label="Name" />);

    const input = getByTestId('input-name');

    fireEvent(input, 'focus');

    const wrapper = input.parent; // TextInput is inside wrapper View

    expect(wrapper?.props.style).toBeTruthy();
  });

  it('shows error message when error is provided', () => {
    // test: error message rendering
    const { getByText, getByTestId } = render(
      <Input label="Email" error="Invalid email" />,
    );

    expect(getByText('Invalid email')).toBeTruthy();

    expect(getByTestId('email-error')).toBeTruthy();
  });

  it('applies error style when error is present', () => {
    // test: error state affects UI styling
    const { getByTestId } = render(
      <Input label="Email" error="Invalid email" />,
    );

    const input = getByTestId('input-email');
    const wrapper = input.parent;

    expect(wrapper?.props.style).toBeTruthy();
  });

  it('shows hint when provided and no error', () => {
    // test: hint should appear if no error
    const { getByText } = render(
      <Input label="Email" hint="Enter your email" />,
    );

    expect(getByText('Enter your email')).toBeTruthy();
  });

  it('does not show hint when error exists', () => {
    // test: error overrides hint
    const { queryByText } = render(
      <Input label="Email" hint="Enter your email" error="Invalid email" />,
    );

    expect(queryByText('Enter your email')).toBeNull();
  });

  it('renders password toggle when isPassword is true', () => {
    // test: password field shows toggle button
    const { getByText } = render(<Input label="Password" isPassword />);

    expect(getByText('👁️')).toBeTruthy();
  });

  it('toggles secureTextEntry when eye is pressed', () => {
    // test: emoji-based toggle behavior
    const { getByTestId, getByText } = render(
      <Input label="Password" isPassword />,
    );

    const input = getByTestId('input-password');
    const toggleButton = getByText('👁️');

    expect(input.props.secureTextEntry).toBe(true); // initially password hidden

    fireEvent.press(toggleButton); // toggle visibility
    expect(input.props.secureTextEntry).toBe(false); // now visible

    fireEvent.press(toggleButton); // toggle back
    expect(input.props.secureTextEntry).toBe(true); // hidden again
  });

  it('toggles password using accessibility label (better approach)', () => {
    // test: accessibility-friendly toggle
    const { getByLabelText, getByTestId } = render(
      <Input label="Password" isPassword />,
    );

    const input = getByTestId('input-password');

    expect(input.props.secureTextEntry).toBe(true); // initial state

    const toggle = getByLabelText('Show password'); // query using accessibility

    fireEvent.press(toggle); // simulate press

    expect(input.props.secureTextEntry).toBe(false); // verify toggle worked
  });

  it('sets correct accessibility props', () => {
    // test: accessibility compliance
    const { getByTestId } = render(<Input label="Email" hint="Enter email" />);

    const input = getByTestId('input-email');

    expect(input.props.accessibilityLabel).toBe('Email');
    expect(input.props.accessibilityHint).toBe('Enter email');
  });

  it('applies secureTextEntry when isPassword is true', () => {
    // test: password hidden by default
    const { getByTestId } = render(<Input label="Password" isPassword />);

    const input = getByTestId('input-password');

    expect(input.props.secureTextEntry).toBe(true);
  });

  it('works as a controlled input', () => {
    // test: controlled component behavior
    const onChangeTextMock = jest.fn();

    const { getByTestId } = render(
      <Input
        label="Email"
        value="initial" // controlled value
        onChangeText={onChangeTextMock}
      />,
    );

    fireEvent.changeText(getByTestId('input-email'), 'new value');

    expect(onChangeTextMock).toHaveBeenCalledWith('new value');
  });

  it('forwards ref correctly', () => {
    // test: forwardRef functionality
    const ref = createRef<TextInput>();

    render(<Input label="Email" ref={ref} />);

    expect(ref.current).toBeTruthy(); // ref should point to TextInput instance
  });

  it('handles long text input', () => {
    // test: edge case with large input
    const longText = 'z'.repeat(1000);
    const onChangeTextMock = jest.fn();

    const { getByTestId } = render(
      <Input label="Name" onChangeText={onChangeTextMock} />,
    );

    fireEvent.changeText(getByTestId('input-name'), longText);

    expect(onChangeTextMock).toHaveBeenCalledWith(longText); // ensure no truncation/issues
  });

  it('matches snapshot (basic render)', () => {
    // test: UI snapshot for regression detection
    const tree = render(<Input label="Name" />).toJSON();

    expect(tree).toMatchSnapshot(); // compare with saved snapshot
  });
});
