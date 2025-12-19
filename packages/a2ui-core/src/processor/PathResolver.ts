/**
 * PathResolver - JSON Pointer path resolution for data binding.
 *
 * Handles both relative and absolute paths according to the A2UI spec:
 * - Absolute paths start with "/" (e.g., "/users/0/name")
 * - Relative paths don't start with "/" (e.g., "name", "firstName")
 * - Relative paths are resolved against the current dataContextPath
 * - Special paths: "." or "" refer to the current context
 */

export class PathResolver {
  /**
   * Resolves a path (relative or absolute) against a data context path.
   *
   * @param path - The path to resolve (e.g., "firstName" or "/users/0/firstName")
   * @param dataContextPath - The current data context (e.g., "/users/0")
   * @returns Normalized absolute path
   *
   * @example
   * resolver.resolve("name", "/users/0")     // => "/users/0/name"
   * resolver.resolve("/company", "/users/0") // => "/company"
   * resolver.resolve(".", "/users/0")        // => "/users/0"
   * resolver.resolve("", "/")                // => "/"
   */
  resolve(path: string, dataContextPath: string = '/'): string {
    // Absolute paths start with /
    if (path.startsWith('/')) {
      return this.normalize(path);
    }

    // Special case: empty or "." means use context path as-is
    if (path === '.' || path === '') {
      return this.normalize(dataContextPath);
    }

    // Relative path: append to context
    const normalized = this.normalize(dataContextPath);
    return normalized === '/' ? `/${path}` : `${normalized}/${path}`;
  }

  /**
   * Normalizes a path by removing trailing slashes and ensuring leading slash.
   *
   * @param path - Path to normalize
   * @returns Normalized path
   *
   * @example
   * normalize("/users/0/")   // => "/users/0"
   * normalize("users/0")     // => "/users/0"
   * normalize("/")           // => "/"
   */
  private normalize(path: string): string {
    if (!path || path === '/') return '/';

    // Remove trailing slashes
    let normalized = path.endsWith('/') ? path.slice(0, -1) : path;

    // Ensure leading slash
    if (!normalized.startsWith('/')) {
      normalized = `/${normalized}`;
    }

    return normalized;
  }

  /**
   * Splits a JSON Pointer path into segments.
   *
   * @param path - Path to split
   * @returns Array of path segments
   *
   * @example
   * toSegments("/users/0/name")  // => ["users", "0", "name"]
   * toSegments("/")              // => []
   * toSegments("/company")       // => ["company"]
   */
  toSegments(path: string): string[] {
    return this.normalize(path)
      .split('/')
      .filter((s) => s.length > 0);
  }

  /**
   * Joins path segments into a normalized path.
   *
   * @param segments - Array of path segments
   * @returns Normalized path
   *
   * @example
   * fromSegments(["users", "0", "name"])  // => "/users/0/name"
   * fromSegments([])                      // => "/"
   */
  fromSegments(segments: string[]): string {
    if (segments.length === 0) return '/';
    return '/' + segments.join('/');
  }

  /**
   * Gets the parent path of a given path.
   *
   * @param path - Child path
   * @returns Parent path
   *
   * @example
   * getParent("/users/0/name")  // => "/users/0"
   * getParent("/users")         // => "/"
   * getParent("/")              // => "/"
   */
  getParent(path: string): string {
    const segments = this.toSegments(path);
    if (segments.length === 0) return '/';
    return this.fromSegments(segments.slice(0, -1));
  }

  /**
   * Gets the last segment of a path.
   *
   * @param path - Path to get segment from
   * @returns Last segment, or empty string if path is root
   *
   * @example
   * getLastSegment("/users/0/name")  // => "name"
   * getLastSegment("/users")         // => "users"
   * getLastSegment("/")              // => ""
   */
  getLastSegment(path: string): string {
    const segments = this.toSegments(path);
    return segments[segments.length - 1] || '';
  }
}
