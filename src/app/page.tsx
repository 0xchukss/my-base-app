'use client'

import { useAccount } from 'wagmi'; // Standard Web3 way
import { useState, useEffect } from 'react'
import { Search, FileText } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import type { Guide } from '@/types/guide'
import { GuideUploader } from '@/components/guide-uploader'
import { GuideViewer } from '@/components/guide-viewer'
import { GuideCard } from '@/components/guide-card'

// --- DELETED: Farcaster SDK imports (they are no longer needed) ---

export default function GuidesApp(): JSX.Element {
  // 1. ADDED THIS HERE: Standard wallet connection
  const { address, isConnected } = useAccount();

  // --- DELETED: tryAddMiniApp useEffect ---
  // --- DELETED: initializeFarcaster useEffect ---
  // --- DELETED: useQuickAuth and useIsInFarcaster ---

  const [guides, setGuides] = useState<Guide[]>([])
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null)
  const [isUploading, setIsUploading] = useState<boolean>(false)

  // Load from localStorage
  useEffect(() => {
    const storedGuides = localStorage.getItem('guides')
    if (storedGuides) {
      try {
        setGuides(JSON.parse(storedGuides))
      } catch (error) {
        console.error('Failed to parse guides:', error)
      }
    }
  }, [])

  const saveGuides = (newGuides: Guide[]): void => {
    setGuides(newGuides)
    localStorage.setItem('guides', JSON.stringify(newGuides))
  }

  const handleFileUpload = async (files: FileList | null): Promise<void> => {
    if (!files || files.length === 0) return
    setIsUploading(true)
    const newGuides: Guide[] = []
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const reader = new FileReader()
      await new Promise<void>((resolve) => {
        reader.onload = (e: ProgressEvent<FileReader>): void => {
          const content = e.target?.result as string
          const guide: Guide = {
            id: Date.now().toString() + i,
            title: file.name.replace(/\.[^/.]+$/, ''),
            content: content,
            category: detectCategory(file.name),
            fileType: file.type || 'text/plain',
            fileName: file.name,
            uploadedAt: new Date().toISOString(),
            size: file.size
          }
          newGuides.push(guide)
          resolve()
        }
        reader.readAsText(file)
      })
    }
    const updatedGuides = [...guides, ...newGuides]
    saveGuides(updatedGuides)
    setIsUploading(false)
    toast.success(`${newGuides.length} guide(s) uploaded successfully!`)
  }

  const detectCategory = (fileName: string): string => {
    const lower = fileName.toLowerCase()
    if (lower.includes('airdrop')) return 'Airdrop'
    if (lower.includes('tutorial')) return 'Tutorial'
    if (lower.includes('guide')) return 'Guide'
    return 'Other'
  }

  const handleDelete = (id: string): void => {
    const updatedGuides = guides.filter((guide: Guide) => guide.id !== id)
    saveGuides(updatedGuides)
    toast.success('Guide deleted')
    if (selectedGuide?.id === id) {
      setSelectedGuide(null)
    }
  }

  const filteredGuides = guides.filter((guide: Guide) =>
    guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guide.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const categoryCounts: Record<string, number> = guides.reduce((acc: Record<string, number>, guide: Guide) => {
    acc[guide.category] = (acc[guide.category] || 0) + 1
    return acc
  }, {})

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 py-8 pt-16 md:pt-8">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-2">Guides Library</h1>
            <p className="text-gray-600">Upload and manage your airdrop guides</p>
          </div>
          
          {/* OPTIONAL: Show the user's connected wallet address */}
          {isConnected && (
            <Badge variant="outline" className="font-mono">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Total Guides</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{guides.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {Object.entries(categoryCounts).map(([category, count]) => (
                  <Badge key={category} variant="secondary">
                    {category} ({count})
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Quick Upload</CardTitle>
            </CardHeader>
            <CardContent>
              <GuideUploader onUpload={handleFileUpload} isUploading={isUploading} />
            </CardContent>
          </Card>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Search guides by title or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {filteredGuides.length === 0 ? (
          <Card className="py-12">
            <CardContent className="text-center">
              <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {guides.length === 0 ? 'No guides yet' : 'No guides found'}
              </h3>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGuides.map((guide: Guide) => (
              <GuideCard
                key={guide.id}
                guide={guide}
                onView={() => setSelectedGuide(guide)}
                onDelete={() => handleDelete(guide.id)}
              />
            ))}
          </div>
        )}

        {selectedGuide && (
          <GuideViewer
            guide={selectedGuide}
            onClose={() => setSelectedGuide(null)}
          />
        )}
      </div>
    </div>
  )
}