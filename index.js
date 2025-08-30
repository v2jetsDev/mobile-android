/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';
// import React from 'react';


if (__DEV__) {
  // const PatchedView = require('./src/utils/PatchedView').default;
  // require('react-native').View = PatchedView;
  console.log("DEV MODEEEEE")
}

import React from 'react';
import { View as RNView } from 'react-native';

// import { decode as atob, encode as btoa } from 'base-64';

// if (typeof global.atob === 'undefined') {
//   global.atob = atob;
// }

// if (typeof global.btoa === 'undefined') {
//   global.btoa = btoa;
// }


const { setJSExceptionHandler } = require('react-native-exception-handler');
setJSExceptionHandler((error, isFatal) => {
  console.log(error, isFatal);
});

console.log("HHGHFGHGHVCG%$$$%^$^$")
import 'react-native-url-polyfill/auto';

import crypto from 'react-native-quick-crypto';
import { Buffer } from 'buffer';

global.Buffer = Buffer;
global.crypto = crypto;
global.process = require('process');

global.stream = require('stream-browserify');
global.assert = require('assert');
global.util = require('util');
global.events = require('events');
global.path = require('path-browserify');

// if (global.ErrorUtils && typeof global.ErrorUtils?.setGlobalHandler === 'function') {
//       global?.ErrorUtils?.setGlobalHandler((error, isFatal) => {
//         console.log('Caught global error:', error, { isFatal });
//         // Forward to Sentry/Bugsnag etc. if needed
//       });
//     } else {
//       console.warn('Global ErrorUtils not ready or unavailable');
//     }

// const originalCreateElement = React.createElement;

// React.createElement = function (type, props, ...children) {
//   if (
//     type === RNView &&
//     props?.accessibilityElementsHidden !== undefined &&
//     typeof props.accessibilityElementsHidden !== 'boolean'
//   ) {
//     console.warn(
//       '[Global Tracker] Non-boolean `accessibilityElementsHidden`:',
//       props.accessibilityElementsHidden,
//       '\nStack:',
//       new Error().stack
//     );

//     // Fix it inline to avoid render crash
//     props = {
//       ...props,
//       accessibilityElementsHidden: !!props.accessibilityElementsHidden,
//     };
//   }

//   return originalCreateElement(type, props, ...children);
// };

AppRegistry.registerComponent(appName, () =>  App);

// setTimeout(() => {
//   console.log("HHGHFGHGHVCG")
//   if (global.ErrorUtils) {
//     global.ErrorUtils.setGlobalHandler((error, isFatal) => {
//       console.log(error);
//       console.log(
//   'ErrorUtils being set by:',
//   new Error().stack
// );
//     });
//   }
// }, 100);
