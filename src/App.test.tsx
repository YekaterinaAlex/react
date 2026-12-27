import { render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { App } from './App';
import shopReducer from './store/shopSlice';
import { ThemeProvider } from './context/ThemeProvider';

describe('App', () => {
  it('renders the shop heading', () => {
    const testStore = configureStore({
      reducer: {
        shop: shopReducer,
      },
    });

    render(
      <Provider store={testStore}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </Provider>,
    );

    expect(screen.getByRole('heading', { name: /toy store/iu })).toBeInTheDocument();
  });
});
