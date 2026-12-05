import Button from "@/components/Button";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function Index() {
  return (
    <ScrollView style={styles.mainContainer}>

      <View style={{alignItems: "center", justifyContent: "center"}}>
        <View style={styles.videoContainer}>
          <Button title="Video auswählen" onPress={() => alert("Video auswählen")}></Button>
        </View>
      </View>

      <View style={styles.container}>
        <TextInput placeholder="Beschreibung" multiline={true} numberOfLines={3} style={styles.descriptionInput}/>
      </View>

      <View style={{flexDirection: "row", width: "100%", marginBottom: 25}}>

        <View style={{width: "80%"}}>
          <Button title="Posten" onPress={() => alert("Posten")} />
        </View>

        <View style={{width: "20%", alignItems: "center", justifyContent: "center"}}>
          <Text style={{color: "#FFFFFF"}} onPress={() => alert("Markieren")}>O0</Text>
        </View>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  videoContainer: {
    aspectRatio: 9/16,
    width: "70%",
    marginBottom: 25,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",

  },
  container: {
    width: "100%",
    marginBottom: 25,
  },
  descriptionInput: {
    padding: 5,
    borderColor: '#FFFFFF',
    color: '#FFFFFF',
    outlineColor: '#FFFFFF',
    borderWidth: 2,
    borderRadius: 5,
  },
  postButton: {
    padding: 10,
    backgroundColor: '#000',
    borderRadius: 5,
  },
  mainContainer: {
    backgroundColor: "#729BC6",
    padding: 10,
    width: "100%",
    height: "100%",
  }
});
