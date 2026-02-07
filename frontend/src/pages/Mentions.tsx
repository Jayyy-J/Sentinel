import React, { useState, useEffect } from 'react';
import {
  Card,
  Table,
  TableHead,
  TableRow,
  TableHeaderCell,
  TableBody,
  TableCell,
  Text,
  Badge,
  TextInput,
  Select,
  SelectItem,
  Flex
} from "@tremor/react";
import { Search, Twitter, Globe, MessageSquare } from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:3001/api';

const Mentions: React.FC = () => {
  const [mentions, setMentions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterSource, setFilterSource] = useState('all');
  const [filterSentiment, setFilterSentiment] = useState('all');

  const fetchMentions = async () => {
    try {
      const params: any = {};
      if (filterSource !== 'all') params.source = filterSource;
      if (filterSentiment !== 'all') params.sentiment = filterSentiment;

      const res = await axios.get(`${API_BASE}/mentions`, {
        params,
        headers: { 'x-tenant-id': 'tenant-1' }
      });
      setMentions(res.data);
    } catch (err) {
      console.error('Error fetching mentions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMentions();
  }, [filterSource, filterSentiment]);

  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <Badge color="emerald">Positive</Badge>;
      case 'negative': return <Badge color="rose">Negative</Badge>;
      default: return <Badge color="slate">Neutral</Badge>;
    }
  };

  const getSourceIcon = (source: string) => {
    switch (source.toLowerCase()) {
      case 'twitter': return <Twitter size={16} className="text-blue-400" />;
      case 'web': return <Globe size={16} className="text-slate-400" />;
      default: return <MessageSquare size={16} className="text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <Flex className="gap-4 flex-col md:flex-row" justifyContent="between">
          <div className="flex-1 w-full">
            <TextInput icon={Search} placeholder="Search comments..." />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Select value={filterSource} onValueChange={setFilterSource} placeholder="Source">
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="Twitter">Twitter</SelectItem>
              <SelectItem value="Google">Google</SelectItem>
              <SelectItem value="Web">Web</SelectItem>
            </Select>
            <Select value={filterSentiment} onValueChange={setFilterSentiment} placeholder="Sentiment">
              <SelectItem value="all">All Polarity</SelectItem>
              <SelectItem value="positive">Positive</SelectItem>
              <SelectItem value="neutral">Neutral</SelectItem>
              <SelectItem value="negative">Negative</SelectItem>
            </Select>
          </div>
        </Flex>

        <Table className="mt-8">
          <TableHead>
            <TableRow>
              <TableHeaderCell>Source</TableHeaderCell>
              <TableHeaderCell>User</TableHeaderCell>
              <TableHeaderCell>Comment</TableHeaderCell>
              <TableHeaderCell>Sentiment</TableHeaderCell>
              <TableHeaderCell>Date</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5}>Loading mentions...</TableCell></TableRow>
            ) : mentions.length === 0 ? (
              <TableRow><TableCell colSpan={5}>No mentions found.</TableCell></TableRow>
            ) : (
              mentions.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Flex justifyContent="start" className="gap-2">
                      {getSourceIcon(item.source)}
                      <Text>{item.source}</Text>
                    </Flex>
                  </TableCell>
                  <TableCell>
                    <Text className="font-medium">{item.author}</Text>
                  </TableCell>
                  <TableCell>
                    <Text className="max-w-xs truncate md:max-w-md">{item.content}</Text>
                  </TableCell>
                  <TableCell>
                    {getSentimentBadge(item.sentiment)}
                  </TableCell>
                  <TableCell>
                    <Text>{new Date(item.timestamp).toLocaleString()}</Text>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default Mentions;
