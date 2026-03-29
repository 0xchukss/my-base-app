'use client'

import { Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { ChangeEvent } from 'react'

interface GuideUploaderProps {
  onUpload: (files: FileList | null) => Promise<void>
  isUploading: boolean
}

export function GuideUploader({ onUpload, isUploading }: GuideUploaderProps): JSX.Element {
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>): void => {
    onUpload(e.target.files)
  }

  return (
    <div>
      <input
        type="file"
        id="file-upload"
        className="hidden"
        multiple
        accept=".txt,.md,.pdf"
        onChange={handleFileChange}
        disabled={isUploading}
      />
      <label htmlFor="file-upload">
        <Button
          type="button"
          className="w-full"
          disabled={isUploading}
          onClick={() => document.getElementById('file-upload')?.click()}
        >
          <Upload className="mr-2 h-4 w-4" />
          {isUploading ? 'Uploading...' : 'Upload Guides'}
        </Button>
      </label>
    </div>
  )
}
