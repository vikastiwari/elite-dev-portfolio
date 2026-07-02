import { describe, it, expect, beforeEach } from 'vitest';
import { useStore } from './useStore';

describe('useStore', () => {
  beforeEach(() => {
    useStore.setState({ isFocusMode: false });
  });

  it('should have initial state', () => {
    const state = useStore.getState();
    expect(state.isFocusMode).toBe(false);
  });

  it('should toggle focus mode', () => {
    useStore.getState().toggleFocusMode();
    expect(useStore.getState().isFocusMode).toBe(true);
    
    useStore.getState().toggleFocusMode();
    expect(useStore.getState().isFocusMode).toBe(false);
  });

  it('should update theme index', () => {
    useStore.getState().setThemeIndex(2);
    expect(useStore.getState().themeIndex).toBe(2);
  });

  it('should dismiss loader', () => {
    useStore.getState().dismissLoader();
    expect(useStore.getState().isLoaderDismissed).toBe(true);
  });

  it('should set active project', () => {
    useStore.getState().setActiveProject('proj1');
    expect(useStore.getState().activeProject).toBe('proj1');
  });

  it('should toggle hacker mode', () => {
    useStore.getState().toggleHackerMode();
    expect(useStore.getState().isHackerMode).toBe(true);
  });

  it('should toggle game mode', () => {
    useStore.getState().toggleGameMode();
    expect(useStore.getState().isGameActive).toBe(true);
  });
});
