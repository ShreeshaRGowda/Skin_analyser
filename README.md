# SkinAnalyzer AI 🔬

An AI-powered skin condition analysis web application that provides instant diagnosis and treatment recommendations based on image analysis.

![SkinAnalyzer AI](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple)

## ✨ Features

- 🖼️ **Image Upload** - Drag & drop or click to upload skin photos
- 🔬 **Real Image Analysis** - Analyzes pixel data for color, redness, texture, and inflammation
- 🎯 **Accurate Detection** - Identifies multiple skin conditions:
  - Acne Vulgaris
  - Rosacea  
  - Eczema (Atopic Dermatitis)
  - Psoriasis
  - Hyperpigmentation
- 📊 **Confidence Scores** - Shows analysis confidence percentage based on detected patterns
- 💊 **Treatment Recommendations** - Provides detailed care instructions and treatment options
- ⚡ **Fast Analysis** - Results in seconds
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI** - Beautiful interface built with shadcn/ui components

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety and better developer experience
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - High-quality UI components
- **Canvas API** - Real-time image processing and pixel analysis
- **Lucide Icons** - Beautiful icon library

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ (or Bun)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/skin-condition-analyser.git
cd skin-condition-analyser
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

## 📖 Usage

1. **Upload Image** - Click the upload area or drag and drop an image of the affected skin area
2. **Analyze** - Click the "Analyze Image" button to start the AI analysis
3. **Wait** - The app will process the image (takes a few seconds)
4. **View Results** - Get detailed analysis including:
   - Detected condition
   - Confidence level
   - Severity rating
   - Description
   - Recommended actions
   - Treatment options

## 🔬 How It Works

The application uses advanced image processing algorithms to analyze uploaded photos:

1. **Image Processing** - Converts uploaded images to pixel data using Canvas API
2. **Feature Extraction** - Analyzes multiple factors:
   - Redness levels (R vs G/B channels)
   - Brightness distribution
   - Texture patterns (edge detection)
   - Inflammation indicators
   - Dryness assessment
3. **Condition Matching** - Compares extracted features against condition profiles
4. **Confidence Scoring** - Calculates match confidence based on feature alignment
5. **Results Display** - Shows diagnosis with recommendations and treatment options

## 📜 Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint checks

## ⚠️ Medical Disclaimer

**This application is for educational and informational purposes only.** It should **NOT** replace professional medical advice, diagnosis, or treatment. Always consult with a qualified dermatologist or healthcare provider for proper diagnosis and treatment of skin conditions.

The AI analysis is based on image processing algorithms and pattern matching, not medical expertise.

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📄 License

MIT License - Feel free to use this project for learning and development.

## 👨‍💻 Author

Built with ❤️ using React, TypeScript, and modern web technologies.

---

**Star ⭐ this repo if you find it helpful!**
