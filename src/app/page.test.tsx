import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import HomePage from '@/app/page'

describe('HomePage', () => {
  it('renders the branding text', () => {
    render(<HomePage />)
    const heading = screen.getByText(/AgentForge/i)
    expect(heading).toBeInTheDocument()
  })
})
