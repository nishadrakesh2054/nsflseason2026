import WrittingText from "../components/WrittingText";
import TeamFixture from "../components/TeamFixture";
import MatchFixture from "../components/MatchFixture";
import Highlight from "../components/Highlights";
import Sponsers from "../components/Sponsers";
import TopScorer from "../components/TopScorer";
import Banner from "../components/Banner";
import SEO from "../components/SEO";
const Home = () => {
  return (
    <>

    
      <SEO 
        title="NSFL - Nepal School Football League"
        description="Welcome to the official site of the Nepal School Football League. Get the latest news, fixtures, results, and highlights."
        path="/"
      />



      <div className="min-h-screen">
        <Banner />
        <WrittingText />
        <TeamFixture />
        <MatchFixture />
        <TopScorer />
        <Highlight />
        <Sponsers />
      </div>
    </>
  );
};

export default Home;
