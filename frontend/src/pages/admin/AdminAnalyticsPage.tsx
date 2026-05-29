import { useAdminAnalyticsQuery } from '@/api/appApi';
import { Card } from '@/components/ui/Card';

export const AdminAnalyticsPage = () => {
  const { data } = useAdminAnalyticsQuery();
  return <div className="space-y-5"><h1 className="font-heading text-3xl font-bold">Admin analytics</h1><div className="grid gap-4 md:grid-cols-4">{Object.entries(data ?? {}).map(([key, value]) => <Card key={key}><p className="text-sm capitalize text-midnight-muted">{key}</p><p className="mt-1 font-heading text-3xl font-bold">{value}</p></Card>)}</div></div>;
};
