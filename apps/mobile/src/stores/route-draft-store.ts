import { create } from 'zustand';

type DraftState = {
  objectives: string;
  instructions: string;
  withoutSources: boolean;
  setDraft: (draft: Partial<Omit<DraftState, 'setDraft' | 'reset'>>) => void;
  reset: () => void;
};

export const useRouteDraftStore = create<DraftState>((set) => ({
  objectives: '',
  instructions: '',
  withoutSources: true,
  setDraft: (draft) => set(draft),
  reset: () => set({ objectives: '', instructions: '', withoutSources: true })
}));
