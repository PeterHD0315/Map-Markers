# Map Markers - React Native Maps Application

This React Native application demonstrates the use of interactive maps with markers, focusing on the University of Oklahoma campus and locations within Oklahoma.

## Features

- **Interactive Map**: Displays a map centered on the University of Oklahoma campus
- **Focus Button**: Positioned on the top left corner to recenter the camera on the initial region
- **Four Markers**: Points of interest within Oklahoma state
- **Smooth Animations**: Camera movements animate smoothly when using the Focus button

## Markers Included

1. **University of Oklahoma** - Main Campus in Norman (35.2058°N, 97.4452°W)
2. **Oklahoma State Capitol** - State Capitol Building in Oklahoma City (35.4924°N, 97.5034°W)
3. **Tulsa** - Downtown Tulsa (36.1540°N, 95.9928°W)
4. **Chickasaw National Recreation Area** - Sulphur, Oklahoma (34.4676°N, 97.0003°W)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your preferred platform:
```bash
npm run android  # For Android
npm run ios      # For iOS
npm run web      # For Web
```

## Code Explanation

### INITIAL_REGION
```javascript
const INITIAL_REGION = {
  latitude: 35.2058,      // University of Oklahoma latitude
  longitude: -97.4452,    // University of Oklahoma longitude
  latitudeDelta: 0.0922,  // Zoom level (vertical)
  longitudeDelta: 0.0421, // Zoom level (horizontal)
};
```
This constant defines the starting view of the map, centered on the University of Oklahoma campus in Norman, Oklahoma. The delta values control the zoom level - smaller values mean more zoomed in.

### MARKERS Array
```javascript
const MARKERS = [
  {
    id: 1,
    title: 'University of Oklahoma',
    description: 'Main Campus in Norman',
    coordinate: {
      latitude: 35.2058,
      longitude: -97.4452,
    },
  },
  // ... more markers
];
```
This array contains the data for all four markers. Each marker has:
- **id**: Unique identifier used as React key
- **title**: Main label shown when marker is tapped
- **description**: Additional information displayed
- **coordinate**: Exact latitude/longitude position

### MapView Component
```javascript
<MapView
  ref={mapRef}
  style={styles.map}
  initialRegion={INITIAL_REGION}
>
```
- **ref**: Reference to access map methods programmatically
- **style**: Makes the map fill the entire screen
- **initialRegion**: Sets the starting camera position

### Rendering Markers
```javascript
{MARKERS.map((marker) => (
  <Marker
    key={marker.id}
    coordinate={marker.coordinate}
    title={marker.title}
    description={marker.description}
  />
))}
```
We iterate through the MARKERS array and render a `<Marker>` component for each location. The `key` prop helps React efficiently update the UI.

### Focus Button Functionality
```javascript
const handleFocus = () => {
  if (mapRef.current) {
    mapRef.current.animateToRegion(INITIAL_REGION, 1000);
  }
};
```
This function uses the map reference to animate the camera back to the initial region over 1000 milliseconds (1 second). The `if` check ensures the map is ready before calling the method.

### Focus Button Positioning
```javascript
focusButton: {
  position: 'absolute',
  top: 50,
  left: 20,
  // ... styling
}
```
The button is positioned absolutely at the **top left** corner of the screen (50px from top, 20px from left), as required.

## Project Structure

```
Map Markers/
├── App.js              # Main application component
├── package.json        # Dependencies and scripts
├── app.json           # Expo configuration
├── babel.config.js    # Babel configuration
└── .gitignore         # Git ignore rules
```

## Key Concepts

### Coordinate System
- **Latitude**: Measures north-south position (-90° to +90°)
  - Oklahoma is around 34°-37°N
- **Longitude**: Measures east-west position (-180° to +180°)
  - Oklahoma is around -95° to -103°W

### Delta Values
The `latitudeDelta` and `longitudeDelta` values control zoom:
- Smaller values = more zoomed in (shows less area)
- Larger values = more zoomed out (shows more area)
- Current settings (0.0922, 0.0421) show the campus and surrounding area

### useRef Hook
```javascript
const mapRef = useRef(null);
```
The `useRef` hook creates a persistent reference to the MapView component, allowing us to call its methods (like `animateToRegion`) from event handlers.

## Requirements Met

✅ Functional program that runs without errors  
✅ Main screen layout with map  
✅ Focus button on top left corner (not top right)  
✅ Initial region set to University of Oklahoma campus  
✅ Four markers within Oklahoma state  
✅ Interactive map features (pan, zoom, tap markers)  
✅ Clear code documentation

## Notes

- For Android, you'll need to add a Google Maps API key in `app.json`
- The app uses Expo for easier development and deployment
- All coordinates are verified to be within Oklahoma state boundaries
