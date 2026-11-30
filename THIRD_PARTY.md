# Map dependencies

- OpenLayers 10.6.1: https://openlayers.org/ — BSD-2-Clause. See vendor/OPENLAYERS-LICENSE.md.
- Proj4js 2.12.1: https://github.com/proj4js/proj4js — MIT. See vendor/PROJ4-LICENSE.md.
- Regional boundaries: Natural Earth 1:10m administrative countries, public domain. All country polygons intersecting the regional rectangle were extracted and clipped from https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_admin_0_countries.geojson. These generalized boundaries are used for game placement, not surveying or legal boundary decisions.
- Background tiles: © OpenStreetMap contributors, https://www.openstreetmap.org/copyright. Attribution remains visible on the map. Detailed tiles require an internet connection. The bundled country outlines remain available if tiles cannot load.

Village squares use ETRS89 / LAEA Europe (EPSG:3035). Each square is 1,000 × 1,000 projected meters. The full board is 10 × 10 km and the projection preserves area. The complete village footprint must lie inside a permitted country polygon. The map is confined to the Scandinavian region and does not wrap horizontally or rotate.
