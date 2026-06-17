import { Program } from '../data/programs';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Details: { program: Program };
  Profile: undefined;
};
