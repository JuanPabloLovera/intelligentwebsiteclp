import { describe, expect, it } from 'vitest';

import RootLayout, { metadata, viewport } from '@/app/layout';

describe('app/layout', () => {
  it('expone metadata local orientada a Cerro Navia', () => {
    expect(metadata.title).toBe('Servicio automotriz AlbertCar | Taller mecánico en Cerro Navia');
    expect(metadata.description).toContain('Diagnóstico automotriz con IA');
    expect(metadata.keywords).toContain('taller mecánico en Cerro Navia');
    expect(metadata.openGraph?.locale).toBe('es_CL');
    expect(metadata.twitter?.card).toBe('summary_large_image');
  });

  it('define viewport correcto para móvil', () => {
    expect(viewport).toEqual({
      width: 'device-width',
      initialScale: 1,
      themeColor: '#111827',
    });
  });

  it('usa html en español de Chile', () => {
    const element = RootLayout({ children: 'contenido' });

    expect(element.props.lang).toBe('es-CL');
    expect(element.props.children.type).toBe('body');
    expect(element.props.children.props.children).toBe('contenido');
  });
});
