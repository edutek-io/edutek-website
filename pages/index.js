import Banner from "../modules/Home/Banner"
import Support from "../modules/Home/Support"
import Solution from "../modules/Home/Solution"
import Feature from "../modules/Home/Feature"
import Report from "../modules/Home/Report"
import Overview from "../modules/Home/Overview"
import Introduce from "../modules/Home/Introduce"

export default function Home() {

  return (
    <div className="relative">
        <Banner />
        <div id="introduce">
          <Introduce />
          <Support />
          <Solution />
          <Overview />
        </div>
        <div id="feature">
          <Feature />
          <Report />
        </div>
    </div>
  )
}
