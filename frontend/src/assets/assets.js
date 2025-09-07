// NOTE: In a real application, you would save packages to the DB first,
// get their real MongoDB `_id`s, and then use them in the museumsData array.
// These placeholder _id's are for demonstration.

import logo from './logo.svg';
import victoria from "./victoria.jpg";
import ScienceCity from "./science-city.jpg";
import eco from "./ecoPark.jpg";
import nicco from "./NiccoPark.jpg";
import birla from "./birla.jpg";
import hwh from "./hwhBridge.jpg";
import indMuseum from "./indMuseum.jpg";
import library from "./national-library.jpg";
import stPaul from "./stPaul.jpg";
import alipore from "./alipore.jpg";
import bitm from "./bitm.jpg";
import nehru from "./nehruMuseum.jpg";
import rabindraBharti from "./rabindraMuseum.jpg";
import shibpur from "./shibpur.jpg";
import marble from "./marblePalace.jpg";
import townHall from "./townHall.jpg";
import metcalfe from "./metcalfe.jpg";
import thakurBari from "./thakurBari.jpg";
import shaheed from "./shaheedMinar.jpg";
import netaji from "./netajiBhavan.jpg";
import motherWax from "./motherWax.jpg";
import rabindraSarovar from "./rabindraSarovar.jpg";
import millennium from "./millenniumPark.jpg";
import aquatica from "./aquatica.jpg";
import tram from "./tram.jpg";
import mohor from "./mohor.jpg";



export const assets = {
  logo,
};


export const packagesData = [
  // Victoria Memorial (1)
  { _id: "pkg_vic_1", name: "Indian Entry", price: 20, duration: "Full Day" },
  { _id: "pkg_vic_2", name: "Foreigner Entry", price: 200, duration: "Full Day" },
  {id:"pkg_vic_3", name:"inside museum tour", price:100, duration:"2 hour"},
  // Science City (2)
  { _id: "pkg_sci_1", name: "General Entry", price: 60, duration: "Full Day" },
  // Eco Park (3)
  { _id: "pkg_eco_1", name: "Park Entry", price: 30, duration: "Full Day" },
  // Nicco Park (4)
  { _id: "pkg_nic_1", name: "Entry + All Rides", price: 500, duration: "Full Day" },
  { _id: "pkg_nic_2", name: "Entry + Rides + Water Park", price: 1200, duration: "Full Day" },
  // Birla Planetarium (5)
  { _id: "pkg_bir_1", name: "Adult Entry", price: 120, duration: "Per Show" },
  // Free Entry Package (for 6, 8, 9, 15, 16, 17, 19, 22, 23, 25)
  { _id: "pkg_free_1", name: "Free Entry", price: 0, duration: "N/A" },
  // Indian Museum (7)
  { _id: "pkg_ind_1", name: "Indian Entry", price: 50, duration: "Full Day" },
  { _id: "pkg_ind_2", name: "Foreigner Entry", price: 500, duration: "Full Day" },
  // Alipore Zoo (10)
  { _id: "pkg_zoo_1", name: "Adult Entry", price: 30, duration: "Full Day" },
  { _id: "pkg_zoo_2", name: "Child Entry", price: 10, duration: "Full Day" },
  // BITM (11)
  { _id: "pkg_bitm_1", name: "Adult Entry", price: 50, duration: "Full Day" },
  { _id: "pkg_bitm_2", name: "Student Entry", price: 20, duration: "Full Day" },
  // Nehru Children's Museum (12)
  { _id: "pkg_neh_1", name: "Adult Entry", price: 50, duration: "Full Day" },
  { _id: "pkg_neh_2", name: "Child Entry", price: 20, duration: "Full Day" },
  // Jorasanko Thakur Bari / Rabindra Bharati Museum (13, 18)
  { _id: "pkg_jor_1", name: "Indian Entry", price: 30, duration: "Full Day" },
  { _id: "pkg_jor_2", name: "Foreigner Entry", price: 150, duration: "Full Day" },
  // Shibpur Botanical Garden (14)
  { _id: "pkg_shi_1", name: "Garden Entry", price: 20, duration: "Full Day" },
  // Netaji Bhawan (20)
  { _id: "pkg_net_1", name: "Indian Entry", price: 20, duration: "Full Day" },
  { _id: "pkg_net_2", name: "Foreigner Entry", price: 100, duration: "Full Day" },
  // Mother's Wax Museum (21)
  { _id: "pkg_wax_1", name: "General Entry", price: 250, duration: "Full Day" },
  // Millennium Park (23)
  { _id: "pkg_mil_1", name: "Park Entry", price: 20, duration: "Full Day" },
  // Aquatica (24)
  { _id: "pkg_aqu_1", name: "Full Day Ticket", price: 1000, duration: "Full Day" },
  // Smaranika Tram Museum (26)
  { _id: "pkg_tram_1", name: "Museum Entry", price: 10, duration: "1 Hour" },
];

