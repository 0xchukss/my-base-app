'use client'

import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import type { Guide } from '@/types/guide'

interface GuideViewerProps {
  guide: Guide
  onClose: () => void
}

export function GuideViewer({ guide, onClose }: GuideViewerProps): JSX.Element {
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] flex flex-col">
        <CardHeader className="flex-shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">{guide.category}</Badge>
                <span className="text-sm text-gray-500">{guide.fileName}</span>
              </div>
              <CardTitle className="text-2xl">{guide.title}</CardTitle>
              <CardDescription className="mt-2">
                Uploaded on {formatDate(guide.uploadedAt)}
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
          <ScrollArea className="h-full pr-4">
            <div className="whitespace-pre-wrap font-mono text-sm">
              {guide.content}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
