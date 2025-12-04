import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import seofields from 'sanity-plugin-seofields'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Miggla Studio',

  
  projectId: 'emp6v47g',
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(),
    seofields(),
  ],

  schema: {
    types: schemaTypes,
  },
})
