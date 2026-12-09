/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { PanResponder, PanResponderCallbacks, View } from 'react-native';
import App from '../App';
import Scorpion from '../src/components/Scorpion';

function makeTouchHistory(
  x: number,
  y: number,
  prevX = x,
  prevY = y,
  timestamp = 100
) {
  return {
    indexOfSingleActiveTouch: 0,
    mostRecentTimeStamp: timestamp,
    numberActiveTouches: 1,
    touchBank: [
      {
        touchActive: true,
        startPageX: prevX,
        startPageY: prevY,
        startTimeStamp: timestamp - 10,
        previousPageX: prevX,
        previousPageY: prevY,
        previousTimeStamp: timestamp - 10,
        currentPageX: x,
        currentPageY: y,
        currentTimeStamp: timestamp,
      },
    ],
  };
}

function makeEvent(x: number, y: number, prevX = x, prevY = y, ts = 100) {
  return {
    nativeEvent: { locationX: x, locationY: y, touches: [] },
    touchHistory: makeTouchHistory(x, y, prevX, prevY, ts),
  } as any;
}

function makeGesture(x0: number, y0: number, dx = 0, dy = 0) {
  return {
    x0,
    y0,
    dx,
    dy,
    moveX: x0 + dx,
    moveY: y0 + dy,
    vx: 0,
    vy: 0,
    numberActiveTouches: 1,
    stateID: 1,
    _accountsForMovesUpTo: 100,
  } as any;
}

function computeExpectedAttack(
  scorpionCenterX: number,
  scorpionCenterY: number,
  tapX: number,
  tapY: number
) {
  const dx = tapX - (scorpionCenterX + 2);
  const dy = tapY - (scorpionCenterY + 58);
  let angle = Math.atan2(dy, dx) - Math.atan2(-83, 12);
  while (angle > Math.PI) {
    angle -= Math.PI * 2;
  }
  while (angle < -Math.PI) {
    angle += Math.PI * 2;
  }
  return {
    angle,
    distance: Math.hypot(dx, dy),
  };
}

async function setupAppWithPanCapture() {
  let capturedConfig!: PanResponderCallbacks;
  const originalCreate = PanResponder.create.bind(PanResponder);
  const createSpy = jest.spyOn(PanResponder, 'create');
  createSpy.mockImplementation(config => {
    capturedConfig = config;
    return originalCreate(config);
  });

  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(<App />);
  });

  const rootView = tree.root.findAllByType(View)[0];
  await ReactTestRenderer.act(() => {
    rootView.props.onLayout({
      nativeEvent: { layout: { width: 400, height: 800 } },
    });
  });

  return { tree, capturedConfig, createSpy };
}

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});

test('keeps stinger aim accurate after moving twice by tapping and double-tapping', async () => {
  jest.useFakeTimers();
  const { tree, capturedConfig, createSpy } = await setupAppWithPanCapture();

  // Move 1: tap at (100, 150) -> targetX = -100, targetY = -250
  await ReactTestRenderer.act(() => {
    capturedConfig.onPanResponderGrant?.(
      makeEvent(100, 150),
      makeGesture(100, 150)
    );
    capturedConfig.onPanResponderRelease?.(
      makeEvent(100, 150),
      makeGesture(100, 150)
    );
    jest.advanceTimersByTime(2000);
  });

  // Move 2: tap at (300, 500) -> targetX = +100, targetY = +100
  await ReactTestRenderer.act(() => {
    capturedConfig.onPanResponderGrant?.(
      makeEvent(300, 500),
      makeGesture(300, 500)
    );
    capturedConfig.onPanResponderRelease?.(
      makeEvent(300, 500),
      makeGesture(300, 500)
    );
    jest.advanceTimersByTime(2000);
  });

  // Double-tap attack at (300, 300) with slight 10px finger drift on both taps
  await ReactTestRenderer.act(() => {
    capturedConfig.onPanResponderGrant?.(
      makeEvent(300, 300),
      makeGesture(300, 300)
    );
    capturedConfig.onPanResponderMove?.(
      makeEvent(310, 310, 300, 300, 120),
      makeGesture(300, 300, 10, 10)
    );
    capturedConfig.onPanResponderRelease?.(
      makeEvent(300, 300),
      makeGesture(300, 300, 10, 10)
    );

    jest.advanceTimersByTime(100);

    capturedConfig.onPanResponderGrant?.(
      makeEvent(300, 300),
      makeGesture(300, 300)
    );
    capturedConfig.onPanResponderMove?.(
      makeEvent(310, 310, 300, 300, 220),
      makeGesture(300, 300, 10, 10)
    );
    capturedConfig.onPanResponderRelease?.(
      makeEvent(300, 300),
      makeGesture(300, 300, 10, 10)
    );
  });

  const scorpion = tree.root.findByType(Scorpion);
  const expected = computeExpectedAttack(300, 500, 300, 300);

  expect(scorpion.props.attackId).toBe(1);
  expect(scorpion.props.attackAngle).toBeCloseTo(expected.angle, 5);
  expect(scorpion.props.attackDistance).toBeCloseTo(expected.distance, 5);

  createSpy.mockRestore();
  jest.useRealTimers();
});

test('keeps stinger aim accurate after dragging twice and double-tapping', async () => {
  jest.useFakeTimers();
  const { tree, capturedConfig, createSpy } = await setupAppWithPanCapture();

  // Drag 1: (+60, -80)
  await ReactTestRenderer.act(() => {
    capturedConfig.onPanResponderGrant?.(
      makeEvent(200, 400),
      makeGesture(200, 400)
    );
    capturedConfig.onPanResponderMove?.(
      makeEvent(260, 320, 200, 400, 120),
      makeGesture(200, 400, 60, -80)
    );
    capturedConfig.onPanResponderRelease?.(
      makeEvent(260, 320),
      makeGesture(200, 400, 60, -80)
    );
  });

  // Drag 2: (-110, +130) -> net offset (-50, +50) -> center (150, 450)
  await ReactTestRenderer.act(() => {
    capturedConfig.onPanResponderGrant?.(
      makeEvent(260, 320),
      makeGesture(260, 320)
    );
    capturedConfig.onPanResponderMove?.(
      makeEvent(150, 450, 260, 320, 150),
      makeGesture(260, 320, -110, 130)
    );
    capturedConfig.onPanResponderRelease?.(
      makeEvent(150, 450),
      makeGesture(260, 320, -110, 130)
    );
  });

  // Double-tap at (252, 308)
  await ReactTestRenderer.act(() => {
    capturedConfig.onPanResponderGrant?.(
      makeEvent(252, 308),
      makeGesture(252, 308)
    );
    capturedConfig.onPanResponderRelease?.(
      makeEvent(252, 308),
      makeGesture(252, 308)
    );
    jest.advanceTimersByTime(100);
    capturedConfig.onPanResponderGrant?.(
      makeEvent(252, 308),
      makeGesture(252, 308)
    );
    capturedConfig.onPanResponderRelease?.(
      makeEvent(252, 308),
      makeGesture(252, 308)
    );
  });

  const scorpion = tree.root.findByType(Scorpion);
  const expected = computeExpectedAttack(150, 450, 252, 308);

  expect(scorpion.props.attackId).toBe(1);
  expect(scorpion.props.attackAngle).toBeCloseTo(expected.angle, 5);
  expect(scorpion.props.attackDistance).toBeCloseTo(expected.distance, 5);

  createSpy.mockRestore();
  jest.useRealTimers();
});
