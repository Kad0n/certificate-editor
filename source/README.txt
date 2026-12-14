Certificate editor - source files

certificate-editor.html (one folder up) is the finished program. Open it in Chrome or Edge.
You only need this folder if you want to change the editor itself.

  template.html     the editor's code, with placeholders for the image and fonts
  img1.jpg          certificate background, taken from the original sample PDF
  *.woff2           Berkshire Swash and Lato fonts (Google Fonts, SIL Open Font License)
  build.js          puts the image and fonts into template.html

To rebuild after editing template.html (needs Node.js), run this inside the source folder:
  node build.js ../certificate-editor.html
