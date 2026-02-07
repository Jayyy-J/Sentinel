import React from 'react';
import { Card, Title, Text, DonutChart, BarChart, Flex, Badge, Grid, Metric } from "@tremor/react";
import { TrendingUp, TrendingDown, Minus, Download } from 'lucide-react';
import AIInsights from '../components/AIInsights';

interface DashboardProps {
  stats: any;
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  if (!stats) return <div className="text-slate-400">Loading dashboard data...</div>;

  const sentimentData = [
    { name: "Positive", value: stats.sentiment.positive, color: "emerald" },
    { name: "Neutral", value: stats.sentiment.neutral, color: "slate" },
    { name: "Negative", value: stats.sentiment.negative, color: "rose" },
  ];

  const sourceData = [
    { name: "Twitter", Mentions: 24, Sentiment: 7.2 },
    { name: "Google", Mentions: 12, Sentiment: 4.5 },
    { name: "Web", Mentions: 8, Sentiment: 6.8 },
  ];

  return (
    <div className="space-y-8">
      <Flex justifyContent="between" alignItems="center">
        <div>
          <Title>Executive Summary</Title>
          <Text>Real-time brand reputation overview</Text>
        </div>
        <button
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-sm transition-colors"
          onClick={() => alert('Generating PDF Report...')}
        >
          <Download size={16} />
          Export Report (PDF)
        </button>
      </Flex>

      <Grid numItemsLg={3} className="gap-6">
        <Card decoration="top" decorationColor="emerald">
          <Text>Total Mentions</Text>
          <Metric>{stats.total}</Metric>
          <Flex className="mt-4">
            <Text className="truncate">
              <Badge color="emerald" icon={TrendingUp}>+12%</Badge> vs last week
            </Text>
          </Flex>
        </Card>
        <Card decoration="top" decorationColor="rose">
          <Text>Negative Sentiment</Text>
          <Metric>{stats.sentiment.negative}</Metric>
          <Flex className="mt-4">
            <Text className="truncate">
              {stats.negativeThresholdExceeded ? (
                <Badge color="rose" icon={TrendingUp}>High Risk</Badge>
              ) : (
                <Badge color="emerald" icon={TrendingDown}>Low Risk</Badge>
              )}
            </Text>
          </Flex>
        </Card>
        <Card decoration="top" decorationColor="blue">
          <Text>Avg. Influence Score</Text>
          <Metric>8.4</Metric>
          <Flex className="mt-4">
            <Text className="truncate">
              <Badge color="slate" icon={Minus}>Stable</Badge>
            </Text>
          </Flex>
        </Card>
      </Grid>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <Title>Sentiment Distribution</Title>
          <DonutChart
            className="mt-6"
            data={sentimentData}
            category="value"
            index="name"
            colors={["emerald", "slate", "rose"]}
            variant="donut"
          />
          <div className="mt-6 space-y-2">
             {sentimentData.map((item) => (
                <Flex key={item.name} justifyContent="between">
                  <Text>{item.name}</Text>
                  <Text className="font-medium">{item.value}</Text>
                </Flex>
             ))}
          </div>
        </Card>

        <Card>
          <Title>Mentions by Source</Title>
          <BarChart
            className="mt-6"
            data={sourceData}
            index="name"
            categories={["Mentions"]}
            colors={["blue"]}
            yAxisWidth={48}
          />
        </Card>
      </div>

      <AIInsights />
    </div>
  );
};

export default Dashboard;
