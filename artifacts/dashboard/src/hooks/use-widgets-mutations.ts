import { useQueryClient } from "@tanstack/react-query";
import { 
  useCreateWidget, 
  useUpdateWidget, 
  useDeleteWidget,
  getGetWidgetsQueryKey
} from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

export function useWidgetMutations() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const queryKey = getGetWidgetsQueryKey();

  const createWidget = useCreateWidget({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey });
        toast({
          title: "Widget Added",
          description: "Your new widget has been placed on the dashboard.",
        });
      },
      onError: (err) => {
        toast({
          title: "Error",
          description: "Failed to add widget.",
          variant: "destructive",
        });
      }
    }
  });

  const updateWidget = useUpdateWidget({
    mutation: {
      // Optimistic updates can be added here if needed, but invalidating is safer for now
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey });
      },
      onError: () => {
        toast({
          title: "Update Failed",
          description: "Could not save widget position.",
          variant: "destructive",
        });
      }
    }
  });

  const deleteWidget = useDeleteWidget({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey });
        toast({
          title: "Widget Removed",
          description: "The widget has been deleted.",
        });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to remove widget.",
          variant: "destructive",
        });
      }
    }
  });

  return {
    createWidget,
    updateWidget,
    deleteWidget
  };
}
