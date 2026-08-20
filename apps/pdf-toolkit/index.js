/**
 * @format
 */

import { registerRootComponent } from 'expo';
import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App) under the hood,
// matching the component name Expo's native template (MainActivity/AppDelegate) expects — see
// CLAUDE.md's Expo/EAS migration note.
registerRootComponent(App);
