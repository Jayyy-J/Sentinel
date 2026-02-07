import React from 'react';
import { Card, Title, Text, BarChart, Grid, Badge, Flex } from "@tremor/react";
import { TrendingUp, TrendingDown } from 'lucide-react';

const Competition: React.FC = () => {
  const comparisonData = [
    { name: "My Brand", "Sentiment Score": 8.2, "Market Share": 45 },
    { name: "Competitor X", "Sentiment Score": 6.4, "Market Share": 30 },
    { name: "Competitor Y", "Sentiment Score": 7.1, "Market Share": 25 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <Title>Competitive Benchmarking</Title>
        <Text>Compare your brand performance against industry rivals</Text>
      </div>

      <Grid numItemsLg={2} className="gap-6">
        <Card>
          <Title>Sentiment Score Comparison</Title>
          <BarChart
            className="mt-6 h-72"
            data={comparisonData}
            index="name"
            categories={["Sentiment Score"]}
            colors={["blue"]}
            yAxisWidth={48}
          />
        </Card>
        <Card>
          <Title>Market Share Share of Voice</Title>
          <BarChart
            className="mt-6 h-72"
            data={comparisonData}
            index="name"
            categories={["Market Share"]}
            colors={["emerald"]}
            yAxisWidth={48}
          />
        </Card>
      </Grid>

      <Card>
        <Title>Strategic Insights</Title>
        <div className="mt-4 space-y-4">
          <Flex justifyContent="start" className="gap-4 p-4 bg-slate-900 rounded-lg">
            <Badge color="emerald" icon={TrendingUp}>Opportunity</Badge>
            <Text>
              Your sentiment in <strong>Twitter</strong> is 15% higher than Competitor X.
              Consider doubling down on social engagement.
            </Text>
          </Flex>
          <Flex justifyContent="start" className="gap-4 p-4 bg-slate-900 rounded-lg">
            <Badge color="rose" icon={TrendingDown}>Risk</Badge>
            <Text>
              Competitor Y is gaining traction in <strong>Customer Support</strong> reviews.
              Their response time is noted as a key advantage.
            </Text>
          </Flex>
        </div>
      </Card>
    </div>
  );
};

export default Competition;
