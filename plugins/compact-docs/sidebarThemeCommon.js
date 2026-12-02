import {ThemeClassNames as theme} from '@docusaurus/theme-common';

export * from '@docusaurus/theme-common';

// No site styles target the type and nesting-depth classes repeated on every
// sidebar item. clsx omits empty strings and preserves all other classes.
export const ThemeClassNames = {
  ...theme,
  docs: {
    ...theme.docs,
    docSidebarItemCategory: '',
    docSidebarItemCategoryLevel: () => '',
    docSidebarItemLink: '',
    docSidebarItemLinkLevel: () => '',
  },
};
