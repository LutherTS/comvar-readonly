import { resolvedConfigData as commentVariablesData } from "../../comments.config.mjs";

/* runtimeVariables */

const runtimeVariables =
  commentVariablesData.en.composedVariablesExclusives.runtimeVariables;

/* errors */

export const errorMessages = runtimeVariables.errors.messages;
export const errorStatuses = runtimeVariables.errors.statuses;

/* TypeScript server plugins */

export const typescriptServerPluginNames =
  runtimeVariables.typescriptServerPlugins.names;

/* strings */

export const strings = runtimeVariables.strings;
