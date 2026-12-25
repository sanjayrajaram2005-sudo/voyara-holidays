import { INDIA_PACKAGES } from './packages-india';
import { WORLD_PACKAGES } from './packages-world';
import type { TravelPackage } from './types';

export * from './types';
export * from './destinations';

export const PACKAGES: TravelPackage[] = [
  INDIA_PACKAGES[0],
  WORLD_PACKAGES[0],
  WORLD_PACKAGES[1],
  INDIA_PACKAGES[1],
  INDIA_PACKAGES[2],
  WORLD_PACKAGES[2],
  WORLD_PACKAGES[3],
  WORLD_PACKAGES[4],
  INDIA_PACKAGES[3],
  INDIA_PACKAGES[4],
  INDIA_PACKAGES[5],
  WORLD_PACKAGES[5],
];

export const getPackage = (slug: string): TravelPackage | undefined =>
  PACKAGES.find((pkg) => pkg.slug === slug);

export const getPackageById = (id: string): TravelPackage | undefined =>
  PACKAGES.find((pkg) => pkg.id === id);
