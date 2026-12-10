export interface SortBy {
  field: string;
  direction: "asc" | "desc";
}

export interface Constraint {
  field: string;
  operator: "eq" | "contains" | "between" | "offset_to_now";
  value?: string;
  from?: string;
  to?: string;
  offset?: string;
}

export interface SorteringsordningEntry {
  constraints?: Constraint[];
  sortBy?: SortBy;
}

export interface Sorteringsordning {
  id: string;
  skapad: string;
  namn: string;
  entries: SorteringsordningEntry[];
}

export interface SorteringsordningSpec {
  namn: string;
  entries: SorteringsordningEntry[];
}

export interface SorteringsordningPage {
  total: number;
  items: Sorteringsordning[];
}

export interface UpdateUppgiftRequest {
  handlaggarId?: HandlaggarId | null;
}

export interface UppgiftPreviewResult {
  total: number;

  operativaUppgifter: OperativUppgiftItem[];
}

export interface HandlaggarId {
  typId: string;
  varde: string;
}

export interface Handlaggare {
  handlaggarId: HandlaggarId;
  fornamn: string;
  efternamn: string;
}

export interface OperativUppgiftItem {
  uppgiftId: string;
  handlaggningId: string;
  skapad: string;
  status: string;
  handlaggarId?: HandlaggarId | null;
  planeradTill?: string | null;
  utford?: string | null;
  individer: HandlaggarId[];
  regel: string;
  beskrivning: string;
  verksamhetslogik: string;
  roll: string;
  url: string;
}
