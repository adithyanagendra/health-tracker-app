import { LuArrowLeft } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';

export default function NotFoundPage() {
  return (
    <>
      <title>Page not found | Health Tracker</title>
      <PageHeader
        title="Page not found"
        description="The page you are looking for does not exist or has been moved."
      />
      <Link to="/" className="button button-primary">
        <LuArrowLeft aria-hidden="true" />
        Back to dashboard
      </Link>
    </>
  );
}
