import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/dynamic', () => ({
  default: () => function AssistantChatStub() {
    return <div data-testid="assistant-chat-stub">Asistente cargado</div>;
  },
}));

import HomePage from '@/app/page';

describe('HomePage', () => {
  it('renderiza las secciones clave de SEO local, confianza y contacto', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading', { level: 2, name: /Información clara para decidir más rápido/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Servicios automotrices en Cerro Navia/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /¿Por qué elegir Servicio automotriz AlbertCar\?/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Preguntas frecuentes/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Listos para atenderte en Cerro Navia/i })).toBeInTheDocument();

    expect(screen.getByTestId('assistant-chat-stub')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver reseñas' })).toHaveAttribute(
      'href',
      expect.stringContaining('google.com/maps/search'),
    );
    expect(screen.getByRole('link', { name: 'Contáctanos por WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/56996137720',
    );
  });
});
