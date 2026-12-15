import type {PanGestureConfig} from 'react-native-gesture-handler';

/**
 * A gesture-handler v3 gesture (e.g. from `useNativeGesture()`), or an array of them
 */
export type SimultaneousHandlers = PanGestureConfig['simultaneousWith'];

let hasWarned = false;

const isV3Gesture = (value: unknown): boolean => {
    if (typeof value !== 'object' || value === null) return false;
    // composed gestures carry `handlerTags`, single ones `gestureRelations`.
    // refs and v2 gestures (`Gesture.Native()`) have neither.
    return 'handlerTags' in value || 'gestureRelations' in value;
};

/**
 * Drops anything that isn't a v3 gesture: gesture-handler v3 reads the gesture's
 * relations during render, so a ref or a v2 gesture would crash the chart.
 */
export const getValidSimultaneousHandlers = (
    handlers: SimultaneousHandlers,
): SimultaneousHandlers => {
    if (!handlers) return undefined;

    const list = Array.isArray(handlers) ? handlers : [handlers];
    const validHandlers = list.filter(isV3Gesture);

    // same reference when everything is valid, so the gesture isn't rebuilt
    if (validHandlers.length === list.length) return handlers;

    if (__DEV__ && !hasWarned) {
        hasWarned = true;
        console.warn(
            '[react-native-simple-line-chart] Ignored an invalid `simultaneousHandlers` value. Since 0.43.0 it must be a react-native-gesture-handler v3 gesture, e.g. from `useNativeGesture()`, not a ref or a `Gesture.*()` object.',
        );
    }

    return validHandlers.length > 0 ? validHandlers : undefined;
};
