// Build-time switches. Read once, here.

/** Show draft (un-reviewed) rules content. On in development and in internal test builds. */
export const INCLUDE_DRAFTS = __DEV__ || process.env.EXPO_PUBLIC_INCLUDE_DRAFTS === "1";
