import type { LiteraryWork, LiteraryWorkCreation } from "./model";
import type { NuxtError } from "#app";

export interface AbstractLiteraryWorkRepository {
  getWork: (
    uuid: string
  ) => Promise<
    _AsyncData<LiteraryWork | undefined, NuxtError<unknown> | undefined>
  >;
  createWork: (work: LiteraryWorkCreation) => Promise<LiteraryWork>;
}
