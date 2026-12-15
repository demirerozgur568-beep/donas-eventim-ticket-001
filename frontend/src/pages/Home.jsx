import IframePage from "../components/IframePage";

/**
 * Eventim homepage (Shows & Música, static HTML saved from eventim.com.br,
 * scripts removed, links neutralized, images served locally). Lives at "/";
 * access is logged by VisitTracker -> POST /api/visits.
 */
export default function Home() {
  return (
    <IframePage
      src="/home.html"
      title="Eventim Brasil"
      testId="home-iframe"
      showLoader={false}
    />
  );
}
