import {
  CheckListAmbulanceType,
  ChecklistSuppliesType,
  GuardType,
  PaginatedResult,
} from "@/app/lib/definitions";
import { DataFetch } from "@/app/lib/core/base-data";

export async function fetchGuards(
  params?: Record<string, string | number | boolean>,
): Promise<PaginatedResult<GuardType>> {
  try {
    const endPoint = "/api/guards/many";

    const dataFetching = new DataFetch<GuardType>(endPoint);
    const guards = await dataFetching.getAll(params);

    return guards;
  } catch (err) {
    console.log("API Error[GET GUARDS]:", err);
    return { data: [], totalRecords: 0 };
  }
}

export async function fetchGuardsUserMe(
  params?: Record<string, string | number | boolean>,
): Promise<PaginatedResult<GuardType>> {
  try {
    const endPoint = "/api/guards/me";

    const dataFetching = new DataFetch<GuardType>(endPoint);
    const guards = await dataFetching.getAll(params);

    return guards;
  } catch (err) {
    console.log("API Error[GET GUARDS ME]:", err);
    return { data: [], totalRecords: 0 };
  }
}

export async function fetchGuardsChecklistsUserMe(
  params?: Record<string, string | number | boolean>,
): Promise<PaginatedResult<CheckListAmbulanceType | ChecklistSuppliesType>> {
  try {
    const endPoint = "/api/guards/me/checklists";

    const dataFetching = new DataFetch<
      CheckListAmbulanceType | ChecklistSuppliesType
    >(endPoint);
    const checklists = await dataFetching.getAll(params);

    return checklists;
  } catch (err) {
    console.log("API Error[GET GUARDS ME CHECKLISTS]:", err);
    return { data: [], totalRecords: 0 };
  }
}

export async function fetchGuardById(
  id: string,
): Promise<GuardType | undefined> {
  try {
    const endPoint = `/api/guards/one/${id}`;

    const dataFetching = new DataFetch<GuardType>(endPoint);
    const guard = await dataFetching.getOne();

    return guard;
  } catch (error) {
    console.log("Database Error:", error);
    return;
  }
}

export async function fetchGuardsAndInlineGuardByUserMe(): Promise<
  [PaginatedResult<GuardType>, GuardType | undefined]
> {
  try {
    const endPoint = "/api/guards/me";
    const dataFetching = new DataFetch<GuardType>(endPoint);
    const guards = await dataFetching.getAll();

    if (!guards.data.length) return [{ data: [], totalRecords: 0 }, undefined];

    const inlineGuard = getInlineGuard(guards.data);

    return [
      { data: guards.data, totalRecords: guards.data.length },
      inlineGuard,
    ];
  } catch (error) {
    console.log("Database Error:", error);
    return [{ data: [], totalRecords: 0 }, undefined];
  }
}

export async function fetchLastGuardsByUserId(
  userId: string,
  count: number = 5,
): Promise<GuardType[]> {
  try {
    const endPoint = "/api/guards/many";
    const dataFetching = new DataFetch<GuardType>(endPoint);
    const guards = await dataFetching.getAll();

    if (!guards.data.length) return [];

    const userGuards = getGuardsByUserId(guards.data, userId);
    return userGuards.slice(0, count);
  } catch (error) {
    console.log("Database Error:", error);
    return [];
  }
}

function getGuardsByUserId(guards: GuardType[], userId: string): GuardType[] {
  return guards.filter(
    ({ guardChief, shifts }) =>
      guardChief.id === userId ||
      shifts.some(
        ({ driver, paramedical }) =>
          driver.id === userId || paramedical.id === userId,
      ),
  );
}

function getInlineGuard(guards: GuardType[]): GuardType | undefined {
  return guards.find(({ state }) => state === "En curso");
}
