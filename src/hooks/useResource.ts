/**
 * React hooks for Resource Registry
 * 
 * Provides hooks to access resources from the resource registry.
 */

import { useState, useEffect } from 'react'
import type { ResourceRegistry } from '@slotkitjs/core'

// Global resource registry instance
// This should be initialized by the application
let globalResourceRegistry: ResourceRegistry | null = null

/**
 * Set the global resource registry instance
 * This should be called during application initialization
 */
export function setResourceRegistry(registry: ResourceRegistry): void {
  globalResourceRegistry = registry
}

/**
 * Get the global resource registry instance
 */
export function getResourceRegistry(): ResourceRegistry | null {
  return globalResourceRegistry
}

/**
 * Hook to get a resource by ID
 * 
 * @param id - Resource identifier
 * @returns The resource value or null if not found
 * 
 * @example
 * ```tsx
 * const MyComponent = () => {
 *   const Button = useResource<React.ComponentType>('ui.button')
 *   
 *   if (!Button) {
 *     return <div>Button component not available</div>
 *   }
 *   
 *   return <Button>Click me</Button>
 * }
 * ```
 */
export function useResource<T>(id: string): T | null {
  const [resource, setResource] = useState<T | null>(() => {
    if (!globalResourceRegistry) {
      console.warn('Resource registry not initialized. Call setResourceRegistry() first.')
      return null
    }
    return globalResourceRegistry.get<T>(id)
  })

  useEffect(() => {
    if (!globalResourceRegistry) {
      return
    }

    // Get the current resource value
    const currentResource = globalResourceRegistry.get<T>(id)
    setResource(currentResource)

    // Note: The current ResourceRegistry implementation doesn't have
    // a subscription mechanism. If needed in the future, we can add
    // an event emitter to notify when resources change.
  }, [id])

  return resource
}

/**
 * Hook to get all resources of a specific type
 * 
 * @param type - Resource type
 * @returns Array of resource values
 * 
 * @example
 * ```tsx
 * const PluginList = () => {
 *   const plugins = useResourcesByType<PluginInfo>('plugin')
 *   
 *   return (
 *     <ul>
 *       {plugins.map(plugin => (
 *         <li key={plugin.id}>{plugin.name}</li>
 *       ))}
 *     </ul>
 *   )
 * }
 * ```
 */
export function useResourcesByType<T>(type: string): T[] {
  const [resources, setResources] = useState<T[]>(() => {
    if (!globalResourceRegistry) {
      console.warn('Resource registry not initialized. Call setResourceRegistry() first.')
      return []
    }
    return globalResourceRegistry.getByType<T>(type)
  })

  useEffect(() => {
    if (!globalResourceRegistry) {
      return
    }

    // Get the current resources
    const currentResources = globalResourceRegistry.getByType<T>(type)
    setResources(currentResources)

    // Note: The current ResourceRegistry implementation doesn't have
    // a subscription mechanism. If needed in the future, we can add
    // an event emitter to notify when resources change.
  }, [type])

  return resources
}
