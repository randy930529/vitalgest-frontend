import { cache } from "react";
import { UserType } from "@/app/lib/definitions";
import { fetchGuardsAndInlineGuardByUserMe } from "@/app/lib/data/guards";

export const getHomeGuardData = cache((user: UserType) =>
  fetchGuardsAndInlineGuardByUserMe(user),
);
