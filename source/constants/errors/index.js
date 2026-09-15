import { typeError } from "@lutherts/error-handling";

import {
  // error messages
  NO_PROJECT_ROOT_MESSAGE,
  NO_TS_EXTENSION_API_MESSAGE,
  COMVAR_READONLY_COULDNT_START_MESSAGE,
  // error statuses
  NO_PROJECT_ROOT_STATUS,
  NO_TS_EXTENSION_API_STATUS,
  COMVAR_READONLY_COULDNT_START_STATUS,
} from "../../comment-variables/items.js";

/* extension error objects */

export const noProjectRootError = /** @type {const} */ ({
  message: NO_PROJECT_ROOT_MESSAGE,
  status: NO_PROJECT_ROOT_STATUS,
  ...typeError,
});

export const noTsExtensionApiError = /** @type {const} */ ({
  message: NO_TS_EXTENSION_API_MESSAGE,
  status: NO_TS_EXTENSION_API_STATUS,
  ...typeError,
});

export const comvarReadonlyCouldntStartError = /** @type {const} */ ({
  message: COMVAR_READONLY_COULDNT_START_MESSAGE,
  status: COMVAR_READONLY_COULDNT_START_STATUS,
  ...typeError,
});
