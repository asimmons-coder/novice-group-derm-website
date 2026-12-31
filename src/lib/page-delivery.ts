import { headers } from 'next/headers';
import { deliveryMode, deliveryModeFor, type DeliveryMode } from './appointment-delivery';

// Reading the address makes a page render on each request. Only test mode needs
// it, so production pages stay prebuilt.
export async function pageDeliveryMode(): Promise<DeliveryMode> {
  return deliveryMode() === 'mock' ? deliveryModeFor(await headers()) : deliveryMode();
}
