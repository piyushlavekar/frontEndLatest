import { Link } from 'react-router-dom';
import PageTransition from '../components/common/PageTransition.jsx';

export default function NotFound() {
  return (
    <PageTransition className="grid min-h-screen place-items-center p-6">
      <div className="text-center">
        <div className="heading text-7xl font-bold">404</div>
        <div className="mt-2 text-ink-500 dark:text-ink-400">This route doesn’t exist.</div>
        <Link to="/" className="btn-primary mt-5 inline-flex">
          Back to home
        </Link>
      </div>
    </PageTransition>
  );
}
