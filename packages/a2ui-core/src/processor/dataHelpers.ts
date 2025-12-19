/**
 * Simple data helpers using PathResolver for JSON Pointer access.
 *
 * These replace DataStore with minimal, focused functions.
 */

import { PathResolver } from './PathResolver.js';

const resolver = new PathResolver();

/**
 * Get value at JSON Pointer path.
 */
export function getData(obj: any, path: string): any {
  if (path === '/') return obj;

  const segments = resolver.toSegments(path);
  let current = obj;

  for (const segment of segments) {
    if (current == null) return null;
    current = current[segment];
  }

  return current;
}

/**
 * Set value at JSON Pointer path, creating intermediate objects/arrays as needed.
 */
export function setData(obj: any, path: string, value: any): any {
  if (path === '/') return value;

  const segments = resolver.toSegments(path);
  const result = obj || {};
  let current = result;

  for (let i = 0; i < segments.length - 1; i++) {
    const segment = segments[i];
    const nextSegment = segments[i + 1];

    // If next segment is a number, create array; otherwise object
    const shouldBeArray = /^\d+$/.test(nextSegment);

    if (current[segment] == null) {
      current[segment] = shouldBeArray ? [] : {};
    }

    current = current[segment];
  }

  const lastSegment = segments[segments.length - 1];
  current[lastSegment] = value;

  return result;
}

/**
 * Remove value at JSON Pointer path.
 */
export function removeData(obj: any, path: string): any {
  if (path === '/') return {};

  const segments = resolver.toSegments(path);
  const result = { ...obj };
  let current = result;

  for (let i = 0; i < segments.length - 1; i++) {
    const segment = segments[i];
    if (current[segment] == null) return result;

    // Clone nested objects to maintain immutability
    current[segment] = Array.isArray(current[segment])
      ? [...current[segment]]
      : { ...current[segment] };
    current = current[segment];
  }

  const lastSegment = segments[segments.length - 1];

  if (Array.isArray(current)) {
    current.splice(Number(lastSegment), 1);
  } else {
    delete current[lastSegment];
  }

  return result;
}

/**
 * Check if path exists.
 */
export function hasData(obj: any, path: string): boolean {
  return getData(obj, path) != null;
}
