import { EventDetailPage } from '../../../page-components/EventDetailPage';

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  return <EventDetailPage slug={resolvedParams.slug} />;
}
