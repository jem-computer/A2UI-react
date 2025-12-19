/**
 * Processor exports - Core message processing and data binding.
 */

export { ComponentTree, type ResolvedComponent, type DataAccessor } from './ComponentTree.js';
export { PathResolver } from './PathResolver.js';
export { useA2UIStore, type Surface } from './store.js';
export { getData, setData, removeData, hasData } from './dataHelpers.js';

// Legacy exports for backwards compatibility (deprecated)
export { DataStore } from './DataStore.js';
export { MessageProcessor, type SubscriptionCallback } from './MessageProcessor.js';
