import type { Metadata } from 'next';
import { SkinShopClient } from './SkinShopClient';

export const metadata: Metadata = {
  title: 'Skin Shop | Dermatologist-Recommended Skincare in Bloomfield Hills',
  description:
    'Browse SkinMedica and Revision Skincare products recommended by the dermatologists at Novice Group Dermatology. Order online through our brand partners or purchase in our Bloomfield Hills office.',
  alternates: {
    canonical: '/skin-shop',
  },
};

export default function SkinShopPage() {
  return <SkinShopClient />;
}
