const path = require('node:path');
const upstreamDocs = require('@docusaurus/plugin-content-docs');
const {
  buildVersionParentPages,
  rewriteCapturedRoutes,
} = require('./tagRoutes.cjs');

async function compactDocsPlugin(context, options) {
  const upstreamPlugin = await upstreamDocs.default(context, options);
  const upstreamContentLoaded = upstreamPlugin.contentLoaded;

  return {
    ...upstreamPlugin,
    // Keep the exact upstream name. Docusaurus docs client helpers and themes
    // look up this plugin data by name and id.
    name: 'docusaurus-plugin-content-docs',
    configureWebpack(...args) {
      const config = upstreamPlugin.configureWebpack(...args);
      return {
        ...config,
        module: {
          ...config.module,
          rules: [...config.module.rules, {
            // Both renderers use the original sidebar components, including
            // their navigation, ARIA attributes and collapsed-state handling.
            test: /[\\/]@docusaurus[\\/]theme-classic[\\/](?:lib|src)[\\/]theme[\\/]DocSidebarItem[\\/](?:Category|Link)[\\/]index\.[jt]sx?$/,
            resolve: {
              alias: {
                '@docusaurus/theme-common$': require.resolve('./sidebarThemeCommon.js'),
                './styles.module.css$': require.resolve('./sidebarItemStyles.js'),
              },
            },
          }],
        },
      };
    },
    async contentLoaded({content, actions}) {
      const taxonomy = require(path.join(context.siteDir, 'src/data/tagTaxonomy'));
      const {buildApiData} = require(path.join(context.siteDir, 'scripts/api-data'));
      const apiDocuments = buildApiData().documents;
      const pagesByTagsPath = new Map(
        content.loadedVersions.map((version) => [
          version.tagsPath,
          buildVersionParentPages({version, apiDocuments, taxonomy}),
        ]),
      );
      const capturedRoutes = [];

      await upstreamContentLoaded({
        content,
        actions: {
          ...actions,
          addRoute(route) {
            capturedRoutes.push(route);
          },
        },
      });

      const routes = rewriteCapturedRoutes(capturedRoutes, {
        pagesByTagsPath,
        docTagDocListComponent: options.docTagDocListComponent,
      });
      routes.forEach(actions.addRoute);
    },
  };
}

module.exports = compactDocsPlugin;
module.exports.validateOptions = upstreamDocs.validateOptions;
