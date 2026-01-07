import { useState, useEffect } from 'react'
import { pluginRegistry, Plugin, PluginRegistryListener } from '@slotkitjs/core'

type PluginRegistryEvent = Parameters<PluginRegistryListener>[0]

/**
 * Hook to get all plugins for a slot
 */
export function usePluginsForSlot(slotName: string): Plugin[] {
  const [plugins, setPlugins] = useState<Plugin[]>(
    () => pluginRegistry.getPluginsForSlot(slotName)
  )

  useEffect(() => {
    const unsubscribe = pluginRegistry.subscribe((event: PluginRegistryEvent) => {
      const currentPlugins = pluginRegistry.getPluginsForSlot(slotName)
      const pluginIds = new Set(currentPlugins.map((p) => p.id))
      
      if (
        (event.type === 'register' && event.plugin?.slots?.includes(slotName)) ||
        (event.type === 'unregister' && pluginIds.has(event.pluginId)) ||
        (event.type === 'state-change' && pluginIds.has(event.pluginId))
      ) {
        setPlugins(currentPlugins)
      }
    })

    return () => {
      unsubscribe()
    }
  }, [slotName])

  return plugins
}

/**
 * Hook to get all registered plugins
 */
export function useAllPlugins(): Plugin[] {
  const [plugins, setPlugins] = useState<Plugin[]>([])

  useEffect(() => {
    // Note: pluginRegistry doesn't have getAllPlugins method,
    // so we'll need to track plugins via subscription
    const pluginIds = new Set<string>()
    
    const unsubscribe = pluginRegistry.subscribe((event: PluginRegistryEvent) => {
      if (event.type === 'register' && event.plugin) {
        pluginIds.add(event.pluginId)
        // Rebuild plugins list
        const newPlugins: Plugin[] = []
        pluginIds.forEach(id => {
          const plugin = pluginRegistry.getPlugin(id)
          if (plugin) newPlugins.push(plugin)
        })
        setPlugins(newPlugins)
      } else if (event.type === 'unregister') {
        pluginIds.delete(event.pluginId)
        setPlugins(prev => prev.filter(p => p.id !== event.pluginId))
      }
    })

    return () => {
      unsubscribe()
    }
  }, [])

  return plugins
}

