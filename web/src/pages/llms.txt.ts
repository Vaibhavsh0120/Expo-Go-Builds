import type { APIRoute } from 'astro';
import catalog from '../data/catalog.json';
import android from '../data/android.json';
import { ANDROID_URL, REPOSITORY_URL, SOURCE_URL } from '../lib/catalog.mjs';
import { sdkPages } from '../lib/seo.mjs';

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const entries = sdkPages(catalog, android).map(page => {
    const downloads = [
      page.ios && `unsigned IPA ${page.ios.version} for iOS and iPadOS ${page.ios.minOSVersion}+`,
      page.android && `Expo-signed APK ${page.android.version} for Android ${page.android.minOSVersion}+`,
    ].filter(Boolean).join(' and ');
    return `- [Expo Go SDK ${page.sdk}](${url(page.path)}) has ${downloads}. The page includes direct downloads and file checksums.`;
  });

  return new Response(`# Expo Go Builds

> Independent community download catalog for Expo Go, organized by Expo SDK. It publishes unsigned iPhone and iPad IPAs built from Expo source and mirrors original Expo-signed Android APKs.

Choose the SDK that matches the expo dependency in the project's package.json. iOS IPAs require a compatible installation setup such as LiveContainer or a signing tool.

## Downloads

- [Expo Go download catalog](${url('/')}) lets you choose a platform and SDK and find installation options.
${entries.join('\n')}

## Release data and installation

- [LiveContainer source and iOS release catalog](${SOURCE_URL}) provides versions, download URLs, minimum iOS versions, and SHA-256 checksums as JSON.
- [Android release catalog](${ANDROID_URL}) provides APK versions, minimum API levels, file checksums, and signer fingerprints as JSON.
- [IPA signing guide](${REPOSITORY_URL}/blob/main/docs/IPA_SIGNING.md) covers signing and installation options for iPhone and iPad.
- [Official Expo Go](https://expo.dev/go) is Expo's own source for install options and documentation.
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
