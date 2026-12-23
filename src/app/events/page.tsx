import type { Metadata } from 'next';
import { EventsPage } from '../../page-components/EventsPage';

export const metadata: Metadata = {
  title: 'Events Archive | SDC CIT — Workshops, Contests & Ceremonies',
  description:
    'Explore all official events, interactive simulators, and photo archives from Student Developers Cell at Coimbatore Institute of Technology.',
};

export default function Page() {
  return <EventsPage />;
}
