/**
 * Themes that Moss offers in the Themes section of its Library.
 *
 * Each theme gives colors for the roles of the Weave theme vocabulary, for a
 * light scheme, a dark scheme or both, as W3C Design Tokens (DTCG 2025.10)
 * color tokens. Moss versions that do not know themes ignore this list.
 */
export const themes = [
  {
    "id": "dusk",
    "name": "Dusk",
    "description": "Blue and violet.",
    "vocabulary": 1,
    "schemes": {
      "light": {
        "color": {
          "app-bg": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.8941,
                0.9059,
                0.9608
              ],
              "hex": "#e4e7f5"
            }
          },
          "surface": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                1,
                1,
                1
              ],
              "hex": "#ffffff"
            }
          },
          "surface-raised": {
            "$value": "{color.surface}"
          },
          "surface-sunken": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9451,
                0.949,
                0.9725
              ],
              "hex": "#f1f2f8"
            }
          },
          "surface-hover": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9137,
                0.9255,
                0.9843
              ],
              "hex": "#e9ecfb"
            }
          },
          "text": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.0902,
                0.102,
                0.1686
              ],
              "hex": "#171a2b"
            }
          },
          "text-muted": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.3529,
                0.3725,
                0.4706
              ],
              "hex": "#5a5f78"
            }
          },
          "text-subtle": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.4314,
                0.451,
                0.5647
              ],
              "hex": "#6e7390"
            }
          },
          "text-on-accent": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                1,
                1,
                1
              ],
              "hex": "#ffffff"
            }
          },
          "border": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.8353,
                0.8471,
                0.902
              ],
              "hex": "#d5d8e6"
            }
          },
          "border-strong": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.0902,
                0.102,
                0.1686
              ],
              "hex": "#171a2b"
            }
          },
          "button-bg": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1373,
                0.1569,
                0.2706
              ],
              "hex": "#232845"
            }
          },
          "button-bg-hover": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.2314,
                0.2627,
                0.4471
              ],
              "hex": "#3b4372"
            }
          },
          "accent": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.3569,
                0.3569,
                0.8392
              ],
              "hex": "#5b5bd6"
            }
          },
          "accent-subtle": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.8902,
                0.8902,
                0.9843
              ],
              "hex": "#e3e3fb"
            }
          },
          "success": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1804,
                0.4902,
                0.1961
              ],
              "hex": "#2e7d32"
            }
          },
          "warning": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.7608,
                0.2549,
                0.0471
              ],
              "hex": "#c2410c"
            }
          },
          "danger": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.7725,
                0.1882,
                0.1882
              ],
              "hex": "#c53030"
            }
          },
          "overlay": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1176,
                0.1333,
                0.251
              ],
              "hex": "#1e2240",
              "alpha": 0.502
            }
          },
          "shadow": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0,
                0,
                0
              ],
              "hex": "#000000",
              "alpha": 0.149
            }
          }
        }
      },
      "dark": {
        "color": {
          "app-bg": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.0706,
                0.0784,
                0.1216
              ],
              "hex": "#12141f"
            }
          },
          "surface": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.102,
                0.1137,
                0.1725
              ],
              "hex": "#1a1d2c"
            }
          },
          "surface-raised": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1412,
                0.1569,
                0.2235
              ],
              "hex": "#242839"
            }
          },
          "surface-sunken": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.051,
                0.0588,
                0.0941
              ],
              "hex": "#0d0f18"
            }
          },
          "surface-hover": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1765,
                0.2,
                0.3137
              ],
              "hex": "#2d3350"
            }
          },
          "text": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.8902,
                0.902,
                0.9608
              ],
              "hex": "#e3e6f5"
            }
          },
          "text-muted": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.702,
                0.7216,
                0.8118
              ],
              "hex": "#b3b8cf"
            }
          },
          "text-subtle": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.5137,
                0.5373,
                0.6392
              ],
              "hex": "#8389a3"
            }
          },
          "text-on-accent": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.0706,
                0.0784,
                0.1216
              ],
              "hex": "#12141f"
            }
          },
          "border": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1765,
                0.2,
                0.3137
              ],
              "hex": "#2d3350"
            }
          },
          "border-strong": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.702,
                0.7216,
                0.8118
              ],
              "hex": "#b3b8cf"
            }
          },
          "button-bg": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.8902,
                0.902,
                0.9608
              ],
              "hex": "#e3e6f5"
            }
          },
          "button-bg-hover": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                1,
                1,
                1
              ],
              "hex": "#ffffff"
            }
          },
          "accent": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.6471,
                0.6471,
                0.9608
              ],
              "hex": "#a5a5f5"
            }
          },
          "accent-subtle": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1647,
                0.1686,
                0.302
              ],
              "hex": "#2a2b4d"
            }
          },
          "success": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.5373,
                0.8392,
                0.6667
              ],
              "hex": "#89d6aa"
            }
          },
          "warning": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                1,
                0.7216,
                0.4196
              ],
              "hex": "#ffb86b"
            }
          },
          "danger": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                1,
                0.5412,
                0.5412
              ],
              "hex": "#ff8a8a"
            }
          },
          "overlay": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0,
                0,
                0
              ],
              "hex": "#000000",
              "alpha": 0.627
            }
          },
          "shadow": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0,
                0,
                0
              ],
              "hex": "#000000",
              "alpha": 0.6
            }
          }
        }
      }
    }
  },
  {
    "id": "sand",
    "name": "Sand",
    "description": "Warm paper tones. Light colors only.",
    "vocabulary": 1,
    "schemes": {
      "light": {
        "color": {
          "app-bg": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9373,
                0.902,
                0.8353
              ],
              "hex": "#efe6d5"
            }
          },
          "surface": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                1,
                0.9922,
                0.9725
              ],
              "hex": "#fffdf8"
            }
          },
          "surface-raised": {
            "$value": "{color.surface}"
          },
          "surface-sunken": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9647,
                0.9412,
                0.8941
              ],
              "hex": "#f6f0e4"
            }
          },
          "surface-hover": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9686,
                0.9255,
                0.8275
              ],
              "hex": "#f7ecd3"
            }
          },
          "text": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1647,
                0.1294,
                0.0941
              ],
              "hex": "#2a2118"
            }
          },
          "text-muted": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.4196,
                0.3647,
                0.302
              ],
              "hex": "#6b5d4d"
            }
          },
          "text-subtle": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.4784,
                0.4196,
                0.349
              ],
              "hex": "#7a6b59"
            }
          },
          "text-on-accent": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                1,
                0.9922,
                0.9725
              ],
              "hex": "#fffdf8"
            }
          },
          "border": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.8784,
                0.8353,
                0.7569
              ],
              "hex": "#e0d5c1"
            }
          },
          "border-strong": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1647,
                0.1294,
                0.0941
              ],
              "hex": "#2a2118"
            }
          },
          "button-bg": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.2275,
                0.1725,
                0.1176
              ],
              "hex": "#3a2c1e"
            }
          },
          "button-bg-hover": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.3608,
                0.2745,
                0.1882
              ],
              "hex": "#5c4630"
            }
          },
          "accent": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.7059,
                0.3255,
                0.102
              ],
              "hex": "#b4531a"
            }
          },
          "accent-subtle": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9725,
                0.8902,
                0.8275
              ],
              "hex": "#f8e3d3"
            }
          },
          "success": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1804,
                0.4902,
                0.1961
              ],
              "hex": "#2e7d32"
            }
          },
          "warning": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.7059,
                0.3255,
                0.0353
              ],
              "hex": "#b45309"
            }
          },
          "danger": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.7725,
                0.1882,
                0.1882
              ],
              "hex": "#c53030"
            }
          },
          "overlay": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.2275,
                0.1725,
                0.1176
              ],
              "hex": "#3a2c1e",
              "alpha": 0.502
            }
          },
          "shadow": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0,
                0,
                0
              ],
              "hex": "#000000",
              "alpha": 0.149
            }
          }
        }
      }
    }
  },
  {
    "id": "acorn",
    "name": "Acorn",
    "description": "Warm off-white and ultramarine.",
    "vocabulary": 1,
    "schemes": {
      "light": {
        "color": {
          "app-bg": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9569,
                0.949,
                0.9412
              ],
              "hex": "#f4f2f0"
            }
          },
          "surface": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                1,
                1,
                1
              ],
              "hex": "#ffffff"
            }
          },
          "surface-raised": {
            "$value": "{color.surface}"
          },
          "surface-sunken": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9686,
                0.9608,
                0.9529
              ],
              "hex": "#f7f5f3"
            }
          },
          "surface-hover": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9569,
                0.9451,
                0.9294
              ],
              "hex": "#f4f1ed"
            }
          },
          "text": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1333,
                0.1333,
                0.1333
              ],
              "hex": "#222222"
            }
          },
          "text-muted": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.302,
                0.302,
                0.302
              ],
              "hex": "#4d4d4d"
            }
          },
          "text-subtle": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.5529,
                0.549,
                0.549
              ],
              "hex": "#8d8c8c"
            }
          },
          "text-on-accent": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                1,
                1,
                1
              ],
              "hex": "#ffffff"
            }
          },
          "border": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.8588,
                0.8431,
                0.8157
              ],
              "hex": "#dbd7d0"
            }
          },
          "border-strong": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1333,
                0.1333,
                0.1333
              ],
              "hex": "#222222"
            }
          },
          "button-bg": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.2039,
                0.298,
                1
              ],
              "hex": "#344cff"
            }
          },
          "button-bg-hover": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.4,
                0,
                1
              ],
              "hex": "#6600ff"
            }
          },
          "accent": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.2039,
                0.298,
                1
              ],
              "hex": "#344cff"
            }
          },
          "accent-subtle": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.902,
                0.9137,
                1
              ],
              "hex": "#e6e9ff"
            }
          },
          "success": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0,
                0.5176,
                0.0784
              ],
              "hex": "#008414"
            }
          },
          "warning": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.7686,
                0.3882,
                0.0627
              ],
              "hex": "#c46310"
            }
          },
          "danger": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.7725,
                0.1529,
                0
              ],
              "hex": "#c52700"
            }
          },
          "overlay": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9373,
                0.9255,
                0.9059
              ],
              "hex": "#efece7",
              "alpha": 0.902
            }
          },
          "shadow": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.7804,
                0.7451,
                0.7059
              ],
              "hex": "#c7beb4",
              "alpha": 0.741
            }
          },
          "surface-muted": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9216,
                0.9176,
                0.9059
              ],
              "hex": "#ebeae7"
            }
          },
          "border-subtle": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9294,
                0.9059,
                0.9059
              ],
              "hex": "#ede7e7"
            }
          },
          "control-hover": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9569,
                0.9451,
                0.9294
              ],
              "hex": "#f4f1ed"
            }
          },
          "focus-ring": {
            "$value": "{color.accent-subtle}"
          },
          "button-bg-disabled": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.5529,
                0.549,
                0.549
              ],
              "hex": "#8d8c8c"
            }
          },
          "panel": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9216,
                0.9176,
                0.9059
              ],
              "hex": "#ebeae7"
            }
          },
          "gradient-top": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9843,
                0.9843,
                0.9765
              ],
              "hex": "#fbfbf9"
            }
          },
          "gradient-bottom": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9569,
                0.9451,
                0.9294
              ],
              "hex": "#f4f1ed"
            }
          },
          "nav-selected": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                1,
                1,
                1
              ],
              "hex": "#ffffff"
            }
          }
        }
      },
      "dark": {
        "color": {
          "app-bg": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1059,
                0.102,
                0.0941
              ],
              "hex": "#1b1a18"
            }
          },
          "surface": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1451,
                0.1373,
                0.1294
              ],
              "hex": "#252321"
            }
          },
          "surface-raised": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1882,
                0.1804,
                0.1686
              ],
              "hex": "#302e2b"
            }
          },
          "surface-sunken": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.0824,
                0.0784,
                0.0745
              ],
              "hex": "#151413"
            }
          },
          "surface-hover": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.2196,
                0.2078,
                0.1922
              ],
              "hex": "#383531"
            }
          },
          "text": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9686,
                0.9608,
                0.9529
              ],
              "hex": "#f7f5f3"
            }
          },
          "text-muted": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.7647,
                0.749,
                0.7294
              ],
              "hex": "#c3bfba"
            }
          },
          "text-subtle": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.5529,
                0.549,
                0.549
              ],
              "hex": "#8d8c8c"
            }
          },
          "text-on-accent": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1059,
                0.102,
                0.0941
              ],
              "hex": "#1b1a18"
            }
          },
          "border": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.2706,
                0.2549,
                0.2353
              ],
              "hex": "#45413c"
            }
          },
          "border-strong": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.7647,
                0.749,
                0.7294
              ],
              "hex": "#c3bfba"
            }
          },
          "button-bg": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.5765,
                0.6275,
                1
              ],
              "hex": "#93a0ff"
            }
          },
          "button-bg-hover": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.7176,
                0.5804,
                1
              ],
              "hex": "#b794ff"
            }
          },
          "accent": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.5765,
                0.6275,
                1
              ],
              "hex": "#93a0ff"
            }
          },
          "accent-subtle": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1686,
                0.1804,
                0.302
              ],
              "hex": "#2b2e4d"
            }
          },
          "success": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.5098,
                0.698,
                0.5098
              ],
              "hex": "#82b282"
            }
          },
          "warning": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.9765,
                0.6118,
                0.2353
              ],
              "hex": "#f99c3c"
            }
          },
          "danger": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                1,
                0.502,
                0.4
              ],
              "hex": "#ff8066"
            }
          },
          "overlay": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0,
                0,
                0
              ],
              "hex": "#000000",
              "alpha": 0.627
            }
          },
          "shadow": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0,
                0,
                0
              ],
              "hex": "#000000",
              "alpha": 0.6
            }
          },
          "surface-muted": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1882,
                0.1804,
                0.1686
              ],
              "hex": "#302e2b"
            }
          },
          "border-subtle": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.2078,
                0.1961,
                0.1804
              ],
              "hex": "#35322e"
            }
          },
          "control-hover": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.2196,
                0.2078,
                0.1922
              ],
              "hex": "#383531"
            }
          },
          "focus-ring": {
            "$value": "{color.accent-subtle}"
          },
          "button-bg-disabled": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.5529,
                0.549,
                0.549
              ],
              "hex": "#8d8c8c"
            }
          },
          "panel": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1882,
                0.1804,
                0.1686
              ],
              "hex": "#302e2b"
            }
          },
          "gradient-top": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1451,
                0.1373,
                0.1294
              ],
              "hex": "#252321"
            }
          },
          "gradient-bottom": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.1059,
                0.102,
                0.0941
              ],
              "hex": "#1b1a18"
            }
          },
          "nav-selected": {
            "$type": "color",
            "$value": {
              "colorSpace": "srgb",
              "components": [
                0.2706,
                0.2549,
                0.2353
              ],
              "hex": "#45413c"
            }
          }
        }
      }
    }
  }
];
