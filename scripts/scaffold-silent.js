#!/usr/bin/env node

/**
 * FISHMARKET SILENT SCAFFOLDER
 * 
 * Non-interactive scaffolding script for autonomous AI agents.
 * Reads configuration from fishmarket.config.json instead of prompting.
 * 
 * Usage:
 *   npm run scaffold:silent
 *   node scripts/scaffold-silent.js
 * 
 * Prerequisites:
 *   - fishmarket.config.json must exist in project root
 *   - Config must specify scaffold.framework: "nextjs" | "react-native"
 */

import { execSync } from 'child_process';
import { readFileSync, writeFileSync, copyFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');

// ============================================================================
// CONFIGURATION LOADER
// ============================================================================

/**
 * Load and validate fishmarket.config.json
 * @returns {object} Parsed configuration
 */
function loadConfig() {
  const configPath = join(projectRoot, 'fishmarket.config.json');
  
  if (!existsSync(configPath)) {
    console.error('❌ ERROR: fishmarket.config.json not found.');
    console.error('');
    console.error('   To create one, copy the example:');
    console.error('   cp fishmarket.config.json.example fishmarket.config.json');
    console.error('');
    console.error('   Then edit the configuration as needed.');
    process.exit(1);
  }
  
  try {
    const configContent = readFileSync(configPath, 'utf-8');
    const config = JSON.parse(configContent);
    
    // Validate required fields
    if (!config.scaffold?.framework) {
      console.error('❌ ERROR: scaffold.framework is required in fishmarket.config.json');
      console.error('   Valid options: "nextjs", "react-native"');
      process.exit(1);
    }
    
    const validFrameworks = ['nextjs', 'react-native'];
    if (!validFrameworks.includes(config.scaffold.framework)) {
      console.error(`❌ ERROR: Invalid framework "${config.scaffold.framework}"`);
      console.error(`   Valid options: ${validFrameworks.join(', ')}`);
      process.exit(1);
    }
    
    console.log('✅ Loaded fishmarket.config.json');
    console.log(`   Framework: ${config.scaffold.framework}`);
    console.log(`   Project: ${config.project?.name || 'unnamed'}`);
    
    return config;
  } catch (error) {
    console.error('❌ ERROR: Failed to parse fishmarket.config.json');
    console.error(`   ${error.message}`);
    process.exit(1);
  }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Execute a shell command
 * @param {string} command - Command to execute
 * @param {object} options - execSync options
 */
function exec(command, options = {}) {
  console.log(`\n🔧 Running: ${command}`);
  try {
    execSync(command, { stdio: 'inherit', cwd: projectRoot, ...options });
  } catch (error) {
    console.error(`❌ Command failed: ${command}`);
    throw error;
  }
}

/**
 * Copy a template file to destination
 * @param {string} framework - Framework name
 * @param {string} filename - Source filename
 * @param {string} destination - Destination path
 */
function copyTemplate(framework, filename, destination = filename) {
  const templatePath = join(projectRoot, 'templates', framework, filename);
  const destPath = join(projectRoot, destination);
  
  if (existsSync(templatePath)) {
    const destDir = dirname(destPath);
    if (!existsSync(destDir)) {
      mkdirSync(destDir, { recursive: true });
    }
    copyFileSync(templatePath, destPath);
    console.log(`✅ Created ${destination}`);
  } else {
    console.warn(`⚠️  Template not found: ${templatePath}`);
  }
}

// ============================================================================
// NEXT.JS SCAFFOLDER
// ============================================================================

async function scaffoldNextJS(config) {
  console.log('\n🚀 Scaffolding Next.js project (silent mode)...\n');
  
  const projectName = config.project?.name || 'next-app';
  const useTailwind = config.scaffold?.features?.tailwind !== false;
  const useDocker = config.scaffold?.features?.docker !== false;
  const theme = config.styling?.theme || 'dark';
  const primaryColor = config.styling?.primaryColor || '#007AFF';
  
  // 1. Install dependencies
  console.log('📦 Installing dependencies...');
  exec('npm install next@latest react@latest react-dom@latest');
  
  console.log('📦 Installing dev dependencies...');
  const devDeps = ['typescript', '@types/node', '@types/react', '@types/react-dom', 'eslint', 'eslint-config-next'];
  if (useTailwind) {
    devDeps.push('postcss', 'autoprefixer', 'tailwindcss', '@tailwindcss/postcss');
  }
  exec(`npm install -D ${devDeps.join(' ')}`);

  // 2. Create configuration files
  console.log('⚙️ Creating configuration files...');
  
  // next.config.ts
  const nextConfig = `
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
`;
  writeFileSync(join(projectRoot, 'next.config.ts'), nextConfig.trim());

  // tailwind.config.ts (if enabled)
  if (useTailwind) {
    const tailwindConfig = `
import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "${primaryColor}",
      },
    },
  },
  plugins: [],
} satisfies Config;
`;
    writeFileSync(join(projectRoot, 'tailwind.config.ts'), tailwindConfig.trim());

    // postcss.config.mjs
    const postcssConfig = `
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
};

export default config;
`;
    writeFileSync(join(projectRoot, 'postcss.config.mjs'), postcssConfig.trim());
  }

  // tsconfig.json
  const tsConfig = `
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
`;
  writeFileSync(join(projectRoot, 'tsconfig.json'), tsConfig.trim());

  // .eslintrc.json
  const eslintConfig = `
{
  "extends": ["next/core-web-vitals", "next/typescript"]
}
`;
  writeFileSync(join(projectRoot, '.eslintrc.json'), eslintConfig.trim());

  // 3. Create structure
  console.log('📂 Creating project structure...');
  const appDir = join(projectRoot, 'app');
  if (!existsSync(appDir)) mkdirSync(appDir, { recursive: true });

  // Determine theme colors
  const isDark = theme === 'dark';
  const bgColor = isDark ? '#0a0a0a' : '#ffffff';
  const fgColor = isDark ? '#ededed' : '#171717';

  // app/globals.css
  const globalsCss = useTailwind ? `
@import "tailwindcss";

:root {
  --background: ${isDark ? '#0a0a0a' : '#ffffff'};
  --foreground: ${isDark ? '#ededed' : '#171717'};
}

body {
  color: var(--foreground);
  background: var(--background);
  font-family: Arial, Helvetica, sans-serif;
}
` : `
:root {
  --background: ${bgColor};
  --foreground: ${fgColor};
  --primary: ${primaryColor};
}

body {
  color: var(--foreground);
  background: var(--background);
  font-family: Arial, Helvetica, sans-serif;
  margin: 0;
  padding: 0;
}
`;
  writeFileSync(join(appDir, 'globals.css'), globalsCss.trim());

  // app/layout.tsx
  const layoutTsx = `
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "${projectName}",
  description: "Generated by Fishmarket Agent",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
`;
  writeFileSync(join(appDir, 'layout.tsx'), layoutTsx.trim());

  // app/page.tsx
  const pageTsx = `
export default function Home(): JSX.Element {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold">${projectName}</h1>
        <p className="text-lg">Scaffolded by Fishmarket Agent</p>
      </main>
    </div>
  );
}
`;
  writeFileSync(join(appDir, 'page.tsx'), pageTsx.trim());

  // Create components directories
  const componentsDir = join(appDir, 'components');
  mkdirSync(join(componentsDir, 'ui'), { recursive: true });
  mkdirSync(join(componentsDir, 'features'), { recursive: true });
  
  // Create placeholder component
  const placeholderComponent = `
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}

export function Button({ children, onClick, variant = 'primary' }: ButtonProps): JSX.Element {
  const baseClasses = 'px-4 py-2 rounded-lg font-medium transition-colors';
  const variantClasses = variant === 'primary' 
    ? 'bg-blue-600 text-white hover:bg-blue-700' 
    : 'bg-gray-200 text-gray-900 hover:bg-gray-300';
  
  return (
    <button 
      className={\`\${baseClasses} \${variantClasses}\`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
`;
  writeFileSync(join(componentsDir, 'ui', 'Button.tsx'), placeholderComponent.trim());

  // Copy Next.js specific templates
  copyTemplate('nextjs', 'cursor-rules.mdc', '.cursor/rules/10-nextjs.mdc');
  copyTemplate('nextjs', 'CLAUDE.md', 'CLAUDE.md');
  
  if (useDocker) {
    copyTemplate('nextjs', 'docker-compose.yml', 'docker-compose.yml');
    copyTemplate('nextjs', 'Dockerfile', 'Dockerfile');
    copyTemplate('nextjs', '.dockerignore', '.dockerignore');
  }
  
  // Update package.json scripts
  const packageJsonPath = join(projectRoot, 'package.json');
  const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'));
  
  packageJson.scripts = {
    ...packageJson.scripts,
    'dev': 'next dev',
    'build': 'next build',
    'start': 'next start',
    'lint': 'next lint',
  };
  
  if (useDocker) {
    packageJson.scripts['docker:dev'] = 'docker-compose up';
    packageJson.scripts['docker:build'] = 'docker-compose build';
  }
  
  writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
  console.log('✅ Updated package.json scripts');
  
  console.log('\n✨ Next.js scaffolding complete!');
  printNextSteps('nextjs');
}

// ============================================================================
// REACT NATIVE SCAFFOLDER
// ============================================================================

async function scaffoldReactNative(config) {
  console.log('\n🚀 Scaffolding React Native project (silent mode)...\n');
  
  const projectName = config.project?.name || 'rn-app';
  const theme = config.styling?.theme || 'light';
  const primaryColor = config.styling?.primaryColor || '#007AFF';
  
  // 1. Create configuration files FIRST
  console.log('⚙️ Creating configuration files...');

  // app.json
  const appJson = `
{
  "expo": {
    "name": "${projectName}",
    "slug": "${projectName.toLowerCase().replace(/\s+/g, '-')}",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "${theme}",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "assetBundlePatterns": [
      "**/*"
    ],
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      }
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}
`;
  writeFileSync(join(projectRoot, 'app.json'), appJson.trim());

  // babel.config.cjs
  const babelConfig = `
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
  };
};
`;
  writeFileSync(join(projectRoot, 'babel.config.cjs'), babelConfig.trim());

  // tsconfig.json
  const tsConfig = `
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true
  }
}
`;
  writeFileSync(join(projectRoot, 'tsconfig.json'), tsConfig.trim());

  // 2. Create structure
  console.log('📂 Creating project structure...');
  
  const isDark = theme === 'dark';
  
  // App.tsx
  const appTsx = `
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, useColorScheme } from 'react-native';

export default function App(): JSX.Element {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark' || ${isDark};

  const theme = {
    bg: isDark ? '#1a1a1a' : '#f5f5f5',
    card: isDark ? '#2d2d2d' : '#ffffff',
    text: isDark ? '#ffffff' : '#333333',
    subtext: isDark ? '#a0a0a0' : '#666666',
    primary: '${primaryColor}',
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.title, { color: theme.text }]}>${projectName}</Text>
        <Text style={[styles.description, { color: theme.subtext }]}>
          Scaffolded by Fishmarket Agent
        </Text>
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: theme.primary }]}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    padding: 32,
    borderRadius: 24,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    margin: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    marginBottom: 24,
  },
  button: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '600',
  },
});
`;
  writeFileSync(join(projectRoot, 'App.tsx'), appTsx.trim());
  
  // Create directories
  const dirs = ['assets', 'components/ui', 'components/features', 'hooks', 'utils', 'constants', 'types'];
  dirs.forEach(dir => {
    mkdirSync(join(projectRoot, dir), { recursive: true });
  });
  
  // Create theme constants
  const themeTs = `
export const theme = {
  colors: {
    primary: '${primaryColor}',
    background: '${isDark ? '#1a1a1a' : '#f5f5f5'}',
    card: '${isDark ? '#2d2d2d' : '#ffffff'}',
    text: '${isDark ? '#ffffff' : '#333333'}',
    subtext: '${isDark ? '#a0a0a0' : '#666666'}',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 24,
  },
} as const;

export type Theme = typeof theme;
`;
  writeFileSync(join(projectRoot, 'constants', 'theme.ts'), themeTs.trim());
  
  // Create placeholder assets
  const assetsDir = join(projectRoot, 'assets');
  const transparentPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
  
  writeFileSync(join(assetsDir, 'icon.png'), transparentPng);
  writeFileSync(join(assetsDir, 'splash.png'), transparentPng);
  writeFileSync(join(assetsDir, 'adaptive-icon.png'), transparentPng);
  writeFileSync(join(assetsDir, 'favicon.png'), transparentPng);
  console.log('✅ Created placeholder assets');

  // Copy React Native specific templates
  copyTemplate('react-native', 'cursor-rules.mdc', '.cursor/rules/10-react-native.mdc');
  copyTemplate('react-native', 'CLAUDE.md', 'CLAUDE.md');
  
  // Update package.json
  const packageJsonPath = join(projectRoot, 'package.json');
  const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'));
  
  packageJson.scripts = {
    ...packageJson.scripts,
    'start': 'expo start',
    'android': 'expo start --android',
    'ios': 'expo start --ios',
    'web': 'expo start --web',
  };
  
  packageJson.main = 'node_modules/expo/AppEntry.js';
  
  writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
  console.log('✅ Updated package.json scripts');

  // 3. Install dependencies LAST
  console.log('📦 Installing dependencies...');
  exec('npm install expo --legacy-peer-deps');
  exec('npx expo install react react-native expo-status-bar react-native-web react-dom');

  console.log('📦 Installing dev dependencies...');
  exec('npm install -D typescript @types/react babel-preset-expo');
  
  console.log('\n✨ React Native scaffolding complete!');
  printNextSteps('react-native');
}

// ============================================================================
// HELPERS
// ============================================================================

function printNextSteps(framework) {
  console.log('\n📝 Next steps:');
  
  if (framework === 'nextjs') {
    console.log('   1. Run: npm run dev');
    console.log('   2. Open: http://localhost:3000');
    console.log('   3. Review: CLAUDE.md for architecture guidance');
    console.log('   4. Review: .fishmarket/rules.md for coding constraints');
  } else {
    console.log('   1. Run: npm start');
    console.log('   2. Scan QR code with Expo Go app');
    console.log('   3. Review: CLAUDE.md for architecture guidance');
    console.log('   4. Review: .fishmarket/rules.md for coding constraints');
  }
  
  console.log('\n🤖 Agent ready for autonomous operation.');
}

// ============================================================================
// MAIN
// ============================================================================

async function main() {
  console.log('🤖 FISHMARKET SILENT SCAFFOLDER\n');
  console.log('   Mode: Autonomous (non-interactive)');
  console.log('   Config: fishmarket.config.json\n');
  
  const config = loadConfig();
  
  const framework = config.scaffold.framework;
  
  if (framework === 'nextjs') {
    await scaffoldNextJS(config);
  } else if (framework === 'react-native') {
    await scaffoldReactNative(config);
  }
}

main().catch((error) => {
  console.error('\n❌ Scaffolding failed:', error.message);
  process.exit(1);
});

