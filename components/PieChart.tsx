import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { PieChart as SVGPieChart } from 'react-native-svg-charts';
import { Text as SVGText } from 'react-native-svg';
import { COLORS, BORDER_RADIUS, SPACING, TYPOGRAPHY } from '../utils/theme';

interface PieChartData {
  value: number;
  svg: {
    fill: string;
  };
  key: string;
  arc?: {
    outerRadius?: string | number;
    padAngle?: number;
  };
  label: string;
}

interface PieChartProps {
  data: PieChartData[];
  title?: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, title }) => {
  const Labels = ({ slices }: any) => {
    return slices.map((slice: any, index: number) => {
      const { pieCentroid, data } = slice;
      return (
        <SVGText
          key={`label-${index}`}
          x={pieCentroid[0]}
          y={pieCentroid[1]}
          fill={'white'}
          textAnchor={'middle'}
          alignmentBaseline={'middle'}
          fontSize={12}
          fontWeight={'bold'}
          stroke={'none'}
        >
          {data.value}%
        </SVGText>
      );
    });
  };

  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}
      <View style={styles.chartContainer}>
        <SVGPieChart
          style={styles.chart}
          valueAccessor={({ item }) => item.value}
          data={data}
          spacing={0}
          outerRadius={'95%'}
          innerRadius={'40%'}
        >
          <Labels />
        </SVGPieChart>
      </View>
      <View style={styles.legendContainer}>
        {data.map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: item.svg.fill }]} />
            <Text style={styles.legendText}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: 'bold',
    marginBottom: SPACING.md,
    color: COLORS.textDark,
  },
  chartContainer: {
    height: 200,
    width: '100%',
  },
  chart: {
    height: 200,
  },
  legendContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: SPACING.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.md,
    marginBottom: SPACING.xs,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: BORDER_RADIUS.sm,
    marginRight: SPACING.xs,
  },
  legendText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.text,
  },
});

export default PieChart;
