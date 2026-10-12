import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '2uh77idu',
    dataset: 'production'
  },
  studioHost: 'veticalbuilds',
  deployment: {
    appId: 'ycfwrqdwx1qtw8iqhigi6mpg',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
