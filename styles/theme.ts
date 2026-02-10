import { extendTheme } from "native-base";
import { axisColors } from "./colors";

export const theme = extendTheme({
  colors: {
    axis: axisColors,
  },

  fontConfig: {
    Inter: {
      400: {
        normal: "Inter_400Regular",
      },
    },
    JetBrainsMono: {
      400: {
        normal: "JetBrainsMono_400Regular",
      },
    },
  },

  fonts: {
    heading: "Inter",
    body: "Inter",
    mono: "JetBrainsMono",
  },

  components: {
    Text: {
      defaultProps: {
        color: "axis.textPrimary",
      },
    },
  },
});
