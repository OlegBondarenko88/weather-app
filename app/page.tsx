import { CitySearchForm } from '@/components/home/city-search-form';
import { HomeHeader } from '@/components/home/home-header';
import { PageContainer } from '@/components/page-container';

export default function HomePage() {
  return (
    <PageContainer>
      <HomeHeader />
      <CitySearchForm />
    </PageContainer>
  );
}
