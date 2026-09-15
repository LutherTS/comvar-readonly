import { typeError } from "@lutherts/error-handling";

import {
  noProjectRoot,
  noTsExtensionApi,
  comvarReadonlyCouldntStart,
} from "./messages.js";
import {
  NO_WORKSPACE_FOLDERS,
  NO_TS_EXTENSION_API,
  COMVAR_READONLY_NOT_INITIALIZED,
} from "./statuses.js";

/* extension error objects */

export const noProjectRootError = /** @type {const} */ ({
  message: noProjectRoot,
  status: NO_WORKSPACE_FOLDERS,
  ...typeError,
});

export const noTsExtensionApiError = /** @type {const} */ ({
  message: noTsExtensionApi,
  status: NO_TS_EXTENSION_API,
  ...typeError,
});

export const comvarReadonlyCouldntStartError = /** @type {const} */ ({
  message: comvarReadonlyCouldntStart,
  status: COMVAR_READONLY_NOT_INITIALIZED,
  ...typeError,
});
