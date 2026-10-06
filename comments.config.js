/* data */

import { data } from "./comment-variables/data/index.js";

/* myIgnoresOnly */

const myIgnoresOnly = false; // can be omitted

/* ignores */

const ignores = ["**/typedefs/**"]; // can be omitted

/* lintConfigImports */

const lintConfigImports = false; // can be omitted

/* composedVariablesExclusives */

import { enComposedVariablesExclusives } from "./comment-variables/data/en/index.js";
import { frComposedVariablesExclusives } from "./comment-variables/data/fr/index.js";

const composedVariablesExclusives = /** @type {const} */ ([
  ...enComposedVariablesExclusives,
  ...frComposedVariablesExclusives,
]);

/* variations */

import { EN, ENGLISH, FR, FRANÇAIS } from "./comment-variables/index.js";
import { enData } from "./comment-variables/data/en/index.js";

const variations = /** @type {const} */ ({
  variants: {
    [EN]: { label: ENGLISH },
    [FR]: { label: FRANÇAIS },
  },
  variant: EN,
  referenceData: enData,
  referenceVariant: EN,
  allowIncompleteVariations: true,
});

/* libraries */

import { commentVariablesData as errorHandlingCommentVariablesData } from "@lutherts/error-handling";
import { commentVariablesData as coreReadonlyCommentVariablesData } from "@comvar/core-readonly";

const libraries = {
  [errorHandlingCommentVariablesData.libraryKey]:
    errorHandlingCommentVariablesData.libraryVariations.EN,
  [coreReadonlyCommentVariablesData.libraryKey]:
    coreReadonlyCommentVariablesData.libraryVariations.EN,
}; // can be omitted

/* sharedVariables */

const sharedVariables = undefined; // can be omitted

/* templateFunctions */

const templateFunctions = undefined; // can be omitted

/* runtimeVariables */

import { runtimeVariables } from "./comment-variables/runtime-variables/index.js"; // can be omitted

/* config */

const config = {
  data,
  myIgnoresOnly,
  ignores,
  lintConfigImports,
  composedVariablesExclusives,
  variations,
  libraries,
  sharedVariables,
  templateFunctions,
  runtimeVariables,
};

export default config;
