import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },

  vite: {
    plugins: [tailwindcss()],
  },

  nitro: {
    externals: {
      inline: [/[\\/]node_modules[\\/]nuxt[\\/]dist[\\/]/],
    },

    prerender: {
      crawlLinks: true,
      routes: [
        "/",
        "/sitemap.xml",

        "/directions",
        "/directions/addictions",
        "/directions/addictions/gambling",
        "/directions/codependency",
      ],
    },
  },

  site: {
    url: "https://tanais.com.kz",
    name: "TANAIS",
    trailingSlash: true,
  },

  app: {
    head: {
      htmlAttrs: {
        lang: "ru",
      },

      script: [
        {
          innerHTML: `
          (function(w,d,s,l,i){
            w[l]=w[l]||[];
            w[l].push({
              'gtm.start': new Date().getTime(),
              event:'gtm.js'
            });
            var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),
                dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;
            j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-MGG4B5V9');
        `,
        },
      ],
    },
  },

  css: ["@/assets/css/main.css"],

  modules: [
    "@nuxt/icon",
    "@nuxt/fonts",
    "motion-v/nuxt",
    "@nuxtjs/sitemap",
    "@nuxt/image",
  ],

  image: {
    quality: 80,

    format: ["webp"],

    screens: {
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },

    densities: [1, 2],
  },

  icon: {
    mode: "css",
    cssLayer: "base",
    serverBundle: {
      collections: ["tabler"],
    },

    clientBundle: {
      scan: true,
    },
  },

  fonts: {
    defaults: {
      subsets: ["cyrillic-ext", "cyrillic"],
    },

    families: [
      {
        name: "Lora",
        provider: "google",
        weights: ["400 700"],
        styles: ["normal", "italic"],
      },
      {
        name: "Golos Text",
        provider: "google",
        weights: ["400 700"],
        styles: ["normal"],
      },
    ],
  },
});
