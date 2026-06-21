// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2025-07-15",
    devtools: { enabled: true },
    modules: [
        "@nuxt/fonts",
        "@nuxt/ui",
        "@nuxt/image",
        "@nuxt/icon",
        "@nuxt/content",
    ],
    css: ["~/assets/css/main.css"],
    fonts: {
        provider: "bunny",
    },
    content: {
        experimental: { sqliteConnector: "native" },
        build: {
            markdown: {
                highlight: {
                    theme: "github-light",
                },
            },
        },
    },
    // sourcemap: true,
    routeRules: {
        "/api/tosbucket": { proxy: "http://localhost:3001/api/tosbucket" },
    }
});
