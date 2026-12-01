import { localStoreDriver } from "./local";
import { hasPostgres, postgresStoreDriver } from "./postgres";

export const analyticsStoreDriver = hasPostgres
  ? postgresStoreDriver
  : localStoreDriver;
