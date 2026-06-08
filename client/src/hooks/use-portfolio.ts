import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

// We use safeParse to gracefully handle any unexpected backend responses
function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function usePortfolio() {
  return useQuery({
    queryKey: [api.portfolio.list.path],
    queryFn: async () => {
      const res = await fetch(api.portfolio.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch portfolio items");
      const data = await res.json();
      return parseWithLogging(api.portfolio.list.responses[200], data, "portfolio.list");
    },
  });
}
