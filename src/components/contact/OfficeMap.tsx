'use client';

import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { site } from '@/lib/site';

// Google receives nothing from this page until the visitor asks for the map.
export function OfficeMap() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="mt-6 relative aspect-[4/3] rounded-2xl overflow-hidden bg-sand-light border border-sand">
      {visible ? (
        <iframe
          src={site.mapsEmbed}
          className="w-full h-full border-0"
          title="Map to Novice Group Dermatology"
          referrerPolicy="no-referrer"
        />
      ) : (
        <button
          type="button"
          onClick={() => setVisible(true)}
          className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-charcoal hover:bg-sand transition-colors"
        >
          <MapPin size={26} className="text-sage-deep" aria-hidden />
          <span className="font-display text-xl">Show the map</span>
          <span className="text-sm text-warm-gray">Loads from Google Maps</span>
        </button>
      )}
    </div>
  );
}
