import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemas/index.js';

export default defineConfig({
    name: 'ultima-djent',
    title: 'Ultima Djent',

    projectId: '0ycbvw52',        // ← your actual project ID hardcoded
    dataset:   'production',

    plugins: [structureTool()],

    schema: {
        types: schemaTypes,
    },
});