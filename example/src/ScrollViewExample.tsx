import * as React from 'react';
import {Button, Dimensions, ScrollView, Text, View} from 'react-native';
import {
    GestureDetector,
    GestureHandlerRootView,
    useNativeGesture,
} from 'react-native-gesture-handler';
import LineChart from 'react-native-simple-line-chart';

type Mode = 'gesture' | 'ref' | 'none';

const MODES: {mode: Mode; title: string; expected: string}[] = [
    {
        mode: 'gesture',
        title: 'v3 gesture',
        expected: 'Valid. The chart draws, with no warning.',
    },
    {
        mode: 'ref',
        title: 'Ref (invalid)',
        expected:
            'Ignored. The chart draws, with one warning in the console. In 0.43.0 this crashed.',
    },
    {
        mode: 'none',
        title: 'None',
        expected: 'Nothing passed. The chart draws, with no warning.',
    },
];

const DATA = [12, 30, 18, 42, 25, 38, 20, 48, 33, 40].map((y, index) => ({
    x: index,
    y,
    extraData: {formattedValue: `${y}$`},
}));

/**
 * Manual check for `simultaneousHandlers` inside a ScrollView. In every mode:
 * - dragging sideways on the chart moves the active point
 * - swiping up from the chart scrolls the page
 */
export default function ScrollViewExample({onBack}: {onBack: () => void}) {
    const [mode, setMode] = React.useState<Mode>('gesture');
    const [activeValue, setActiveValue] = React.useState<string>();
    const scrollRef = React.useRef(null);
    const scrollGesture = useNativeGesture({});

    const simultaneousHandlers = {
        gesture: scrollGesture,
        // the type rejects a ref, so `any` stands in for an untyped caller
        ref: scrollRef as any,
        none: undefined,
    }[mode];

    return (
        <GestureHandlerRootView style={{flex: 1}}>
            <GestureDetector gesture={scrollGesture}>
                <ScrollView
                    ref={scrollRef}
                    contentContainerStyle={{paddingVertical: 80}}
                >
                    <Button title="Back" onPress={onBack} />
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'center',
                        }}
                    >
                        {MODES.map(item => (
                            <Button
                                key={item.mode}
                                title={item.title}
                                color={item.mode === mode ? 'coral' : 'gray'}
                                onPress={() => setMode(item.mode)}
                            />
                        ))}
                    </View>
                    <Text style={{textAlign: 'center', margin: 20}}>
                        {MODES.find(item => item.mode === mode)?.expected}
                    </Text>
                    <Text style={{textAlign: 'center', fontSize: 24}}>
                        {activeValue ?? 'Drag on the chart'}
                    </Text>
                    <LineChart
                        // the chart doesn't re-render when only extraConfig changes
                        key={mode}
                        lines={[
                            {
                                data: DATA,
                                lineColor: 'coral',
                                curve: 'linear',
                                activePointConfig: {
                                    color: 'coral',
                                    showVerticalLine: true,
                                },
                            },
                        ]}
                        extraConfig={{
                            simultaneousHandlers,
                            activeOffsetX: [-20, 20],
                            hideActivePointOnBlur: true,
                        }}
                        onPointFocus={point =>
                            setActiveValue(point?.extraData?.formattedValue)
                        }
                        onPointLoseFocus={() => setActiveValue(undefined)}
                        height={200}
                        width={Dimensions.get('screen').width}
                    />
                    {Array.from({length: 20}, (_, index) => (
                        <Text key={index} style={{padding: 20}}>
                            Row {index + 1}
                        </Text>
                    ))}
                </ScrollView>
            </GestureDetector>
        </GestureHandlerRootView>
    );
}
