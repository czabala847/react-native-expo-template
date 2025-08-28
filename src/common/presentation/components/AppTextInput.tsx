import { FontAwesome } from "@expo/vector-icons"
import { useRef, useState } from "react"
import {
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native"
import { Colors } from "../constants/Colors"

//TODO: Quitar border en web al hacer touch

interface Props extends TextInputProps {
  icon?: keyof typeof FontAwesome.glyphMap;
  containerStyle?: StyleProp<ViewStyle>;
  containerClassName?: string;
}

export const AppTextInput = ({
  icon,
  containerStyle,
  containerClassName,
  ...rest
}: Props) => {
  const [isActive, setIsActive] = useState(false);
  const inputRef = useRef<TextInput>(null);

  return (
    <View
      className={containerClassName}
      style={[
        {
          ...styles.border,
          borderColor: isActive ? Colors.primary : "#ccc",
        },
        containerStyle,
      ]}
      onTouchStart={() => inputRef.current?.focus()}
    >
      {icon && (
        <FontAwesome
          name={icon}
          size={24}
          color={Colors.primary}
          style={{ marginRight: 10 }}
        />
      )}

      <TextInput
        ref={inputRef}
        placeholderTextColor="#5c5c5c"
        onFocus={() => setIsActive(true)}
        onBlur={() => setIsActive(false)}
        style={{
          color: Colors.text,
          marginRight: 10,
          flex: 1,
        }}
        {...rest}
      />
    </View>
  );
};

//TODO: Remover y usar tailwind
const styles = StyleSheet.create({
  border: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
  },
});
