/**
 * Placeholder hook for future pipeline state management.
 *
 * Will track the current stage of the translation pipeline
 * (recording → transcribing → translating → synthesizing → complete)
 * and expose controls and status to the UI.
 */

export function usePipeline() {
  // Will be implemented when connecting to the backend
  return {
    stage: "idle" as const,
    isProcessing: false,
  };
}
