"use client"

import { useState, type ChangeEvent } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

export default function Page() {
  const [key, setKey] = useState({
    name: '',
    description: '',
    publicKey: '',
    privateKey: '',
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setKey((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <div>
      <div className='grid gap-3 grid-cols-2'>
        <div className='space-y-2'>
          <Label>
            Name <span className='text-primary'>*</span>
          </Label>
          <Input
            name='name'
            value={key.name}
            onChange={handleChange}
            autoFocus
          />
        </div>
        <div className='space-y-2'>
          <Label>
            Description
          </Label>
          <Input
            name='description'
            value={key.description}
            onChange={handleChange}
          />
        </div>
        <div className='space-y-2 col-span-full'>
          <Label>
            Public key <span className='text-primary'>*</span>
          </Label>
          <Input
            name='publicKey'
            value={key.publicKey}
            onChange={handleChange}
          />
        </div>
        <div className='space-y-2 col-span-full'>
          <Label>
            Private key <span className='text-primary'>*</span>
          </Label>
          <Textarea
            name='privateKey'
            value={key.privateKey}
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  )
}