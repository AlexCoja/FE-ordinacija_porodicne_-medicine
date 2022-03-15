const calendarTranspile = require('next-transpile-modules')([
  '@fullcalendar/common',
  '@fullcalendar/react',
  '@fullcalendar/daygrid',
  '@fullcalendar/list',
  '@fullcalendar/timegrid'
]);

const withImages = require('next-images');

module.exports = withImages({
  images: {
    disableStaticImages: true
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en']
  },
  exportPathMap: async function (
    defaultPathMap,
    { dev, dir, outDir, distDir, buildId }
  ) {
    return {
      '/': { page: '/home' }
    };
  }
});

// const calendarTranspile = require('next-transpile-modules')([
//   '@fullcalendar/common',
//   '@fullcalendar/react',
//   '@fullcalendar/daygrid',
//   '@fullcalendar/list',
//   '@fullcalendar/timegrid'
// ]);

// const withImages = require('next-images');

// module.exports = withImages({
//   images: {
//     disableStaticImages: true
//   },
//   webpack: (config, options) => {
//     config.module.rules.push({
//       test: /\.(png|jpe?g|gif)$/i,
//       use: [
//         {
//           loader: 'file-loader'
//         }
//       ]
//     });
//     console.log(config.module.rules);
//     return config;
//   },
//   i18n: {
//     defaultLocale: 'en',
//     locales: ['en']
//   },
//   exportPathMap: async function (
//     defaultPathMap,
//     { dev, dir, outDir, distDir, buildId }
//   ) {
//     return {
//       '/': { page: '/home' }
//     };
//   }
// });
