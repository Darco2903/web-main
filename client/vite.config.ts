import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import svgLoader from "vite-svg-loader";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        //
        vue(),
        vueDevTools(),
        // svgo shortens ids to "a", "b"... in every file, prefixIds keeps them unique when several icons are inlined
        svgLoader({ svgoConfig: { plugins: ["preset-default", "prefixIds"] } }),
    ],

    server: {
        middlewareMode: true,
        allowedHosts: [
            //
            "darco2903.fr",
            ".darco2903.fr",
        ],
    },

    resolve: {
        alias: {
            "@": "/src",
            "@assets": "/src/assets",
            "@fonts": "/src/assets/fonts",
            "@icons": "/src/assets/icons",
            "@comp": "/src/components",
            "@loc": "/src/locales",
            "@mod": "/src/modules",
            "@api": "/src/modules/api",
            "@pages": "/src/pages",
            "@router": "/src/router",
            "@store": "/src/store",
            "@styles": "/src/styles",
            "@utils": "/src/utils",
        },
    },
});
