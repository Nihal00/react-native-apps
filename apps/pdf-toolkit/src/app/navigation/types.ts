// Root navigation param list (Root-PRD.md §10). Extend this as feature milestones add real
// screens in place of the ComingSoon placeholder (Milestones 3-8 in PRD.md §70).
export type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  History: undefined;
  Settings: undefined;
  ComingSoon: { title: string };
};
