import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

const config = defineConfig({
  globalCss: {
    "html, body": {
      bg: "bg.subtle",
      color: "fg",
      fontFamily: "body",
      minH: "100%",
    },
  },
  theme: {
    tokens: {
      fonts: {
        heading: { value: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" },
        body: { value: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" },
        mono: { value: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" },
      },
      colors: {
        brand: {
          50: { value: "#eef2ff" },
          100: { value: "#e0e7ff" },
          200: { value: "#c7d2fe" },
          300: { value: "#a5b4fc" },
          400: { value: "#818cf8" },
          500: { value: "#6366f1" },
          600: { value: "#4f46e5" },
          700: { value: "#4338ca" },
          800: { value: "#3730a3" },
          900: { value: "#312e81" },
          950: { value: "#1e1b4b" },
        },
      },
    },
    semanticTokens: {
      colors: {
        // Use these (or colorPalette="brand") in components; they flip automatically in dark mode
        brand: {
          solid: {
            value: { _light: "{colors.brand.600}", _dark: "{colors.brand.500}" },
          },
          contrast: {
            value: { _light: "white", _dark: "white" },
          },
          fg: {
            value: { _light: "{colors.brand.700}", _dark: "{colors.brand.300}" },
          },
          muted: {
            value: { _light: "{colors.brand.100}", _dark: "{colors.brand.900}" },
          },
          subtle: {
            value: { _light: "{colors.brand.50}", _dark: "{colors.brand.950}" },
          },
          emphasized: {
            value: { _light: "{colors.brand.300}", _dark: "{colors.brand.700}" },
          },
          focusRing: {
            value: { _light: "{colors.brand.500}", _dark: "{colors.brand.400}" },
          },
        },
      },
    },
  },
})

export const system = createSystem(defaultConfig, config)
