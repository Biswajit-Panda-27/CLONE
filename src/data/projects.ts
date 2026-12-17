export interface ProjectVideo {
  src: string;
  poster?: string;
  title?: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  location?: string;
  year?: string;
  category?: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  videos?: ProjectVideo[];
}

export const projects: Project[] = [
  {
    "slug": "mumbai-bungalow",
    "title": "Mumbai Bungalow",
    "subtitle": "Contemporary private residence & walkthrough",
    "location": "Mumbai, Maharashtra",
    "year": "2022–2023",
    "category": "Residential Architecture",
    "description": "A bespoke modern bungalow in Mumbai combining clean geometric volumes, warm materials, and seamless indoor-outdoor living.",
    "coverImage": "/media/sga/CmzTd1JvF-o/CmzTd1JvF-o.webp",
    "galleryImages": [
      "/media/sga/CmzTd1JvF-o/CmzTd1JvF-o.webp"
    ],
    "videos": [
      {
        "src": "/media/sga/Cm9BGf6g8cH/Cm9BGf6g8cH.mp4",
        "poster": "/media/sga/Cm9BGf6g8cH/Cm9BGf6g8cH.jpg",
        "title": "Sharing the walk through video of our  Mumbai bungalow project."
      }
    ]
  },
  {
    "slug": "mukta-hospitality-kabisuryanagar",
    "title": "Mukta Hospitality & Commercial Complex",
    "subtitle": "Retail, hotel rooms, marriage hall & rooftop restaurant",
    "location": "Kabisurya Nagar, Odisha",
    "year": "2025–2026",
    "category": "Commercial & Hospitality",
    "description": "A 12,000 sq.ft. multi-use commercial and hospitality destination for Mukta Hospitality Group featuring retail shopping, hotel suites, a banquet hall, and a rooftop restaurant.",
    "coverImage": "/media/sga/DdeEbWNCWLe/DdeEbWNCWLe_1.jpg",
    "galleryImages": [
      "/media/sga/DdeEbWNCWLe/DdeEbWNCWLe_1.jpg",
      "/media/sga/DdeEbWNCWLe/DdeEbWNCWLe_2.jpg",
      "/media/sga/DdeEbWNCWLe/DdeEbWNCWLe_3.jpg",
      "/media/sga/DYl284ViRnh/DYl284ViRnh_1.jpg",
      "/media/sga/DYl284ViRnh/DYl284ViRnh_2.jpg",
      "/media/sga/DYl284ViRnh/DYl284ViRnh_3.jpg",
      "/media/sga/DYl284ViRnh/DYl284ViRnh_4.jpg",
      "/media/sga/DQoqquxCekH/DQoqquxCekH.jpg",
      "/media/sga/DJWFgYZy3m9/DJWFgYZy3m9.jpg"
    ],
    "videos": []
  },
  {
    "slug": "polasara-commercial-complex",
    "title": "Polasara Commercial & Hospitality Complex",
    "subtitle": "Basement + 3-floor commercial, conference & dining hub",
    "location": "Polasara, Odisha",
    "year": "2025",
    "category": "Commercial & Hospitality",
    "description": "A 6,000 sq.ft. Basement + 3 floored commercial complex housing parking, conference hall, office spaces, lodging, and a restaurant.",
    "coverImage": "/media/sga/DIjpUJLyaHb/DIjpUJLyaHb_1.jpg",
    "galleryImages": [
      "/media/sga/DIjpUJLyaHb/DIjpUJLyaHb_1.jpg",
      "/media/sga/DIjpUJLyaHb/DIjpUJLyaHb_2.jpg",
      "/media/sga/DIjpUJLyaHb/DIjpUJLyaHb_3.jpg",
      "/media/sga/DIjpUJLyaHb/DIjpUJLyaHb_4.jpg",
      "/media/sga/DJbQVAQSxF-/DJbQVAQSxF-.jpg"
    ],
    "videos": []
  },
  {
    "slug": "bhanjanagar-bungalow",
    "title": "Residential Bungalow, Bhanjanagar",
    "subtitle": "Crafting the vision from 3D render to site execution",
    "location": "Bhanjanagar, Odisha",
    "year": "2026",
    "category": "Residential Architecture",
    "description": "Upcoming residential bungalow in Bhanjanagar, Odisha, pairing crisp architectural massing with warm facade articulation and site execution.",
    "coverImage": "/media/sga/DYe3Lu_iZR-/DYe3Lu_iZR-_1.jpg",
    "galleryImages": [
      "/media/sga/DYe3Lu_iZR-/DYe3Lu_iZR-_1.jpg",
      "/media/sga/DYe3Lu_iZR-/DYe3Lu_iZR-_2.jpg",
      "/media/sga/DYe3Lu_iZR-/DYe3Lu_iZR-_3.jpg"
    ],
    "videos": [
      {
        "src": "/media/sga/Ddq63ErJ2kZ/Ddq63ErJ2kZ.mp4",
        "poster": "/media/sga/Ddq63ErJ2kZ/Ddq63ErJ2kZ.jpg",
        "title": "Crafting The Vision"
      }
    ]
  },
  {
    "slug": "cuttack-residence",
    "title": "Proposed Residential Building, Cuttack",
    "subtitle": "Modern urban facade & multi-level residence",
    "location": "Cuttack, Odisha",
    "year": "2025",
    "category": "Residential Architecture",
    "description": "Proposed residential building in Cuttack, Odisha, balancing cantilevered balconies, natural ventilation, and contemporary facade rhythms.",
    "coverImage": "/media/sga/DI8Fv-TytWe/DI8Fv-TytWe_1.jpg",
    "galleryImages": [
      "/media/sga/DI8Fv-TytWe/DI8Fv-TytWe_1.jpg",
      "/media/sga/DI8Fv-TytWe/DI8Fv-TytWe_2.jpg",
      "/media/sga/DI8Fv-TytWe/DI8Fv-TytWe_3.jpg"
    ],
    "videos": []
  },
  {
    "slug": "polasara-completed-residence",
    "title": "Completed Residence, Polasara",
    "subtitle": "Finished residential architecture",
    "location": "Polasara, Odisha",
    "year": "2026",
    "category": "Residential Architecture",
    "description": "Captures from a recently completed residential project in Polasara, Odisha.",
    "coverImage": "/media/sga/DYkXZX5ibpA/DYkXZX5ibpA_1.jpg",
    "galleryImages": [
      "/media/sga/DYkXZX5ibpA/DYkXZX5ibpA_1.jpg",
      "/media/sga/DYkXZX5ibpA/DYkXZX5ibpA_2.jpg",
      "/media/sga/DYkXZX5ibpA/DYkXZX5ibpA_3.jpg"
    ],
    "videos": []
  },
  {
    "slug": "ongoing-housing-project",
    "title": "Ongoing Housing Project & Site Updates",
    "subtitle": "Renders and on-site construction milestones",
    "location": "Odisha",
    "year": "2026",
    "category": "Residential & Housing",
    "description": "Live construction updates, site photographs, and architectural renders from our ongoing housing development.",
    "coverImage": "/media/sga/DdVg2maCahQ/DdVg2maCahQ_1.jpg",
    "galleryImages": [
      "/media/sga/DdVg2maCahQ/DdVg2maCahQ_1.jpg",
      "/media/sga/DdVg2maCahQ/DdVg2maCahQ_2.jpg",
      "/media/sga/DdVg2maCahQ/DdVg2maCahQ_3.jpg",
      "/media/sga/DdVg2maCahQ/DdVg2maCahQ_4.jpg",
      "/media/sga/DdVg2maCahQ/DdVg2maCahQ_5.jpg",
      "/media/sga/DdVg2maCahQ/DdVg2maCahQ_6.jpg",
      "/media/sga/DdVg2maCahQ/DdVg2maCahQ_7.jpg"
    ],
    "videos": [
      {
        "src": "/media/sga/DYw8KEHpaY5/DYw8KEHpaY5.mp4",
        "poster": "/media/sga/DYw8KEHpaY5/DYw8KEHpaY5.jpg",
        "title": "Updates And Renders from our ongoing Housing Project .#architect #construction #architectural #sitestory #ınstagood"
      }
    ]
  },
  {
    "slug": "bhadrak-waterbody-redevelopment",
    "title": "Bhadrak Water Body Redevelopment",
    "subtitle": "Public waterfront, tensile pavilions & park landscape",
    "location": "Bhadrak, Odisha",
    "year": "2022–2025",
    "category": "Urban & Landscape Design",
    "description": "Waterfront redevelopment and public park in Bhadrak district featuring tensile shade structures, landscaped pathways, and community sit-out spaces.",
    "coverImage": "/media/sga/CnE8UTCPe30/CnE8UTCPe30.webp",
    "galleryImages": [
      "/media/sga/CnE8UTCPe30/CnE8UTCPe30.webp",
      "/media/sga/Cizsc1tPsO2/Cizsc1tPsO2.webp",
      "/media/sga/CizsQqjvNKG/CizsQqjvNKG.webp",
      "/media/sga/CnRxXc2vKvV/CnRxXc2vKvV.webp",
      "/media/sga/CnYxDUkvsQj/CnYxDUkvsQj.webp"
    ],
    "videos": [
      {
        "src": "/media/sga/DQuRkomAQ-k/DQuRkomAQ-k.mp4",
        "poster": "/media/sga/DQuRkomAQ-k/DQuRkomAQ-k.jpg",
        "title": "Conceptual Design Development for our upcoming water body redevelopment project..."
      }
    ]
  },
  {
    "slug": "berhampur-hospitality",
    "title": "Berhampur Hospitality Project",
    "subtitle": "3D visualization for upcoming hospitality destination",
    "location": "Berhampur, Odisha",
    "year": "2025",
    "category": "3D Visualization & Hospitality",
    "description": "Architectural 3D visualization and exterior massing study for an upcoming hospitality project in Berhampur, Odisha.",
    "coverImage": "/media/sga/DPq3xDTiUi2/DPq3xDTiUi2_1.jpg",
    "galleryImages": [
      "/media/sga/DPq3xDTiUi2/DPq3xDTiUi2_1.jpg",
      "/media/sga/DPq3xDTiUi2/DPq3xDTiUi2_2.jpg",
      "/media/sga/DPq3xDTiUi2/DPq3xDTiUi2_3.jpg",
      "/media/sga/DPq3xDTiUi2/DPq3xDTiUi2_4.jpg",
      "/media/sga/DPq3xDTiUi2/DPq3xDTiUi2_5.jpg"
    ],
    "videos": []
  },
  {
    "slug": "mumbai-residential-tower",
    "title": "High-Rise Residential Apartment, Mumbai",
    "subtitle": "Massing studies — Option A & Option B",
    "location": "Mumbai, Maharashtra",
    "year": "2022",
    "category": "3D & High-Rise Residential",
    "description": "Iterative massing and facade studies (Options A & B) for a high-rise residential apartment tower in Mumbai.",
    "coverImage": "/media/sga/CkFzbdevjuX/CkFzbdevjuX.webp",
    "galleryImages": [
      "/media/sga/CkFzbdevjuX/CkFzbdevjuX.webp",
      "/media/sga/CkFzjKLP5fW/CkFzjKLP5fW.webp",
      "/media/sga/CkYWsIGv4Kr/CkYWsIGv4Kr.webp",
      "/media/sga/CkYWyq1PIWR/CkYWyq1PIWR.webp",
      "/media/sga/CkYW6GFPB24/CkYW6GFPB24.webp"
    ],
    "videos": []
  },
  {
    "slug": "the-cube-house",
    "title": "The Cube House",
    "subtitle": "Minimalist geometric residence from slab to pergola",
    "location": "Odisha",
    "year": "2022–2023",
    "category": "Residential Architecture",
    "description": "A contemporary cubic residence documented from structural slab casting through its signature sky-lit pergola and finishing.",
    "coverImage": "/media/sga/CsagkeIvFHB/CsagkeIvFHB.webp",
    "galleryImages": [
      "/media/sga/CsagkeIvFHB/CsagkeIvFHB.webp",
      "/media/sga/CjxkIv2Pli-/CjxkIv2Pli-.webp",
      "/media/sga/Ch9L7UDvZsu/Ch9L7UDvZsu.webp",
      "/media/sga/Cg3upZcvZ61/Cg3upZcvZ61_1.webp",
      "/media/sga/Cg3upZcvZ61/Cg3upZcvZ61_2.webp",
      "/media/sga/Cg3rIxYv2oF/Cg3rIxYv2oF.webp"
    ],
    "videos": []
  },
  {
    "slug": "administrative-building",
    "title": "Proposed Administrative Building",
    "subtitle": "Architectural design & 3D walkthrough",
    "location": "Odisha",
    "year": "2023",
    "category": "Commercial / Institutional",
    "description": "Proposed administrative building featuring a clean institutional facade, shaded glazing, and a full 3D walkthrough.",
    "coverImage": "/media/sga/CwjqaZbPTWD/CwjqaZbPTWD_1.webp",
    "galleryImages": [
      "/media/sga/CwjqaZbPTWD/CwjqaZbPTWD_1.webp",
      "/media/sga/CwjqaZbPTWD/CwjqaZbPTWD_2.webp"
    ],
    "videos": [
      {
        "src": "/media/sga/CwhaDakAvfq/CwhaDakAvfq.mp4",
        "poster": "/media/sga/CwhaDakAvfq/CwhaDakAvfq.jpg",
        "title": "Walkthrough of Proposed administrative building."
      }
    ]
  },
  {
    "slug": "polasara-townhouse",
    "title": "Polasara Town House Module",
    "subtitle": "Contemporary row-house housing complex",
    "location": "Polasara, Odisha",
    "year": "2022",
    "category": "Residential Housing",
    "description": "Modular row-house typology for a contemporary housing complex in Polasara, shaped through interlocking masses and modern building materials.",
    "coverImage": "/media/sga/ChmFvrJPyvQ/ChmFvrJPyvQ.webp",
    "galleryImages": [
      "/media/sga/ChmFvrJPyvQ/ChmFvrJPyvQ.webp",
      "/media/sga/ChmGJQpPUe-/ChmGJQpPUe-.webp",
      "/media/sga/ChmGQOePrgX/ChmGQOePrgX.webp"
    ],
    "videos": []
  },
  {
    "slug": "school-project",
    "title": "School & Institutional Building",
    "subtitle": "Daylit corridors and learning spaces",
    "location": "Odisha",
    "year": "2022",
    "category": "Institutional Architecture",
    "description": "Government institutional school building designed around generous, naturally lit corridors and durable finishes.",
    "coverImage": "/media/sga/CiXeRr_Pa0z/CiXeRr_Pa0z_1.webp",
    "galleryImages": [
      "/media/sga/CiXeRr_Pa0z/CiXeRr_Pa0z_1.webp",
      "/media/sga/CiXeRr_Pa0z/CiXeRr_Pa0z_2.webp",
      "/media/sga/ChXkIqMvUgR/ChXkIqMvUgR.webp"
    ],
    "videos": []
  },
  {
    "slug": "smart-park-odisha",
    "title": "Smart Park Landscape",
    "subtitle": "Linear pathways & public green space",
    "location": "Odisha",
    "year": "2022",
    "category": "Urban & Landscape Design",
    "description": "Public landscape park shaped with deliberate linear pathways tailored to its user community.",
    "coverImage": "/media/sga/ChtpIrhvyfr/ChtpIrhvyfr_1.webp",
    "galleryImages": [
      "/media/sga/ChtpIrhvyfr/ChtpIrhvyfr_1.webp",
      "/media/sga/ChtpIrhvyfr/ChtpIrhvyfr_2.webp",
      "/media/sga/ChtpIrhvyfr/ChtpIrhvyfr_3.webp",
      "/media/sga/ChtpIrhvyfr/ChtpIrhvyfr_4.webp",
      "/media/sga/ChtpIrhvyfr/ChtpIrhvyfr_5.webp"
    ],
    "videos": []
  },
  {
    "slug": "heritage-cattle-shed-renovation",
    "title": "Heritage Cattle Shed Adaptive Reuse",
    "subtitle": "Prayer hall, lawyer chamber & 2BHK residence",
    "location": "Odisha",
    "year": "2022",
    "category": "Adaptive Reuse & Interiors",
    "description": "Adaptive reuse of the historic cattle shed of Odisha's first Chief Minister into a ground-floor prayer hall and lawyer chamber, a 2BHK residence above, and a rooftop outdoor meeting zone.",
    "coverImage": "/media/sga/Cg3ppbnv0g9/Cg3ppbnv0g9.webp",
    "galleryImages": [
      "/media/sga/Cg3ppbnv0g9/Cg3ppbnv0g9.webp"
    ],
    "videos": []
  },
  {
    "slug": "executive-office-interiors",
    "title": "Executive Office & Residential Interiors",
    "subtitle": "Bespoke woodwork, kitchens & studio interiors",
    "location": "Odisha",
    "year": "2025",
    "category": "Interior Architecture",
    "description": "On-site interior execution for an executive office alongside bespoke residential interior evolution covering plywood joinery, kitchens, bedrooms, and study spaces.",
    "coverImage": "/media/sga/DROlgRriQtf/DROlgRriQtf.jpg",
    "galleryImages": [
      "/media/sga/DROlgRriQtf/DROlgRriQtf.jpg"
    ],
    "videos": [
      {
        "src": "/media/sga/DROlgRriQtf/DROlgRriQtf.mp4",
        "poster": "/media/sga/DROlgRriQtf/DROlgRriQtf.jpg",
        "title": "#sitestory"
      },
      {
        "src": "/media/sga/DJyT09WyRBP/DJyT09WyRBP.mp4",
        "poster": "/media/sga/DJyT09WyRBP/DJyT09WyRBP.jpg",
        "title": "SITE STORY"
      }
    ]
  },
  {
    "slug": "commercial-site-stories",
    "title": "Commercial Construction Site Stories",
    "subtitle": "Slab castings, floorplans & structural milestones",
    "location": "Polasara, Khallikot & Bhadrak, Odisha",
    "year": "2024–2025",
    "category": "Commercial Construction",
    "description": "Site stories across commercial builds in Odisha, including 5,000 sq.ft. and 3,700 sq.ft. slab castings, structural framing, and floorplan development.",
    "coverImage": "/media/sga/DNXGJ64SzXr/DNXGJ64SzXr_1.jpg",
    "galleryImages": [
      "/media/sga/DNXGJ64SzXr/DNXGJ64SzXr_1.jpg",
      "/media/sga/DNXGJ64SzXr/DNXGJ64SzXr_2.jpg",
      "/media/sga/DNXGJ64SzXr/DNXGJ64SzXr_3.jpg",
      "/media/sga/DNXGJ64SzXr/DNXGJ64SzXr_4.jpg",
      "/media/sga/DNXGJ64SzXr/DNXGJ64SzXr_5.jpg",
      "/media/sga/DNXGJ64SzXr/DNXGJ64SzXr_6.jpg",
      "/media/sga/DQqfQOFiRo8/DQqfQOFiRo8.jpg",
      "/media/sga/CkgQnR_PYec/CkgQnR_PYec.webp",
      "/media/sga/Ct34PUHPpZ4/Ct34PUHPpZ4.webp",
      "/media/sga/CtUFzgzPGW6/CtUFzgzPGW6.webp"
    ],
    "videos": [
      {
        "src": "/media/sga/DCc-gr5SJ--/DCc-gr5SJ--.mp4",
        "poster": "/media/sga/DCc-gr5SJ--/DCc-gr5SJ--.jpg",
        "title": "SITE STORY"
      },
      {
        "src": "/media/sga/DCMC2Yoy7RS/DCMC2Yoy7RS.mp4",
        "poster": "/media/sga/DCMC2Yoy7RS/DCMC2Yoy7RS.jpg",
        "title": "Site story ..."
      },
      {
        "src": "/media/sga/C_ciwWLyRvx/C_ciwWLyRvx.mp4",
        "poster": "/media/sga/C_ciwWLyRvx/C_ciwWLyRvx.jpg",
        "title": "Slab casting day"
      }
    ]
  },
  {
    "slug": "sga-studio-and-team",
    "title": "SGA Architects Studio & Culture",
    "subtitle": "Design reviews, DPR preparation & studio life",
    "location": "Polasara & Mumbai",
    "year": "2022–2026",
    "category": "Studio & Interiors",
    "description": "Inside SGA Architects' studio: Sunday design reviews, estimation, DPR preparation, and the workspace in Odisha and Mumbai.",
    "coverImage": "/media/sga/DdgjwRimFXacURhWMCCq28FV91rISEaNiKRQcM0/DdgjwRimFXacURhWMCCq28FV91rISEaNiKRQcM0_1.jpg",
    "galleryImages": [
      "/media/sga/DdgjwRimFXacURhWMCCq28FV91rISEaNiKRQcM0/DdgjwRimFXacURhWMCCq28FV91rISEaNiKRQcM0_1.jpg",
      "/media/sga/DdgjwRimFXacURhWMCCq28FV91rISEaNiKRQcM0/DdgjwRimFXacURhWMCCq28FV91rISEaNiKRQcM0_2.jpg",
      "/media/sga/DdgjwRimFXacURhWMCCq28FV91rISEaNiKRQcM0/DdgjwRimFXacURhWMCCq28FV91rISEaNiKRQcM0_3.jpg",
      "/media/sga/DdgjwRimFXacURhWMCCq28FV91rISEaNiKRQcM0/DdgjwRimFXacURhWMCCq28FV91rISEaNiKRQcM0_4.jpg",
      "/media/sga/Ch6lnw2v9iR/Ch6lnw2v9iR_1.webp",
      "/media/sga/Ch6lnw2v9iR/Ch6lnw2v9iR_2.webp",
      "/media/sga/CiO6tIivtcN/CiO6tIivtcN.webp",
      "/media/sga/Ct_pLOXvXPF/Ct_pLOXvXPF_1.webp",
      "/media/sga/Ct_pLOXvXPF/Ct_pLOXvXPF_2.webp",
      "/media/sga/Ct_pLOXvXPF/Ct_pLOXvXPF_3.webp",
      "/media/sga/Cg3oDJCPsnb/Cg3oDJCPsnb.webp"
    ],
    "videos": []
  },
  {
    "slug": "conceptual-renders-and-reels",
    "title": "Conceptual Renders & Studio Reels",
    "subtitle": "3D visualization, walkthroughs & year-in-review",
    "location": "Odisha & Mumbai",
    "year": "2023–2025",
    "category": "3D Works & Reels",
    "description": "Conceptual 3D render reels, site story highlights, and studio milestones from SGA Architects.",
    "coverImage": "/media/sga/DRAYvNJE8Wh/DRAYvNJE8Wh.jpg",
    "galleryImages": [
      "/media/sga/DRAYvNJE8Wh/DRAYvNJE8Wh.jpg",
      "/media/sga/C_m1S1oy4jY/C_m1S1oy4jY.jpg"
    ],
    "videos": [
      {
        "src": "/media/sga/DRAYvNJE8Wh/DRAYvNJE8Wh.mp4",
        "poster": "/media/sga/DRAYvNJE8Wh/DRAYvNJE8Wh.jpg",
        "title": "Sharing the conceptual renders for our upcoming Project ..."
      },
      {
        "src": "/media/sga/CuHU85NgZbE/CuHU85NgZbE.mp4",
        "poster": "/media/sga/CuHU85NgZbE/CuHU85NgZbE.jpg",
        "title": "2023 so far"
      },
      {
        "src": "/media/sga/CtyHXOtAmV7/CtyHXOtAmV7.mp4",
        "poster": "/media/sga/CtyHXOtAmV7/CtyHXOtAmV7.jpg",
        "title": "Site Story"
      },
      {
        "src": "/media/sga/DPTNc3xiStw/DPTNc3xiStw.mp4",
        "poster": "/media/sga/DPTNc3xiStw/DPTNc3xiStw.jpg",
        "title": "\"Om Jayanti Mangala Kali Bhadrakali Kapalini, Durga Kshama Shiva Dhatri Swaha Swadha Namostute\""
      }
    ]
  }
];
