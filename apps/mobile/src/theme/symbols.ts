import type { AndroidSymbol, SFSymbol } from 'expo-symbols';

/** Cross-platform symbol tuple accepted by Expo SDK 58's `SymbolView`. */
export type PlatformSymbol = {
  ios: SFSymbol;
  android: AndroidSymbol;
  web: AndroidSymbol;
};

export type IOSSymbolName = SFSymbol;
export type AndroidSymbolName = AndroidSymbol;
