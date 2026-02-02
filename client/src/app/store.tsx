import { configureStore } from "@reduxjs/toolkit";
import { sponserApi } from "../services/sponser";
import { contactApi } from "../services/contact";
import { subscribeApi } from "../services/subscribe";
import { blogApi } from "../services/blog";
import { highlightApi } from "../services/highlights";
import { teamApi } from "../services/team";
import { playerApi } from "../services/players";
import { tableApi } from "../services/table";
import { liveVideoApi } from "../services/liveVideo";
import { matchApi } from "../services/match";
import { sponsorApplicationApi } from "../services/sponsorApplication";
import { teamRegistrationApi } from "../services/teamRegistration";
import { postApi } from "../services/post";
import { matchEventApi } from "../services/matchEvent";
import { headlineApi } from "../services/headline";

export const store = configureStore({
  reducer: {
    [sponserApi.reducerPath]: sponserApi.reducer,
    [contactApi.reducerPath]: contactApi.reducer,
    [subscribeApi.reducerPath]: subscribeApi.reducer,
    [blogApi.reducerPath]: blogApi.reducer,
    [highlightApi.reducerPath]: highlightApi.reducer,
    [teamApi.reducerPath]: teamApi.reducer,
    [playerApi.reducerPath]: playerApi.reducer,
    [tableApi.reducerPath]: tableApi.reducer,
    [liveVideoApi.reducerPath]: liveVideoApi.reducer,
    [matchApi.reducerPath]: matchApi.reducer,
    [sponsorApplicationApi.reducerPath]: sponsorApplicationApi.reducer,
    [teamRegistrationApi.reducerPath]: teamRegistrationApi.reducer,
    [postApi.reducerPath]: postApi.reducer,
    [matchEventApi.reducerPath]: matchEventApi.reducer,
    [headlineApi.reducerPath]: headlineApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ immutableCheck: false, serializableCheck: false })
      .concat(sponserApi.middleware)
      .concat(contactApi.middleware)
      .concat(subscribeApi.middleware)
      .concat(blogApi.middleware)
      .concat(highlightApi.middleware)
      .concat(teamApi.middleware)
      .concat(playerApi.middleware)
      .concat(tableApi.middleware)
      .concat(liveVideoApi.middleware)
      .concat(matchApi.middleware)
      .concat(sponsorApplicationApi.middleware)
      .concat(postApi.middleware)
      .concat(teamRegistrationApi.middleware)
      .concat(matchEventApi.middleware)
      .concat(headlineApi.middleware)
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
