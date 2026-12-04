import { Pressable, StyleSheet, Text } from "react-native";

const Button = (props: { onPress?: () => void; title: string; }) => {
  return (
    <Pressable style={styles.container} onPress={props.onPress} accessibilityLabel={props.title}>
      <Text style={[styles.text]}>{props.title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    alignItems: "center",
    borderRadius: 5,
    backgroundColor: "#4C79AA",
  },
  text: { color: "#FFFFFF" },
});

export default Button;