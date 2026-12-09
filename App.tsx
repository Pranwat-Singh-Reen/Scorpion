import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  PanResponder,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Scorpion from './src/components/Scorpion';

type TapFeedback = {
  id: number;
  x: number;
  y: number;
  kind: 'move' | 'attack';
};

const App = () => {
  const [attackId, setAttackId] = useState(0);
  const [attackAngle, setAttackAngle] = useState(0);
  const [attackDistance, setAttackDistance] = useState(95);
  const [tapFeedback, setTapFeedback] = useState<TapFeedback | null>(null);

  const containerSize = useRef({
    width: 0,
    height: 0,
  });

  const currentPosition = useRef({
    x: 0,
    y: 0,
  });

  const dragStart = useRef({
    x: 0,
    y: 0,
  });

  const position = useRef(
    new Animated.ValueXY()
  ).current;

  const ringAnim = useRef(new Animated.Value(0)).current;
  const feedbackCounter = useRef(0);

  const tapTimeout = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const DOUBLE_TAP_DELAY = 260;

  const showTapFeedback = (x: number, y: number, kind: 'move' | 'attack') => {
    feedbackCounter.current += 1;
    setTapFeedback({
      id: feedbackCounter.current,
      x,
      y,
      kind,
    });

    ringAnim.stopAnimation();
    ringAnim.setValue(0);

    Animated.timing(ringAnim, {
      toValue: 1,
      duration: kind === 'attack' ? 420 : 340,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setTapFeedback(null);
      }
    });
  };

  // Single tap movement
  const moveScorpionTo = (tapX: number, tapY: number) => {
    const { width, height } = containerSize.current;

    const targetX = Math.max(
      -width / 2 + 80,
      Math.min(width / 2 - 80, tapX - width / 2)
    );

    const targetY = Math.max(
      -height / 2 + 80,
      Math.min(height / 2 - 80, tapY - height / 2)
    );

    currentPosition.current = {
      x: targetX,
      y: targetY,
    };

    position.stopAnimation();

    showTapFeedback(tapX, tapY, 'move');

    Animated.spring(position, {
      toValue: {
        x: targetX,
        y: targetY,
      },
      friction: 7,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  // Double tap attack
  const triggerAttack = (tapX: number, tapY: number) => {
    const { width, height } = containerSize.current;

    const scorpionCenterX =
      width / 2 + currentPosition.current.x;

    const scorpionCenterY =
      height / 2 + currentPosition.current.y;

    const pivotX = scorpionCenterX + 2;
    const pivotY = scorpionCenterY + 58;

    const dx = tapX - pivotX;
    const dy = tapY - pivotY;

    const targetAngle = Math.atan2(dy, dx);

    const BASE_TAIL_ANGLE = Math.atan2(-83, 12);

    let rotationAngle =
      targetAngle - BASE_TAIL_ANGLE;

    while (rotationAngle > Math.PI) {
      rotationAngle -= Math.PI * 2;
    }

    while (rotationAngle < -Math.PI) {
      rotationAngle += Math.PI * 2;
    }

    const distance = Math.sqrt(
      dx * dx + dy * dy
    );

    showTapFeedback(tapX, tapY, 'attack');

    setAttackAngle(rotationAngle);
    setAttackDistance(distance);
    setAttackId(id => id + 1);
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,

      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: () => {
        position.stopAnimation(value => {
          currentPosition.current = {
            x: value.x,
            y: value.y,
          };

          dragStart.current = {
            ...currentPosition.current,
          };

          position.extractOffset();
        });
      },

      onPanResponderMove: (_, gesture) => {
        position.setValue({
          x: gesture.dx,
          y: gesture.dy,
        });
      },

      onPanResponderRelease: (_, gesture) => {
        position.flattenOffset();

        const isTap =
          Math.abs(gesture.dx) < 20 &&
          Math.abs(gesture.dy) < 20;

        if (!isTap) {
          currentPosition.current = {
            x: dragStart.current.x + gesture.dx,
            y: dragStart.current.y + gesture.dy,
          };

          return;
        }

        // Use the original local touch coordinates
        const tapX = gesture.x0 + gesture.dx;
        const tapY = gesture.y0 + gesture.dy;

        if (tapTimeout.current !== null) {
          clearTimeout(tapTimeout.current);
          tapTimeout.current = null;

          triggerAttack(tapX, tapY);
        } else {
          tapTimeout.current = setTimeout(() => {
            tapTimeout.current = null;

            moveScorpionTo(tapX, tapY);
          }, DOUBLE_TAP_DELAY);
        }
      },

      onPanResponderTerminate: () => {
        position.flattenOffset();
      },
    })
  ).current;

  useEffect(() => {
    return () => {
      if (tapTimeout.current !== null) {
        clearTimeout(tapTimeout.current);
      }
    };
  }, []);

  const ringScale = ringAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, tapFeedback?.kind === 'attack' ? 1.75 : 1.35],
  });

  const ringOpacity = ringAnim.interpolate({
    inputRange: [0, 0.25, 1],
    outputRange: [0.9, 0.75, 0],
  });

  return (
    <View
      style={styles.container}
      onLayout={event => {
        const { width, height } = event.nativeEvent.layout;

        containerSize.current = {
          width,
          height,
        };
      }}
      {...panResponder.panHandlers}
    >
      <StatusBar barStyle="light-content" />

      <View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, styles.arenaBackdrop]}
      >
        <View style={styles.arenaGlow} />
        <View style={styles.arenaRingOuter} />
        <View style={styles.arenaRingInner} />
        <View style={styles.crosshairHorizontal} />
        <View style={styles.crosshairVertical} />
      </View>

      {tapFeedback && (
        <Animated.View
          key={tapFeedback.id}
          pointerEvents="none"
          style={[
            styles.tapRing,
            tapFeedback.kind === 'attack'
              ? styles.attackRing
              : styles.moveRing,
            {
              left: tapFeedback.x - 24,
              top: tapFeedback.y - 24,
              opacity: ringOpacity,
              transform: [{ scale: ringScale }],
            },
          ]}
        >
          {tapFeedback.kind === 'attack' && <View style={styles.attackCore} />}
        </Animated.View>
      )}

      <Animated.View
        pointerEvents="none"
        style={{
          transform: position.getTranslateTransform(),
        }}
      >
        <Scorpion
          attackId={attackId}
          attackAngle={attackAngle}
          attackDistance={attackDistance}
        />
      </Animated.View>

      <SafeAreaView
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, styles.hudOverlay]}
      >
        <View style={styles.headerBadge}>
          <View style={styles.statusDot} />
          <Text style={styles.headerTitle}>SCORPION</Text>
        </View>

        <View style={styles.hintPill}>
          <Text style={styles.hintText}>
            Tap to move  •  Drag  •  Double-tap to strike
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100E0C',
    justifyContent: 'center',
    alignItems: 'center',
  },

  arenaBackdrop: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  arenaGlow: {
    position: 'absolute',
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: 'rgba(180, 108, 28, 0.07)',
  },

  arenaRingOuter: {
    position: 'absolute',
    width: 310,
    height: 310,
    borderRadius: 155,
    borderWidth: 1,
    borderColor: 'rgba(214, 155, 53, 0.1)',
  },

  arenaRingInner: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 1,
    borderColor: 'rgba(214, 155, 53, 0.14)',
  },

  crosshairHorizontal: {
    position: 'absolute',
    width: 36,
    height: 1,
    backgroundColor: 'rgba(214, 155, 53, 0.15)',
  },

  crosshairVertical: {
    position: 'absolute',
    width: 1,
    height: 36,
    backgroundColor: 'rgba(214, 155, 53, 0.15)',
  },

  tapRing: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },

  moveRing: {
    borderColor: '#D69B35',
    backgroundColor: 'rgba(214, 155, 53, 0.1)',
  },

  attackRing: {
    borderColor: '#FF4B2B',
    backgroundColor: 'rgba(255, 75, 43, 0.16)',
  },

  attackCore: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6A45',
  },

  hudOverlay: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },

  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: 'rgba(28, 22, 17, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(214, 155, 53, 0.22)',
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#E07A25',
  },

  headerTitle: {
    color: '#F3DEC0',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2.2,
  },

  hintPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(24, 20, 16, 0.82)',
    borderWidth: 1,
    borderColor: 'rgba(214, 155, 53, 0.18)',
  },

  hintText: {
    color: 'rgba(243, 222, 192, 0.72)',
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
});

export default App;
