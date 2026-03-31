# Chrome Extension Template

A ready-to-use template for building Chrome extensions with a modern frontend stack. The extension uses a **side panel** UI and includes a background service worker and content script out of the box.

## Technologies

- **[React 19](https://react.dev/)** — UI library
- **[TypeScript](https://www.typescriptlang.org/)** — type safety across the entire project
- **[Vite](https://vite.dev/)** — fast build tool; configured to output the popup, background service worker, and content script as separate bundles
- **[Tailwind CSS v4](https://tailwindcss.com/)** — utility-first styling via the `@tailwindcss/vite` plugin
- **[shadcn/ui](https://ui.shadcn.com/)** — copy-paste component library built on Radix UI primitives
- **[Radix UI](https://www.radix-ui.com/)** — accessible, unstyled UI primitives
- **[Lucide React](https://lucide.dev/)** — icon library
- **[Wouter](https://github.com/molefrog/wouter)** — lightweight client-side routing for the side panel
- **[Geist](https://vercel.com/font)** — variable font from Vercel
- **[pnpm](https://pnpm.io/)** — fast, disk-efficient package manager

## Extension Structure

```
public/
  manifest.json        # Manifest V3 config (permissions, icons, side panel)
  icon*.png            # Extension icons

src/
  extension/
    background.ts      # Service worker (runs in the background)
    content-script.ts  # Injected into every https:// page
  pages/
    Home.tsx           # Main side panel page
  components/          # Shared UI components
  main.tsx             # Side panel entry point
```

## Getting Started

```bash
# Install dependencies
pnpm install

# Start the dev server (for UI iteration)
pnpm dev

# Build the extension
pnpm build
```

To load the extension in Chrome:

1. Run `pnpm build`
2. Open `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked** and select the `dist/` folder

## Permissions

The template requests the following permissions in `manifest.json`:

| Permission | Purpose |
|---|---|
| `sidePanel` | Render the UI in Chrome's side panel |
| `storage` | Persist data with `chrome.storage` |
| `contextMenus` | Add items to the right-click menu |
| `tabs` | Query and interact with open tabs |
| `activeTab` | Access the currently active tab |

Remove any permissions you don't need before publishing.
