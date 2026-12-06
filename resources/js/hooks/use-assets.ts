import { useSyncExternalStore } from 'react';
import { asset, getAssets, subscribeAssets } from '@/lib/assets';

/** asset() that re-renders the component when the assets are set after it mounted. */
export function useAssets(): typeof asset {
    useSyncExternalStore(subscribeAssets, getAssets);

    return asset;
}
