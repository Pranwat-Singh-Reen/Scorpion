
import React from 'react';
import { View, StyleSheet } from 'react-native';
import ScorpionTail from './ScorpionTail';

type ScorpionProps = {
  attackId: number;
  attackAngle: number;
  attackDistance: number;
};

const Scorpion = ({
  attackId,
  attackAngle,
  attackDistance,
}: ScorpionProps) => {
  return (
    <View style={styles.scorpion}>
      <ScorpionTail
        attackId={attackId}
        attackAngle={attackAngle}
        attackDistance={attackDistance}
      />

      <View style={styles.head} />
      <View style={styles.body} />
      <View style={styles.leftClaw} />
      <View style={styles.rightClaw} />
    </View>
  );
};

const styles = StyleSheet.create({
  scorpion: {
    width: 160,
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
  },

  head: {
    width: 28,
    height: 28,
    borderRadius: 20,
    backgroundColor: '#D69B35',
    position: 'absolute',
    top: 65,
  },

  body: {
    width: 42,
    height: 65,
    borderRadius: 25,
    backgroundColor: '#A86D24',
    position: 'absolute',
    top: 85,
  },

  leftClaw: {
    width: 35,
    height: 12,
    borderRadius: 10,
    backgroundColor: '#D69B35',
    position: 'absolute',
    top: 85,
    left: 15,
    transform: [{ rotate: '-35deg' }],
  },

  rightClaw: {
    width: 35,
    height: 12,
    borderRadius: 10,
    backgroundColor: '#D69B35',
    position: 'absolute',
    top: 85,
    right: 15,
    transform: [{ rotate: '35deg' }],
  },
});

export default Scorpion;
