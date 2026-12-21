import type { components } from "./generated/bff";

type Schemas = components["schemas"];

export type HandlaggarId = Schemas["HandlaggarId"];
export type Handlaggare = Schemas["Handlaggare"];
export type HandlaggareResponse = Schemas["HandlaggareResponse"];
export type OperativUppgift = Schemas["OperativUppgift"];
export type UppgiftPage = Schemas["UppgiftPage"];
export type UpdateUppgiftRequest = Schemas["UpdateUppgiftRequest"];
export type Sorteringsordning = Schemas["Sorteringsordning"];
export type SorteringsordningSpec = Schemas["SorteringsordningSpec"];
export type SorteringsordningPage = Schemas["SorteringsordningPage"];
export type SorteringsordningEntry = Schemas["SorteringsordningEntry"];
export type SorteringsordningField = Schemas["SorteringsordningField"];
export type SorteringsordningFieldDate = Schemas["SorteringsordningFieldDate"];
export type SorteringsordningFieldEq = Schemas["SorteringsordningFieldEq"];
export type SorteringsordningFieldString =
  Schemas["SorteringsordningFieldString"];
export type Constraint = Schemas["Constraint"];
export type SortBy = Schemas["SortBy"];
