# The Stylist - App Screenshot Requirements

This document outlines the required images, their ideal dimensions, and where they should be placed so they perfectly integrate into the 3D phone models in your "The Stylist" landing page.

## Required Format
*   **Format**: `.png` or `.jpg` (PNG recommended for sharper text).
*   **Resolution**: High-resolution (retina). Since they will be rendered inside 3D models, sharp images are crucial.

## 1. Hero Section Image (`hero.png`)
This is the main image that will be displayed on the large floating 3D phone at the very top of the landing page.

*   **Filename**: `hero.png`
*   **Where to put it**: Save it in the `/public` folder of your project (e.g., `src/public/hero.png` or `public/hero.png`).
*   **Ideal Dimensions**: `1170 x 2532 pixels` (Standard iPhone 12/13/14 Pro max resolution) or any 9:19.5 aspect ratio.
*   **Content Advice**: This should be your most visually striking app screen. Usually, this is the main dashboard, a high-scoring outfit analysis result, or an engaging "Upload Photo" screen.

## 2. Wardrobe Gallery Images (`1.png` to `6.png`)
These are the images that will populate the 5 floating phones in the "Inside The Closet" section.
*(Note: There are currently 5 screens defined in the carousel: Home, Analysis, Wardrobe, Shopping, Generator. You asked for 1 to 6, so here is the sizing for up to 6 screens if you expand it).*

*   **Filenames**: `1.png`, `2.png`, `3.png`, `4.png`, `5.png`, `6.png`
*   **Where to put it**: Save them in the `/public` folder of your project.
*   **Ideal Dimensions**: `1170 x 2532 pixels` (Standard iPhone 12/13/14 Pro max resolution) or any 9:19.5 aspect ratio.
*   **Content Mapping**: Currently, the carousel is expecting HTML mockups. If you want to replace those HTML mockups with actual flattened screenshot images, you simply replace the content inside the `ScreenContent` component with an `<img />` tag pointing to these files.
    *   `1.png` -> Home Screen
    *   `2.png` -> Style Analysis Result
    *   `3.png` -> Digital Wardrobe View
    *   `4.png` -> Shopping/Fabric Scanner
    *   `5.png` -> Outfit Generator
    *   `6.png` -> (Extra screen if you add another phone to the carousel)

### How to apply them once you have them
When you have your images ready in the `public` folder, let me know, and I can quickly swap out the current HTML/CSS mockups with your actual `hero.png` and `1.png` to `6.png` image files!
