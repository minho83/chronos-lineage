import { redirect } from 'next/navigation';

export default function GuildPage({ params }: { params: { slug: string } }) {
  redirect(`/g/${params.slug}/dashboard`);
}
