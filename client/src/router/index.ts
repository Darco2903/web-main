import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import { UserRole } from "@darco2903/auth-api/client";
import { useStore as useUserStore } from "@store/user";
import { useConfirmStore } from "@store/ui";
import { AUTH_SERVER_ORIGIN } from "@mod/config";

const NotFound = () => import("@pages/NotFound.vue");
const Layout = () => import("@pages/Layout.vue");
const Home = () => import("@pages/Home.vue");
const ProfileHome = () => import("@pages/Profile/ProfileHome.vue");
const ProfileEdit = () => import("@pages/Profile/Edit.vue");

const devRoutes: RouteRecordRaw[] = [
    {
        path: "/design",
        component: () => import("@pages/Design.vue"),
        meta: {
            title: "Design",
        },
    },
];

const routes: RouteRecordRaw[] = [
    {
        path: "/",
        name: "Layout",
        component: Layout,
        children: [
            {
                path: "/",
                name: "home",
                component: Home,
                meta: {
                    title: "Home",
                },
            },
            {
                path: "/profile/:id",
                name: "profile",
                component: ProfileHome,
                meta: {
                    title: "Profile",
                },
            },
            {
                path: "/profile/edit",
                name: "edit",
                component: ProfileEdit,
                meta: {
                    title: "Profile Edit",
                    permission: UserRole.Newbie,
                },
            },
        ],
    },

    ...(import.meta.env.DEV ? devRoutes : []),

    {
        path: "/:catchAll(.*)",
        component: NotFound,
        meta: {
            title: "Not Found",
        },
    },
];

export const router = createRouter({
    history: createWebHistory(),
    routes,
});

/** Incremented by every navigation, a guard that waited for the session compares it to know if it's stale */
let navigationCount = 0;

router.beforeEach(async (to) => {
    const navigationId = ++navigationCount;
    const userStore = useUserStore();
    const confirmStore = useConfirmStore();

    const perm = to.meta?.permission;

    // init() only requests the first time and never rejects. Public pages don't wait for it so
    // they render right away, the components that need the session wait for it themselves
    if (perm === undefined) {
        void userStore.init();
    } else {
        await userStore.init();

        // a newer navigation started while the session was loading: it must not alert or leave for the
        // login page on behalf of a page the user moved away from. Return nothing rather than false, the
        // router cancels a superseded navigation itself, while an abort would undo a back/forward in history
        if (navigationId !== navigationCount) {
            return;
        }

        const user = userStore.info;

        if (!user) {
            console.log("User not logged in");
            await confirmStore.alert("You need to be logged in to access this page");
            // the user may have navigated elsewhere while reading the alert
            if (navigationId !== navigationCount) {
                return;
            }

            const url = new URL("/login", AUTH_SERVER_ORIGIN);
            url.searchParams.append("redirect", window.location.origin + to.fullPath);
            window.location.replace(url.href);
            // Cancel the navigation, the page must not render while the browser leaves
            return false;
        } else if (user.role < perm) {
            console.log("Permission denied");
            await confirmStore.alert("You do not have permission to access this page");
            if (navigationId !== navigationCount) {
                return;
            }
            return { name: "home" };
        }
    }

    document.title = to.meta.title;
});
