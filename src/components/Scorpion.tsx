import React from 'react';
import { View, StyleSheet } from 'react-native';
import ScorpionTail from './ScorpionTail';
import ScorpionClaws from './ScorpionClaws';

type ScorpionProps = {
  attackId: number;
  attackAngle: number;
  attackDistance: number;
};

type LegConfig = {
  id: string;
  left: number;
  top: number;
  femurAngle: string;
  kneeAngle: string;
  femurLength: number;
  tibiaLength: number;
};

type PlateConfig = {
  id: string;
  top: number;
  width: number;
  height: number;
  color: string;
};

const LEG_CONFIGS: LegConfig[] = [
  {
    id: 'leg-1',
    left: 93,
    top: 76,
    femurAngle: '-28deg',
    kneeAngle: '-42deg',
    femurLength: 20,
    tibiaLength: 20,
  },
  {
    id: 'leg-2',
    left: 96,
    top: 88,
    femurAngle: '-8deg',
    kneeAngle: '-34deg',
    femurLength: 21,
    tibiaLength: 21,
  },
  {
    id: 'leg-3',
    left: 96,
    top: 100,
    femurAngle: '14deg',
    kneeAngle: '32deg',
    femurLength: 21,
    tibiaLength: 21,
  },
  {
    id: 'leg-4',
    left: 93,
    top: 112,
    femurAngle: '36deg',
    kneeAngle: '34deg',
    femurLength: 20,
    tibiaLength: 22,
  },
];

const TERGITE_PLATES: PlateConfig[] = [
  { id: 'plate-1', top: 83, width: 38, height: 15, color: '#B57423' },
  { id: 'plate-2', top: 94, width: 42, height: 16, color: '#AA6B1E' },
  { id: 'plate-3', top: 106, width: 40, height: 16, color: '#9E611B' },
  { id: 'plate-4', top: 118, width: 34, height: 15, color: '#915717' },
  { id: 'plate-5', top: 129, width: 24, height: 16, color: '#844D14' },
];

const LegSide = ({ mirrored = false }: { mirrored?: boolean }) => (
  <View
    pointerEvents="none"
    style={[
      StyleSheet.absoluteFill,
      mirrored && { transform: [{ scaleX: -1 }] },
    ]}
  >
    {LEG_CONFIGS.map(leg => (
      <View
        key={leg.id}
        style={[
          styles.legPivot,
          {
            left: leg.left,
            top: leg.top,
            transform: [{ rotate: leg.femurAngle }],
          },
        ]}
      >
        <View style={[styles.femur, { width: leg.femurLength }]}>
          <View style={styles.legHighlight} />
          <View style={styles.kneeJoint} />
          <View
            style={[
              styles.tibiaPivot,
              {
                left: leg.femurLength - 3,
                transform: [{ rotate: leg.kneeAngle }],
              },
            ]}
          >
            <View style={[styles.tibia, { width: leg.tibiaLength }]}>
              <View style={styles.tarsusTip} />
            </View>
          </View>
        </View>
      </View>
    ))}
  </View>
);

