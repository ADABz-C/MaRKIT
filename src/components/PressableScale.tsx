import { useState } from "react";
import { Pressable, PressableProps, StyleProp, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type PressableScaleProps = Omit<PressableProps, "style"> & {
  style?: StyleProp<ViewStyle>;
  pressedStyle?: StyleProp<ViewStyle>;
};

// Shrinks to 0.97 while pressed (skipped when Reduce Motion is on).
export default function PressableScale({ style, pressedStyle, disabled, ...props }: PressableScaleProps) {
  const [pressed, setPressed] = useState(false);
  const scale = useSharedValue(1);
  const reduceMotion = useReducedMotion();
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  function handlePressIn() {
    setPressed(true);
    if (!reduceMotion) scale.set(withSpring(0.97, { duration: 180 }));
  }

  function handlePressOut() {
    setPressed(false);
    if (!reduceMotion) scale.set(withSpring(1, { duration: 220 }));
  }

  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...props}
      disabled={disabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[style, pressed && pressedStyle, disabled && { opacity: 0.6 }, animatedStyle]}
    />
  );
}
