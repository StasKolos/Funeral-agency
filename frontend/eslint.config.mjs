import eslint from '@ws-serenity/eslint';

const configFileGlobs = ['*.config.{js,mjs,cjs}'];
const nextRuntimeGlobals = {
    process: 'readonly',
};

export default [
    ...eslint({ next: true }),
    {
        linterOptions: {
            reportUnusedDisableDirectives: 'warn',
        },
    },
    {
        files: ['app/**/*.{ts,tsx}', 'src/**/*.{ts,tsx}', ...configFileGlobs],
        languageOptions: {
            globals: nextRuntimeGlobals,
        },
    },
    {
        files: configFileGlobs,
        rules: {
            'no-magic-numbers': 'off',
        },
    },
];
