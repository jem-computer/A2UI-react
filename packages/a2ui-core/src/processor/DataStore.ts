/**
 * DataStore - Reactive data model storage with JSON Pointer access.
 *
 * The DataStore manages the data model for a surface, providing get/set/remove
 * operations using JSON Pointer paths. All mutations trigger the parent
 * MessageProcessor to notify subscribers.
 */

import { PathResolver } from './PathResolver.js';

export class DataStore {
  private data: any = {};
  private resolver = new PathResolver();

  /**
   * Retrieves data at a JSON Pointer path.
   *
   * @param path - JSON Pointer path (e.g., "/users/0/name")
   * @returns The value at the path, or null if not found
   *
   * @example
   * store.set("/user/name", "Alice");
   * store.get("/user/name")      // => "Alice"
   * store.get("/user")           // => { name: "Alice" }
   * store.get("/")               // => { user: { name: "Alice" } }
   * store.get("/nonexistent")    // => null
   */
  get(path: string): any {
    if (path === '/') {
      return this.data;
    }

    const segments = this.resolver.toSegments(path);
    let current = this.data;

    for (const segment of segments) {
      if (current === null || current === undefined) {
        return null;
      }

      if (Array.isArray(current)) {
        const index = parseInt(segment, 10);
        if (isNaN(index) || index < 0 || index >= current.length) {
          return null;
        }
        current = current[index];
      } else if (typeof current === 'object') {
        current = current[segment];
      } else {
        return null;
      }
    }

    return current;
  }

  /**
   * Sets data at a JSON Pointer path, creating intermediate objects as needed.
   *
   * @param path - JSON Pointer path (e.g., "/users/0/name")
   * @param value - Value to set
   *
   * @example
   * store.set("/user/name", "Alice");
   * store.set("/users/0/name", "Bob");
   * store.set("/", { user: { name: "Charlie" } });
   */
  set(path: string, value: any): void {
    if (path === '/') {
      // Replace root
      this.data = value;
      return;
    }

    const segments = this.resolver.toSegments(path);
    const lastSegment = segments[segments.length - 1];
    const parentPath = this.resolver.getParent(path);

    // Ensure parent path exists
    this.ensurePath(parentPath);

    // Set value at path
    const parent = this.get(parentPath);
    if (parent === null) {
      throw new Error(`Cannot set value at ${path}: parent path ${parentPath} not found`);
    }

    if (Array.isArray(parent)) {
      const index = parseInt(lastSegment, 10);
      if (!isNaN(index) && index >= 0) {
        // Extend array if necessary
        while (parent.length <= index) {
          parent.push(null);
        }
        parent[index] = value;
      }
    } else if (typeof parent === 'object') {
      parent[lastSegment] = value;
    }
  }

  /**
   * Removes data at a JSON Pointer path.
   *
   * @param path - JSON Pointer path (e.g., "/users/0/name")
   *
   * @example
   * store.set("/user/name", "Alice");
   * store.remove("/user/name");
   * store.get("/user/name")  // => undefined
   */
  remove(path: string): void {
    if (path === '/') {
      this.data = {};
      return;
    }

    const segments = this.resolver.toSegments(path);
    const lastSegment = segments[segments.length - 1];
    const parentPath = this.resolver.getParent(path);
    const parent = this.get(parentPath);

    if (!parent) return;

    if (Array.isArray(parent)) {
      const index = parseInt(lastSegment, 10);
      if (!isNaN(index) && index >= 0 && index < parent.length) {
        parent.splice(index, 1);
      }
    } else if (typeof parent === 'object') {
      delete parent[lastSegment];
    }
  }

  /**
   * Ensures all intermediate paths exist, creating objects as needed.
   *
   * @param path - Path to ensure exists
   *
   * @example
   * ensurePath("/users/0/profile")
   * // Creates: { users: [{ profile: {} }] }
   */
  private ensurePath(path: string): void {
    if (path === '/') return;

    const segments = this.resolver.toSegments(path);
    let current = this.data;

    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i];
      const nextSegment = segments[i + 1];

      // Determine if next level should be array or object
      const isNextArray = nextSegment !== undefined && /^\d+$/.test(nextSegment);

      if (current[segment] === undefined || current[segment] === null) {
        current[segment] = isNextArray ? [] : {};
      }

      current = current[segment];
    }
  }

  /**
   * Checks if a path exists in the data model.
   *
   * @param path - JSON Pointer path
   * @returns true if path exists, false otherwise
   */
  has(path: string): boolean {
    return this.get(path) !== null && this.get(path) !== undefined;
  }

  /**
   * Clears all data from the store.
   */
  clear(): void {
    this.data = {};
  }

  /**
   * Returns a deep clone of the data at a path.
   * Useful for preventing external mutations.
   *
   * @param path - JSON Pointer path
   * @returns Deep clone of the data
   */
  getClone(path: string): any {
    const value = this.get(path);
    if (value === null || value === undefined) return value;
    return JSON.parse(JSON.stringify(value));
  }
}
