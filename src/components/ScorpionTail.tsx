import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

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
  const venomPulse = useRef(new Animated.Value(0)).current;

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

  const venomGlowOpacity = venomPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, 0.95],
  });

  const venomGlowScale = venomPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.45],
  });

  useEffect(() => {
    if (attackId === 0) return;

    rotation.stopAnimation();
    extension.stopAnimation();
    venomPulse.stopAnimation();

    segmentOne.stopAnimation();
    segmentTwo.stopAnimation();
    segmentThree.stopAnimation();
    segmentFour.stopAnimation();
    stinger.stopAnimation();

    rotation.setValue(0);
    extension.setValue(1);
    venomPulse.setValue(0);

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
      Animated.timing(venomPulse, {
        toValue: 1,
        duration: 200,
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
      Animated.timing(venomPulse, {
        toValue: 0,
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
    venomPulse,
    segmentOne,
    segmentTwo,
    segmentThree,
    segmentFour,
    stinger,
  ]);

  return (
    <Animated.View
      pointerEvents="none"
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
            styles.segmentBase,
            styles.segmentOne,
            { transform: [{ rotate: segmentOneRotation }] },
          ]}
        >
          <View style={styles.segmentRidge} />
          <View style={styles.jointCollar} />
        </Animated.View>

        <Animated.View
          style={[
            styles.segmentBase,
            styles.segmentTwo,
            { transform: [{ rotate: segmentTwoRotation }] },
          ]}
        >
          <View style={styles.segmentRidge} />
          <View style={styles.jointCollar} />
        </Animated.View>

        <Animated.View
          style={[
            styles.segmentBase,
            styles.segmentThree,
            { transform: [{ rotate: segmentThreeRotation }] },
          ]}
        >
          <View style={styles.segmentRidge} />
          <View style={styles.jointCollar} />
        </Animated.View>

        <Animated.View
          style={[
            styles.segmentBase,
            styles.segmentFour,
            { transform: [{ rotate: segmentFourRotation }] },
          ]}
        >
          <View style={styles.segmentRidge} />
          <View style={styles.jointCollar} />
        </Animated.View>

        <Animated.View
          style={[
            styles.stinger,
            { transform: [{ rotate: stingerRotation }] },
          ]}
        >
          <View style={styles.telsonBulb}>
            <View style={styles.telsonHighlight} />
          </View>

          <View style={styles.needlePivot}>
            <View style={styles.needleBase} />
            <View style={styles.needleTip} />
            <Animated.View
              style={[
                styles.venomGlow,
                {
                  opacity: venomGlowOpacity,
                  transform: [{ scale: venomGlowScale }],
                },
              ]}
            />
          </View>
        </Animated.View>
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
    zIndex: 10,
  },

  segmentBase: {
    position: 'absolute',
    borderWidth: 1.4,
    borderColor: '#3E1E06',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.45,
    shadowRadius: 3,
    elevation: 5,
    justifyContent: 'center',
    overflow: 'hidden',
  },

  segmentOne: {
    width: 24,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#945A1A',
    top: -7,
    left: -11.5,
  },

  segmentTwo: {
    width: 24,
    height: 13,
    borderRadius: 6.5,
    backgroundColor: '#A96B21',
    top: -24.5,
    left: 5.5,
  },

  segmentThree: {
    width: 23,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#BE7D29',
    top: -45,
    left: 16,
  },

  segmentFour: {
    width: 22,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#D49234',
    top: -66.5,
    left: 12.5,
  },

  segmentRidge: {
    position: 'absolute',
    left: 4,
    right: 4,
    top: 1.5,
    height: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(255, 224, 158, 0.3)',
  },

  jointCollar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: 'rgba(54, 24, 4, 0.45)',
  },

  stinger: {
    position: 'absolute',
    width: 22,
    height: 14,
    top: -90,
    left: 1,
    justifyContent: 'center',
  },

  telsonBulb: {
    width: 15,
    height: 13,
    borderRadius: 7,
    backgroundColor: '#DF5526',
    borderWidth: 1.4,
    borderColor: '#4A1606',
    shadowColor: '#FF4B24',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 4,
    elevation: 6,
  },

  telsonHighlight: {
    position: 'absolute',
    left: 3,
    top: 2,
    width: 6,
    height: 3.5,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 200, 140, 0.55)',
  },

  needlePivot: {
    position: 'absolute',
    left: 12,
    top: 5.5,
    width: 0,
    height: 0,
    transform: [{ rotate: '52deg' }],
  },

  needleBase: {
    position: 'absolute',
    left: -1,
    top: -2.5,
    width: 9,
    height: 5,
    borderRadius: 2,
    backgroundColor: '#B82914',
  },

  needleTip: {
    position: 'absolute',
    left: 6,
    top: -2.5,
    width: 0,
    height: 0,
    borderTopWidth: 2.5,
    borderBottomWidth: 2.5,
    borderLeftWidth: 8,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: '#FF3D1F',
  },

  venomGlow: {
    position: 'absolute',
    left: 10,
    top: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF552E',
  },
});

export default ScorpionTail;
