import type { LocalesSchema } from "../types";

import * as common from "./common";
import AccountIndex from "./AccountIndex";
import Edit from "./Edit";
import Home from "./Home";
import LoginButton from "./LoginButton";
import NotFound from "./NotFound";
import ProfileHome from "./ProfileHome";
import UpperPanel from "./UpperPanel";

export default {
    common: {
        myProfile: common.myProfile,
        goHome: common.goHome,
        theme: common.theme,
    },
    accountIndex: AccountIndex,
    edit: Edit,
    home: Home,
    notFound: NotFound,
    loginButton: LoginButton,
    profileHome: ProfileHome,
    upperPanel: UpperPanel,
} satisfies LocalesSchema;
