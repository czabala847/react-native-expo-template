import { Link, LinkProps } from "expo-router"
import { Colors } from "../constants/Colors"

interface Props extends LinkProps {}

export const AppLink = ({ style, ...rest }: Props) => {
  return (
    <Link
      style={[
        {
          color: Colors.primary,
        },
        style,
      ]}
      {...rest}
    />
  );
};