export const museumsData = [
  {
    _id: "mus_01",
    name: "Victoria Memorial",
    description: "The Victoria Memorial is a majestic and iconic landmark of Kolkata, often regarded as the city's most splendid architectural marvel...",
    longDescription: "The Victoria Memorial is the majestic and undisputed architectural icon of Kolkata, a powerful symbol of the city's colonial past and its enduring grandeur. Conceived by Lord Curzon, the Viceroy of India, as a grand tribute to Queen Victoria after her death in 1901, this monumental structure was built over a period of 15 years, from 1906 to 1921. Its design, envisioned by architect William Emerson, is a masterful example of the Indo-Saracenic revivalist style, seamlessly blending British and Mughal architectural elements to create a vision of unparalleled elegance.Constructed from the same pristine white Makrana marble as the Taj Mahal, the memorial gleams under the Indian sun. Its grand central dome, topped by the iconic bronze 'Angel of Victory' which rotates with the wind, is surrounded by smaller domes, intricate latticework, and allegorical sculptures. The monument is set within 64 acres of meticulously manicured gardens, complete with serene water bodies and statues, making it a beloved public space for leisure and reflection.Inside, the memorial serves as a museum dedicated to the colonial era. Its 25 galleries house an extensive collection of artifacts, including rare photographs, historical documents, sculptures, and weaponry. The Royal Gallery is particularly notable, featuring exquisite oil paintings depicting scenes from the lives of Queen Victoria and Prince Albert. The Calcutta Gallery offers a fascinating visual narrative of the city's evolution. Today, the Victoria Memorial is more than just a monument; it is a living institution that connects the city to its history, a place of beauty that captivates millions of visitors each year.",
    location: {
      address: "Maidan, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3426, 22.5448] }
    },
    packages: ["pkg_vic_1", "pkg_vic_2"],
    openingHours: {
      monday: { open: "Closed", close: "Closed" }, tuesday: { open: "10:00 AM", close: "5:00 PM" }, wednesday: { open: "10:00 AM", close: "5:00 PM" },
      thursday: { open: "10:00 AM", close: "5:00 PM" }, friday: { open: "10:00 AM", close: "5:00 PM" }, saturday: { open: "10:00 AM", close: "5:00 PM" }, sunday: { open: "10:00 AM", close: "5:00 PM" }
    },
    images: victoria, isActive: true
  },
  {
    _id: "mus_02",
    name: "Science City",
    description: "Science City, Kolkata, is the largest science centre in the Indian subcontinent and a pioneering institution in the realm of science popularization...",
    longDescription: "Science City, Kolkata, stands as a monumental testament to the spirit of scientific inquiry and discovery, holding the distinction of being the largest science center in the Indian subcontinent. Inaugurated in 1997 and operating under the National Council of Science Museums (NCSM), its primary mission is to demystify science and make it engaging and accessible to everyone, from curious children to lifelong learners. It masterfully blends education with entertainment, creating an edutainment hub that sparks curiosity and fosters a scientific temper.The complex is vast, featuring a diverse range of attractions. The Dynamotion Hall is a paradise of interactivity, where visitors can physically engage with exhibits to understand the fundamental principles of physics and mechanics. The Space Odyssey section is a celestial journey, boasting a state-of-the-art Space Theatre with a domed screen for immersive astronomical shows, a 3D vision theatre, and the thrilling Time Machine motion simulator.Outside, the learning continues in the open air. The Science Park offers hands-on exhibits set amidst lush greenery, covering topics from life sciences to ecology. A major highlight is the Evolution Park, which features a captivating walkthrough exhibition with large, robotic prehistoric animals that vividly narrate the story of life on Earth. The Maritime Centre offers deep insights into India's rich nautical history. With its world-class facilities, including a large convention center, Science City is not just a museum but a vibrant center for scientific discourse, hosting seminars, workshops, and exhibitions that continue to inspire future generations of innovators and thinkers.",
    location: {
      address: "EM Bypass, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.4080, 22.5400] }
    },
    packages: ["pkg_sci_1"],
    openingHours: {
      monday: { open: "9:00 AM", close: "8:00 PM" }, tuesday: { open: "9:00 AM", close: "8:00 PM" }, wednesday: { open: "9:00 AM", close: "8:00 PM" },
      thursday: { open: "9:00 AM", close: "8:00 PM" }, friday: { open: "9:00 AM", close: "8:00 PM" }, saturday: { open: "9:00 AM", close: "8:00 PM" }, sunday: { open: "9:00 AM", close: "8:00 PM" }
    },
    images: ScienceCity, isActive: true
  },
  {
    _id: "mus_03",
    name: "Eco Park",
    description: "Eco Park, located in the planned satellite city of New Town, is a sprawling urban oasis that stands as a testament to modern landscape architecture...",
    longDescription: "Eco Park in New Town, Kolkata, is a sprawling urban oasis and a masterful example of modern landscape architecture and environmental consciousness. Covering an immense 480 acres and encircling a 112-acre water body with an island in its center, it proudly holds the title of the largest park in India. Designed to be a refreshing antidote to urban congestion, the park is thoughtfully divided into three distinct zones: ecological areas featuring wetlands and urban forests, themed gardens offering diverse aesthetic experiences, and dedicated urban recreational spaces.Its most celebrated attraction is the 'Seven Wonders of the World,' where visitors can marvel at impressive scale replicas of global icons such as the Taj Mahal, the Eiffel Tower, the Pyramids of Giza, and Christ the Redeemer, making it a photographer's paradise. The themed gardens further enhance the visitor experience, from the serene tranquility of the Japanese Garden and the aromatic Rose Garden to the vibrant Butterfly Garden that flutters with life.Beyond its scenic beauty, Eco Park is a hub of activity and adventure. The vast lake is perfect for boating, kayaking, and water zorbing, while the extensive grounds can be explored by renting bicycles or taking a ride on the toy train. For those seeking more thrills, activities like archery, rifle shooting, and land zorbing are also available. Dotted with numerous food courts and spaces for cultural events, Eco Park successfully integrates nature, art, and recreation, providing a comprehensive and rejuvenating escape for millions of residents and tourists alike.",
    location: {
      address: "New Town, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.4760, 22.6100] }
    },
    packages: ["pkg_eco_1"],
    openingHours: {
      monday: { open: "Closed", close: "Closed" }, tuesday: { open: "2:30 PM", close: "8:30 PM" }, wednesday: { open: "2:30 PM", close: "8:30 PM" },
      thursday: { open: "2:30 PM", close: "8:30 PM" }, friday: { open: "2:30 PM", close: "8:30 PM" }, saturday: { open: "2:30 PM", close: "8:30 PM" }, sunday: { open: "2:30 PM", close: "8:30 PM" }
    },
    images: eco, isActive: true
  },
  {
    _id: "mus_04",
    name: "Nicco Park",
    description: "Nicco Park, affectionately known as the 'Disneyland of Bengal,' has been a cornerstone of entertainment and amusement in Kolkata for decades...",
    longDescription: "Nicco Park, affectionately known as the Disneyland of Bengal has been a cherished cornerstone of fun and amusement in Kolkata for over three decades. Established in 1991, it was uniquely conceived with a dual purpose: to provide thrilling entertainment while also imparting educational value. This philosophy of edutainment is woven into the very fabric of the park, with plaques accompanying each ride explaining the scientific principles behind its operation, from centrifugal force to gravity.Located in the bustling Salt Lake City area, the park offers a wide array of over 35 attractions designed to cater to every age group and thrill level. For families and younger children, gentle rides like the Toy Train, Merry-Go-Round, and Paddle Boats offer delightful experiences. For the adrenaline junkies, high-octane rides such as the Cyclone—one of India's oldest and most famous wooden roller coasters—the exhilarating Water Chute, and the dizzying Flying Saucer promise heart-pounding excitement.A major extension of the park is Wet-O-Wild, its dedicated water park, which becomes a popular haven during the city's hot summer months. It features a variety of thrilling water slides, a large wave pool, and splash zones for endless aquatic fun. Nicco Park also boasts other attractions like a 4D movie theatre, a bowling alley, and the spooky River Cave Ride. With its unwavering commitment to safety, beautifully landscaped gardens, and a vibrant atmosphere of joy, Nicco Park remains one of Eastern India's most beloved and enduring entertainment destinations.",
    location: {
      address: "Salt Lake, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.4200, 22.5700] }
    },
    packages: ["pkg_nic_1", "pkg_nic_2"],
    openingHours: {
      monday: { open: "10:30 AM", close: "7:30 PM" }, tuesday: { open: "10:30 AM", close: "7:30 PM" }, wednesday: { open: "10:30 AM", close: "7:30 PM" },
      thursday: { open: "10:30 AM", close: "7:30 PM" }, friday: { open: "10:30 AM", close: "7:30 PM" }, saturday: { open: "10:30 AM", close: "7:30 PM" }, sunday: { open: "10:30 AM", close: "7:30 PM" }
    },
    images: nicco, isActive: true
  },
  {
    _id: "mus_05",
    name: "Birla Planetarium",
    description: "The M. P. Birla Planetarium, located near the iconic Victoria Memorial in Kolkata, is a distinguished landmark for both astronomy enthusiasts and curious tourists...",
    longDescription: "The M. P. Birla Planetarium is a celestial beacon in the heart of Kolkata, standing as a distinguished landmark for astronomy enthusiasts and curious minds for generations. Inaugurated in 1963 by Prime Minister Jawaharlal Nehru, it is one of the oldest and largest planetariums in Asia. Its unique architecture, a single-storied circular structure designed in a traditional Indian style reminiscent of the Sanchi stupa, makes it an instantly recognizable and iconic building. Its primary mission has always been to disseminate knowledge about the cosmos and foster a scientific temper among the public.The heart of the institution is its magnificent dome, which acts as a vast projection screen to simulate the night sky with breathtaking realism. Utilizing state-of-the-art projectors, the planetarium hosts captivating and meticulously produced sky shows that explore a wide range of cosmic phenomena. These shows, available in English, Bengali, and Hindi, take audiences on mesmerizing journeys through our solar system, to distant galaxies, and back to the origins of the universe, explaining complex astronomical concepts in an engaging and accessible manner.Beyond the sky shows, the planetarium houses an astronomy gallery featuring a fascinating collection of paintings and detailed models of celestial bodies and astronomical equipment. It also has an electronics laboratory for research and development. Having undergone continuous technological upgrades over the years, including the installation of an advanced hybrid projection system, the Birla Planetarium remains a vital center for astronomical education in India, inspiring wonder and igniting a passion for the cosmos in every visitor who steps into its darkened dome.",
    location: {
      address: "Maidan, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3470, 22.5440] }
    },
    packages: ["pkg_bir_1"],
    openingHours: {
      monday: { open: "12:00 PM", close: "7:00 PM" }, tuesday: { open: "12:00 PM", close: "7:00 PM" }, wednesday: { open: "12:00 PM", close: "7:00 PM" },
      thursday: { open: "12:00 PM", close: "7:00 PM" }, friday: { open: "12:00 PM", close: "7:00 PM" }, saturday: { open: "12:00 PM", close: "7:00 PM" }, sunday: { open: "12:00 PM", close: "7:00 PM" }
    },
    images: birla, isActive: true
  },
  {
    _id: "mus_06",
    name: "Howrah Bridge",
    description: "The Howrah Bridge, officially named Rabindra Setu in 1965 in honor of the great poet Rabindranath Tagore, is arguably the most iconic symbol of Kolkata...",
    longDescription: "The Howrah Bridge, officially named Rabindra Setu in 1965 in tribute to the great poet Rabindranath Tagore, is arguably the most powerful and enduring symbol of Kolkata. This magnificent steel structure is a balanced cantilever bridge that majestically spans the Hooghly River, serving as the vital lifeline connecting the twin cities of Kolkata and Howrah. Commissioned in 1943 during the height of World War II, it was a phenomenal feat of engineering, replacing an older, less robust pontoon bridge to accommodate the growing demands of the bustling metropolis.What makes the Howrah Bridge particularly remarkable is its construction. It was fabricated from high-tensile alloy steel and assembled without the use of any nuts or bolts, utilizing a riveting system throughout its entire massive frame. As one of the busiest cantilever bridges in the world, it stoically bears the weight of over 100,000 vehicles and an immeasurable flow of pedestrians every single day, a testament to its incredible industrial strength and architectural foresight.The bridge is more than just a critical piece of infrastructure; it is a cultural icon deeply embedded in the city's identity, immortalized in countless films, photographs, and literary works that capture the soul of Kolkata. Standing on the bridge offers a panoramic spectacle of the bustling river life, with ferries crisscrossing the water and the historic ghats lining the banks. At night, when illuminated, it transforms into a shimmering spectacle against the city skyline, a living, breathing monument that truly represents the heart and spirit of Kolkata.",
    location: {
      address: "Howrah, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3510, 22.5850] }
    },
    packages: ["pkg_free_1"],
    openingHours: {
      monday: { open: "Open 24 Hours", close: "Open 24 Hours" }, tuesday: { open: "Open 24 Hours", close: "Open 24 Hours" }, wednesday: { open: "Open 24 Hours", close: "Open 24 Hours" },
      thursday: { open: "Open 24 Hours", close: "Open 24 Hours" }, friday: { open: "Open 24 Hours", close: "Open 24 Hours" }, saturday: { open: "Open 24 Hours", close: "Open 24 Hours" }, sunday: { open: "Open 24 Hours", close: "Open 24 Hours" }
    },
    images: hwh, isActive: true
  },
  {
    _id: "mus_07",
    name: "Indian Museum",
    description: "The Indian Museum in Kolkata, fondly known as 'Jadughar' (House of Magic), is a titan among cultural institutions in the Asia-Pacific region...",
    longDescription: "The Indian Museum in Kolkata, fondly known as 'Jadughar' (House of Magic) by locals, is a titan among cultural institutions, not just in India but across the Asia-Pacific region. Founded in 1814 by the Asiatic Society of Bengal, it holds the prestigious title of being the ninth oldest museum in the world and is unequivocally the largest and oldest museum in India. Its majestic neoclassical building on Chowringhee Avenue is a landmark in itself, housing an encyclopedic and extraordinary collection that offers a comprehensive journey through the subcontinent's rich natural and cultural heritage.The museum's vast collection is thoughtfully organized into six main sections: Art, Archaeology, Anthropology, Geology, Zoology, and Botany. The Archaeology section is particularly renowned, featuring priceless treasures such as the railings of the Bharhut Stupa, exquisite Gandhara sculptures depicting the life of Buddha, and ancient coins and inscriptions that trace millennia of Indian history. A source of endless fascination for visitors is the Egyptian gallery, which contains a genuine 4,000-year-old mummy.The Art section showcases a dazzling array of textiles, Mughal miniature paintings, and decorative arts from across the country. In the Natural History galleries, visitors can marvel at the massive skeletons of prehistoric animals, including dinosaurs and mammoths, alongside meticulously arranged exhibits of India's diverse flora and fauna. The Anthropology gallery provides a deep dive into the vibrant cultures and lifestyles of India's myriad communities. With over one hundred thousand exhibits, the Indian Museum serves as an invaluable repository of history and biodiversity, offering an unparalleled educational experience.",
    location: {
      address: "Chowringhee, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3510, 22.5580] }
    },
    packages: ["pkg_ind_1", "pkg_ind_2"],
    openingHours: {
      monday: { open: "Closed", close: "Closed" }, tuesday: { open: "10:00 AM", close: "5:00 PM" }, wednesday: { open: "10:00 AM", close: "5:00 PM" },
      thursday: { open: "10:00 AM", close: "5:00 PM" }, friday: { open: "10:00 AM", close: "5:00 PM" }, saturday: { open: "10:00 AM", close: "5:00 PM" }, sunday: { open: "10:00 AM", close: "5:00 PM" }
    },
    images: indMuseum, isActive: true
  },
  {
    _id: "mus_08",
    name: "Kolkata Library (National Library)",
    description: "The National Library of India, located on the beautiful Belvedere Estate in Alipore, Kolkata, is the largest library in the country by volume...",
    longDescription: "The National Library of India, located on the serene and historic Belvedere Estate in Alipore, is the largest library in the country by volume and an institution of immense national importance. Its primary objective is to acquire, conserve, and disseminate all printed material generated in India, as well as significant foreign works published about the country, making it the ultimate repository of the nation's literary heritage and intellectual output.The library's history is deeply intertwined with Kolkata's colonial past. The main building, the magnificent Belvedere House, once served as the official residence of the Lieutenant Governor of Bengal. After India's independence, the Imperial Library was merged with the Calcutta Public Library and relocated to this prestigious site, being formally renamed the National Library. Its collection is staggering, boasting over 2.2 million books and countless periodicals, maps, manuscripts, and official documents in virtually every Indian language. It serves as a repository for nearly every book published in India under the Delivery of Books and Newspapers (Public Libraries) Act of 1954.The sprawling 30-acre campus, with its lush lawns and grand architecture, provides a tranquil atmosphere conducive to deep reading and scholarly research. In recent years, the library has embraced modernization through extensive digitization projects to preserve its rare and fragile collections and make them accessible to a global audience. The National Library stands as a quiet guardian of knowledge, a testament to the nation's commitment to learning and a vital resource for scholars from around the world.",
    location: {
      address: "Belvedere Estate, Alipore, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3320, 22.5180] }
    },
    packages: ["pkg_free_1"],
    openingHours: {
      monday: { open: "9:00 AM", close: "8:00 PM" }, tuesday: { open: "9:00 AM", close: "8:00 PM" }, wednesday: { open: "9:00 AM", close: "8:00 PM" },
      thursday: { open: "9:00 AM", close: "8:00 PM" }, friday: { open: "9:00 AM", close: "8:00 PM" }, saturday: { open: "9:00 AM", close: "8:00 PM" }, sunday: { open: "Closed", close: "Closed" }
    },
    images: library, isActive: true
  },
  {
    _id: "mus_09",
    name: "St. Paul’s Cathedral",
    description: "St. Paul's Cathedral, situated at the southern end of the Maidan, is one of Kolkata's most significant and visually stunning architectural landmarks...",
    longDescription: "St. Paul's Cathedral, standing with graceful solemnity at the southern edge of the Maidan, is one of Kolkata's most significant and visually stunning architectural landmarks. As the first Episcopal Cathedral to be built in the eastern world, it holds a prominent place in the city's rich colonial history. The cornerstone was laid in 1839, and the cathedral was consecrated in 1847, designed by Major William Nairn Forbes in a magnificent Gothic Revival style that evokes the grandeur of medieval European cathedrals.Its most striking features include a towering central spire, elegant pointed arches, and large, intricate stained-glass windows that filter a kaleidoscope of colored light into the serene interior. The original spire was damaged by earthquakes and subsequently rebuilt, modeled on the famous Bell Harry Tower of Canterbury Cathedral in England. The interior of the cathedral is equally impressive, exuding an atmosphere of profound peace and reverence. The cavernous nave, with its polished dark-wood pews and the ornate high altar, creates a space of spiritual contemplation. The western wall is particularly famous for its exquisite stained-glass windows, designed by the pre-Raphaelite master Sir Edward Burne-Jones.The cathedral also houses numerous memorials, plaques, and sculptures dedicated to notable British figures who played significant roles in the history of British India. Surrounded by well-maintained gardens, St. Paul's Cathedral offers a quiet retreat from the bustling city. It remains not only an active place of worship but also a historical monument that attracts visitors of all faiths, who come to admire its architectural splendor and soak in its tranquil ambiance.",
    location: {
      address: "Maidan, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3480, 22.5440] }
    },
    packages: ["pkg_free_1"],
    openingHours: {
      monday: { open: "9:00 AM", close: "6:00 PM" }, tuesday: { open: "9:00 AM", close: "6:00 PM" }, wednesday: { open: "9:00 AM", close: "6:00 PM" },
      thursday: { open: "9:00 AM", close: "6:00 PM" }, friday: { open: "9:00 AM", close: "6:00 PM" }, saturday: { open: "9:00 AM", close: "6:00 PM" }, sunday: { open: "9:00 AM", close: "6:00 PM" }
    },
    images: stPaul, isActive: true
  },
  {
    _id: "mus_10",
    name: "Alipore Zoo",
    description: "The Alipore Zoological Gardens, commonly known as Alipore Zoo, holds the distinction of being India's oldest formally stated zoological park...",
    longDescription: "The Alipore Zoological Gardens, affectionately known as the Alipore Zoo, holds the proud distinction of being India's oldest formally established zoological park. Founded in 1876, it has been a cherished and popular attraction in Kolkata for nearly 150 years, weaving itself into the childhood memories of generations of city residents. Spread over 46.5 acres of lush greenery in the Alipore area, the zoo provides a home to a wide and diverse array of fauna, including mammals, reptiles, and birds from India and across the globe.Throughout its long history, the zoo has played a significant role in wildlife conservation efforts and in educating the public about the importance of biodiversity. It is particularly famous for its collection of charismatic megafauna. Visitors can witness majestic Royal Bengal tigers, powerful African lions, gentle elephants, and the formidable one-horned rhinoceros. The reptile house is another major draw, featuring venomous snakes like the king cobra and Russell's viper, as well as large crocodiles and gharials basking in their enclosures. The zoo's aviaries are a riot of color and sound, filled with a variety of native and exotic birds.The Alipore Zoo is also known for its historical significance, once being the home of 'Adwaita,' an Aldabra giant tortoise that was reputedly over 250 years old when it died in 2006. In recent years, the zoo has been undergoing significant modernization to improve its enclosures, moving towards more naturalistic habitats to enhance the well-being of its inhabitants. It remains a beloved destination for families, offering a valuable window into the animal kingdom.",
    location: {
      address: "Alipore, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3300, 22.5200] }
    },
    packages: ["pkg_zoo_1", "pkg_zoo_2"],
    openingHours: {
      monday: { open: "9:00 AM", close: "5:00 PM" }, tuesday: { open: "9:00 AM", close: "5:00 PM" }, wednesday: { open: "9:00 AM", close: "5:00 PM" },
      thursday: { open: "Closed", close: "Closed" }, friday: { open: "9:00 AM", close: "5:00 PM" }, saturday: { open: "9:00 AM", close: "5:00 PM" }, sunday: { open: "9:00 AM", close: "5:00 PM" }
    },
    images: alipore, isActive: true
  },
  {
    _id: "mus_11",
    name: "Birla Industrial and Technological Museum",
    description: "The Birla Industrial and Technological Museum (BITM), located on Gurusaday Road, is a pioneering institution that set the trend for interactive science museums in India...",
    longDescription: "The Birla Industrial and Technological Museum (BITM), located on Gurusaday Road, is a pioneering institution that set the trend for interactive science museums across India. As the country's very first science museum, inaugurated in 1959, it revolutionized the way science was presented to the public. Housed in a beautiful colonial-era mansion that was once acquired by the industrialist G.D. Birla, the museum is now a vital part of the National Council of Science Museums (NCSM).BITM's core philosophy is to make the process of learning science a fun, engaging, and hands-on experience. It features numerous galleries dedicated to various scientific disciplines, including physics, biotechnology, electricity, transportation, and mathematics. Unlike traditional museums where exhibits are kept behind glass, most displays at BITM are interactive, encouraging visitors, especially children, to touch, play, and experiment to grasp complex scientific principles in an intuitive way.Popular attractions include the mock-up coal mine, which provides a realistic and immersive simulation of an underground mine, and the fascinating physics gallery, with its engaging exhibits on sound, light, and mechanics. The museum also regularly hosts exciting science shows, such as the High Voltage Show and the 'Science Magic' demonstration, which are both educational and highly entertaining. BITM plays a crucial role in supplementing science education outside the classroom through its mobile science exhibition buses that travel to rural areas, as well as its well-organized workshops, seminars, and science fairs, continuing to spark curiosity in young minds.",
    location: {
      address: "Gurusahai Dutta Rd, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3610, 22.5250] }
    },
    packages: ["pkg_bitm_1", "pkg_bitm_2"],
    openingHours: {
      monday: { open: "Closed", close: "Closed" }, tuesday: { open: "10:00 AM", close: "6:00 PM" }, wednesday: { open: "10:00 AM", close: "6:00 PM" },
      thursday: { open: "10:00 AM", close: "6:00 PM" }, friday: { open: "10:00 AM", close: "6:00 PM" }, saturday: { open: "10:00 AM", close: "6:00 PM" }, sunday: { open: "10:00 AM", close: "6:00 PM" }
    },
    images: bitm, isActive: true
  },
  {
    _id: "mus_12",
    name: "Nehru Children Museum",
    description: "The Nehru Children's Museum, located on Chowringhee Road, is a magical place designed to delight and educate young minds...",
    longDescription: "The Nehru Children's Museum, located on the bustling Chowringhee Road, is a magical and enchanting space designed specifically to delight, educate, and inspire young minds. Established in 1972 in memory of India's first Prime Minister, Jawaharlal Nehru, who had a deep affection for children, this unique museum is a treasure trove of dolls, toys, and miniature models that capture the imagination of every child who walks through its doors.The museum is spread over four floors, each with a distinct and captivating theme. One of its most famous and enchanting sections is the Dolls Gallery, which showcases a vast and colorful collection of dolls from over 88 countries, all dressed in their authentic traditional attire. This gallery serves as a wonderful visual introduction to global cultures, diversity, and customs. The museum is particularly celebrated for its two epic galleries: the Ramayana Gallery and the Mahabharata Gallery. Here, the great Indian epics are masterfully narrated through a series of stunningly detailed miniature clay models. Each diorama is a work of art, meticulously crafted to depict key scenes and characters from the ancient stories in a three-dimensional format that is both engaging and easy for children to understand.Another section is dedicated to toys, featuring a charming collection of antique and modern toys from around the world. The museum successfully creates a world of wonder where learning is seamlessly blended with entertainment. It offers a nostalgic journey for adults and an unforgettable experience for children, making it a cherished institution in Kolkata's cultural landscape.",
    location: {
      address: "Maidan, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3510, 22.5490] }
    },
    packages: ["pkg_neh_1", "pkg_neh_2"],
    openingHours: {
      monday: { open: "Closed", close: "Closed" }, tuesday: { open: "11:00 AM", close: "7:00 PM" }, wednesday: { open: "11:00 AM", close: "7:00 PM" },
      thursday: { open: "11:00 AM", close: "7:00 PM" }, friday: { open: "11:00 AM", close: "7:00 PM" }, saturday: { open: "11:00 AM", close: "7:00 PM" }, sunday: { open: "11:00 AM", close: "7:00 PM" }
    },
    images: nehru, isActive: true
  },
  {
    _id: "mus_13",
    name: "Rabindra Bharati Museum (Jorasanko Thakur Bari)",
    description: "Jorasanko Thakur Bari, the ancestral home of the illustrious Tagore family, is one of Kolkata's most revered cultural and historical landmarks...",
    longDescription: "Jorasanko Thakur Bari, the ancestral home of the illustrious Tagore family, is one of Kolkata's most revered cultural and historical landmarks. Located in the Jorasanko area of North Kolkata, this sprawling 18th-century mansion is profoundly significant as it was the birthplace of Rabindranath Tagore—the first non-European Nobel laureate—and the place where he spent most of his life and breathed his last. Today, the house has been meticulously preserved and converted into the Rabindra Bharati Museum, which is part of the Rabindra Bharati University. The museum is dedicated to showcasing the life, works, and philosophies of Tagore and the other prominent members of his highly influential family, who were at the forefront of the Bengal Renaissance.A visit to the museum is a poignant and immersive journey back in time. Visitors can walk through the various rooms and verandas used by Tagore, which are preserved with his personal belongings, including his writing desk, chair, robes, and paintings. The museum houses an extensive collection of his manuscripts, letters exchanged with global luminaries like Albert Einstein, and rare family photographs. The galleries are thoughtfully curated, with separate sections dedicated to his life in India and abroad, his artistic pursuits as a painter, and his revolutionary contributions to education and rural reconstruction.The museum also sheds light on the broader cultural contributions of the Tagore family. It features magnificent artworks by his nephews, Abanindranath Tagore and Gaganendranath Tagore, who were pioneers of the Bengal School of Art. Jorasanko Thakur Bari is more than just a museum; it is a pilgrimage site for lovers of literature and art, a hallowed ground where the spirit of one of history's greatest polymaths still resonates deeply.",
    location: {
      address: "Jorasanko, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3610, 22.5850] }
    },
    packages: ["pkg_jor_1", "pkg_jor_2"],
    openingHours: {
      monday: { open: "Closed", close: "Closed" }, tuesday: { open: "10:30 AM", close: "5:00 PM" }, wednesday: { open: "10:30 AM", close: "5:00 PM" },
      thursday: { open: "10:30 AM", close: "5:00 PM" }, friday: { open: "10:30 AM", close: "5:00 PM" }, saturday: { open: "10:30 AM", close: "5:00 PM" }, sunday: { open: "10:30 AM", close: "5:00 PM" }
    },
    images: rabindraBharti, isActive: true
  },
  {
    _id: "mus_14",
    name: "Shibpur Botanical Garden",
    description: "The Acharya Jagadish Chandra Bose Indian Botanic Garden, more commonly known as the Shibpur Botanical Garden, is a vast expanse of greenery...",
    longDescription: "The Acharya Jagadish Chandra Bose Indian Botanic Garden, more commonly and affectionately known as the Shibpur Botanical Garden, is a vast and historic expanse of greenery and biodiversity located in Shibpur, Howrah, just across the river from Kolkata. Established in 1787 by Colonel Robert Kyd of the British East India Company, it holds the distinction of being one of the oldest and largest botanical gardens in Asia. Spanning over 273 acres, its original purpose was to cultivate commercially viable plants like teak and spices, but it soon evolved into a major global center for horticultural and botanical research.Today, under the jurisdiction of the Botanical Survey of India, the garden houses an incredible collection of over 12,000 plant specimens, including many rare and endangered species from across the globe. It is a living library of the plant kingdom. The garden's most famous and awe-inspiring attraction is The Great Banyan Tree. This single tree, with its massive canopy and thousands of aerial prop roots that resemble individual tree trunks, covers an area of nearly 4.67 acres, making it the widest tree in the world. Standing beneath it feels like being in a dense, magical forest rather than under a single organism.Beyond the Great Banyan, the garden features numerous other specialized collections, such as a palm house (palmetum), a cactus house, orchid houses, and serene lakes adorned with giant Victoria amazonica water lilies. The beautifully landscaped gardens and tree-lined avenues provide a tranquil escape from the urban environment, making it a beloved spot for nature lovers, botanists, and photographers.",
    location: {
      address: "Shibpur, Howrah (Kolkata)", city: "Howrah", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3000, 22.5600] }
    },
    packages: ["pkg_shi_1"],
    openingHours: {
      monday: { open: "Closed", close: "Closed" }, tuesday: { open: "10:00 AM", close: "5:00 PM" }, wednesday: { open: "10:00 AM", close: "5:00 PM" },
      thursday: { open: "10:00 AM", close: "5:00 PM" }, friday: { open: "10:00 AM", close: "5:00 PM" }, saturday: { open: "10:00 AM", close: "5:00 PM" }, sunday: { open: "10:00 AM", close: "5:00 PM" }
    },
    images: shibpur, isActive: true
  },
  {
    _id: "mus_15",
    name: "Marble Palace",
    description: "The Marble Palace, located in a quiet lane in North Kolkata, is one of the city's most unusual and fascinating landmarks...",
    longDescription: "The Marble Palace, tucked away in a quiet lane in the heart of North Kolkata, is one of the city's most unusual, opulent, and fascinating landmarks. This extravagant 19th-century mansion was built in 1835 by Raja Rajendra Mullick, a wealthy Bengali merchant who was also a passionate and discerning art collector. The palace is an architectural marvel, constructed in a neoclassical style but featuring traditional Bengali elements like open courtyards. Its name is derived from the extensive and lavish use of over 126 different types of imported Italian marble for its floors, walls, and sculptures, creating an aura of breathtaking splendor.The interior is a veritable treasure trove, reflecting the collector's passion for Western art and antiques. The grand halls are filled with priceless statues, intricate glassware, antique furniture, and massive Belgian glass mirrors. The collection of paintings is particularly noteworthy, featuring works by renowned European masters such as Rubens, Titian, and Reynolds, alongside paintings by Indian artists.Adding to its unique character, the palace also houses a private zoo, the Marble Palace Zoo, which is considered the first zoo opened in India and is home to various exotic birds and animals. Visiting the Marble Palace is a truly unique experience, as it remains a private residence of the Mullick family. Access is restricted, and visitors need to obtain a permit from the West Bengal Tourism Information Bureau beforehand. This exclusivity adds to its mystique, offering a rare and beautifully preserved glimpse into the lavish lifestyle and artistic tastes of the 19th-century Calcutta elite.",
    location: {
      address: "Machuabazar, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3660, 22.5860] }
    },
    packages: ["pkg_free_1"],
    openingHours: {
      monday: { open: "Closed", close: "Closed" }, tuesday: { open: "10:00 AM", close: "4:00 PM" }, wednesday: { open: "10:00 AM", close: "4:00 PM" },
      thursday: { open: "Closed", close: "Closed" }, friday: { open: "10:00 AM", close: "4:00 PM" }, saturday: { open: "10:00 AM", close: "4:00 PM" }, sunday: { open: "10:00 AM", close: "4:00 PM" }
    },
    images: marble, isActive: true
  },
  {
    _id: "mus_16",
    name: "Town Hall",
    description: "Kolkata's Town Hall, standing gracefully in the B.B.D. Bagh area near the Esplanade, is a magnificent heritage building...",
    longDescription: "Kolkata's Town Hall, standing gracefully in the historic B.B.D. Bagh area near the Esplanade, is a magnificent heritage building that embodies the city's rich architectural and political history. Built in 1813 in a grand Roman-Doric architectural style, its construction was funded through a public lottery to provide a venue for the social gatherings of the European community in Calcutta. The building's majestic facade, with its two-story portico supported by massive Doric columns, exudes an aura of classical elegance and civic authority.For much of the 19th and early 20th centuries, the Town Hall was the epicenter of public life in the city, hosting grand receptions, official meetings, debates, and cultural performances. It was a stage where the history of the city and the nation often played out. After falling into a state of disrepair over the years, the building was saved from demolition by public outcry and underwent extensive restoration by the Kolkata Municipal Corporation and the Archaeological Survey of India.It was reopened to the public in 2007, beautifully repurposed as a museum and cultural space. The ground floor now houses the 'Kolkata Museum,' which masterfully chronicles the story of the city from its inception to the present day through a collection of rare archival photographs, maps, models, and artifacts. The upper floor features a grand, high-ceilinged hall that is once again used for exhibitions, seminars, and cultural events, reviving its original purpose as a public gathering space. The Town Hall is not just a relic of the past; it is a vibrant institution that connects Kolkata's colonial legacy with its contemporary cultural identity.",
    location: {
      address: "Esplanade, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3530, 22.5660] }
    },
    packages: ["pkg_free_1"],
    openingHours: {
      monday: { open: "10:00 AM", close: "5:00 PM" }, tuesday: { open: "10:00 AM", close: "5:00 PM" }, wednesday: { open: "10:00 AM", close: "5:00 PM" },
      thursday: { open: "10:00 AM", close: "5:00 PM" }, friday: { open: "10:00 AM", close: "5:00 PM" }, saturday: { open: "10:00 AM", close: "5:00 PM" }, sunday: { open: "Closed", close: "Closed" }
    },
    images: townHall, isActive: true
  },
  {
    _id: "mus_17",
    name: "Metcalfe Hall",
    description: "Metcalfe Hall is a striking heritage building located at the junction of Strand Road and Hare Street in the heart of Kolkata's business district...",
    longDescription: "Metcalfe Hall is a striking heritage building that commands attention at the junction of Strand Road and Hare Street, in the heart of Kolkata's bustling business district. Its distinctive neoclassical architecture, heavily influenced by the classical temples of ancient Greece, makes it a prominent and unforgettable landmark. The building is characterized by a colossal colonnade of thirty towering Corinthian columns that rise from a high plinth to support a massive, ornate entablature, creating an impression of immense grandeur and permanence.Built between 1840 and 1844, it was named in honor of Sir Charles T. Metcalfe, a former Governor-General of India, to celebrate his efforts in promoting a free press in the country. The building was originally designed to house the Calcutta Public Library, a collection that later formed the nucleus of what would become the National Library of India. After the library was relocated, Metcalfe Hall served various purposes over the decades.Today, this magnificent structure is under the care of the Archaeological Survey of India (ASI). After a period of meticulous restoration, it has been beautifully repurposed into a vibrant public exhibition space. The ground floor now features an engaging exhibition titled 'Ami Kolkata' (I am Kolkata), which showcases the tangible and intangible heritage of the city through interactive displays, artifacts, and multimedia presentations. Metcalfe Hall stands as a beautiful example of the adaptive reuse of a heritage structure, successfully bridging its historical past with a dynamic cultural present.",
    location: {
      address: "Esplanade, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3490, 22.5730] }
    },
    packages: ["pkg_free_1"],
    openingHours: {
      monday: { open: "10:00 AM", close: "5:00 PM" }, tuesday: { open: "10:00 AM", close: "5:00 PM" }, wednesday: { open: "10:00 AM", close: "5:00 PM" },
      thursday: { open: "10:00 AM", close: "5:00 PM" }, friday: { open: "10:00 AM", close: "5:00 PM" }, saturday: { open: "10:00 AM", close: "5:00 PM" }, sunday: { open: "Closed", close: "Closed" }
    },
    images: metcalfe, isActive: true
  },
  {
    _id: "mus_18",
    name: "Jorasanko Thakur Bari",
    description: "Jorasanko Thakur Bari, the ancestral seat of the Tagore family, is a cultural sanctuary nestled in the bustling lanes of North Kolkata...",
    longDescription: "Jorasanko Thakur Bari, the ancestral seat of the illustrious Tagore family, is a cultural sanctuary nestled in the bustling, historic lanes of North Kolkata. This sprawling red-brick mansion is profoundly significant as it was the birthplace of Rabindranath Tagore, Asia's first Nobel laureate, and the home where he spent his formative years and eventually passed away in 1941. The name 'Thakur Bari' translates to 'House of the Tagores.' The building is a quintessential example of the architectural style favored by the Bengali aristocracy of the 18th and 19th centuries.Today, it functions as the Rabindra Bharati Museum, an integral part of Rabindra Bharati University, which is dedicated to celebrating the life and immense contributions of Tagore and his extraordinarily talented family, who were pivotal figures in the Bengal Renaissance. A tour of the museum is a deeply immersive and moving experience. Visitors can explore the preserved living quarters of Tagore, viewing his personal artifacts, from his writing desk and chair to the simple robes he wore. The museum's galleries are thoughtfully arranged, chronologically tracing his journey as a poet, novelist, musician, painter, and philosopher.It showcases a rich collection of his unique paintings, original manuscripts, letters exchanged with global figures, and rare family photographs. Beyond Rabindranath, the museum also highlights the artistic contributions of other family members, including the pioneering artists Abanindranath Tagore and Gaganendranath Tagore, who founded the Bengal School of Art. Jorasanko Thakur Bari is not merely a memorial; it is a hallowed ground that continues to inspire artists, writers, and thinkers.",
    location: {
      address: "Jorasanko, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3610, 22.5850] }
    },
    packages: ["pkg_jor_1", "pkg_jor_2"],
    openingHours: {
      monday: { open: "Closed", close: "Closed" }, tuesday: { open: "10:30 AM", close: "5:00 PM" }, wednesday: { open: "10:30 AM", close: "5:00 PM" },
      thursday: { open: "10:30 AM", close: "5:00 PM" }, friday: { open: "10:30 AM", close: "5:00 PM" }, saturday: { open: "10:30 AM", close: "5:00 PM" }, sunday: { open: "10:30 AM", close: "5:00 PM" }
    },
    images: thakurBari, isActive: true
  },
  {
    _id: "mus_19",
    name: "Shaheed Minar",
    description: "The Shaheed Minar, or Martyrs' Monument, stands tall and proud in the northern part of the Maidan in Esplanade, Kolkata...",
    longDescription: "The Shaheed Minar, or Martyrs' Monument, stands tall and proud in the northern part of the Maidan in Esplanade, Kolkata. This towering monument has a fascinating dual identity, reflecting the city's historical transition from a colonial capital to the heart of India's freedom struggle. Originally named the Ochterlony Monument, it was erected in 1828 by the British East India Company to commemorate the military victory of Sir David Ochterlony in the Anglo-Nepalese War. Its architectural style is a unique and eclectic blend of different influences: the base is built in an Egyptian style, the column itself is a classic Syrian pillar, and the dome on top is Turkish in design.This 48-meter (157-foot) high structure offers breathtaking panoramic views of the cityscape to those who climb its 223-step spiral staircase, though public access is now often restricted for safety reasons. After India gained independence, the monument was rededicated in August 1969 to the memory of the martyrs of the Indian independence movement, and its name was officially and symbolically changed to 'Shaheed Minar.'Since then, the vast field at its base, known as the Shaheed Minar Maidan, has become a significant political and cultural landmark. It has served as the venue for countless political rallies, public meetings, and cultural fairs, becoming a powerful symbol of public expression and democratic assembly in West Bengal. The Shaheed Minar thus stands as a silent witness to history, its identity evolving from a symbol of colonial might to a revered tribute to national sacrifice and freedom.",
    location: {
      address: "Esplanade, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3530, 22.5620] }
    },
    packages: ["pkg_free_1"],
    openingHours: {
      monday: { open: "10:00 AM", close: "6:00 PM" }, tuesday: { open: "10:00 AM", close: "6:00 PM" }, wednesday: { open: "10:00 AM", close: "6:00 PM" },
      thursday: { open: "10:00 AM", close: "6:00 PM" }, friday: { open: "10:00 AM", close: "6:00 PM" }, saturday: { open: "10:00 AM", close: "6:00 PM" }, sunday: { open: "Closed", close: "Closed" }
    },
    images: shaheed, isActive: true
  },
  {
    _id: "mus_20",
    name: "Netaji Bhawan",
    description: "Netaji Bhawan, located on Elgin Road in South Kolkata, is a place of immense historical and national importance...",
    longDescription: "Netaji Bhawan, located on Elgin Road in South Kolkata, is a place of immense historical and national importance, serving as a shrine to one of India's most revered and enigmatic freedom fighters, Netaji Subhas Chandra Bose. This was the ancestral residence where he lived and worked, and from where he orchestrated his daring and historic escape from British surveillance in 1941. The house has been meticulously preserved and converted into a museum and research center, managed by the Netaji Research Bureau. It offers a deeply personal and moving glimpse into the life, ideology, and unwavering courage of this iconic leader.A visit to Netaji Bhawan is like stepping directly into a pivotal chapter of India's freedom struggle. The museum showcases Netaji's personal belongings, including his bedroom, which has been preserved exactly as he left it, his simple furniture, clothes, and an extensive collection of photographs that chronicle his life from childhood to his leadership of the Indian National Army(INA).The most captivating exhibit for many visitors is the very room and staircase he used to plan and execute his 'Great Escape'.The German Wanderer sedan car, in which he made his daring escape to Gomoh, is also perfectly preserved in a glass enclosure and stands as a powerful symbol of his determination.The museum houses a rich archive of his letters, writings, and important documents related to the INA.The library and archives serve as a vital resource for scholars and historians researching the independence movement.Netaji Bhawan is more than a museum; it is a place of inspirationpreserving the legacy of a man whose patriotism continues to resonate with millions.", 
    location: {
    address: "Elgin Road, Kolkata", city: "Kolkata", state: "West Bengal",
    geo: { type: 'Point', coordinates: [88.3470, 22.5330] }
  },
  packages: ["pkg_net_1", "pkg_net_2"],
  openingHours: {
    monday: { open: "Closed", close: "Closed" }, tuesday: { open: "11:00 AM", close: "4:30 PM" }, wednesday: { open: "11:00 AM", close: "4:30 PM" },
    thursday: { open: "11:00 AM", close: "4:30 PM" }, friday: { open: "11:00 AM", close: "4:30 PM" }, saturday: { open: "11:00 AM", close: "4:30 PM" }, sunday: { open: "11:00 AM", close: "4:30 PM" }
  },
  images: netaji, isActive: true
  },
{
  _id: "mus_21",
    name: "Mother’s Wax Museum",
      description: "Mother's Wax Museum, located in the rapidly developing area of New Town, is Kolkata's answer to the world-famous Madame Tussauds...",
      longDescription: "Mother's Wax Museum, located in the modern and rapidly developing area of New Town, is Kolkata's vibrant answer to the world-famous Madame Tussauds. Since its inauguration in 2014, it has quickly become one of the city's most popular attractions, drawing large crowds of families, tourists, and selfie-enthusiasts. Named in honor of the beloved Saint Mother Teresa, the museum offers visitors the unique and fun opportunity to get up close and personal with lifelike wax statues of a host of famous personalities from various fields, both Indian and international.The museum is spread over two floors and is thoughtfully divided into several thematic sections. The collection features a diverse range of figures, with a strong emphasis on Indian luminaries. Visitors can pose with prominent historical figures and freedom fighters like Mahatma Gandhi and Netaji Subhas Chandra Bose, revered spiritual leaders such as Swami Vivekananda and Sri Ramakrishna, and literary giants like Rabindranath Tagore. The entertainment section is always bustling, with incredibly realistic statues of Bollywood legends like Amitabh Bachchan and Shah Rukh Khan, alongside iconic Bengali actors like Uttam Kumar and Suchitra Sen.The sports gallery pays tribute to cricket superstars like Sachin Tendulkar and Sourav Ganguly, as well as football legends like Diego Maradona. The craftsmanship of the statues is impressive, capturing the fine details, characteristic expressions, and iconic poses of the personalities. Mother's Wax Museum provides a fun, interactive, and star-studded experience for all ages, making it a must-visit destination in contemporary Kolkata.",
      location: {
    address: "New Town, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.4750, 22.6100] }
  },
  packages: ["pkg_wax_1"],
    openingHours: {
    monday: { open: "Closed", close: "Closed" }, tuesday: { open: "12:00 PM", close: "7:30 PM" }, wednesday: { open: "12:00 PM", close: "7:30 PM" },
    thursday: { open: "12:00 PM", close: "7:30 PM" }, friday: { open: "12:00 PM", close: "7:30 PM" }, saturday: { open: "12:00 PM", close: "7:30 PM" }, sunday: { open: "12:00 PM", close: "7:30 PM" }
  },
  images: motherWax, isActive: true
},
{
  _id: "mus_22",
    name: "Rabindra Sarobar Lake",
      description: "Rabindra Sarobar, formerly known as Dhakuria Lake, is a vast artificial lake located in South Kolkata that serves as the green lungs for the southern part of the city...",
        longDescription: "Rabindra Sarobar, formerly known as Dhakuria Lake, is a vast artificial lake located in South Kolkata that serves as the cherished green lungs for the southern part of the city. This serene and expansive water body was excavated in the 1920s as part of a city improvement project and was later renamed in honor of the celebrated poet Rabindranath Tagore. Spread over an area of 73 acres, the lake and its surrounding gardens, walking trails, and recreational facilities make it a beloved spot for nature lovers, fitness enthusiasts, and anyone seeking a peaceful retreat from the relentless pace of urban life.The area around the lake is a designated national lake and is rich in biodiversity. It attracts a wide variety of migratory and resident birds, making it a popular spot for birdwatching and nature photography, especially in the early mornings. The well-paved pathways that encircle the lake are bustling every morning and evening with joggers, walkers, and yoga practitioners who come to enjoy the fresh air and tranquil environment.The complex also houses several sporting clubs, including historic rowing clubs and a swimming stadium, and the lake's calm waters are often dotted with colorful rowing boats gliding gracefully across its surface. Within the Sarobar complex, one can also find a children's park, beautiful gardens, and an open-air amphitheater called 'Mukta Mancha,' which occasionally hosts cultural performances. Rabindra Sarobar is more than just a park; it is a vital ecological and recreational hub that is deeply integrated into the daily life and well-being of South Kolkata's residents.",
          location: {
    address: "Southern Avenue, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3580, 22.5000] }
  },
  packages: ["pkg_free_1"],
    openingHours: {
    monday: { open: "5:00 AM", close: "8:00 PM" }, tuesday: { open: "5:00 AM", close: "8:00 PM" }, wednesday: { open: "5:00 AM", close: "8:00 PM" },
    thursday: { open: "5:00 AM", close: "8:00 PM" }, friday: { open: "5:00 AM", close: "8:00 PM" }, saturday: { open: "5:00 AM", close: "8:00 PM" }, sunday: { open: "5:00 AM", close: "8:00 PM" }
  },
  images: rabindraSarovar, isActive: true
},
{
  _id: "mus_23",
    name: "Millennium Park",
      description: "Millennium Park is a beautifully landscaped public park situated along the eastern bank of the Hooghly River on Strand Road, Kolkata...",
        longDescription: "Millennium Park is a beautifully landscaped public park situated along the eastern bank of the Hooghly River on Strand Road, offering some of the most stunning and picturesque views in Kolkata. Inaugurated at the turn of the millennium in the year 2000, this park stretches for about 2.5 kilometers and was developed as part of a major beautification project for the city's riverfront. It has since become a favorite evening destination for both locals and tourists seeking a peaceful escape with a spectacular backdrop.The park is meticulously maintained, featuring manicured lawns, vibrant seasonal flower beds, artistic sculptures, and charming gazebos where visitors can sit and relax. A clean, paved pathway runs along the length of the park, making it ideal for a leisurely stroll while enjoying the cool river breeze and the sights and sounds of the active waterway. The main attractions include artistically designed fountains that are illuminated with colorful lights after sunset, creating a magical and romantic ambiance.For children, there is a dedicated play area with various swings and rides, making it a complete family-friendly spot. Numerous food kiosks are scattered throughout the park, offering a range of popular snacks and refreshments. One of the best experiences at Millennium Park is simply sitting on one of the many benches facing the river, watching the boats and ferries go by as the sun sets magnificently behind the iconic Howrah Bridge. Its strategic location and pleasant atmosphere make it a perfect urban getaway.",
          location: {
    address: "Strand Road, Hooghly Riverside, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3470, 22.5780] }
  },
  packages: ["pkg_mil_1"],
    openingHours: {
    monday: { open: "10:00 AM", close: "6:00 PM" }, tuesday: { open: "10:00 AM", close: "6:00 PM" }, wednesday: { open: "10:00 AM", close: "6:00 PM" },
    thursday: { open: "10:00 AM", close: "6:00 PM" }, friday: { open: "10:00 AM", close: "6:00 PM" }, saturday: { open: "10:00 AM", close: "6:00 PM" }, sunday: { open: "10:00 AM", close: "6:00 PM" }
  },
  images: millennium, isActive: true
},
{
  _id: "mus_24",
    name: "Aquatica Water Park",
      description: "Aquatica is a premier water theme park and resort located in Kestopur, on the eastern outskirts of Kolkata...",
        longDescription: "Aquatica is a premier water theme park and resort located in Kestopur, on the eastern outskirts of Kolkata. Spread over a vast 17-acre area of lush greenery, it is one of the largest water parks in Eastern India and serves as a popular and much-needed destination for fun, adventure, and relaxation, especially during the city's hot and humid summer months. The park offers a thrilling and diverse array of water-based rides and attractions designed to cater to all age groups, from adrenaline junkies seeking high-speed thrills to families with young children looking for a safe and fun day out.For thrill-seekers, Aquatica boasts a variety of exhilarating water slides such as the Black Hole, the Cyclone, and the Raft Slide, which promise a heart-pounding, twisting and turning experience. The park's signature attraction is its large wave pool, which periodically generates artificial waves, simulating the feeling of being in the sea and providing endless fun for everyone. For those looking to relax, the Lazy River offers a gentle current that allows visitors to float leisurely on tubes along a winding course, soaking in the sun.There is also a dedicated children's area with smaller, gentler slides, splash pools, and interactive water play structures to ensure the little ones have a safe and enjoyable time. Beyond the water attractions, Aquatica often hosts events, parties, and live music performances, creating a vibrant, resort-like atmosphere. With its on-site food courts and commitment to safety, Aquatica provides a complete entertainment package and a perfect escape for a day of splashing fun.",
        location: {
    address: "Kestopur, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.4600, 22.6000] }
  },
  packages: ["pkg_aqu_1"],
    openingHours: {
    monday: { open: "10:00 AM", close: "6:00 PM" }, tuesday: { open: "10:00 AM", close: "6:00 PM" }, wednesday: { open: "10:00 AM", close: "6:00 PM" },
    thursday: { open: "10:00 AM", close: "6:00 PM" }, friday: { open: "10:00 AM", close: "6:00 PM" }, saturday: { open: "10:00 AM", close: "6:00 PM" }, sunday: { open: "10:00 AM", close: "6:00 PM" }
  },
  images: aquatica, isActive: true
},
{_id: "mus_25",
    name: "Mohor Kunja",
      description: "Mohor Kunja, formerly known as Citizen's Park, is a beautiful and tranquil public park located in the heart of Kolkata...",
        longDescription: "Mohor Kunja, formerly known as Citizen's Park, is a beautiful and tranquil public park located in the cultural heart of Kolkata, strategically positioned adjacent to the iconic Victoria Memorial and opposite the Nandan cultural complex. This green oasis offers a peaceful and aesthetically pleasing escape from the bustling city life that surrounds it. In 2007, the park was thoughtfully renamed 'Mohor Kunja' in a heartfelt tribute to the legendary Rabindra Sangeet vocalist, Smt. Kanika Bandopadhyay, who was affectionately known by all as 'Mohor Di,' forever linking the park with the city's rich cultural heritage.The park is meticulously maintained, featuring sprawling, well-manicured lawns, vibrant seasonal flowerbeds, and clean, paved walkways, making it a favorite spot for morning and evening walkers, joggers, and families seeking a quiet space to relax. A major attraction at Mohor Kunja is its spectacular musical and laser fountain, one of the first of its kind in eastern India. In the evenings, it comes to life, creating a mesmerizing display of synchronized water jets, colorful lights, and music that captivates visitors of all ages.The park also boasts a simple, elegant open-air amphitheater that frequently hosts a variety of cultural programs, including music concerts, dance performances, and theatrical events, further cementing its role in the city's vibrant cultural fabric. With its serene ambiance, aesthetic beauty, and prime location, Mohor Kunja serves as a vital recreational and cultural hub for the citizens of Kolkata and a delightful spot for tourists to unwind.",
          location: {
    address: "Cathedral Road, Maidan, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3500, 22.5480] }
  },
  packages: ["pkg_free_1"],
    openingHours: {
    monday: { open: "5:00 AM", close: "9:00 PM" }, tuesday: { open: "5:00 AM", close: "9:00 PM" }, wednesday: { open: "5:00 AM", close: "9:00 PM" },
    thursday: { open: "5:00 AM", close: "9:00 PM" }, friday: { open: "5:00 AM", close: "9:00 PM" }, saturday: { open: "5:00 AM", close: "9:00 PM" }, sunday: { open: "5:00 AM", close: "9:00 PM" }
  },
  images: mohor, isActive: true
},
{
  _id: "mus_26",
    name: "Smaranika Tram Museum",
      description: "The Smaranika Tram Museum offers a nostalgic journey into the heritage of Kolkata's iconic public transport system...",
        longDescription: "The Smaranika Tram Museum offers a unique and nostalgic journey into the rich heritage of Kolkata's most iconic form of public transport. Housed inside a beautifully restored vintage tram car from 1938, this charming museum is a fitting tribute to Asia's oldest operating electric tramway. It is strategically stationed at the Esplanade tram depot, right in the heart of the city, making it easily accessible to all. The name 'Smaranika' itself translates to 'Souvenir,' reflecting its purpose as a keepsake of the tram's glorious past.The air-conditioned interior of the tram is ingeniously divided into two sections. One part features a quaint cafeteria where visitors can sit and enjoy refreshments, soaking in the historic ambiance. The other part serves as the museum gallery. Here, visitors can explore a fascinating and well-curated collection of memorabilia that chronicles the tram's evolution, from its horse-drawn origins in the 19th century to its electric present.The exhibits include old tram tickets and tokens, classic conductors' caps and badges, archival photographs, and detailed newspaper clippings. The walls are adorned with informational posters and historical trivia, while beautiful miniature tram models showcase the different designs used over the decades. Though compact, the Smaranika Tram Museum is richly detailed, capturing the essence of a bygone era and the enduring legacy of the 'Calcutta Tramways.' It's a must-visit for history buffs and anyone looking for a uniquely Kolkatan experience.",
          location: {
    address: "Esplanade, Maidan, Kolkata", city: "Kolkata", state: "West Bengal",
      geo: { type: 'Point', coordinates: [88.3520, 22.5640] }
  },
  packages: ["pkg_tram_1"],
    openingHours: {
    monday: { open: "1:00 PM", close: "8:00 PM" }, tuesday: { open: "1:00 PM", close: "8:00 PM" }, wednesday: { open: "1:00 PM", close: "8:00 PM" },
    thursday: { open: "Closed", close: "Closed" }, friday: { open: "1:00 PM", close: "8:00 PM" }, saturday: { open: "1:00 PM", close: "8:00 PM" }, sunday: { open: "1:00 PM", close: "8:00 PM" }
  },
  images: tram, isActive: true
}
];


