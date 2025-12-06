import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Spirit, CaptureResponseSchema } from '@/entities/spirit';

interface CaptureContext {
  previousSpirits: Spirit[] | undefined;
}

export function useCaptureSpirit() {
  const queryClient = useQueryClient();
  
  return useMutation<Spirit, Error, string, CaptureContext>({
    mutationFn: async (spiritId: string) => {
      const response = await fetch(`/api/spirits/${spiritId}/capture`, {
        method: 'POST',
      });
      
      const data = await response.json();
      const parsed = CaptureResponseSchema.parse(data);
      
      if (!parsed.success) {
        throw new Error(parsed.message || 'Capture failed');
      }
      
      return parsed.spirit!;
    },
    
    onMutate: async (spiritId) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['spirits'] });
      
      // Snapshot previous value
      const previousSpirits = queryClient.getQueryData<Spirit[]>(['spirits']);
      
      // Optimistically update
      queryClient.setQueryData<Spirit[]>(['spirits'], (old) => {
        if (!old) return old;
        return old.map((spirit) =>
          spirit.id === spiritId
            ? { ...spirit, status: 'Captured' as const }
            : spirit
        );
      });
      
      return { previousSpirits };
    },
    
    onError: (_err, _spiritId, context) => {
      // Rollback on error
      if (context?.previousSpirits) {
        queryClient.setQueryData(['spirits'], context.previousSpirits);
      }
    },
    
    onSettled: () => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: ['spirits'] });
    },
  });
}
