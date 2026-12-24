import eslint from '@ws-serenity/eslint';

const configFileGlobs = ['*.config.{js,mjs,cjs}'];
const nodeGlobals = {
    Buffer: 'readonly',
    console: 'readonly',
    module: 'readonly',
    process: 'readonly',
    setTimeout: 'readonly',
};

export default [
    ...eslint(),
    {
        settings: {
            react: {
                version: '19.0',
            },
        },
    },
    {
        linterOptions: {
            reportUnusedDisableDirectives: 'warn',
        },
    },
    {
        files: ['src/**/*.ts', ...configFileGlobs],
        languageOptions: {
            globals: nodeGlobals,
        },
    },
    {
        files: configFileGlobs,
        rules: {
            'no-magic-numbers': 'off',
        },
    },
];
