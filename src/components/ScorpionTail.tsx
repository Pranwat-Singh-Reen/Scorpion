
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';

type ScorpionTailProps = {
  attackId: number;
  attackAngle: number;
  attackDistance: number;
};

const ScorpionTail = ({
  attackId,
  attackAngle,
  attackDistance,
}: ScorpionTailProps) => {
  const rotation = useRef(new Animated.Value(0)).current;
  const extension = useRef(new Animated.Value(1)).current;

  const segmentOne = useRef(new Animated.Value(0)).current;
  const segmentTwo = useRef(new Animated.Value(0)).current;
  const segmentThree = useRef(new Animated.Value(0)).current;
  const segmentFour = useRef(new Animated.Value(0)).current;
  const stinger = useRef(new Animated.Value(0)).current;

  const segmentOneRotation = segmentOne.interpolate({
    inputRange: [0, 1],
    outputRange: ['-45deg', '-58deg'],
  });

  const segmentTwoRotation = segmentTwo.interpolate({
    inputRange: [0, 1],
    outputRange: ['-65deg', '-80deg'],
  });

  const segmentThreeRotation = segmentThree.interpolate({
    inputRange: [0, 1],
    outputRange: ['-85deg', '-102deg'],
  });

  const segmentFourRotation = segmentFour.interpolate({
    inputRange: [0, 1],
    outputRange: ['-115deg', '-132deg'],
  });

  const stingerRotation = stinger.interpolate({
    inputRange: [0, 1],
    outputRange: ['-145deg', '-165deg'],
  });

  const animatedRotation = rotation.interpolate({
    inputRange: [-Math.PI, Math.PI],
    outputRange: ['-180deg', '180deg'],
  });

  useEffect(() => {
    if (attackId === 0) return;

    rotation.stopAnimation();
    extension.stopAnimation();

    segmentOne.stopAnimation();
    segmentTwo.stopAnimation();
    segmentThree.stopAnimation();
    segmentFour.stopAnimation();
    stinger.stopAnimation();

    rotation.setValue(0);
    extension.setValue(1);

    segmentOne.setValue(0);
    segmentTwo.setValue(0);
    segmentThree.setValue(0);
    segmentFour.setValue(0);
    stinger.setValue(0);

    const RESTING_TAIL_LENGTH = 95;

    const targetExtension = Math.max(
      0.2,
      attackDistance / RESTING_TAIL_LENGTH
    );

    const bendAnimation = Animated.parallel([
      Animated.timing(segmentOne, {
        toValue: 1,
        duration: 140,
        useNativeDriver: true,
      }),
      Animated.timing(segmentTwo, {
        toValue: 1,
        duration: 170,
        useNativeDriver: true,
      }),
      Animated.timing(segmentThree, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(segmentFour, {
        toValue: 1,
        duration: 230,
        useNativeDriver: true,
      }),
      Animated.timing(stinger, {
        toValue: 1,
        duration: 260,
        useNativeDriver: true,
      }),
      Animated.timing(rotation, {
        toValue: attackAngle,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(extension, {
        toValue: targetExtension,
        duration: 260,
        useNativeDriver: true,
      }),
    ]);

    const returnAnimation = Animated.parallel([
      Animated.timing(segmentOne, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(segmentTwo, {
        toValue: 0,
        duration: 240,
        useNativeDriver: true,
      }),
      Animated.timing(segmentThree, {
        toValue: 0,
        duration: 260,
        useNativeDriver: true,
      }),
      Animated.timing(segmentFour, {
        toValue: 0,
        duration: 280,
        useNativeDriver: true,
      }),
      Animated.timing(stinger, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(rotation, {
        toValue: 0,
        duration: 280,
        useNativeDriver: true,
      }),
      Animated.timing(extension, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]);

    Animated.sequence([
      bendAnimation,
      Animated.delay(150),
      returnAnimation,
    ]).start();

  }, [
    attackId,
    attackAngle,
    attackDistance,
    rotation,
    extension,
    segmentOne,
    segmentTwo,
    segmentThree,
    segmentFour,
    stinger,
  ]);

  return (
    <Animated.View
      style={[
        styles.tailPivot,
        {
          transform: [{ rotate: animatedRotation }],
        },
      ]}
    >
      <Animated.View
        style={{
          transform: [{ scale: extension }],
        }}
      >
        <Animated.View
          style={[
            styles.segmentOne,
            { transform: [{ rotate: segmentOneRotation }] },
          ]}
        />

        <Animated.View
          style={[
            styles.segmentTwo,
            { transform: [{ rotate: segmentTwoRotation }] },
          ]}
        />

        <Animated.View
          style={[
            styles.segmentThree,
            { transform: [{ rotate: segmentThreeRotation }] },
          ]}
        />

        <Animated.View
          style={[
            styles.segmentFour,
            { transform: [{ rotate: segmentFourRotation }] },
          ]}
        />

        <Animated.View
          style={[
            styles.stinger,
            { transform: [{ rotate: stingerRotation }] },
          ]}
        />
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  tailPivot: {
    position: 'absolute',
    width: 0,
    height: 0,
    left: 82,
    top: 138,
  },

  segmentOne: {
    position: 'absolute',
    width: 13,
    height: 24,
    borderRadius: 10,
    backgroundColor: '#A86D24',
    top: -12,
    left: -6,
  },

  segmentTwo: {
    position: 'absolute',
    width: 13,
    height: 24,
    borderRadius: 10,
    backgroundColor: '#A86D24',
    top: -30,
    left: 11,
  },

  segmentThree: {
    position: 'absolute',
    width: 13,
    height: 24,
    borderRadius: 10,
    backgroundColor: '#A86D24',
    top: -51,
    left: 21,
  },

  segmentFour: {
    position: 'absolute',
    width: 13,
    height: 22,
    borderRadius: 10,
    backgroundColor: '#D69B35',
    top: -72,
    left: 17,
  },

  stinger: {
    position: 'absolute',
    width: 12,
    height: 22,
    borderRadius: 10,
    backgroundColor: '#E04425',
    top: -94,
    left: 6,
  },
});

export default ScorpionTail;
