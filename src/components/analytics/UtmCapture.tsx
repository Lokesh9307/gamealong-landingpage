'use client';

import { useEffect } from 'react';
import { captureUtmFromCurrentUrl } from '../../lib/utm';

/** Preserves campaign UTM tags (`reddit`, `instagram`, `youtube`, `whatsapp`, `ref`) in sessionStorage without cookies or external trackers. */
export function UtmCapture() {
  useEffect(() => {
    captureUtmFromCurrentUrl();
  }, []);

  return null;
}
