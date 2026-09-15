import {
  // TypeScript server plugins names
  TYPESCRIPT_SERVER_PLUGIN_NAME,
} from "../../comment-variables/items.js";

/**
 * @typedef {import("../../typedefs/index.js").TsExtensionApi} TsExtensionApi
 * @typedef {import("../../typedefs/index.js").PluginConfig} PluginConfig
 */

/* configureTsServerPlugin */

export const configureTsServerPlugin = (
  /** @type {TsExtensionApi} */ tsExtensionApi,
  /** @type {PluginConfig} */ pluginConfig,
) => {
  tsExtensionApi.configurePlugin(TYPESCRIPT_SERVER_PLUGIN_NAME, pluginConfig);
};
