import { AppleMaps, GoogleMaps } from "expo-maps";
import { AppleMapsMapType } from "expo-maps/build/apple/AppleMaps.types";
// import {  Text, View } from "react-native";
import { GoogleMapsMapType } from "expo-maps/build/google/GoogleMaps.types";
import { useRef, useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const App = () => {
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const refApple = useRef<AppleMaps.MapView>(null);
  const refGoogle = useRef<GoogleMaps.MapView>(null);
  const mapRef = useRef(null);
  // const [zoom, setZoom] = useState(10);
  const cameraPosition = {
    coordinates: {
      latitude: 20.5937,
      longitude: 78.9629,
    },
    zoom: 12,
  };

  const goToLocation = () => {
    if (Platform.OS === "android") {
      refGoogle.current?.setCameraPosition(cameraPosition);
    } else if (Platform.OS === "ios") {
      refApple.current?.setCameraPosition(cameraPosition);
    }
  };

  // function handleChangeWithRef(direction: "next" | "prev") {
  //   const newIndex = locationIndex + (direction === "next" ? 1 : -1);
  //   const nextLocation = locationList[newIndex];

  //   // Set camera position first to ensure animation happens
  //   ref.current?.setCameraPosition({
  //     coordinates: {
  //       latitude: nextLocation.stores[0].point[0],
  //       longitude: nextLocation.stores[0].point[1],
  //     },
  //     zoom: 10,
  //   });

  //   // Update state after animation is triggered
  //   setLocationIndex(newIndex);
  // }

  const handleSearchForGoogle = () => {
    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    if (!isNaN(lat) && !isNaN(lng)) {
      refGoogle.current?.setCameraPosition({
        coordinates: { latitude: lat, longitude: lng },
        zoom: 20,
      });
    } else {
      alert("Please enter valid latitude & longitude");
    }
  };

  const handleSearchForApple = () => {
    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    if (!isNaN(lat) && !isNaN(lng)) {
      refApple.current?.setCameraPosition({
        coordinates: { latitude: lat, longitude: lng },
        zoom: 12,
      });
    } else {
      alert("Please enter valid latitude & longitude");
    }
  };

  // const renderMapControls = () => {
  //   return (
  //     <View style={{ flex: 8 }} pointerEvents="none">
  //       <View style={styles.controlsContainer}>
  //         {/* <Button title="prev" onPress={() => handleChangeWithRef("prev")} /> */}
  //         {/* <Button title="next" onPress={() => handleChangeWithRef("next")} /> */}

  //         <TouchableOpacity
  //           style={{
  //             backgroundColor: "#fa4616",
  //             paddingHorizontal: 20,
  //             paddingVertical: 15,
  //             borderRadius: 15,
  //             borderColor: "white",
  //           }}
  //           onPress={() => handleChangeWithRef("prev")}
  //         >
  //           <Text style={{ color: "white", fontSize: 18, fontWeight: "600" }}>
  //             Prev
  //           </Text>
  //         </TouchableOpacity>
  //         <TouchableOpacity
  //           style={{
  //             backgroundColor: "#fa4616",
  //             paddingHorizontal: 20,
  //             paddingVertical: 15,
  //             borderRadius: 15,
  //             borderWidth: 1,
  //             borderColor: "white",
  //           }}
  //           onPress={() => handleChangeWithRef("next")}
  //         >
  //           <Text style={{ color: "white", fontSize: 18, fontWeight: "600" }}>
  //             Next
  //           </Text>
  //         </TouchableOpacity>
  //       </View>
  //     </View>
  //   );
  // };

  if (Platform.OS === "ios") {
    return (
      <>
        <AppleMaps.View
          ref={refApple}
          style={StyleSheet.absoluteFill}
          cameraPosition={cameraPosition}
          properties={{
            isTrafficEnabled: false,
            mapType: AppleMapsMapType.STANDARD,
            selectionEnabled: true,
          }}
          // 3
          markers={markersApple}
        />
        <SafeAreaView
          style={{
            // position: "absolute",
            top: 20,
            width: "100%",
            paddingHorizontal: 20,
          }}
        >
          <View style={styles.searchBox}>
            <View
              style={{ flexDirection: "row", justifyContent: "space-evenly" }}
            >
              <TextInput
                style={styles.input}
                placeholder="Enter Latitude"
                placeholderTextColor={"#FFF"}
                keyboardType="numeric"
                value={latitude}
                onChangeText={setLatitude}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter Longitude"
                placeholderTextColor={"#FFF"}
                keyboardType="numeric"
                value={longitude}
                onChangeText={setLongitude}
              />
            </View>
            <TouchableOpacity
              style={styles.button}
              onPress={handleSearchForApple}
            >
              <Text style={{ color: "white", fontWeight: "600", fontSize: 16 }}>
                Search
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
        <SafeAreaView
          style={{
            // position: "absolute",
            top: 10,
            right: 10,
            width: "100%",
            justifyContent: "flex-end",
            alignItems: "flex-end",
            paddingHorizontal: 20,
          }}
        >
          <TouchableOpacity
            onPress={goToLocation}
            style={{ borderColor: "red", borderWidth: 1, borderRadius: 30 }}
          >
            <View
              style={{
                height: 15,
                width: 15,
                backgroundColor: "red",
                margin: 5,
                borderRadius: 30,
              }}
            />
          </TouchableOpacity>
        </SafeAreaView>
      </>
    );
  } else if (Platform.OS === "android") {
    return (
      <>
        <GoogleMaps.View
          style={StyleSheet.absoluteFill}
          cameraPosition={cameraPosition}
          markers={markersGoogle}
          ref={refGoogle}
          polylines={[
            {
              color: "red",
              width: 3,
              coordinates: polylineCoordinates,
            },
          ]}
          properties={{
            isBuildingEnabled: true,
            isIndoorEnabled: true,
            mapType: GoogleMapsMapType.NORMAL,
            selectionEnabled: true,
            isMyLocationEnabled: false, // requires location permission
            isTrafficEnabled: true,
            minZoomPreference: 1,
            // maxZoomPreference: 20,
          }}
        />
        <SafeAreaView
          style={{
            // position: "absolute",
            top: 20,
            width: "100%",
            paddingHorizontal: 20,
          }}
        >
          <View style={styles.searchBox}>
            <View
              style={{ flexDirection: "row", justifyContent: "space-evenly" }}
            >
              <TextInput
                style={styles.input}
                placeholder="Enter Latitude"
                placeholderTextColor={"#FFF"}
                keyboardType="numeric"
                value={latitude}
                onChangeText={setLatitude}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter Longitude"
                placeholderTextColor={"#FFF"}
                keyboardType="numeric"
                value={longitude}
                onChangeText={setLongitude}
              />
            </View>
            <TouchableOpacity
              style={styles.button}
              onPress={handleSearchForGoogle}
            >
              <Text style={{ color: "white", fontWeight: "600", fontSize: 16 }}>
                Search
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
        <SafeAreaView
          style={{
            // position: "absolute",
            top: 10,
            right: 10,
            width: "100%",
            justifyContent: "flex-end",
            alignItems: "flex-end",
            paddingHorizontal: 20,
          }}
        >
          <TouchableOpacity
            onPress={goToLocation}
            style={{ borderColor: "red", borderWidth: 1, borderRadius: 30 }}
          >
            <View
              style={{
                height: 15,
                width: 15,
                backgroundColor: "red",
                margin: 5,
                borderRadius: 30,
              }}
            />
          </TouchableOpacity>
        </SafeAreaView>
      </>
    );
  } else {
    return (
      <View>
        <Text>Maps are only available on Android and iOS</Text>
      </View>
    );
  }
};

export default App;

const styles = StyleSheet.create({
  // controlsContainer: {
  //   flex: 1,
  //   flexDirection: "row",
  //   // justifyContent: "center",
  //   // alignItems: "flex-start",
  //   paddingBottom: 40,
  //   gap: 38,
  //   backgroundColor: "rgba(0, 0, 0, 0.5)",
  // },
  searchBox: {
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 10,
    borderWidth: 1,
    borderColor: "white",
    borderRadius: 12,
  },
  input: {
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 10,
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "white",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "white",
    alignItems: "center",
  },
});

const markersGoogle = [
  {
    coordinates: { latitude: 28.6139, longitude: 77.209 }, // Delhi
    title: "India Gate",
    snippet: "Famous war memorial in New Delhi",
    draggable: true,
    color: "blue",
  },
  {
    coordinates: { latitude: 19.076, longitude: 72.8777 }, // Mumbai
    title: "Gateway of India",
    snippet: "Historic arch monument in Mumbai",
    draggable: true,
  },
  {
    coordinates: { latitude: 12.9716, longitude: 77.5946 }, // Bengaluru
    title: "Bangalore Palace",
    snippet: "Famous landmark in Bengaluru",
    draggable: true,
  },
  {
    coordinates: { latitude: 17.385, longitude: 78.4867 }, // Hyderabad
    title: "Charminar",
    snippet: "Historical mosque & monument in Hyderabad",
    draggable: true,
  },
  {
    coordinates: { latitude: 13.0827, longitude: 80.2707 }, // Chennai
    title: "Marina Beach",
    snippet: "Longest urban beach in India",
    draggable: true,
  },
];

const markersApple = [
  {
    coordinates: { latitude: 49.259133, longitude: -123.10079 },
    title: "49th Parallel Café & Lucky's Doughnuts - Main Street",
    tintColor: "brown",
    systemImage: "cup.and.saucer.fill",
  },
  {
    coordinates: { latitude: 49.268034, longitude: -123.154819 },
    title: "49th Parallel Café & Lucky's Doughnuts - 4th Ave",
    tintColor: "brown",
    systemImage: "cup.and.saucer.fill",
  },
  {
    coordinates: { latitude: 49.286036, longitude: -123.12303 },
    title: "49th Parallel Café & Lucky's Doughnuts - Thurlow",
    tintColor: "brown",
    systemImage: "cup.and.saucer.fill",
  },
  {
    coordinates: { latitude: 49.311879, longitude: -123.079241 },
    title: "49th Parallel Café & Lucky's Doughnuts - Lonsdale",
    tintColor: "brown",
    systemImage: "cup.and.saucer.fill",
  },
  {
    coordinates: {
      latitude: 49.27235336018808,
      longitude: -123.13455838338278,
    },
    title: "A La Mode Pie Café - Granville Island",
    tintColor: "orange",
    systemImage: "fork.knife",
  },
];
const polylineCoordinates = [
  { latitude: 28.6139, longitude: 77.209 }, // New Delhi
  // { latitude: 26.9124, longitude: 75.7873 }, // Jaipur
  // { latitude: 27.1767, longitude: 78.0081 }, // Agra (Taj Mahal)
  // { latitude: 23.2599, longitude: 77.4126 }, // Bhopal
  { latitude: 19.076, longitude: 72.8777 }, // Mumbai
  // { latitude: 15.2993, longitude: 74.124 }, // Goa
  { latitude: 12.9716, longitude: 77.5946 }, // Bengaluru
  { latitude: 13.0827, longitude: 80.2707 },
  { latitude: 17.385, longitude: 78.4867 }, // Chennai
];
