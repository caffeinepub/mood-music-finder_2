import { useQuery } from "@tanstack/react-query";
import type { Mood, Song } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllMoods() {
  const { actor, isFetching } = useActor();
  return useQuery<Mood[]>({
    queryKey: ["moods"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMoods();
    },
    enabled: !!actor && !isFetching,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useGetSongsByMood(emoji: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Song[]>({
    queryKey: ["songs", emoji],
    queryFn: async () => {
      if (!actor || !emoji) return [];
      return actor.getSongsByMood(emoji);
    },
    enabled: !!actor && !isFetching && !!emoji,
  });
}
