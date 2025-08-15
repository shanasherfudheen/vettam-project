// FontFamily.js
import { Mark } from "@tiptap/core";

export const FontFamily = Mark.create({
  name: "fontFamily",

  addAttributes() {
    return {
      font: {
        default: null,
        parseHTML: (element) => element.style.fontFamily.replace(/['"]+/g, ""),
        renderHTML: (attributes) => {
          if (!attributes.font) return {};
          return { style: `font-family: ${attributes.font}` };
        },
      },
    };
  },

  parseHTML() {
    return [{ tag: 'span[style*="font-family"]' }];
  },

  renderHTML({ HTMLAttributes }) {
    return ["span", HTMLAttributes, 0];
  },

  addCommands() {
    return {
      setFontFamily:
        (font) =>
        ({ chain }) => {
          return chain().setMark(this.name, { font }).run();
        },
      unsetFontFamily:
        () =>
        ({ chain }) => {
          return chain().unsetMark(this.name).run();
        },
    };
  },
});
