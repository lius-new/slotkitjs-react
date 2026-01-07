import { useState, useEffect } from 'react'
import { pluginRegistry, Plugin, PluginState, PluginRegistryListener } from '@slotkitjs/core'

type PluginRegistryEvent = Parameters<PluginRegistryListener>[0]

/**
 * Hook to get a plugin by ID
 */
export function usePlugin(pluginId: string): Plugin | undefined {
  const [plugin, setPlugin] = useState<Plugin | undefined>(
    () => pluginRegistry.getPlugin(pluginId)
  )

  useEffect(() => {
    const unsubscribe = pluginRegistry.subscribe((event: PluginRegistryEvent) => {
      if (event.pluginId === pluginId) {
        if (event.type === 'register' || event.type === 'state-change') {
          setPlugin(pluginRegistry.getPlugin(pluginId))
        } else if (event.type === 'unregister') {
          setPlugin(undefined)
        }
      }
    })

    return () => {
      unsubscribe()
    }
  }, [pluginId])

  return plugin
}

/**
 * Hook to get plugin state
 */
export function usePluginState(pluginId: string): PluginState {
  const [state, setState] = useState<PluginState>(
    () => pluginRegistry.getPluginState(pluginId)
  )

  useEffect(() => {
    const unsubscribe = pluginRegistry.subscribe((event: PluginRegistryEvent) => {
      if (event.pluginId === pluginId && event.type === 'state-change') {
        setState(event.state || PluginState.IDLE)
      }
    })

    return () => {
      unsubscribe()
    }
  }, [pluginId])

  return state
}

