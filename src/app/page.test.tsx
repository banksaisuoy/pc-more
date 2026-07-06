import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeAll } from 'vitest';
import Home from './page';

// Mock matchMedia for framer-motion/animations if needed
beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(), // Deprecated
      removeListener: vi.fn(), // Deprecated
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

describe('Home Page', () => {
  it('renders the hero section correctly', () => {
    render(<Home />);

    // Check main heading
    expect(screen.getByRole('heading', { name: /build the ultimate rig/i })).toBeInTheDocument();

    // Check explore components button
    const exploreButton = screen.getByRole('link', { name: /explore components/i });
    expect(exploreButton).toBeInTheDocument();
    expect(exploreButton).toHaveAttribute('href', '#components');
  });

  it('handles add to cart functionality', async () => {
    render(<Home />);
    const user = userEvent.setup();

    // Initially, cart badge should not be visible (count is 0)
    // We expect the button to exist, but the badge not to be rendered.
    const cartButton = screen.getByRole('button', { name: /shopping cart/i });
    expect(cartButton).toBeInTheDocument();
    expect(screen.queryByText('1')).not.toBeInTheDocument();

    // Find all "Add to Cart" buttons
    const addToCartButtons = screen.getAllByRole('button', { name: /add to cart/i });
    expect(addToCartButtons.length).toBeGreaterThan(0);

    // Click the first "Add to Cart" button
    await user.click(addToCartButtons[0]);

    // Cart badge should now show '1'
    expect(screen.getByText('1')).toBeInTheDocument();

    // Click again
    await user.click(addToCartButtons[1]);
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('toggles mobile menu', async () => {
    render(<Home />);
    const user = userEvent.setup();

    // Check that open menu button is present
    const toggleButton = screen.getByRole('button', { name: /open menu/i });
    expect(toggleButton).toBeInTheDocument();

    // Mobile nav content shouldn't be fully visible initially based on logic, but since it conditionally renders,
    // let's check for a mobile nav link that only appears when open.
    // The desktop nav also has "Components", but mobile nav has a specific set. We can check by clicking the toggle.

    await user.click(toggleButton);

    // Button label should change to "Close menu"
    expect(screen.getByRole('button', { name: /close menu/i })).toBeInTheDocument();

    // Click again to close
    await user.click(screen.getByRole('button', { name: /close menu/i }));

    // Label should change back
    expect(screen.getByRole('button', { name: /open menu/i })).toBeInTheDocument();
  });
});
