import {
  errorMessages,
  errorStatuses,
  typescriptServerPluginNames,
  strings,
} from "./groups.js";

/* error messages */

export const NO_PROJECT_ROOT_MESSAGE = errorMessages.noProjectRoot.value;
export const NO_TS_EXTENSION_API_MESSAGE = errorMessages.noTsExtensionApi.value;
export const COMVAR_READONLY_COULDNT_START_MESSAGE =
  errorMessages.comvarReadonlyCouldntStart.value;

/* error statuses */

/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#NO_PROJECT_ROOT_STATUS */
export const NO_PROJECT_ROOT_STATUS = errorStatuses.noProjectRoot.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#NO_TS_EXTENSION_API_STATUS */
export const NO_TS_EXTENSION_API_STATUS = errorStatuses.noTsExtensionApi.value;
/** $COMMENT#TSDOC#SRC#COMVAR#ITEMS#COMVAR_READONLY_COULDNT_START_STATUS */
export const COMVAR_READONLY_COULDNT_START_STATUS =
  errorStatuses.comvarReadonlyCouldntStart.value;

/* TypeScript server plugins names */

export const TYPESCRIPT_SERVER_PLUGIN_NAME =
  typescriptServerPluginNames.typescriptServerPlugin.value;

/* strings */

export const SUCCESSFULLY_INITIALIZED = strings.successfullyInitialized.value;
