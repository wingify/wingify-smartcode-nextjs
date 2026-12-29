# Next.js component for Wingify SmartCode integration

[![npm version](https://img.shields.io/npm/v/wingify-smartcode-nextjs?style=for-the-badge&color=grey&logo=npm)](https://www.npmjs.com/package/wingify-smartcode-nextjs)

## Overview

The **Wingify SmartCode Next.js** package enables seamless integration of **Wingify SmartCode 3.0** into Next.js applications. This component is designed to work with both **Page Router** and **App Router**, allowing developers to integrate Wingify SmartCode efficiently.

> **Warning:** This package loads SmartCode version `3.0` only. Use it only if your Wingify account was created on or after June 14, 2026. If your account was created before that date, do not install or use this package. Instead use this package - https://www.npmjs.com/package/vwo-smartcode-nextjs

## Installation

Install the package using npm or yarn:

```bash
# via npm
npm install wingify-smartcode-nextjs

# via yarn
yarn add wingify-smartcode-nextjs
```

## Usage

### Page Router (Legacy `pages/` Directory)

For applications using the **Page Router**, add the `WingifyScript` component inside `_document.js` (or `_document.tsx` if using TypeScript) to include it in the `<head>` of your HTML document.

```javascript
// pages/_document.js
import Document, { Html, Head, Main, NextScript } from 'next/document';
import { WingifyScript } from 'wingify-smartcode-nextjs';

class MyDocument extends Document {
  render() {
    return (
      <Html>
        <Head>
          <WingifyScript accountId="YOUR_ACCOUNT_ID" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
```

### App Router (`app/` Directory)

For applications using the **App Router**, include the `WingifyScript` component in `layout.tsx` to ensure it loads correctly within the `<head>` of your HTML document.

```tsx
// app/layout.tsx
import { WingifyScript } from 'wingify-smartcode-nextjs';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <WingifyScript accountId="YOUR_ACCOUNT_ID" />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

### Using Nonce

To add a nonce attribute for Content Security Policy:

```tsx
<WingifyScript
  accountId="YOUR_ACCOUNT_ID"
  scriptAttributes={{
    nonce: 'your-nonce-value',
  }}
/>
```

### Rendering the Script Yourself

`getSmartCode` returns the `ASYNC` SmartCode as a string. Use it when the SmartCode has to run behind your own condition, for example to keep automated browsers out of your tests:

```tsx
// app/layout.tsx
import { getSmartCode } from 'wingify-smartcode-nextjs';

const smartCode = getSmartCode({ accountId: 'YOUR_ACCOUNT_ID' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!navigator.webdriver){${smartCode}}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

It accepts `accountId`, `settingsTimeout`, `hideElement` and `hideElementStyle`, with the same defaults as the component. The values are written into an inline script, so do not pass user input. Render the result as a plain inline `<script>` as shown; the SmartCode reads its nonce from `document.currentScript`.

## Props

The `WingifyScript` component accepts the following props:

| Prop               | Type                     | Required | Default                                                                                | Description                                         |
| ------------------ | ------------------------ | -------- | -------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `accountId`        | `string`                 | ✅ Yes   | —                                                                                      | Your Wingify account ID                             |
| `type`             | `'ASYNC' \| 'SYNC'`      | No       | `'ASYNC'`                                                                              | Type of SmartCode script loading. `SYNC` blocks rendering until the tag responds, and `settingsTimeout` does not apply to it |
| `settingsTimeout`  | `number`                 | No       | `2000`                                                                                 | Timeout for settings initialization                 |
| `hideElement`      | `string`                 | No       | `'body'`                                                                               | CSS selector for the element to be hidden           |
| `hideElementStyle` | `string`                 | No       | `'opacity:0 !important;filter:alpha(opacity=0) !important;background:none !important'` | CSS styles applied to the hidden element            |
| `scriptAttributes` | `Record<string, string>` | No       | `{}`                                                                                   | Additional attributes to be added to the script tag. Note: `referrerPolicy` will be overridden in case of `SYNC` SmartCode |
| `linkAttributes`   | `Record<string, string>` | No       | `{}`                                                                                   | Additional attributes to be added to the link tag.  |


## Authors

- [Apoorv Tiwari](https://github.com/Ragnarrlothbrok)

## Development and Testing

### Install Dependencies

```bash
yarn install
```

### Compile TypeScript to JavaScript

```bash
yarn build
```

## Contributing

We welcome contributions to improve this package! Please read our [contributing guidelines](https://github.com/wingify/wingify-smartcode-nextjs/blob/master/CONTRIBUTING.md) before submitting a PR.

## Code of Conduct

Our [Code of Conduct](https://github.com/wingify/wingify-smartcode-nextjs/blob/master/CODE_OF_CONDUCT.md) outlines expectations for all contributors and maintainers.

## License

[Apache License, Version 2.0](https://github.com/wingify/wingify-smartcode-nextjs/blob/master/LICENSE)

&copy; 2025 Wingify Software Pvt. Ltd.
