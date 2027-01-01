import type { NextConfig } from 'next'

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  outputFileTracingExcludes: { '/*': ['./.private/**/*', './.env*'] },
}

export default config
