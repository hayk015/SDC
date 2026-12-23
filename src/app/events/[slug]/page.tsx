import type { Metadata } from 'next';
import { EventDetailPage } from '../../../page-components/EventDetailPage';
import { ORDERED_EVENTS } from '../../../data/eventsData';

export function generateStaticParams() {
  return ORDERED_EVENTS.map((ev) => ({
    slug: ev.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = ORDERED_EVENTS.find(
    (e) => e.slug.toLowerCase() === slug.toLowerCase() || e.id === slug
  );

  if (!event) {
    return {
      title: 'Event Archive | SDC CIT',
    };
  }

  return {
    title: `${event.title} | SDC CIT Events`,
    description: event.description,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  return <EventDetailPage slug={resolvedParams.slug} />;
}
