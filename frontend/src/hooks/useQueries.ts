import { useQuery, useMutation } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { CartItem } from '../backend';

export function useGetProducts() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProducts();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGetProductsByCategory(category: string) {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['products', 'category', category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCheckout() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (cart: CartItem[]) => {
      if (!actor) throw new Error('Actor not initialized');
      const result = await actor.checkout(cart);
      if (result.__kind__ === 'err') {
        throw new Error(result.err);
      }
      return result.ok;
    },
  });
}
