import AuthorCard from './AuthorCard';
import NewsletterCard from './NewsletterCard';
import PopularTags from './PopularTags';
import RightRailTOC from './RightRailTOC';

export default function RightRail() {
  return (
    <aside className="hidden min-h-screen lg:flex items-center justify-center w-[300px] flex-col gap-3">
        {/* TOC shows only on blog post routes */}
        <RightRailTOC />
        <AuthorCard />
        <PopularTags />
        <NewsletterCard />
    </aside>
  );
}
