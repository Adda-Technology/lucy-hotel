import AmenitiesComponent from "./amenities";
import DiningComponent from "./dining";
import GalleryComponent from "./gallery";
import GettingHereComponent from "./getting-here";
import HomeVideoComponent from "./home-video";
import LookAroundComponent from "./look-around";
import MettingAndWeddingComponent from "./metting&wedding";
import ReviewsComponent from "./reviews";
import RoomAndSuitesComponent from "./room&suites";
import SpecialOfferComponent from "./special-offer";
import ThingsToDoComponent from "./things-to-do";
import UpcomingEvent from "./upcoming-event";
import WelcomeTextComponent from "./welcome-text";

export default function HomeMainComponent() {
  return (
    <div>
      <HomeVideoComponent className="max-h-[calc(100svh-10rem)]" />
      <WelcomeTextComponent
        shape="octagon"
        title="Welcoe to Lucy Hotel"
        description="Lucy Hotel located in the heart of Dessie, Ethiopia with its modern rooms, cosy comfortable beds and charming staff; which is a perfect spot for holidays and business trips alike."
        image="/images/home/welcome/welcome-text.png"
        imageAlt="WelcomeImage"
      />
      <RoomAndSuitesComponent />
      <SpecialOfferComponent />
      <LookAroundComponent />
      <DiningComponent />
      <MettingAndWeddingComponent />
      <AmenitiesComponent />
      <GettingHereComponent />
      <ThingsToDoComponent />
      <UpcomingEvent />
      <ReviewsComponent />
      <GalleryComponent />
    </div>
  );
}
