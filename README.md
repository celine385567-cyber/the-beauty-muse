# The Beauty Muse

The Beauty Muse is an independent, three-page beauty editorial for an NYU Web Design final project. Six original photographs shape the issue, from pink color and NARS complexion to the YSL Burgundy Millésime palette, a blurred DIOR lip, and an evening vanity ritual.

## Getting Started

Extract the ZIP and open `the-beauty-muse/index.html` in a browser. The site runs directly from files. To preview it over HTTP, run `python3 -m http.server 8000` from inside that folder and open `http://localhost:8000/`.

### Features

- **Home** opens with the pink vanity photograph and links to three editorial features and two Journal stories.
- **Editor’s Note** introduces Celine’s makeup collection, original photography, and inspiration for the editorial on the homepage.
- **The Beauty Edit** covers The Pink Edit, NARS complexion and color, and the YSL Couture Mini Clutch in 1982 Burgundy Millésime. The filter offers All, Color, Complexion, and Eyes. Features may appear in more than one category. It announces the number shown and reveals a linked feature if a filter has hidden it. All three features are readable with JavaScript disabled.
- **Beauty Journal** pairs a four-step blurred rose lip tutorial with an article about getting ready at a lamplit vanity. The tutorial builds color gradually and softens the edges with a lip brush.
- **Editor's Tips** highlight the author’s own foundation-brush and lip-layering techniques in matching ivory callouts with dusty rose borders and burgundy accents.
- **Shared navigation** marks the current page and includes keyboard focus indicators, page skip links, and deep links between related stories.
- **Responsive design** uses Grid for the cover, feature layout, and stories, plus Flexbox for navigation and controls. The palette is Ivory `#FAF7F2`, Ballet Pink `#F2DDE3`, Dusty Rose `#CD9AA7`, Burgundy `#782D40`, and Noir `#211C1E`. Cormorant Garamond and Inter are self-hosted.
- **Local assets** include a monogram favicon and two WebP sizes for each of the six photographs. Responsive image markup selects a file appropriate for the layout. Below-the-fold images use lazy loading.

## Photography & Image Credits

All beauty product photographs featured on The Beauty Muse are original photographs taken by the website creator. These images were photographed and curated specifically for this project to maintain a cohesive visual identity and authentic editorial experience.

The six original files and their placements are listed below. The optimized files retain the complete source frames and visible markings. Display crops are set in CSS.

| Original file | Local basename in `assets/images/` | Editorial placement |
| --- | --- | --- |
| `微信图片_20261211184119_27_2.jpg` | `dior-rose-lip` | DIOR rose lip tutorial |
| `微信图片_20261211184122_28_2.jpg` | `vanity-cover` | Home cover |
| `微信图片_20261211184126_29_2.jpg` | `pink-edit` | The Pink Edit |
| `微信图片_20261211184127_30_2.jpg` | `nars-edit` | NARS editorial and collection |
| `微信图片_20261211184128_31_2.jpg` | `ysl-burgundy` | YSL eyeshadow feature |
| `微信图片_20261211184130_32_2.jpg` | `evening-ritual` | Journal lifestyle and ritual article |

YSL Beauty confirms the Couture Mini Clutch palette and 1982 Burgundy Millésime name visible on the box. The DIOR and NARS copy identifies visible brands, product formats, and colors without assigning unverified shade names. Brand links serve as editorial references. [YSL Beauty product page](https://www.yslbeauty.ca/en_CA/couture-mini-clutch-holiday-collector/WW-51582YSL.html)

## Project structure

```text
the-beauty-muse/
├── index.html          Home
├── beauty-edit.html    The Beauty Edit
├── journal.html        Beauty Journal
├── favicon.ico         Browser tab monogram
├── assets/
│   ├── style.css       Shared design and responsive layouts
│   ├── script.js       Editorial category filter
│   ├── images/         Six photographs in two widths
│   ├── *.ttf           Local fonts
│   └── *-LICENSE.txt   Font licenses
├── README.md           Setup, credits, and quality assurance
├── FEATURES.md        Component checklist
└── PROMPT_LOG.md      User requests and outcomes
```

## Submission and publication

1. Place the site folder in `public_html/the-beauty-muse/` on `i6.cims.nyu.edu` using SFTP. Preserve filename capitalization and relative paths. [NYU Courant i6 connection guide](https://cims.nyu.edu/dynamic/systems/resources/i6/connect/)
2. Open `https://i6.cims.nyu.edu/~NETID/the-beauty-muse/` with your lowercase NetID and check the pages, images, and category filter. Submit that URL and the project ZIP. [NYU Courant i6 FAQ](https://cims.nyu.edu/dynamic/systems/resources/i6/faq/)
3. For the GitHub bonus, commit the current site to your project repository using your own Git identity. For a new local repository, run the commands below inside the extracted site folder. Add your GitHub remote and push when you are ready to publish. Keep the project ZIP and review screenshots outside the repository.

```sh
git init -b main
git add index.html beauty-edit.html journal.html favicon.ico assets README.md FEATURES.md PROMPT_LOG.md
git commit -m "Build The Beauty Muse photo editorial"
```

## Testing and quality assurance

Rerendered all three pages in Chrome at 320, 390, 768, 1024, and 1440 pixels. Reviewed image loading, font loading, text contrast, responsive composition, and horizontal overflow. Tested navigation and anchors at 390 and 1440 pixels, plus keyboard filter operation, filter reset on a hidden anchor, direct local viewing, and the JavaScript-disabled fallback. The browser recorded no console errors during the checks.

Checked HTML parsing, JavaScript syntax, local asset paths, and links. At phone widths, the main grid layouts switch to a single column.