export const feedbacks = [
  {
    name: "Elon Musk",
    img: "/images/elon-musk.jpg",
    text: "TicketKaku's use of AI to simplify ticket bookings is truly futuristic. The chatbot understands natural language, works across multiple languages, and delivers real-time results. This is what smart city infrastructure should look like — efficient, intelligent, and people-friendly.",
    rating: "★★★★☆",
    date: "Reviewed on 02/08/2025"
  },
  {
    name: "Bill Gates",
    img: "/images/bill-gates.jpg",
    text: "I’ve always believed in technology that empowers communities, and TicketKaku is doing just that. By providing seamless access to cultural and educational venues through a clean interface and multilingual support, they’re setting a benchmark for digital inclusion in public services",
    rating: "★★★★☆",
    date: "Reviewed on 05/08/2025"
  },
  {
    name: "Mahendra Singh Dhoni",
    img: "/images/msd.jpg",
    text: "Whether it’s on the field or planning a weekend with family, timing matters. With TicketKaku, booking tickets is quick, simple, and super reliable — no last-minute drama. It’s the kind of calm-under-pressure system I appreciate. Great job!",
    rating: "★★★★★",
    date: "Reviewed on 07/08/2025"
  },
  {
    name: "Salman Khan",
    img: "/images/salman-khan.jpg",
    text: "What I liked about TicketKaku is how easy it makes the whole ticket booking process. No stress, no complicated steps — just a few taps and you're done. The chatbot even speaks Hindi! It's stylish, simple, and straight to the point — just like me.",
    rating: "★★★★★",
    date: "Reviewed on 12/08/2025"
  },
  {
    name: "Dr. Sabyasachi Bagchi",
    img: "/images/hod.jpg",
    text: "As an academic, I often organize student visits to museums and cultural sites. TicketKaku has made this process unbelievably smooth. The multilingual interface is perfect for students from diverse backgrounds, and the AI chatbot handles queries with precision. Highly recommended for institutional use.",
    rating: "★★★★★",
    date: "Reviewed on 15/08/2025"
  },
  {
    name: "Priyanka Chopra",
    img: "/images/priyanka-chopra.jpg",
    text: "TicketKaku makes exploring culture easier and smarter. I love that it supports multiple languages and uses AI to simplify bookings. It’s modern, inclusive, and exactly what today’s travelers need.",
    rating: "★★★★★",
    date: "Reviewed on 21/08/2025"
  }
];



   export const faqs = [
    {
      question: "What is Ticketkaku?",
      answer: "TicketKaku is an AI-powered assistant that helps users book tickets for popular parks, museums, and tourist attractions across Kolkata. It provides a seamless experience through simple chat-based interaction—no need to fill out long forms!"
    },
    {
      question: "How do I book a ticket through the chatbot?",
      answer: "Just start a chat and type your desired destination by clicking on Book Now. The chatbot will guide you to choose the date, number of visitors, ticket type, and payment method. After successful payment, your digital ticket will be generated instantly."
    },
    {
      question: "Which places can I book tickets for?",
      answer: "You can book tickets for major attractions such as Eco Park, Science City, Nicco Park, Victoria Memorial, Indian Museum, Birla Planetarium, Alipore Zoo, and many more."
    },
    {
      question: "Do I need to sign up or log in to book tickets?",
      answer: "Yes, users need to sign up or log in using their email or phone number to make bookings. This ensures that your tickets and booking history are securely stored and easily accessible at any time."
    },
    {
      question: "Can I make payment through UPI or credit/debit cards?",
      answer: "Absolutely! Our chatbot supports secure payment methods including UPI (Paytm, Google Pay, PhonePe), credit/debit cards, and net banking. All transactions are encrypted and processed through trusted payment gateways."
    },
    {
      question: "Will I receive a digital ticket or QR code?",
      answer: "Yes, after booking you will receive a digital ticket containing a QR code. This will be emailed to you and can also be accessed in your “My Bookings” section. You’ll just need to show the QR code at the venue entrance."
    },
    {
      question: "Can I book for multiple people in one transaction?",
      answer: "Yes, you can book for multiple visitors at once. While chatting with the bot, you’ll be asked how many adult, child, or senior citizen tickets you need—perfect for families and groups."
    },
    {
      question: "How do I view or manage my previous bookings?",
      answer: "Once logged in, you can go to the “My Bookings” section to view all your past and upcoming bookings. You can also download tickets or check your visit history from there."
    },
    {
      question: "Can I cancel or reschedule a booking after payment?",
      answer: "Yes, cancellations and rescheduling are allowed based on the venue's policy. Just type “Cancel booking” or “Reschedule” in the chatbot, and follow the instructions. Refunds (if applicable) are processed automatically within a few business days."
    },
    {
      question: "Is the chatbot available 24/7 for support and booking?",
      answer: "The Ticketkaku Chatbot is available 24/7 to help with bookings, payments, cancellations, and general inquiries. You can access it anytime from your phone, tablet, or desktop."
    },
    {
      question: "What happens if my payment fails but money is deducted?",
      answer: "In such cases, your money is safe. Most failed transactions are automatically refunded by your bank within 5–7 working days. If not, you can raise a support request directly in the chatbot."
    },
    {
      question: "Is there a mobile app, or is it web-based only?",
      answer: "Currently, TicketKaku works through a web-based platform. However, we’re working on a mobile app to make the experience even smoother and more accessible on the go."
    }
  ];