import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Placeholder bundle id. Change to a domain you control before App Store submission,
  // e.g. com.<yourdomain>.feecalc. It must match the App ID created in the Apple Developer account.
  appId: 'com.xiaoma.feecalc',
  appName: '手续费计算',
  webDir: 'www',
  backgroundColor: '#f5f6f8',
  ios: {
    contentInset: 'automatic',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 600,
      backgroundColor: '#ffffff',
      showSpinner: false,
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#f5f6f8',
    },
  },
};

export default config;
