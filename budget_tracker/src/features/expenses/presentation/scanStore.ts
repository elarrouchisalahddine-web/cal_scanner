import { create } from 'zustand';

// Hands the picked photo from Home to the Scan screen (too big for route params).
interface ScanState {
  uri: string | null;
  base64: string | null;
  setPhoto: (uri: string, base64: string) => void;
  clear: () => void;
}

export const useScanStore = create<ScanState>((set) => ({
  uri: null,
  base64: null,
  setPhoto: (uri, base64) => set({ uri, base64 }),
  clear: () => set({ uri: null, base64: null }),
}));
