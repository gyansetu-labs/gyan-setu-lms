// Load .env files
import 'dotenv/config'

// Add DOM matchers such as toBeInTheDocument()
import '@testing-library/jest-dom/vitest'

import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Remove rendered components so tests do not affect each other
afterEach(cleanup)
