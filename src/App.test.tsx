import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Sayac Uygulamasi', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('baslangicta sifir gosterir', () => {
    render(<App />);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('0');
  });

  it('artirma dugmesi sayiyi artirir', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const incrementButton = screen.getByRole('button', { name: /Arttir/i });
    await user.click(incrementButton);
    
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('1');
  });

  it('azaltma dugmesi sayiyi azaltir', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const decrementButton = screen.getByRole('button', { name: /Azalt/i });
    await user.click(decrementButton);
    
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('-1');
  });

  it('sifirlama dugmesi sayiyi sifira getirir', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Once artiralim
    const incrementButton = screen.getByRole('button', { name: /Arttir/i });
    await user.click(incrementButton);
    await user.click(incrementButton);
    
    const h1Before = screen.getByRole('heading', { level: 1 });
    expect(h1Before).toHaveTextContent('2');
    
    // Simdi sifirlayalim
    const resetButton = screen.getByRole('button', { name: /Sifirla/i });
    await user.click(resetButton);
    
    const h1After = screen.getByRole('heading', { level: 1 });
    expect(h1After).toHaveTextContent('0');
  });

  it('gecmis listesine islem ekler', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const incrementButton = screen.getByRole('button', { name: /Arttir/i });
    await user.click(incrementButton);
    
    expect(screen.getByText('Arttirildi (+1)')).toBeDefined();
  });

  it('en fazla 10 gecmis kaydi gosterir', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const incrementButton = screen.getByRole('button', { name: /Arttir/i });
    for (let i = 0; i < 15; i++) {
      await user.click(incrementButton);
    }
    
    const historyItems = screen.getAllByText('Arttirildi (+1)');
    expect(historyItems.length).toBeLessThanOrEqual(10);
  });
});
