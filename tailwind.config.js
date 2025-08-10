/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',        // se usar expo-router
    './src/**/*.{js,jsx,ts,tsx}',        // toda a pasta src
    './components/**/*.{js,jsx,ts,tsx}',
    './feature/**/*.{js,jsx,ts,tsx}',    // suas telas/feature
    './core/**/*.{js,jsx,ts,tsx}',    
    './shared/**/*.{js,jsx,ts,tsx}',    
       // rotas/helpers
    './layout/**/*.{js,jsx,ts,tsx}',     // seu Layout
  ],
  presets: [require('nativewind/preset')],
  theme: { extend: {} },
  plugins: [],
};