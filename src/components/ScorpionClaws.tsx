import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

type ScorpionClawsProps = {
  attackId?: number;
};

type ClawSideProps = {
  mirrored?: boolean;
  fingerPinch: Animated.AnimatedInterpolation<string>;
  innerPinch: Animated.AnimatedInterpolation<string>;
  lungeX: Animated.AnimatedInterpolation<number>;
};

const ClawSide = ({
  mirrored = false,
  fingerPinch,
  innerPinch,
  lungeX,
}: ClawSideProps) => {
  return (
    <View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        mirrored && { transform: [{ scaleX: -1 }] },
      ]}
    >
      <View style={styles.shoulderPivot}>
        <Animated.View
          style={[
            styles.femur,
            { transform: [{ translateX: lungeX }] },
          ]}
        >
          <View style={styles.armorHighlight} />
          <View style={styles.jointDot} />

          <View style={styles.patellaPivot}>
            <View style={styles.patella}>
              <View style={styles.armorHighlight} />
              <View style={styles.jointDot} />

              <View style={styles.chelaPivot}>
                <View style={styles.chelaPalm}>
                  <View style={styles.palmHighlight} />

                  <Animated.View
                    style={[
                      styles.outerFingerPivot,
                      { transform: [{ rotate: fingerPinch }] },
                    ]}
                  >
                    <View style={styles.outerFinger}>
                      <View style={styles.fingerTip} />
                    </View>
                  </Animated.View>

                  <Animated.View
                    style={[
                      styles.innerFingerPivot,
                      { transform: [{ rotate: innerPinch }] },
                    ]}
                  >
                    <View style={styles.innerFinger}>
                      <View style={styles.fingerTip} />
                    </View>
                  </Animated.View>
                </View>
              </View>
            </View>
          </View>
        </Animated.View>
      </View>
    </View>
  );
};

const ScorpionClaws = ({ attackId = 0 }: ScorpionClawsProps) => {
  const snapAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (attackId === 0) {
      return;
    }

    snapAnim.stopAnimation();
    snapAnim.setValue(0);

    Animated.sequence([
      Animated.timing(snapAnim, {
        toValue: 1,
        duration: 130,
        useNativeDriver: true,
      }),
      Animated.delay(140),
      Animated.timing(snapAnim, {
        toValue: 0,
        duration: 240,
        useNativeDriver: true,
      }),
    ]).start();
  }, [attackId, snapAnim]);

  const fingerPinch = snapAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['-6deg', '-15deg'],
  });

  const innerPinch = snapAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['8deg', '16deg'],
  });

  const lungeX = snapAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 2],
  });

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <ClawSide
        fingerPinch={fingerPinch}
        innerPinch={innerPinch}
        lungeX={lungeX}
      />
      <ClawSide
        mirrored
        fingerPinch={fingerPinch}
        innerPinch={innerPinch}
        lungeX={lungeX}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  shoulderPivot: {
    position: 'absolute',
    left: 91,
    top: 72,
    width: 0,
    height: 0,
    transform: [{ rotate: '-14deg' }],
  },

  femur: {
    position: 'absolute',
    left: -2,
    top: -5,
    width: 22,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#A96D22',
    borderWidth: 1.5,
    borderColor: '#432208',
    justifyContent: 'center',
  },

  patellaPivot: {
    position: 'absolute',
    left: 18,
    top: 3.5,
    width: 0,
    height: 0,
    transform: [{ rotate: '-48deg' }],
  },

  patella: {
    position: 'absolute',
    left: -3,
    top: -6,
    width: 21,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#C5842B',
    borderWidth: 1.5,
    borderColor: '#432208',
    justifyContent: 'center',
  },

  chelaPivot: {
    position: 'absolute',
    left: 16,
    top: 4.5,
    width: 0,
    height: 0,
    transform: [{ rotate: '-36deg' }],
  },

  chelaPalm: {
    position: 'absolute',
    left: -3,
    top: -9,
    width: 22,
    height: 18,
    borderTopLeftRadius: 9,
    borderBottomLeftRadius: 9,
    borderTopRightRadius: 7,
    borderBottomRightRadius: 8,
    backgroundColor: '#D99A36',
    borderWidth: 1.5,
    borderColor: '#432208',
  },

  palmHighlight: {
    position: 'absolute',
    left: 4,
    top: 3,
    width: 11,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 224, 158, 0.35)',
  },

  outerFingerPivot: {
    position: 'absolute',
    left: 16,
    top: 12,
    width: 0,
    height: 0,
  },

  outerFinger: {
    position: 'absolute',
    left: -2,
    top: -3.5,
    width: 21,
    height: 7,
    borderTopRightRadius: 5,
    borderBottomRightRadius: 2,
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
    backgroundColor: '#D09030',
    borderWidth: 1.2,
    borderColor: '#432208',
    overflow: 'hidden',
  },

  innerFingerPivot: {
    position: 'absolute',
    left: 15,
    top: 3,
    width: 0,
    height: 0,
  },

  innerFinger: {
    position: 'absolute',
    left: -2,
    top: -3,
    width: 18,
    height: 6,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 5,
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
    backgroundColor: '#BA7B24',
    borderWidth: 1.2,
    borderColor: '#432208',
    overflow: 'hidden',
  },

  fingerTip: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 6,
    backgroundColor: '#5B2B0A',
  },

  armorHighlight: {
    position: 'absolute',
    left: 3,
    right: 4,
    top: 1.5,
    height: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(255, 222, 156, 0.3)',
  },

  jointDot: {
    position: 'absolute',
    right: -1.5,
    top: '50%',
    marginTop: -2.5,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#693811',
  },
});

export default ScorpionClaws;
