const MAX_REPORTED_ROUTES = 10;

function assertRecord(value, description) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${description} must be an object.`);
  }
  return value;
}

function assertStringArray(value, description) {
  if (!Array.isArray(value) || value.some((entry) => typeof entry !== 'string')) {
    throw new Error(`${description} must be an array of strings.`);
  }
  return value;
}

function formatRouteList(routes) {
  const shown = routes.slice(0, MAX_REPORTED_ROUTES);
  const suffix = routes.length > shown.length
    ? ` (and ${routes.length - shown.length} more)`
    : '';
  return `${shown.map((route) => JSON.stringify(route)).join(', ')}${suffix}`;
}

function uniqueRoutes(routes, description) {
  assertStringArray(routes, description);
  const result = new Set();
  for (const route of routes) {
    if (result.has(route)) {
      throw new Error(`${description} contains duplicates: ${JSON.stringify(route)}.`);
    }
    result.add(route);
  }
  return result;
}

function assertRouteSetEqual(actualRoutes, expectedRoutes, description) {
  const actual = uniqueRoutes(actualRoutes, `${description} routes`);
  const expected = uniqueRoutes(expectedRoutes, `${description} expected routes`);
  const missing = [...expected].filter((route) => !actual.has(route)).sort();
  const extra = [...actual].filter((route) => !expected.has(route)).sort();
  if (missing.length > 0 || extra.length > 0) {
    const details = [];
    if (missing.length > 0) {
      details.push(`missing ${formatRouteList(missing)}`);
    }
    if (extra.length > 0) {
      details.push(`extra ${formatRouteList(extra)}`);
    }
    throw new Error(`${description} route set mismatch: ${details.join('; ')}.`);
  }
}

module.exports = {assertRecord, assertRouteSetEqual, assertStringArray};