const Scorpion = ({
  attackId,
  attackAngle,
  attackDistance,
}: ScorpionProps) => {
  return (
    <View style={styles.scorpion}>
      <View pointerEvents="none" style={styles.ambientShadow} />
      <View pointerEvents="none" style={styles.contactShadow} />

      <LegSide />
      <LegSide mirrored />

      <ScorpionClaws attackId={attackId} />

      <View pointerEvents="none" style={styles.cheliceraeRow}>
        <View style={[styles.chelicera, styles.leftChelicera]} />
        <View style={[styles.chelicera, styles.rightChelicera]} />
      </View>

      {TERGITE_PLATES.map(plate => (
        <View
          key={plate.id}
          pointerEvents="none"
          style={[
            styles.tergitePlate,
            {
              top: plate.top,
              left: 80 - plate.width / 2,
              width: plate.width,
              height: plate.height,
              backgroundColor: plate.color,
            },
          ]}
        >
          <View style={styles.plateHighlight} />
          <View style={styles.dorsalKeel} />
        </View>
      ))}

      <View pointerEvents="none" style={styles.headCarapace}>
        <View style={styles.carapaceBevel} />
        <View style={styles.medianEyePair}>
          <View style={styles.medianEye}>
            <View style={styles.eyeGlint} />
          </View>
          <View style={styles.medianEye}>
            <View style={styles.eyeGlint} />
          </View>
        </View>
        <View style={[styles.lateralEye, styles.leftLateralEye]} />
        <View style={[styles.lateralEye, styles.rightLateralEye]} />
      </View>

      <ScorpionTail
        attackId={attackId}
        attackAngle={attackAngle}
        attackDistance={attackDistance}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  scorpion: {
    width: 160,
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },

  ambientShadow: {
    position: 'absolute',
    top: 62,
    left: 36,
    width: 88,
    height: 92,
    borderRadius: 44,
    backgroundColor: 'rgba(0, 0, 0, 0.38)',
  },

  contactShadow: {
    position: 'absolute',
    top: 68,
    left: 52,
    width: 56,
    height: 82,
    borderRadius: 28,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },

  legPivot: {
    position: 'absolute',
    width: 0,
    height: 0,
  },

  femur: {
    position: 'absolute',
    left: -2,
    top: -3,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#9A601E',
    borderWidth: 1.2,
    borderColor: '#3E1E06',
  },

  legHighlight: {
    position: 'absolute',
    left: 2,
    right: 3,
    top: 0.8,
    height: 1.5,
    borderRadius: 1,
    backgroundColor: 'rgba(255, 220, 150, 0.25)',
  },

  kneeJoint: {
    position: 'absolute',
    right: -2,
    top: -0.5,
    width: 4.5,
    height: 4.5,
    borderRadius: 2.25,
    backgroundColor: '#C5842B',
  },

  tibiaPivot: {
    position: 'absolute',
    top: 1.8,
    width: 0,
    height: 0,
  },

  tibia: {
    position: 'absolute',
    left: -1,
    top: -2.25,
    height: 4.5,
    borderRadius: 2.25,
    backgroundColor: '#B57626',
    borderWidth: 1,
    borderColor: '#3E1E06',
    overflow: 'hidden',
  },

  tarsusTip: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 5,
    backgroundColor: '#4A2408',
  },

  cheliceraeRow: {
    position: 'absolute',
    top: 51,
    left: 72,
    width: 16,
    height: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  chelicera: {
    width: 6,
    height: 10,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
    backgroundColor: '#7C4414',
    borderWidth: 1.2,
    borderColor: '#381A05',
  },

  leftChelicera: {
    transform: [{ rotate: '-10deg' }],
  },

  rightChelicera: {
    transform: [{ rotate: '10deg' }],
  },

  tergitePlate: {
    position: 'absolute',
    borderRadius: 8,
    borderWidth: 1.4,
    borderColor: '#422107',
    alignItems: 'center',
    overflow: 'hidden',
  },

  plateHighlight: {
    width: '78%',
    height: 2.5,
    marginTop: 1.5,
    borderRadius: 1.5,
    backgroundColor: 'rgba(255, 218, 146, 0.24)',
  },

  dorsalKeel: {
    width: 6,
    height: 7,
    marginTop: 1.5,
    borderRadius: 3,
    backgroundColor: 'rgba(66, 33, 7, 0.35)',
  },

  headCarapace: {
    position: 'absolute',
    top: 57,
    left: 62,
    width: 36,
    height: 32,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderBottomLeftRadius: 11,
    borderBottomRightRadius: 11,
    backgroundColor: '#CA8B2E',
    borderWidth: 1.5,
    borderColor: '#422107',
    alignItems: 'center',
  },

  carapaceBevel: {
    position: 'absolute',
    top: 3,
    width: 24,
    height: 16,
    borderRadius: 9,
    backgroundColor: 'rgba(255, 224, 158, 0.24)',
  },

  medianEyePair: {
    flexDirection: 'row',
    gap: 5,
    marginTop: 8,
  },

  medianEye: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#170E06',
    borderWidth: 0.7,
    borderColor: '#562F0F',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    padding: 0.8,
  },

  eyeGlint: {
    width: 1.6,
    height: 1.6,
    borderRadius: 0.8,
    backgroundColor: '#FFF5E1',
  },

  lateralEye: {
    position: 'absolute',
    top: 6,
    width: 2.5,
    height: 2.5,
    borderRadius: 1.25,
    backgroundColor: '#1E1208',
  },

  leftLateralEye: {
    left: 4,
  },

  rightLateralEye: {
    right: 4,
  },
});

export default Scorpion;
