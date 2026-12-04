import Progress from '../../components/progress';
import Fullscreen from '../../components/fullscreen';

export default function Live() {
  return (
    <main className="live">
      <div className="shell live-inner">
        <div className="live-top"><a href="/">← Campaign</a><Fullscreen /></div>
        <p className="eyebrow">Bible Davids Ministries</p>
        <h1>1 Million Souls <em>2027</em></h1>
        <Progress live />
      </div>
    </main>
  );
}
