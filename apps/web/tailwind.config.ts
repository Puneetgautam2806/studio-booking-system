import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { obsidian: '#05060A', surface: '#0B0D16', card: '#111422', indigoNeon: '#6366F1', violetNeon: '#8B5CF6', cyanNeon: '#22D3EE', goldAccent: '#F59E0B' }, fontFamily: { sans: ['Arial', 'sans-serif'] } } },
  plugins: [],
};
export default config;
