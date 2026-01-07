import React, { useState, useEffect } from 'react'
import { pluginRegistry, PluginState } from '@slotkitjs/core'
import { PluginErrorBoundary } from './PluginErrorBoundary'

export interface SlotProps {
  name: string
  children?: React.ReactNode
  [key: string]: any
}

/**
 * Slot component - Renders plugins to the specified slot position
 * Reads plugins directly from registry on each render to ensure we always have the latest state
 */
export const Slot: React.FC<SlotProps> = ({ name, children, ...props }) => {
  const [, setUpdateCounter] = useState(0)

  useEffect(() => {
    const unsubscribe = pluginRegistry.subscribe(() => {
      setUpdateCounter(prev => prev + 1)
    })

    return unsubscribe
  }, [name])

  const plugins = pluginRegistry.getPluginsForSlot(name)

  return (
    <div className={`slot slot-${name}`}>
      {children}

      {/* Render plugins */}
      {plugins.map((plugin: any, index: number) => {
        const PluginComponent = plugin.component as React.ComponentType<any>
        const pluginState = pluginRegistry.getPluginState(plugin.id)
        
        return (
          <PluginErrorBoundary key={`${plugin.id}-${name}-${index}`} pluginId={plugin.id}>
            <div className={`plugin plugin-${plugin.id}`}>
              {pluginState === PluginState.LOADING && (
                <div
                  style={{
                    padding: '0.5rem',
                    background: '#fff3cd',
                    border: '1px solid #ffc107',
                    borderRadius: '4px',
                    marginBottom: '0.5rem',
                    fontSize: '0.875rem'
                  }}
                >
                  Plugin "{plugin.name}" loading...
                </div>
              )}
              {pluginState === PluginState.ERROR && (
                <div
                  style={{
                    padding: '0.5rem',
                    background: '#f8d7da',
                    border: '1px solid #f5c6cb',
                    borderRadius: '4px',
                    marginBottom: '0.5rem',
                    fontSize: '0.875rem',
                    color: '#721c24'
                  }}
                >
                  Plugin "{plugin.name}" failed to load
                </div>
              )}
              {pluginState === PluginState.LOADED && (
                <PluginComponent {...props} />
              )}
            </div>
          </PluginErrorBoundary>
        )
      })}
    </div>
  )
}
