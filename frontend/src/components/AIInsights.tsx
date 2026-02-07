import React, { useState, useEffect } from 'react';
import { Card, Title, Text, Flex, Icon } from "@tremor/react";
import { Sparkles } from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:3001/api';

const AIInsights: React.FC = () => {
  const [insight, setInsight] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const res = await axios.get(`${API_BASE}/ai-insights`, {
          headers: { 'x-tenant-id': 'tenant-1' }
        });
        setInsight(res.data);
      } catch (err) {
        console.error('Error fetching AI insights:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchInsights();
  }, []);

  if (loading) return <Card className="animate-pulse h-32 bg-slate-900" />;

  return (
    <Card className="bg-gradient-to-br from-slate-900 to-blue-900/20 border-blue-500/30">
      <Flex justifyContent="start" className="gap-2">
        <Icon icon={Sparkles} color="blue" variant="light" />
        <Title>AI Intelligence Insights</Title>
      </Flex>
      <div className="mt-4 space-y-4">
        <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800">
          <Text className="text-slate-200 italic">
            "{insight?.summary || "No data enough for analysis yet."}"
          </Text>
        </div>
        <div className="flex gap-4">
          <div className="flex-1 text-xs text-slate-500">
            <strong>Key Driver (Happy):</strong> {insight?.key_driver_happy}
          </div>
          <div className="flex-1 text-xs text-slate-500">
            <strong>Key Driver (Angry):</strong> {insight?.key_driver_angry}
          </div>
          <div className="text-xs text-slate-600">
            Analyzed {insight?.analyzed_count} recent comments
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AIInsights;
