import {
  CameraIcon,
  CarIcon,
  CoffeeIcon,
  LandmarkIcon,
  MoonIcon,
  ShoppingIcon,
  TreeIcon,
  UtensilsIcon,
} from "./icons";
import sightArt from "./assets/illustrations/sight.svg";
import foodArt from "./assets/illustrations/food.svg";
import cultureArt from "./assets/illustrations/culture.svg";
import shoppingArt from "./assets/illustrations/shopping.svg";
import natureArt from "./assets/illustrations/nature.svg";
import nightlifeArt from "./assets/illustrations/nightlife.svg";
import relaxArt from "./assets/illustrations/relax.svg";
import transportArt from "./assets/illustrations/transport.svg";

const ACTIVITY_TYPES = {
  sight: { icon: CameraIcon, label: "Place", art: sightArt },
  food: { icon: UtensilsIcon, label: "Restaurant", art: foodArt },
  culture: { icon: LandmarkIcon, label: "Culture", art: cultureArt },
  shopping: { icon: ShoppingIcon, label: "Shopping", art: shoppingArt },
  nature: { icon: TreeIcon, label: "Nature", art: natureArt },
  nightlife: { icon: MoonIcon, label: "Nightlife", art: nightlifeArt },
  relax: { icon: CoffeeIcon, label: "Relax", art: relaxArt },
  transport: { icon: CarIcon, label: "Getting around", art: transportArt },
};

// Icon, label and illustration for an activity type ("food" -> Restaurant).
export function activityType(type) {
  return ACTIVITY_TYPES[type] || ACTIVITY_TYPES.sight;
}
