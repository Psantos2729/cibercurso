import { MODULES } from '@/content/modules';
import { useProgress } from '@/state/progress';
import { buildModuleViews, localMastery } from './masteryView';

/** Progreso por módulo, del avance guardado en este navegador. */
export function useModuleViews() {
  const mastery = useProgress((s) => s.mastery);
  return { views: buildModuleViews(MODULES, localMastery(MODULES, mastery)), isGuest: false, isLoading: false, error: null };
}
