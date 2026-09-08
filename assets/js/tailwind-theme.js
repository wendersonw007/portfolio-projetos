/* Tailwind config shared by every page that uses the dark "glass" theme
   (index.html, automacao-details.html, jmeter-details.html, qa-automacao-leilao-details.html).
   Load this AFTER the Tailwind CDN script and BEFORE any page content. */
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "inverse-surface": "#dce3ed",
        "surface": "#0d141b",
        "on-secondary-fixed": "#111c2a",
        "tertiary-fixed-dim": "#ffb955",
        "on-primary-fixed-variant": "#004c6e",
        "on-tertiary": "#452b00",
        "error": "#ffb4ab",
        "on-secondary-fixed-variant": "#3c4856",
        "tertiary-container": "#dd9728",
        "inverse-primary": "#006590",
        "on-tertiary-fixed-variant": "#633f00",
        "on-tertiary-container": "#543400",
        "surface-container-highest": "#2f353d",
        "primary-fixed-dim": "#88ceff",
        "surface-variant": "#2f353d",
        "background": "#0d141b",
        "secondary-fixed": "#d7e3f6",
        "surface-container-low": "#151c24",
        "on-error-container": "#ffdad6",
        "outline-variant": "#3f484f",
        "secondary": "#bbc7d9",
        "surface-dim": "#0d141b",
        "on-error": "#690005",
        "on-primary-container": "#003f5c",
        "on-surface": "#dce3ed",
        "secondary-container": "#3e4a59",
        "surface-tint": "#88ceff",
        "on-primary": "#00344d",
        "primary-fixed": "#c8e6ff",
        "on-surface-variant": "#bec8d1",
        "on-background": "#dce3ed",
        "error-container": "#93000a",
        "on-secondary-container": "#adb9cb",
        "tertiary-fixed": "#ffddb5",
        "outline": "#89929a",
        "on-tertiary-fixed": "#2a1800",
        "on-secondary": "#26313f",
        "surface-container-high": "#242b32",
        "on-primary-fixed": "#001e2f",
        "surface-container": "#192028",
        "primary-container": "#47aeea",
        "secondary-fixed-dim": "#bbc7d9",
        "tertiary": "#ffb955",
        "primary": "#88ceff",
        "inverse-on-surface": "#2a3139",
        "surface-bright": "#333a42",
        "surface-container-lowest": "#080f16"
      },
      borderRadius: {
        DEFAULT: "1rem",
        lg: "2rem",
        xl: "3rem",
        full: "9999px"
      },
      spacing: {
        "section-padding": "120px",
        "container-max-width": "1200px",
        "gutter": "24px",
        "margin-mobile": "24px",
        "margin-desktop": "80px"
      },
      fontFamily: {
        "body-lg": ["Plus Jakarta Sans"],
        "label-sm": ["Plus Jakarta Sans"],
        "body-md": ["Plus Jakarta Sans"],
        "headline-xl": ["Plus Jakarta Sans"],
        "headline-lg": ["Plus Jakarta Sans"],
        "headline-xl-mobile": ["Plus Jakarta Sans"]
      },
      fontSize: {
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "label-sm": ["14px", { lineHeight: "1.4", letterSpacing: "0.05em", fontWeight: "600" }],
        "body-md": ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        "headline-xl": ["64px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "800" }],
        "headline-lg": ["32px", { lineHeight: "1.2", fontWeight: "700" }],
        "headline-xl-mobile": ["40px", { lineHeight: "1.2", fontWeight: "800" }]
      }
    }
  }
};
