
import React, { useRef, useState, useEffect } from 'react';

import {
  View,
  StyleSheet,
  Animated,
  PanResponder,
} from 'react-native';

import Scorpion from './src/components/Scorpion';

const App = () => {
  const [attackId, setAttackId] = useState(0);
  const [attackAngle, setAttackAngle] = useState(0);
  const [attackDistance, setAttackDistance] = useState(95);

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

  const tapTimeout = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const DOUBLE_TAP_DELAY = 260;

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
      <Animated.View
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#151515',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;
