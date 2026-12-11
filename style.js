// GTA-style look for real OpenStreetMap data (OpenFreeMap / OpenMapTiles schema)
const KO = ["coalesce", ["get", "name:ko"], ["get", "name:nonlatin"], ["get", "name"]];
const Z = (...stops) => ["interpolate", ["exponential", 1.5], ["zoom"], ...stops];
const notTunnel = ["!=", ["get", "brunnel"], "tunnel"];
const cls = (...c) => ["match", ["get", "class"], c, true, false];
const road = (id, classes, minzoom, color, casing, stops, casingExtra) => {
  const width = Z(...stops), cw = Z(...stops.map((v, i) => i % 2 ? v + casingExtra : v));
  return [
  { id: id + "-casing", type: "line", source: "omt", "source-layer": "transportation", minzoom, filter: ["all", notTunnel, cls(...classes)],
    layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": casing, "line-width": cw } },
  { id, type: "line", source: "omt", "source-layer": "transportation", minzoom, filter: ["all", notTunnel, cls(...classes)],
    layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": color, "line-width": width } }
  ];
};

export const STYLE = {
  version: 8,
  glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
  sources: {
    omt: { type: "vector", url: "https://tiles.openfreemap.org/planet", attribution: '<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>' },
    seoul: { type: "geojson", data: "seoul.json" },
    route: { type: "geojson", data: { type: "FeatureCollection", features: [] } }
  },
  layers: [
    { id: "bg", type: "background", paint: { "background-color": "#d5d8df" } },
    { id: "wood", type: "fill", source: "omt", "source-layer": "landcover", filter: cls("wood", "forest"), paint: { "fill-color": "#4a966a" } },
    { id: "grass", type: "fill", source: "omt", "source-layer": "landcover", filter: cls("grass", "farmland", "wetland"), paint: { "fill-color": "#5aa877", "fill-opacity": 0.9 } },
    { id: "park", type: "fill", source: "omt", "source-layer": "park", paint: { "fill-color": "#4f9f6c" } },
    { id: "landuse-green", type: "fill", source: "omt", "source-layer": "landuse", filter: cls("cemetery", "pitch", "stadium", "golf"), paint: { "fill-color": "#5aa877" } },
    { id: "water", type: "fill", source: "omt", "source-layer": "water", filter: notTunnel, paint: { "fill-color": "#46acc9", "fill-outline-color": "#3a9ab8" } },
    { id: "waterway", type: "line", source: "omt", "source-layer": "waterway", filter: notTunnel,
      paint: { "line-color": "#3fa6c5", "line-width": Z(10, 0.6, 14, 3, 18, 12) } },
    { id: "aeroway", type: "fill", source: "omt", "source-layer": "aeroway", minzoom: 11, filter: ["==", ["geometry-type"], "Polygon"], paint: { "fill-color": "#c9ccd6" } },
    { id: "rail", type: "line", source: "omt", "source-layer": "transportation", minzoom: 13, filter: ["all", notTunnel, cls("rail", "transit")],
      paint: { "line-color": "#aab1c4", "line-width": Z(13, 0.8, 18, 2.5), "line-dasharray": [3, 2] } },
    ...road("r-minor", ["minor", "service", "track"], 13, "#f2f3f7", "#c7ccd8", [13, 0.8, 15, 3, 18, 15], 0),
    ...road("r-tertiary", ["tertiary"], 11, "#f7f8fb", "#bfc5d3", [11, 0.6, 14, 3, 16, 8, 18, 20], 1.2),
    ...road("r-main", ["primary", "secondary"], 9, "#fbfbfd", "#b9c0d0", [9, 0.6, 12, 2, 14, 5, 16, 11, 18, 26], 1.6),
    ...road("r-hw", ["motorway", "trunk"], 8, "#efe6b8", "#c4b67c", [8, 0.8, 11, 2.4, 14, 6, 16, 13, 18, 30], 2),
    { id: "bld-shadow", type: "fill", source: "omt", "source-layer": "building", minzoom: 13,
      paint: { "fill-color": "#6d7fae", "fill-translate": ["interpolate", ["linear"], ["zoom"], 13, ["literal", [0.4, 0.6]], 17, ["literal", [2, 3]]], "fill-opacity": ["interpolate", ["linear"], ["zoom"], 13, 0, 14, 1] } },
    { id: "bld", type: "fill", source: "omt", "source-layer": "building", minzoom: 13,
      paint: { "fill-color": "#94a5cc", "fill-outline-color": "#8798c2", "fill-opacity": ["interpolate", ["linear"], ["zoom"], 13, 0, 14, 1] } },
    { id: "mask", type: "fill", source: "seoul", filter: ["==", ["get", "k"], "mask"], paint: { "fill-color": "#1b2036", "fill-opacity": 0.86 } },
    { id: "border-glow", type: "line", source: "seoul", filter: ["==", ["get", "k"], "line"], paint: { "line-color": "#ffffff", "line-opacity": 0.25, "line-width": 10, "line-blur": 4 } },
    { id: "border", type: "line", source: "seoul", filter: ["==", ["get", "k"], "line"], layout: { "line-join": "round" }, paint: { "line-color": "#ffffff", "line-width": 2.5 } },
    { id: "route-glow", type: "line", source: "route", layout: { "line-cap": "round" }, paint: { "line-color": "#b278ff", "line-opacity": 0.45, "line-width": 13 } },
    { id: "route", type: "line", source: "route", layout: { "line-cap": "round" }, paint: { "line-color": "#ffffff", "line-width": 4.5 } },
    { id: "water-name", type: "symbol", source: "omt", "source-layer": "water_name", minzoom: 11, filter: ["==", ["geometry-type"], "Point"],
      layout: { "text-field": KO, "text-font": ["Noto Sans Italic"], "text-size": 14, "text-letter-spacing": 0.2 },
      paint: { "text-color": "#eef8fb", "text-halo-color": "#2b8aa6", "text-halo-width": 1.5 } },
    { id: "water-name-line", type: "symbol", source: "omt", "source-layer": "water_name", minzoom: 11, filter: ["==", ["geometry-type"], "LineString"],
      layout: { "text-field": KO, "text-font": ["Noto Sans Italic"], "text-size": 14, "text-letter-spacing": 0.2, "symbol-placement": "line" },
      paint: { "text-color": "#eef8fb", "text-halo-color": "#2b8aa6", "text-halo-width": 1.5 } },
    { id: "river-name", type: "symbol", source: "omt", "source-layer": "waterway", minzoom: 11, filter: ["has", "name"],
      layout: { "text-field": KO, "text-font": ["Noto Sans Italic"], "text-size": 14, "text-letter-spacing": 0.3, "symbol-placement": "line", "symbol-spacing": 400 },
      paint: { "text-color": "#eef8fb", "text-halo-color": "#2b8aa6", "text-halo-width": 1.5 } },
    { id: "place-hood", type: "symbol", source: "omt", "source-layer": "place", minzoom: 13, filter: cls("neighbourhood", "quarter", "village", "hamlet"),
      layout: { "text-field": KO, "text-font": ["Noto Sans Bold"], "text-size": Z(13, 12, 17, 17), "text-padding": 6 },
      paint: { "text-color": "#6e7387", "text-halo-color": "#ffffff", "text-halo-width": 2.2 } },
    { id: "place-suburb", type: "symbol", source: "omt", "source-layer": "place", minzoom: 10, maxzoom: 15.5, filter: cls("suburb", "borough", "town", "city_district"),
      layout: { "text-field": KO, "text-font": ["Noto Sans Bold"], "text-size": Z(10.5, 13, 14, 19), "text-padding": 8 },
      paint: { "text-color": "#5f6478", "text-halo-color": "#ffffff", "text-halo-width": 2.5 } },
    { id: "place-city", type: "symbol", source: "omt", "source-layer": "place", maxzoom: 10.5, filter: cls("city", "town"),
      layout: { "text-field": KO, "text-font": ["Noto Sans Bold"], "text-size": 18 },
      paint: { "text-color": "#ffffff", "text-halo-color": "#1b2036", "text-halo-width": 2 } }
  ]
};
