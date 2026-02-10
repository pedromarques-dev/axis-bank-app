import { Stack } from "expo-router";
import { NativeBaseProvider } from "native-base";
import { useFonts } from "expo-font";

import {
  Inter_400Regular,
} from "@expo-google-fonts/inter";

import {
  JetBrainsMono_400Regular,
} from "@expo-google-fonts/jetbrains-mono";

import { theme } from "@/styles/theme";

export default function Layout() {
  const [loaded] = useFonts({
    Inter_400Regular,
    JetBrainsMono_400Regular,
  });

  if (!loaded) return null;

  return (
    <NativeBaseProvider theme={theme}>
      <Stack screenOptions={{ headerShown: false }} />
    </NativeBaseProvider>
  );
}
