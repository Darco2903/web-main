import * as common from "./common";
import type { AccountIndex } from "./AccountIndex";
import type { Edit } from "./Edit";
import type { Home } from "./Home";
import type { LoginButton } from "./LoginButton";
import type { NotFound } from "./NotFound";
import type { ProfileHome } from "./ProfileHome";
import type { UpperPanel } from "./UpperPanel";

export type LocalesSchema = {
    common: {
        myProfile: common.MyProfile;
        goHome: common.GoHome;
        theme: common.Theme;
    };
    accountIndex: AccountIndex;
    edit: Edit;
    home: Home;
    loginButton: LoginButton;
    notFound: NotFound;
    profileHome: ProfileHome;
    upperPanel: UpperPanel;
};

export enum Locale {
    EN = "en",
    FR = "fr",
}
