import { cache } from "react";
import { fetchGuardsAndInlineGuardByUserMe } from "@/app/lib/data/guards";

export const getHomeGuardData = cache(() =>
  fetchGuardsAndInlineGuardByUserMe(),
);
