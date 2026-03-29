import { afterEach, describe, expect, it, vi } from 'vitest';

const originalEnv = { ...process.env };

describe('env', () => {
  afterEach(() => {
    process.env = { ...originalEnv };
    vi.resetModules();
  });

  it('usa valores por defecto cuando no existen variables públicas', async () => {
    delete process.env.NEXT_PUBLIC_BUSINESS_NAME;
    delete process.env.NEXT_PUBLIC_BUSINESS_CITY;
    delete process.env.NEXT_PUBLIC_SITE_URL;

    const { publicBusinessConfig, hasAzureConfig, hasCosmosConfig } = await import('@/lib/env');

    expect(publicBusinessConfig.name).toBe('Servicio automotriz AlbertCar');
    expect(publicBusinessConfig.city).toBe('Cerro Navia');
    expect(publicBusinessConfig.siteUrl).toBe('https://example.com');
    expect(hasAzureConfig()).toBe(false);
    expect(hasCosmosConfig()).toBe(false);
  });

  it('respeta overrides desde variables de entorno', async () => {
    process.env.NEXT_PUBLIC_BUSINESS_NAME = 'AlbertCar Premium';
    process.env.NEXT_PUBLIC_BUSINESS_CITY = 'Lo Prado';
    process.env.NEXT_PUBLIC_OPEN_UNTIL = '22:30';
    process.env.AZURE_OPENAI_ENDPOINT = 'https://azure.example.com';
    process.env.AZURE_OPENAI_KEY = 'secret';
    process.env.AZURE_OPENAI_DEPLOYMENT = 'gpt';
    process.env.AZURE_OPENAI_API_VERSION = '2024-10-21';
    process.env.COSMOS_ENDPOINT = 'https://cosmos.example.com';
    process.env.COSMOS_KEY = 'cosmos-key';
    process.env.COSMOS_DATABASE = 'db';
    process.env.COSMOS_CONTAINER = 'container';

    const { publicBusinessConfig, hasAzureConfig, hasCosmosConfig } = await import('@/lib/env');

    expect(publicBusinessConfig.name).toBe('AlbertCar Premium');
    expect(publicBusinessConfig.city).toBe('Lo Prado');
    expect(publicBusinessConfig.openUntil).toBe('22:30');
    expect(hasAzureConfig()).toBe(true);
    expect(hasCosmosConfig()).toBe(true);
  });
});
