import type { StorybookConfig } from '@storybook/react-vite';

// Storybook is the local viewer for the components in this repo; the repo
// stays their only source.
const config: StorybookConfig = {
    stories: ['../resources/js/**/*.stories.tsx'],
    framework: {
        name: '@storybook/react-vite',
        options: { builder: { viteConfigPath: '.storybook/vite.config.ts' } },
    },
    core: { disableTelemetry: true },
};

export default config;
