import HomeVideoComponent from "./home-video";
import RoomAndSuitesComponent from "./room-suites";
import SpecialOfferComponent from "./special-offer";
import WelcomeTextComponent from "./welcome-text";

export default function HomeMainComponent() {
  return (
    <div>
      <HomeVideoComponent className="max-h-[calc(100svh-10rem)]" />
      <WelcomeTextComponent
        shape="octagon"
        title="Welcoe to Lucy Hotel"
        description="Lucy Hotel located in the heart of Dessie, Ethiopia with its modern rooms, cosy comfortable beds and charming staff; which is a perfect spot for holidays and business trips alike."
        image="/images/home/welcome-text.png"
        imageAlt="WelcomeImage"
      />
      <RoomAndSuitesComponent />
      <SpecialOfferComponent />
    </div>
  );
}
