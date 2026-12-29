/** Every photo on the site. To replace one, change its `src` and `alt` here. */
export type Photo = {
  src: string;
  alt: string;
  /** CSS object-position, to keep the subject in frame when cropped. */
  position?: string;
  /** Mirror the photo left to right. Avoid on photos with readable text. */
  flip?: boolean;
};

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;
const pexels = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;

export const images = {
  jumboGate: { src: unsplash("1571086291540-b137111fa1c7"), alt: "Boeing 747 at an airport gate with cargo carts around it", position: "70% 55%" },
  planeBelow: { src: unsplash("1570710891163-6d3b5c47248b"), alt: "Passenger jet seen from below against a bright, cloudy sky", position: "36% 50%", flip: true },
  wingSunset: { src: unsplash("1436491865332-7a61a109cc05"), alt: "Aircraft wing above sunlit clouds", position: "70% 50%" },
  cargoLoading: { src: pexels(9749472), alt: "Pallets of wrapped cargo being lifted into an aircraft hold", position: "60% 60%" },
  courierCarrying: { src: pexels(6169059), alt: "Courier in a cap carrying two cardboard boxes", position: "60% 30%" },
  courierTrolley: { src: pexels(7843999), alt: "Courier in a red shirt pulling a trolley of parcels along a stone path", position: "70% 45%" },
  handover: { src: pexels(7844012), alt: "Two people passing a stack of small parcels between them", position: "50% 40%" },
  bookingDesk: { src: pexels(7857532), alt: "Labelled parcel on a desk beside a laptop", position: "50% 50%" },
  tapingBox: { src: pexels(4246118), alt: "Person sealing a cardboard box with a tape gun", position: "30% 60%" },
  palletWorker: { src: pexels(4487382), alt: "Warehouse worker moving a pallet between tall shelves", position: "60% 40%" },
  parcelHands: { src: unsplash("1566576721346-d4a3b4eaeb55"), alt: "Parcel being handed to its receiver", position: "50% 60%" },
  warehouseWorker: { src: pexels(4484078), alt: "Warehouse worker in a beanie holding a tablet between tall shelves", position: "60% 40%" },
  phoneScan: { src: pexels(7363196), alt: "Phone scanning the barcode on a parcel", position: "50% 50%" },
  labelledParcels: { src: pexels(4440794), alt: "Three parcels with shipping labels on a patterned rug", position: "55% 50%" },
  sydney: { src: unsplash("1506973035872-a4ec16b8e8d9"), alt: "Ferries crossing Sydney Harbour near the Opera House", position: "40% 50%" },
  dhaka: { src: pexels(8062947), alt: "Dhaka's dense skyline under a wide cloudy sky", position: "50% 70%" },
  warehouseDark: { src: unsplash("1587293852726-70cdb56c2866"), alt: "Wrapped pallets stacked high on warehouse racking", position: "60% 50%" },
  warehouseAisle: { src: unsplash("1553413077-190dd305871c"), alt: "Long warehouse aisle lined with stacked goods", position: "50% 50%" },
  warehouseTeam: { src: pexels(4483860), alt: "Warehouse team working between orange shelves", position: "50% 55%" },
  warehouseAbove: { src: pexels(4481260), alt: "Warehouse team pulling a pallet of boxes, seen from above", position: "50% 40%" },
  tapedBox: { src: pexels(4506249), alt: "Close view of a sealed cardboard box", position: "50% 50%" },
  parcelStack: { src: pexels(7844001), alt: "Stack of parcels held on a red trolley", position: "50% 40%" },
  sunsetHorizon: { src: pexels(615060), alt: "Orange sunset over the clouds from an aircraft window", position: "50% 65%" },
  packingDesk: { src: pexels(7289719), alt: "Woman packing orders at a desk with a laptop", position: "40% 40%" },
  doorstep: { src: pexels(6995138), alt: "Smiling courier delivering boxes at a front door", position: "30% 30%" },
} satisfies Record<string, Photo>;
