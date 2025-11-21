import HomeContent from './HomeContent';
import CategoryNav from '../components/CategoryNav';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <CategoryNav />
      <HomeContent />
    </div>
  );
}
