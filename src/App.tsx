import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Upload, Loader2, CheckCircle2, AlertCircle, Camera } from 'lucide-react'
import { analyzeImageData, determineCondition } from '@/lib/imageAnalysis'
import { skinConditions } from '@/lib/conditionsData'

interface AnalysisResult {
  condition: string
  confidence: number
  severity: 'mild' | 'moderate' | 'severe'
  description: string
  recommendations: string[]
  treatmentOptions: string[]
}

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setSelectedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setSelectedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const analyzeImage = async () => {
    if (!selectedImage) return

    setIsAnalyzing(true)
    setAnalysisProgress(0)

    try {
      // Progress simulation
      const progressInterval = setInterval(() => {
        setAnalysisProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 300)

      // Load and analyze the actual image
      const img = new Image()
      img.src = selectedImage

      await new Promise((resolve, reject) => {
        img.onload = resolve
        img.onerror = reject
      })

      // Create canvas and get image data
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      
      if (!ctx) {
        throw new Error('Could not get canvas context')
      }

      // Resize for analysis (smaller is faster)
      const maxSize = 400
      let width = img.width
      let height = img.height
      
      if (width > height && width > maxSize) {
        height = (height / width) * maxSize
        width = maxSize
      } else if (height > maxSize) {
        width = (width / height) * maxSize
        height = maxSize
      }

      canvas.width = width
      canvas.height = height
      ctx.drawImage(img, 0, 0, width, height)

      // Get pixel data
      const imageData = ctx.getImageData(0, 0, width, height)
      
      // Analyze the image
      const analysisData = analyzeImageData(imageData)
      const detectedCondition = determineCondition(analysisData)

      clearInterval(progressInterval)
      setAnalysisProgress(100)

      // Get condition details
      const conditionData = skinConditions[detectedCondition.condition as keyof typeof skinConditions]

      const result: AnalysisResult = {
        condition: detectedCondition.condition,
        confidence: detectedCondition.confidence,
        severity: detectedCondition.severity,
        description: conditionData.description,
        recommendations: conditionData.recommendations,
        treatmentOptions: conditionData.treatmentOptions
      }

      setAnalysisResult(result)
      setShowResults(true)
    } catch (error) {
      console.error('Analysis error:', error)
      alert('Failed to analyze image. Please try again.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const reset = () => {
    setSelectedImage(null)
    setShowResults(false)
    setAnalysisResult(null)
    setAnalysisProgress(0)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'mild':
        return 'bg-green-100 text-green-800'
      case 'moderate':
        return 'bg-yellow-100 text-yellow-800'
      case 'severe':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Camera className="w-10 h-10 text-primary" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              SkinAnalyzer AI
            </h1>
          </div>
          <p className="text-xl text-muted-foreground">
            Professional AI-Powered Skin Condition Analysis
          </p>
        </header>

        <main className="max-w-4xl mx-auto">
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle>Upload Your Photo</CardTitle>
              <CardDescription>
                Upload a clear photo of the affected skin area for instant AI analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!selectedImage ? (
                <div
                  className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-12 text-center hover:border-primary/50 transition-all cursor-pointer bg-muted/5"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-lg font-medium text-foreground mb-2">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-muted-foreground">
                    PNG, JPG, JPEG up to 10MB
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative rounded-lg overflow-hidden border">
                    <img
                      src={selectedImage}
                      alt="Selected skin"
                      className="w-full h-auto max-h-96 object-contain"
                    />
                  </div>

                  {isAnalyzing && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Analyzing image...
                        </span>
                        <span className="font-medium">{analysisProgress}%</span>
                      </div>
                      <Progress value={analysisProgress} className="h-2" />
                    </div>
                  )}

                  <div className="flex gap-3">
                    <Button
                      onClick={analyzeImage}
                      disabled={isAnalyzing || !selectedImage}
                      className="flex-1"
                      size="lg"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="mr-2 h-4 w-4" />
                          Analyze Image
                        </>
                      )}
                    </Button>
                    <Button
                      onClick={reset}
                      variant="outline"
                      disabled={isAnalyzing}
                      size="lg"
                    >
                      Reset
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results Modal */}
          <Dialog open={showResults} onOpenChange={setShowResults}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                  Analysis Complete
                </DialogTitle>
                <DialogDescription>
                  Here are the results of your skin condition analysis
                </DialogDescription>
              </DialogHeader>

              {analysisResult && (
                <div className="space-y-6">
                  {/* Analyzed Image */}
                  {selectedImage && (
                    <div className="rounded-lg overflow-hidden border">
                      <img
                        src={selectedImage}
                        alt="Analyzed skin"
                        className="w-full h-auto max-h-64 object-contain bg-muted"
                      />
                    </div>
                  )}

                  {/* Condition and Confidence */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">{analysisResult.condition}</h3>
                      <Badge className={getSeverityColor(analysisResult.severity)}>
                        {analysisResult.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Confidence Level</span>
                        <span className="font-medium">{analysisResult.confidence}%</span>
                      </div>
                      <Progress value={analysisResult.confidence} className="h-2" />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <h4 className="font-semibold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      Description
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {analysisResult.description}
                    </p>
                  </div>

                  {/* Recommendations */}
                  <div className="space-y-2">
                    <h4 className="font-semibold">Recommended Actions</h4>
                    <ul className="space-y-2">
                      {analysisResult.recommendations.map((rec, idx) => (
                        <li key={idx} className="flex gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Treatment Options */}
                  <div className="space-y-2">
                    <h4 className="font-semibold">Treatment Options</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {analysisResult.treatmentOptions.map((treatment, idx) => (
                        <div
                          key={idx}
                          className="p-3 bg-muted/50 rounded-md text-sm"
                        >
                          {treatment}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Disclaimer */}
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-xs text-yellow-800">
                      <strong>Medical Disclaimer:</strong> This AI analysis is for informational purposes only
                      and should not replace professional medical advice. Please consult with a qualified
                      dermatologist or healthcare provider for proper diagnosis and treatment.
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button onClick={reset} className="flex-1">
                      Analyze Another Image
                    </Button>
                    <Button onClick={() => setShowResults(false)} variant="outline">
                      Close
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </main>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>© 2026 SkinAnalyzer AI. For educational purposes only.</p>
        </footer>
      </div>
    </div>
  )
}

export default App
