// Map is now loaded via Mapbox iframe in index.html
// To use Mapbox vector tilesets as overlays, you must configure them in Mapbox Studio and add them to the style used in the iframe.
// The following tilesets are available for use in Mapbox Studio:
// - mapbox://tileset-source/creeljada.3x2c6qlc (fire hydrants)
// - mapbox://tileset-source/creeljada.9zjkhnwo (watershed)

// If you want to interact with the map or overlays via JavaScript, use the Mapbox GL JS API instead of Leaflet.

// To display fire hydrants and watershed data:
// 1. Add the above tilesets as layers in your Mapbox Studio style (the one referenced in the iframe in index.html).
// 2. Adjust their styling and visibility in Mapbox Studio as needed.
// 3. The iframe will automatically show these layers when you save and publish your style.