/**
 * Type tests, checked by `yarn typecheck`. Jest does not run this file.
 *
 * If `simultaneousHandlers` becomes too loose (e.g. `any`), the
 * `@ts-expect-error` lines below are reported as unused and the check fails.
 */
import type {RefObject} from 'react';
import type {ScrollView} from 'react-native';
import type {
    ComposedGesture,
    GestureType,
    LegacyComposedGesture,
    NativeGesture,
    PanGesture,
} from 'react-native-gesture-handler';
import type {ExtraConfig} from '../types';

declare const nativeGesture: NativeGesture;
declare const panGesture: PanGesture;
declare const composedGesture: ComposedGesture;
declare const scrollViewRef: RefObject<ScrollView>;
declare const v2Gesture: GestureType;
declare const v2ComposedGesture: LegacyComposedGesture;

export const accepted: ExtraConfig[] = [
    {},
    {simultaneousHandlers: undefined},
    {simultaneousHandlers: nativeGesture},
    {simultaneousHandlers: composedGesture},
    {simultaneousHandlers: [nativeGesture, panGesture]},
];

export const rejected: ExtraConfig[] = [
    // @ts-expect-error refs crash the chart since 0.43.0
    {simultaneousHandlers: scrollViewRef},
    // @ts-expect-error refs are not supported inside an array either
    {simultaneousHandlers: [scrollViewRef]},
    // @ts-expect-error v2 gestures are not supported
    {simultaneousHandlers: v2Gesture},
    // @ts-expect-error v2 composed gestures are not supported
    {simultaneousHandlers: v2ComposedGesture},
];
