import React from 'react';
import { Card, Title, Text, Switch, Flex, Divider, TextInput } from "@tremor/react";

const Settings: React.FC = () => {
  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <Title>Platform Settings</Title>
        <Text>Manage your brand monitoring and alert preferences</Text>
      </div>

      <Card>
        <Title>Brand Configuration</Title>
        <div className="mt-4 space-y-4">
          <div>
            <Text className="mb-2">Brand Name</Text>
            <TextInput defaultValue="Sentinel AI" />
          </div>
          <div>
            <Text className="mb-2">Competitors (Comma separated)</Text>
            <TextInput defaultValue="Competitor X, Competitor Y" />
          </div>
        </div>
      </Card>

      <Card>
        <Title>Alert Engine</Title>
        <div className="mt-4 space-y-4">
          <Flex justifyContent="between">
            <div>
              <Text className="font-medium text-slate-200">Negative Sentiment Alert</Text>
              <Text className="text-xs">Notify when negative sentiment exceeds 20% in 1 hour</Text>
            </div>
            <Switch defaultChecked />
          </Flex>
          <Divider />
          <Flex justifyContent="between">
            <div>
              <Text className="font-medium text-slate-200">Weekly Email Report</Text>
              <Text className="text-xs">Send automated PDF report every Monday</Text>
            </div>
            <Switch defaultChecked />
          </Flex>
        </div>
      </Card>

      <Card>
        <Title>API Integration</Title>
        <div className="mt-4">
          <Text className="mb-2">Your Webhook URL (for n8n)</Text>
          <div className="p-3 bg-slate-900 rounded border border-slate-800 text-sm font-mono text-blue-400">
            http://localhost:3001/api/mentions
          </div>
          <Text className="mt-2 text-xs text-slate-500 italic">
            Use this URL in your n8n HTTP Request node. Set header X-Tenant-ID: tenant-1
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default Settings;
