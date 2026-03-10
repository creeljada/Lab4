// Initialize Mapbox GL JS map
mapboxgl.accessToken = 'pk.eyJ1IjoiY3JlZWxqYWRhIiwiYSI6ImNtbTJjbmg5dDA1cGIycnE3N3BvanlwYm4ifQ.aJ1x0inHYRG8G3uyrPqLJA';
const map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/mapbox/streets-v12',
  center: [-123.2620, 44.5646], // Corvallis, Oregon
  zoom: 13
});
// Expand map to fullscreen and make title overlay adjust on scroll
window.addEventListener('scroll', function () {
	const title = document.getElementById('map-title');
	if (!title) return;
	if (window.scrollY > 30) {
		title.classList.add('scrolled');
	} else {
		title.classList.remove('scrolled');
	}
});

// MapBox Code
//
map.on('load', () => {
      // Add local GeoJSON for storm basins
      map.addSource('storm-basins', {
        type: 'geojson',
        data: 'Storm_Basins.geojson'
      });
      map.addLayer({
        id: 'storm-basins-fill',
        type: 'fill',
        source: 'storm-basins',
        paint: {
          'fill-color': '#e75480', // pink
          'fill-opacity': 0.3
        }
      });

      // Add popup for storm basins
      map.on('click', 'storm-basins-fill', (e) => {
        if (!e.features || !e.features.length) return;
        const feature = e.features[0];
        const coordinates = e.lngLat;
        const props = feature.properties;
        let description = '<strong>Storm Basin Info</strong><br>';
        for (const key in props) {
          description += `<strong>${key}:</strong> ${props[key]}<br>`;
        }
        new mapboxgl.Popup()
          .setLngLat(coordinates)
          .setHTML(description)
          .addTo(map);
      });
      map.on('mouseenter', 'storm-basins-fill', () => {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', 'storm-basins-fill', () => {
        map.getCanvas().style.cursor = '';
      });
    // Add Mapbox vector source for watersheds
    map.addSource('watersheds', {
      type: 'vector',
      url: 'mapbox://creeljada.9zjkhnwo',
      promoteId: 'id' // Remove or change if your layer uses a different id property
    });
    map.addLayer({
      id: 'watershed-fill',
      type: 'fill',
      source: 'watersheds',
      'source-layer': 'YOUR_WATERSHED_LAYER', // <-- Replace with actual source-layer name
      paint: {
        'fill-color': '#a0c4ff',
        'fill-opacity': 0.3
      }
    });
  map.addSource('hydrants', {
    type: 'geojson',
    data: 'Water_Hydrant.geojson'
  });
  map.addLayer({
    id: 'hydrant-points',
    type: 'circle',
    source: 'hydrants',
    paint: {
      'circle-radius': 3,
      'circle-color': [
        'case',
        ['boolean', ['feature-state', 'hover'], false],
        '#00ffff', // color when hovered
        '#e75480'  // default color
      ]
    }
  });

  // Hover effect
  let hoveredFeatureId = null;
  map.on('mousemove', 'hydrant-points', (e) => {
    if (e.features.length > 0) {
      if (hoveredFeatureId !== null) {
        map.setFeatureState(
          { source: 'hydrants', id: hoveredFeatureId },
          { hover: false }
        );
      }
      hoveredFeatureId = e.features[0].id;
      map.setFeatureState(
        { source: 'hydrants', id: hoveredFeatureId },
        { hover: true }
      );
    }
  });
  map.on('mouseleave', 'hydrant-points', () => {
    if (hoveredFeatureId !== null) {
      map.setFeatureState(
        { source: 'hydrants', id: hoveredFeatureId },
        { hover: false }
      );
    }
    hoveredFeatureId = null;
  });

  // Show popup with hydrant data on click
  map.on('click', 'hydrant-points', (e) => {
    if (!e.features || !e.features.length) return;
    const feature = e.features[0];
    const coordinates = feature.geometry.coordinates.slice();
    // Build popup HTML from properties (customize as needed)
    const props = feature.properties;
    let description = '<strong>Hydrant Info</strong><br>';
    for (const key in props) {
      description += `<strong>${key}:</strong> ${props[key]}<br>`;
    }
    new mapboxgl.Popup()
      .setLngLat(coordinates)
      .setHTML(description)
      .addTo(map);
  });
});
let hoveredFeatureId = null;

map.on('mousemove', 'hydrant-points', (e) => {
  if (e.features.length > 0) {
    if (hoveredFeatureId !== null) {
      map.setFeatureState(
        { source: 'hydrants', sourceLayer: 'YOUR_SOURCE_LAYER_NAME', id: hoveredFeatureId },
        { hover: false }
      );
    }
    hoveredFeatureId = e.features[0].id;
    map.setFeatureState(
      { source: 'hydrants', sourceLayer: 'YOUR_SOURCE_LAYER_NAME', id: hoveredFeatureId },
      { hover: true }
    );
  }
});

map.on('mouseleave', 'hydrant-points', () => {
  if (hoveredFeatureId !== null) {
    map.setFeatureState(
      { source: 'hydrants', sourceLayer: 'YOUR_SOURCE_LAYER_NAME', id: hoveredFeatureId },
      { hover: false }
    );
  }
  hoveredFeatureId = null;
});
