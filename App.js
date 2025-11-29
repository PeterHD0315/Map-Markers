import React, { useRef } from 'react';
import { StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

// University of Oklahoma campus coordinates
const INITIAL_REGION = {
  latitude: 35.2058,
  longitude: -97.4452,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

// Four markers within Oklahoma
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
  {
    id: 2,
    title: 'Oklahoma State Capitol',
    description: 'State Capitol Building in Oklahoma City',
    coordinate: {
      latitude: 35.4924,
      longitude: -97.5034,
    },
  },
  {
    id: 3,
    title: 'Tulsa',
    description: 'Downtown Tulsa',
    coordinate: {
      latitude: 36.1540,
      longitude: -95.9928,
    },
  },
  {
    id: 4,
    title: 'Chickasaw National Recreation Area',
    description: 'Sulphur, Oklahoma',
    coordinate: {
      latitude: 34.4676,
      longitude: -97.0003,
    },
  },
];

export default function App() {
  const mapRef = useRef(null);

  // Function to focus camera on initial region
  const handleFocus = () => {
    if (mapRef.current) {
      mapRef.current.animateToRegion(INITIAL_REGION, 1000);
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={INITIAL_REGION}
      >
        {MARKERS.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={marker.coordinate}
            title={marker.title}
            description={marker.description}
          />
        ))}
      </MapView>

      {/* Focus button positioned on top left */}
      <TouchableOpacity
        style={styles.focusButton}
        onPress={handleFocus}
      >
        <Text style={styles.focusButtonText}>Focus</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  focusButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  focusButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
