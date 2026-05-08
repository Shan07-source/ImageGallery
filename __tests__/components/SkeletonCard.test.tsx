import React from 'react';
import { render } from '@testing-library/react-native';
import SkeletonCard from '@components/common/SkeletonCard/SkeletonCard';

describe('SkeletonCard Component', () => {
  it('renders with default testID', () => {
    // test: ensures component renders correctly with default identifier
    const { getByTestId } = render(<SkeletonCard />);

    expect(getByTestId('skeleton-card')).toBeTruthy();
  });

  it('uses custom testID when provided', () => {
    // test: verifies testID override works properly
    const { getByTestId } = render(<SkeletonCard testID="custom-skeleton" />);

    expect(getByTestId('custom-skeleton')).toBeTruthy();
  });

  it('renders all skeleton layout elements', () => {
    // test: ensures UI structure is complete
    const { getByTestId, UNSAFE_getAllByType } = render(
      <SkeletonCard testID="card" />,
    );

    expect(getByTestId('card')).toBeTruthy();

    const views = UNSAFE_getAllByType(require('react-native').View);

    // ensures skeleton has multiple placeholder elements (image + lines)
    expect(views.length).toBeGreaterThan(1);
  });

  it('renders animated container', () => {
    // test: verifies Animated.View exists (not plain View)
    const { UNSAFE_getByType } = render(<SkeletonCard />);

    const AnimatedView = require('react-native').Animated.View;

    expect(UNSAFE_getByType(AnimatedView)).toBeTruthy();
  });

  it('applies opacity style to animated container', () => {
    // test: checks animated style is attached (not animation logic)
    const { UNSAFE_getByType } = render(<SkeletonCard />);

    const AnimatedView = require('react-native').Animated.View;

    const container = UNSAFE_getByType(AnimatedView);

    expect(container.props.style).toBeTruthy();
  });
});
