# Temporary website photos

Phase 1 uses free photos from [Unsplash](https://unsplash.com) (Unsplash License: free for commercial use, attribution not required) so the site can go live before Menuk's own photos are ready. They are loaded straight from Unsplash's image CDN (`images.unsplash.com`), sized for each slot.

**To replace one:** open `/studio` → **Website photos**, upload a photo in that field, and Publish. The site rebuilds and uses the new photo. An empty field keeps the temporary photo. The list of slots and temporary photos lives in `src/lib/siteImages.ts`.

Project photos are never filled with stock photos. A crane without a main photo shows a temporary photo chosen by brand (set in `tempCranePhoto` in `src/lib/crane.ts`). It is not a photo of that unit. To replace it, open the crane in `/studio`, upload a **Main photo**, and Publish.

| Brand | Temporary crane photo | Photographer |
| --- | --- | --- |
| Kato | [Truck crane](https://unsplash.com/photos/yellow-and-black-excavator-on-white-sand-during-daytime-DKr6BEdI2sE) | Ade Adebowale |
| Tadano | [Crane working on a city street](https://unsplash.com/photos/a-crane-works-in-a-crowded-city-street-NEJ2bnwP66U) | Patrick |
| Kobelco | [Crane truck parked in a yard](https://unsplash.com/photos/a-white-crane-truck-parked-outdoors-near-trees-183kVHdJT_I) | Bernd Dittrich |

| Slot | Temporary photo | Photographer |
| --- | --- | --- |
| Home: hero banner | [Truck crane](https://unsplash.com/photos/yellow-and-black-excavator-on-white-sand-during-daytime-DKr6BEdI2sE) | Ade Adebowale |
| Home: yard photo (Why Menuk) | [Crane truck parked in a yard](https://unsplash.com/photos/a-white-crane-truck-parked-outdoors-near-trees-183kVHdJT_I) | Bernd Dittrich |
| About: hero banner | [Crane working on a city street](https://unsplash.com/photos/a-crane-works-in-a-crowded-city-street-NEJ2bnwP66U) | Patrick |
| About: yard photo | [Crane truck parked in a yard](https://unsplash.com/photos/a-white-crane-truck-parked-outdoors-near-trees-183kVHdJT_I) | Bernd Dittrich |
| About: office photo | [Workshop wall with tools](https://unsplash.com/photos/workshop-wall-with-tools-and-workbench-v-LAxH7JSzI) | camera obscura |
| About: team photo | [Tools hanging in a workshop](https://unsplash.com/photos/a-bunch-of-tools-are-hanging-on-a-wall-CuW79v6t51U) | Cecep Rahmat |
| Page header: Cranes for Sale and brand pages | [Crane working on a city street](https://unsplash.com/photos/a-crane-works-in-a-crowded-city-street-NEJ2bnwP66U) | Patrick |
| Page header: Spare Parts | [Hydraulic cylinder close up](https://unsplash.com/photos/close-up-of-an-orange-hydraulic-cylinder-with-bolts-hlcmHZNTjP0) | Sergei Nikulin |
| Page header: Services | [Cargo ship at a dock](https://unsplash.com/photos/a-large-cargo-ship-at-a-dock-MHXJ9p64Jw8) | Nathan Cima |
| Page header: Projects | [Truck crane](https://unsplash.com/photos/yellow-and-black-excavator-on-white-sand-during-daytime-DKr6BEdI2sE) | Ade Adebowale |
| Page header: Contact and Get a Quote | [Truck crane](https://unsplash.com/photos/yellow-and-black-excavator-on-white-sand-during-daytime-DKr6BEdI2sE) | Ade Adebowale |
| Page header: other pages (FAQ, Sold, Privacy, Terms) | [Crane against a blue sky](https://unsplash.com/photos/orange-and-black-crane-under-blue-sky-during-daytime--MpnfxtVelc) | Vick Bufano |
| Service: Import on order | [Cargo ship at a dock](https://unsplash.com/photos/a-large-cargo-ship-at-a-dock-MHXJ9p64Jw8) | Nathan Cima |
| Service: Pre-delivery inspection | [Truck crane](https://unsplash.com/photos/yellow-and-black-excavator-on-white-sand-during-daytime-DKr6BEdI2sE) | Ade Adebowale |
| Service: Delivery and handover | [Crane truck parked in a yard](https://unsplash.com/photos/a-white-crane-truck-parked-outdoors-near-trees-183kVHdJT_I) | Bernd Dittrich |
| Service: After-sales and spare parts | [Box of wrenches and tools](https://unsplash.com/photos/a-bunch-of-wrenches-and-other-tools-in-a-box-OegFhZfw6Ok) | Isabela Kronemberger |
| Service: Operator guidance | [Crane working on a city street](https://unsplash.com/photos/a-crane-works-in-a-crowded-city-street-NEJ2bnwP66U) | Patrick |
| Spare parts: Filters | [Pleated filter](https://unsplash.com/photos/a-yellow-pleated-oil-filter-with-gray-ends-0_TINhcZOK0) | Nihat Kan |
| Spare parts: Hydraulics | [Hydraulic cylinder close up](https://unsplash.com/photos/close-up-of-an-orange-hydraulic-cylinder-with-bolts-hlcmHZNTjP0) | Sergei Nikulin |
| Spare parts: Wire rope | [Coiled steel wire rope](https://unsplash.com/photos/coiled-rusty-metal-cable-texture-dfehn5sFq4M) | Joel Simeon |
| Spare parts: Engine parts | [Engine close up](https://unsplash.com/photos/gray-and-black-engine-xe-e69j6-Ds) | Chad Kirchoff |
| Spare parts: Electrical | [Electrical wires](https://unsplash.com/photos/yellow-blue-and-black-coated-wires-iOLHAIaxpDA) | Frames For Your Heart |
| Spare parts: Tyres | [Rugged tyre tread](https://unsplash.com/photos/close-up-of-a-tire-with-a-rugged-tread-P4HZDduoRCg) | Rob Wingate |
