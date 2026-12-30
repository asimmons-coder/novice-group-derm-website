import { pageMetadata } from '@/lib/seo';
import { SkinShopClient } from './SkinShopClient';

export const metadata = pageMetadata({
  title: 'Skin Shop: SkinMedica and Revision Skincare',
  description:
    'Browse the SkinMedica and Revision Skincare products chosen by Novice Group Dermatology. Order through our partner stores or at our Bloomfield Hills office.',
  path: '/skin-shop',
});

export default function SkinShopPage() {
  return <SkinShopClient />;
}
