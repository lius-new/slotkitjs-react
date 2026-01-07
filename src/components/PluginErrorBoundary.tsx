import React from 'react'

interface PluginErrorBoundaryProps {
  pluginId: string
  children: React.ReactNode
}

interface PluginErrorBoundaryState {
  hasError: boolean
  error?: Error
}

/**
 * Error Boundary component - Isolates plugin errors
 */
export class PluginErrorBoundary extends React.Component<
  PluginErrorBoundaryProps,
  PluginErrorBoundaryState
> {
  constructor(props: PluginErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): PluginErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // Log error to console for debugging
    // Note: In production, consider sending to error tracking service
    console.error(`[ERROR] Plugin ${this.props.pluginId} crashed:`, error, errorInfo)
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div
          style={{
            padding: '1rem',
            background: '#fee',
            border: '1px solid #fcc',
            borderRadius: '4px',
            color: '#c33'
          }}
        >
          <strong>Plugin Load Error</strong>
          <p>Plugin "{this.props.pluginId}" failed to load</p>
          {this.state.error && (
            <details style={{ marginTop: '0.5rem' }}>
              <summary>Error Details</summary>
              <pre style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
                {this.state.error.message}
              </pre>
            </details>
          )}
        </div>
      )
    }

    return this.props.children
  }
}

