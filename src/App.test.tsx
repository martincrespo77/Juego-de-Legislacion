import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';
import { STORAGE_KEY, createInitialProfile, saveProfile } from './engine';

describe('App (integración con el motor)', () => {
  it('muestra que el motor está inicializado con el perfil inicial', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /Ingeniero Legal/ })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Motor de juego inicializado');
    expect(screen.getByTestId('rank-title')).toHaveTextContent('Cadete de Ingeniería');
    expect(screen.getByTestId('unit-count')).toHaveTextContent('8');
  });

  it('carga el perfil persistido en localStorage', () => {
    saveProfile({ ...createInitialProfile(), xp: 3200 });
    render(<App />);
    expect(screen.getByTestId('xp')).toHaveTextContent('3200');
    expect(screen.getByTestId('rank-title')).toHaveTextContent('Director de Licitaciones');
  });

  it('se recupera de un perfil corrupto sin romper el render', () => {
    localStorage.setItem(STORAGE_KEY, '{corrupto');
    render(<App />);
    expect(screen.getByTestId('xp')).toHaveTextContent('0');
  });
});
