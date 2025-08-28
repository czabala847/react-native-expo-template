import { FontAwesome } from "@expo/vector-icons"
import { Pressable, PressableProps, Text } from "react-native"

interface Props extends PressableProps {
  children: string;
  icon?: keyof typeof FontAwesome.glyphMap;
}

//TODO: Implementar loading, disable?, tipos

export const AppButton = ({ children, icon, ...rest }: Props) => {
  return (
    <Pressable
      className="bg-primary active:opacity-80 p-4 rounded items-center flex-row justify-center"
      {...rest}
    >
      <Text className="text-white">{children}</Text>

      {icon && (
        <FontAwesome
          name={icon}
          size={24}
          color="white"
          style={{ marginHorizontal: 5 }}
        />
      )}
    </Pressable>
  );
};
