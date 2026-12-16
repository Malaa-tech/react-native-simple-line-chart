[![License](http://img.shields.io/badge/license-MIT-green.svg?style=flat)](https://github.com/Malaa-tech/react-native-simple-line-chart)

# React Native Simple Line Chart
A simple, interactive, animated, and fast Line Chart component for React Native.

### 🦄 Features
- ✅  Supports RTL languages
- ✅  Customizable active point component
- ✅  Linear gradient line color
- ✅  Supports different curve types
- ✅  Full utilization of reanimated and shared values
- ✅  Supports area chart presentation
- ✅  Supports transition animations

### How we use it in Malaa App
<p align="center">
<img src="https://github.com/Malaa-tech/react-native-simple-line-chart/assets/24798045/c48c7ace-8230-4363-843c-1d250fc22110" width="300"/>
<img src="https://github.com/Malaa-tech/react-native-simple-line-chart/assets/24798045/74aa91d3-e69c-4a85-8d62-d6a77be550d2" width="320"/>
<img src="https://user-images.githubusercontent.com/24798045/216769372-9d8dc695-71f9-488d-8bba-e804de9dc5ba.gif" width="270"/>
</p>


### 🔮 Example App Demo
- run it your self using ```yarn example [ios/andriod]``` or watch this [Video](https://user-images.githubusercontent.com/24798045/216169227-8044461f-9d2d-4990-b3aa-c15e2b3464e2.mp4)

## 📦 Installation
```bash | pure
npm install react-native-simple-line-chart
```
or
```bash | pure
yarn add react-native-simple-line-chart
```
⚠️ Make sure you have [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/) + [react-native-gesture-handler](https://docs.swmansion.com/react-native-gesture-handler/docs/) + [react-native-skia](https://github.com/wcandillon/react-native-skia) installed in your project.


## ⚒️ Usage
```tsx | pure
import * as React from 'react';
import { View, Dimensions, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import LineChart from 'react-native-simple-line-chart';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <LineChart
          lines={[
            {
              data: [
                {
                  y: 10,
                  x: new Date('2020-01-01').getTime(),
                  extraData: {
                    formattedValue: '0',
                    formattedTime: '2020-01-01',
                  },
                },
                {
                  y: 20,
                  x: new Date('2020-01-02').getTime(),
                  extraData: {
                    formattedValue: '20',
                    formattedTime: '2020-01-02',
                  },
                },
                {
                  y: 15,
                  x: new Date('2020-01-03').getTime(),
                  extraData: {
                    date: new Date('2020-01-03').getTime(),
                    formattedValue: '15$',
                    formattedTime: '2020-01-03',
                  },
                },
                {
                  y: 35,
                  x: new Date('2020-01-04').getTime(),
                  extraData: {
                    formattedValue: '35$',
                    formattedTime: '2020-01-04',
                  },
                },
                {
                  y: 5,
                  x: new Date('2020-01-06').getTime(),
                  extraData: {
                    formattedValue: '35$',
                    formattedTime: '2020-01-04',
                  },
                },
              ],
              activePointConfig: {
                color: 'black',
                showVerticalLine: true,
              },
              lineColor: 'pink',
              curve: 'linear',
              endPointConfig: {
                color: 'pink',
                radius: 5,
                animated: true,
              },
              activePointComponent: (point) => {
                return (
                  <View
                    style={{
                      backgroundColor: 'pink',
                      padding: 10,
                      borderRadius: 10,
                    }}
                  >
                    <Text style={{ color: 'white' }}>
                      {point?.extraData?.formattedValue}
                    </Text>
                    <Text style={{ color: 'white' }}>
                      {point?.extraData?.formattedTime}
                    </Text>
                  </View>
                );
              },
            },
          ]}
          backgroundColor={undefined}
          height={200}
          width={Dimensions.get('screen').width}
        />
      </View>
    </GestureHandlerRootView>
  );
}
```

### Using the chart inside a ScrollView
To let the chart and a parent `ScrollView` recognize touches together, wrap the `ScrollView` in a `GestureDetector` and pass its gesture to the chart:

```tsx | pure
import { ScrollView } from 'react-native';
import { GestureDetector, useNativeGesture } from 'react-native-gesture-handler';
import LineChart from 'react-native-simple-line-chart';

export default function ChartScreen({ lines }) {
  const scrollGesture = useNativeGesture({});

  return (
    <GestureDetector gesture={scrollGesture}>
      <ScrollView>
        <LineChart
          lines={lines}
          extraConfig={{
            simultaneousHandlers: scrollGesture,
            activeOffsetX: [-20, 20],
          }}
        />
      </ScrollView>
    </GestureDetector>
  );
}
```

⚠️ **Breaking in 0.43.0:** `simultaneousHandlers` must be a gesture-handler v3 gesture. Refs and v2 `Gesture.*()` objects are not supported: they fail the type check, and a ref crashes the chart on render.

## 📖 Docs
[Click here for docs and type defs](https://github.com/Malaa-tech/react-native-simple-line-chart/blob/main/docs/globals.md)
