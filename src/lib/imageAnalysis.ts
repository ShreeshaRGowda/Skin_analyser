interface ImageAnalysis {
  redness: number
  brightness: number
  texture: number
  inflammation: number
  dryness: number
}

export const analyzeImageData = (imageData: ImageData): ImageAnalysis => {
  const { data, width, height } = imageData
  const totalPixels = width * height
  
  let totalRed = 0
  let totalGreen = 0
  let totalBlue = 0
  let totalBrightness = 0
  let edgeCount = 0
  let highContrastCount = 0
  
  // Analyze each pixel
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    
    totalRed += r
    totalGreen += g
    totalBlue += b
    totalBrightness += (r + g + b) / 3
    
    // Detect edges and texture (high contrast between adjacent pixels)
    if (i > 0 && i < data.length - 4) {
      const prevBrightness = (data[i - 4] + data[i - 3] + data[i - 2]) / 3
      const currBrightness = (r + g + b) / 3
      const contrast = Math.abs(currBrightness - prevBrightness)
      
      if (contrast > 30) {
        edgeCount++
      }
      if (contrast > 50) {
        highContrastCount++
      }
    }
  }
  
  const avgRed = totalRed / totalPixels
  const avgGreen = totalGreen / totalPixels
  const avgBlue = totalBlue / totalPixels
  const avgBrightness = totalBrightness / totalPixels
  
  // Calculate redness score (higher red vs green/blue)
  const redness = Math.max(0, Math.min(100, 
    ((avgRed - ((avgGreen + avgBlue) / 2)) / 255) * 200
  ))
  
  // Calculate texture score (based on edge detection)
  const texture = Math.min(100, (edgeCount / totalPixels) * 1000)
  
  // Calculate inflammation (high redness + low blue)
  const inflammation = Math.max(0, Math.min(100,
    (redness * 0.7) + ((255 - avgBlue) / 255 * 30)
  ))
  
  // Calculate dryness (high texture + lower brightness variation)
  const dryness = Math.min(100, texture * 0.6 + (highContrastCount / totalPixels) * 400)
  
  const brightness = (avgBrightness / 255) * 100
  
  return {
    redness: Math.round(redness),
    brightness: Math.round(brightness),
    texture: Math.round(texture),
    inflammation: Math.round(inflammation),
    dryness: Math.round(dryness)
  }
}

export const determineCondition = (analysis: ImageAnalysis) => {
  const { redness, inflammation, texture, dryness, brightness } = analysis
  
  // Acne detection: moderate to high inflammation, bumpy texture
  const acneScore = (inflammation * 0.4) + (texture * 0.3) + (redness * 0.3)
  
  // Rosacea detection: high redness, less texture, even distribution
  const rosaceaScore = (redness * 0.5) + (inflammation * 0.3) + ((100 - texture) * 0.2)
  
  // Eczema detection: high dryness, high texture, moderate inflammation
  const eczemaScore = (dryness * 0.4) + (texture * 0.3) + (inflammation * 0.2) + ((brightness < 40 ? 10 : 0))
  
  // Psoriasis detection: very high texture/scaling, moderate redness
  const psoriasisScore = (texture * 0.5) + (dryness * 0.3) + (redness * 0.2)
  
  // Melanoma/dark spots: very low brightness with high contrast
  const melanomaScore = ((100 - brightness) * 0.6) + (texture * 0.4)
  
  // Determine the condition with highest score
  const scores = [
    { condition: 'Acne Vulgaris', score: acneScore, severity: acneScore > 60 ? 'severe' : acneScore > 40 ? 'moderate' : 'mild' },
    { condition: 'Rosacea', score: rosaceaScore, severity: rosaceaScore > 60 ? 'severe' : rosaceaScore > 40 ? 'moderate' : 'mild' },
    { condition: 'Eczema (Atopic Dermatitis)', score: eczemaScore, severity: eczemaScore > 60 ? 'severe' : eczemaScore > 40 ? 'moderate' : 'mild' },
    { condition: 'Psoriasis', score: psoriasisScore, severity: psoriasisScore > 60 ? 'severe' : psoriasisScore > 40 ? 'moderate' : 'mild' },
    { condition: 'Hyperpigmentation', score: melanomaScore, severity: melanomaScore > 60 ? 'severe' : melanomaScore > 40 ? 'moderate' : 'mild' }
  ]
  
  // Sort by score
  scores.sort((a, b) => b.score - a.score)
  
  // Return top match with confidence
  return {
    condition: scores[0].condition,
    confidence: Math.min(95, Math.max(50, Math.round(scores[0].score))),
    severity: scores[0].severity as 'mild' | 'moderate' | 'severe',
    analysis
  }
}
