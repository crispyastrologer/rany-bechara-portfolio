/*
  ============================================================
  SITE CONTENT — edit this file to change what the site shows.
  ============================================================

  FILM & TV CREDITS
    - Listed in the order below (newest first).
    - poster: an image in assets/img/posters/

  HOMEPAGE VIDEO
    - hero.shots: the moments from your reel that loop at the top of
      the home page, in order (times in seconds). Pick them visually
      in editor.html → Homepage video. When the change is pushed to
      GitHub, the loop is cut automatically (tools/build-hero.js).

  PROJECTS
    - featured: a number puts the project on the home page, in that
      order (1 = first, large). Remove it (or set null) to show the
      project only on the "All projects" page.
    - hidden: true hides a project everywhere.
    - cover: the image used on cards. Any item from media works.
    - coverFit: "contain" shows the whole cover picture without cropping
      (the empty space is filled with the picture's own edge colour).
    - media: images and videos shown on the project page, in order.
        { img: "assets/media/slug/1.jpg", caption: "optional" }
        { video: "assets/media/slug/1.mp4" }   a silent loop, like a GIF
                                               (needs a .jpg with the same name)
        { video: "assets/media/slug/v0.mp4" }  files named v0, v1... play
                                               as normal videos with controls
        { youtube: "VIDEO_ID" }  or  { vimeo: "VIDEO_ID" }
    - All images and clips live in assets/media/<project-slug>/.
      To use different images, drop them in that folder and change the
      paths here.

  EXPERIENCE & CV  (cv.html and the one-page PDF)
    - cv.jobs: newest first. Roles marked "early": true appear as one
      line each on the one-page PDF; the CV page shows everything.
    - printPoints (optional): shorter bullet points used only on the PDF.
    - The PDF (assets/Rany-Bechara-CV.pdf) is rebuilt automatically
      when this file is pushed to GitHub.
*/
window.SITE = {
  "reel": {
    "vimeo": "868736096"
  },
  "hero": {
    "source": "media-src/reel.mp4",
    "video": "assets/media/hero/hero-reel.mp4",
    "poster": "assets/media/hero/hero-reel.jpg",
    "shots": [
      {
        "start": 1.8,
        "end": 5.2
      },
      {
        "start": 10.6,
        "end": 13
      },
      {
        "start": 90.2,
        "end": 93.8
      },
      {
        "start": 19.5,
        "end": 22.2
      },
      {
        "start": 101.2,
        "end": 105.2
      },
      {
        "start": 8,
        "end": 9.6
      }
    ]
  },
  "email": "rany.bechara@gmail.com",
  "skillshare": "https://www.skillshare.com/en/user/ranybechara",
  "social": [
    {
      "label": "Vimeo",
      "url": "https://vimeo.com/user16376878"
    },
    {
      "label": "YouTube",
      "url": "https://www.youtube.com/ranybechara"
    },
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/ranygb/"
    },
    {
      "label": "LinkedIn",
      "url": "https://www.linkedin.com/in/ranybechara/"
    },
    {
      "label": "IMDb",
      "url": "https://www.imdb.com/name/nm10075305/"
    }
  ],
  "credits": [
    {
      "title": "Avengers: Doomsday",
      "type": "Film",
      "year": 2026,
      "poster": "assets/img/posters/avengers-doomsday.jpg",
      "imdb": "https://www.imdb.com/title/tt21357150/"
    },
    {
      "title": "Fantastic Four: First Steps",
      "type": "Film",
      "year": 2025,
      "poster": "assets/img/posters/fantastic-four.jpg",
      "imdb": "https://www.imdb.com/title/tt10676052/"
    },
    {
      "title": "Mufasa",
      "type": "Film",
      "year": 2024,
      "poster": "assets/img/posters/mufasa.jpg",
      "imdb": "https://www.imdb.com/title/tt13186482/"
    },
    {
      "title": "Life on Our Planet",
      "type": "Series",
      "year": 2023,
      "poster": "assets/img/posters/life-on-our-planet.jpg",
      "imdb": "https://www.imdb.com/title/tt23181388/"
    },
    {
      "title": "Percy Jackson",
      "type": "Series",
      "year": 2023,
      "poster": "assets/img/posters/percy-jackson.jpg",
      "imdb": "https://www.imdb.com/title/tt12324366/"
    },
    {
      "title": "Prehistoric Planet",
      "type": "Series",
      "year": 2022,
      "poster": "assets/img/posters/prehistoric-planet.jpg",
      "imdb": "https://www.imdb.com/title/tt10324164/"
    },
    {
      "title": "Nope",
      "type": "Film",
      "year": 2022,
      "poster": "assets/img/posters/nope.jpg",
      "imdb": "https://www.imdb.com/title/tt10954984/"
    },
    {
      "title": "Sonic the Hedgehog 2",
      "type": "Film",
      "year": 2022,
      "poster": "assets/img/posters/sonic-2.jpg",
      "imdb": "https://www.imdb.com/title/tt12412888/"
    },
    {
      "title": "Halo",
      "type": "Series",
      "year": 2022,
      "poster": "assets/img/posters/halo.jpg",
      "imdb": "https://www.imdb.com/title/tt2934286/"
    },
    {
      "title": "Disenchanted",
      "type": "Film",
      "year": 2022,
      "poster": "assets/img/posters/disenchanted.jpg",
      "imdb": "https://www.imdb.com/title/tt1596342/"
    }
  ],
  "courses": [
    {
      "img": "assets/media/courses/0.jpg",
      "alt": "Minimal geometric scene course",
      "title": "Design a minimal geometric scene in Blender",
      "url": "https://www.skillshare.com/en/classes/design-a-minimal-geometric-scene-in-blender/1193053529"
    },
    {
      "img": "assets/media/courses/1.jpg",
      "alt": "Glowing sci-fi cube course",
      "title": "Animate a 3D futuristic cuboid in Blender",
      "url": "https://www.skillshare.com/en/classes/animate-a-3d-futuristic-cuboid-in-blender/186826694"
    }
  ],
  "projects": [
    {
      "slug": "icelandic-environment",
      "title": "Icelandic environment",
      "cardTitle": "Icelandic environment: Breiðamerkurjökull glacier",
      "tool": "Blender",
      "tags": [
        "Blender",
        "Shaders"
      ],
      "year": 2021,
      "featured": 1,
      "summary": "Displacement and shading of the Breiðamerkurjökull glacier in Iceland, using generated maps from World Creator.",
      "details": {
        "Software": "Blender 3.0 (Cycles), World Creator",
        "Focus": "Displacement, terrain shading"
      },
      "cover": "assets/media/icelandic-environment/v0.mp4",
      "media": [
        {
          "video": "assets/media/icelandic-environment/0.mp4",
          "poster": "assets/media/icelandic-environment/0.jpg"
        },
        {
          "video": "assets/media/icelandic-environment/v0.mp4",
          "poster": "assets/media/icelandic-environment/v0.jpg"
        },
        {
          "video": "assets/media/icelandic-environment/1.mp4",
          "poster": "assets/media/icelandic-environment/1.jpg",
          "caption": "Breakdown: shader nodes, viewport and the masks generated in World Creator."
        }
      ]
    },
    {
      "slug": "glass-acetate",
      "title": "Glass & procedural acetate",
      "tool": "Blender",
      "tags": [
        "Blender",
        "Shaders"
      ],
      "year": 2021,
      "featured": 2,
      "summary": "Glasses model and procedural cellulose acetate shader in Blender.",
      "details": {
        "Software": "Blender (Cycles, Eevee)",
        "Focus": "Modelling, procedural shading"
      },
      "cover": "assets/media/glass-acetate/0.mp4",
      "media": [
        {
          "video": "assets/media/glass-acetate/0.mp4",
          "poster": "assets/media/glass-acetate/0.jpg"
        },
        {
          "video": "assets/media/glass-acetate/1.mp4",
          "poster": "assets/media/glass-acetate/1.jpg"
        },
        {
          "video": "assets/media/glass-acetate/2.mp4",
          "poster": "assets/media/glass-acetate/2.jpg"
        },
        {
          "img": "assets/media/glass-acetate/3.jpg"
        },
        {
          "img": "assets/media/glass-acetate/4.jpg"
        }
      ]
    },
    {
      "slug": "face-rig",
      "title": "Face rig, skin & hair shader",
      "tool": "Blender",
      "tags": [
        "Blender",
        "Shaders",
        "Scanning"
      ],
      "year": 2021,
      "featured": 3,
      "summary": "Head rig from 3D scans with skin shader and hair applied.",
      "details": {
        "Software": "Blender (Cycles)",
        "Focus": "Rigging, skin and hair shading"
      },
      "cover": "assets/media/face-rig/0.mp4",
      "media": [
        {
          "video": "assets/media/face-rig/0.mp4",
          "poster": "assets/media/face-rig/0.jpg"
        },
        {
          "video": "assets/media/face-rig/1.mp4",
          "poster": "assets/media/face-rig/1.jpg"
        },
        {
          "video": "assets/media/face-rig/2.mp4",
          "poster": "assets/media/face-rig/2.jpg"
        }
      ]
    },
    {
      "slug": "saint-seiya",
      "title": "Saint Seiya",
      "tool": "Blender",
      "tags": [
        "Blender"
      ],
      "year": 2020,
      "featured": 4,
      "summary": "As part of my Blender learning journey I decided to model some characters and texture them all inside Blender. It’s still a work in progress that I am working on in my free time.",
      "body": [
        "I chose Saint Seiya, my favourite anime growing up.",
        "The models are based on <a href=\"https://www.behance.net/krening\">Thiago Krening’s 2D drawings</a>. Check his work out!"
      ],
      "details": {
        "Software": "Blender (Eevee)",
        "Focus": "Character modelling and texturing"
      },
      "cover": "assets/media/saint-seiya/0.jpg",
      "media": [
        {
          "img": "assets/media/saint-seiya/0.jpg"
        },
        {
          "video": "assets/media/saint-seiya/1.mp4",
          "poster": "assets/media/saint-seiya/1.jpg"
        },
        {
          "img": "assets/media/saint-seiya/2.jpg"
        },
        {
          "img": "assets/media/saint-seiya/3.jpg"
        }
      ],
      "coverFit": "contain",
      "coverBg": "#D48216"
    },
    {
      "slug": "procedural-goo",
      "title": "Procedural goo",
      "tool": "Houdini",
      "tags": [
        "Houdini"
      ],
      "year": 2019,
      "featured": 5,
      "summary": "A basic procedural (no simulation) goo asset in Houdini. I made it while I was working on a chocolate simulation project and didn’t end up using it.",
      "body": [
        "Hip file included in the video description."
      ],
      "details": {
        "Software": "Houdini, Redshift",
        "Focus": "Procedural asset"
      },
      "cover": "assets/media/procedural-goo/0.mp4",
      "media": [
        {
          "video": "assets/media/procedural-goo/0.mp4",
          "poster": "assets/media/procedural-goo/0.jpg"
        },
        {
          "video": "assets/media/procedural-goo/1.mp4",
          "poster": "assets/media/procedural-goo/1.jpg"
        },
        {
          "youtube": "GiNHme7EaPM"
        }
      ]
    },
    {
      "slug": "megascans-nishita-sky",
      "title": "Megascans & Nishita sky",
      "tool": "Blender",
      "tags": [
        "Blender"
      ],
      "year": 2021,
      "summary": "Testing some Megascans in Blender Cycles and the Nishita sky model.",
      "cover": "assets/media/megascans-nishita-sky/0.mp4",
      "media": [
        {
          "video": "assets/media/megascans-nishita-sky/0.mp4",
          "poster": "assets/media/megascans-nishita-sky/0.jpg"
        },
        {
          "video": "assets/media/megascans-nishita-sky/1.mp4",
          "poster": "assets/media/megascans-nishita-sky/1.jpg"
        }
      ],
      "featured": 6
    },
    {
      "slug": "procedural-eyes",
      "title": "Procedural eyes",
      "tool": "Blender",
      "tags": [
        "Blender",
        "Shaders"
      ],
      "year": 2021,
      "summary": "Procedural eyes shader in Blender with controls for sclera and veins, iris size, colors and bump.",
      "cover": "assets/media/procedural-eyes/0.mp4",
      "media": [
        {
          "video": "assets/media/procedural-eyes/0.mp4",
          "poster": "assets/media/procedural-eyes/0.jpg"
        },
        {
          "video": "assets/media/procedural-eyes/1.mp4",
          "poster": "assets/media/procedural-eyes/1.jpg"
        }
      ]
    },
    {
      "slug": "photogrammetry-unity",
      "title": "Photogrammetry & Unity",
      "tool": "Scanning",
      "tags": [
        "Scanning"
      ],
      "year": 2024,
      "summary": "Photogrammetry capture brought into Unity for real time.",
      "cover": "assets/media/photogrammetry-unity/1.mp4",
      "media": [
        {
          "img": "assets/media/photogrammetry-unity/0.jpg"
        },
        {
          "video": "assets/media/photogrammetry-unity/v0.mp4",
          "poster": "assets/media/photogrammetry-unity/v0.jpg"
        },
        {
          "video": "assets/media/photogrammetry-unity/1.mp4",
          "poster": "assets/media/photogrammetry-unity/1.jpg"
        }
      ]
    },
    {
      "slug": "a-christmas-carol",
      "title": "A Christmas Carol: compositing",
      "tool": "Nuke",
      "tags": [
        "Nuke"
      ],
      "year": 2020,
      "summary": "Nuke compositing I did for the film “A Christmas Carol”, directed by Jacqui Morris. I worked on around 50 shots.",
      "body": [
        "Tasks included camera tracking, footage cleanup, rotoscoping, mesh generation (for masking and cleanup) and adding snow particles."
      ],
      "details": {
        "Software": "Nuke",
        "Focus": "3D projection, cleanup, compositing"
      },
      "links": [
        {
          "label": "A Christmas Carol on IMDb",
          "url": "https://www.imdb.com/title/tt9136058/"
        }
      ],
      "cover": "assets/media/a-christmas-carol/v0.mp4",
      "media": [
        {
          "video": "assets/media/a-christmas-carol/v0.mp4",
          "poster": "assets/media/a-christmas-carol/v0.jpg"
        },
        {
          "video": "assets/media/a-christmas-carol/0.mp4",
          "poster": "assets/media/a-christmas-carol/0.jpg"
        }
      ]
    },
    {
      "slug": "postcards-bruises",
      "title": "Postcards: Bruises",
      "tool": "Machine learning",
      "tags": [
        "Video"
      ],
      "year": 2024,
      "summary": "I used machine learning to generate images of Beirut and its people, then synced the visuals to Postcards’ new song ‘Bruises’.",
      "cover": "https://i.ytimg.com/vi/kkVn7G4OfIE/hqdefault.jpg",
      "media": [
        {
          "youtube": "kkVn7G4OfIE"
        }
      ]
    },
    {
      "slug": "chocolate-sim",
      "title": "Chocolate simulation",
      "tool": "Houdini",
      "tags": [
        "Houdini"
      ],
      "year": 2019,
      "summary": "FLIP simulation previews and test renders in Houdini for a chocolate ad.",
      "details": {
        "Software": "Houdini (FLIP), Redshift",
        "Focus": "Fluid simulation"
      },
      "cover": "assets/media/chocolate-sim/3.mp4",
      "media": [
        {
          "video": "assets/media/chocolate-sim/0.mp4",
          "poster": "assets/media/chocolate-sim/0.jpg",
          "caption": "Viewport flipbook"
        },
        {
          "video": "assets/media/chocolate-sim/1.mp4",
          "poster": "assets/media/chocolate-sim/1.jpg"
        },
        {
          "video": "assets/media/chocolate-sim/2.mp4",
          "poster": "assets/media/chocolate-sim/2.jpg",
          "caption": "Test renders using Redshift"
        },
        {
          "video": "assets/media/chocolate-sim/3.mp4",
          "poster": "assets/media/chocolate-sim/3.jpg"
        }
      ]
    },
    {
      "slug": "clouds-rnd",
      "title": "Clouds R&D",
      "tool": "Houdini",
      "tags": [
        "Houdini"
      ],
      "year": 2018,
      "summary": "Previews and look-dev of the cloudscape and storm I made for our final project at Bournemouth University.",
      "body": [
        "I made a digital asset in Houdini that scatters clouds on an object, with parameters to control their size and shape."
      ],
      "links": [
        {
          "label": "My contribution to the project",
          "url": "https://vimeo.com/298000293"
        },
        {
          "label": "The final project",
          "url": "https://vimeo.com/286768426"
        }
      ],
      "cover": "assets/media/clouds-rnd/1.mp4",
      "media": [
        {
          "video": "assets/media/clouds-rnd/0.mp4",
          "poster": "assets/media/clouds-rnd/0.jpg"
        },
        {
          "video": "assets/media/clouds-rnd/1.mp4",
          "poster": "assets/media/clouds-rnd/1.jpg"
        }
      ]
    },
    {
      "slug": "poppy-fluid",
      "title": "Poppy fluid",
      "tool": "Houdini",
      "tags": [
        "Houdini"
      ],
      "year": 2019,
      "summary": "Fiddling with the POP Fluid node in Houdini particles.",
      "details": {
        "Software": "Houdini, Mantra"
      },
      "cover": "assets/media/poppy-fluid/v0.mp4",
      "media": [
        {
          "video": "assets/media/poppy-fluid/v0.mp4",
          "poster": "assets/media/poppy-fluid/v0.jpg"
        }
      ]
    },
    {
      "slug": "discovering-blender",
      "title": "Discovering Blender",
      "tool": "Blender",
      "tags": [
        "Blender",
        "Teaching"
      ],
      "year": 2020,
      "summary": "I started learning Blender to teach it to my Digital Design students at Wellspring Learning Community. I wanted them to learn about open-source software and what is achievable with free applications and online communities.",
      "body": [
        "I was really impressed with Eevee, Blender’s real-time render engine. These tests are part of a series of exercises for students to learn shaders and materials."
      ],
      "cover": "assets/media/discovering-blender/2.mp4",
      "media": [
        {
          "video": "assets/media/discovering-blender/0.mp4",
          "poster": "assets/media/discovering-blender/0.jpg",
          "caption": "The spheres have an emission shader mixed with a Principled BSDF. The spheres are static while the ocean surface and camera move."
        },
        {
          "video": "assets/media/discovering-blender/1.mp4",
          "poster": "assets/media/discovering-blender/1.jpg",
          "caption": "The spheres are constrained to the ocean surface using a subdivided plane and the Shrinkwrap modifier."
        },
        {
          "video": "assets/media/discovering-blender/2.mp4",
          "poster": "assets/media/discovering-blender/2.jpg",
          "caption": "Fixed lighting and a higher-resolution ocean surface."
        }
      ]
    },
    {
      "slug": "poster-exercises",
      "title": "Poster exercises",
      "tool": "Design",
      "tags": [
        "Design",
        "Teaching"
      ],
      "year": 2019,
      "summary": "Mock-up posters I created while teaching Illustrator and Photoshop.",
      "cover": "assets/media/poster-exercises/2.jpg",
      "media": [
        {
          "img": "assets/media/poster-exercises/0.jpg"
        },
        {
          "img": "assets/media/poster-exercises/1.jpg"
        },
        {
          "img": "assets/media/poster-exercises/2.jpg"
        },
        {
          "img": "assets/media/poster-exercises/3.jpg"
        }
      ]
    },
    {
      "slug": "animated-logo",
      "title": "Animated 2D logo",
      "tool": "After Effects",
      "tags": [
        "Design",
        "Teaching"
      ],
      "year": 2019,
      "summary": "Animated 2D logo for Wellspring Learning Community using a write-on effect, with noisy shadows for a stylised look.",
      "cover": "assets/media/animated-logo/0.mp4",
      "media": [
        {
          "video": "assets/media/animated-logo/0.mp4",
          "poster": "assets/media/animated-logo/0.jpg"
        },
        {
          "video": "assets/media/animated-logo/1.mp4",
          "poster": "assets/media/animated-logo/1.jpg"
        }
      ]
    },
    {
      "slug": "after-effects-text",
      "title": "After Effects text exercises",
      "tool": "After Effects",
      "tags": [
        "Design",
        "Teaching"
      ],
      "year": 2019,
      "summary": "Text exercises I made for my students to learn keyframe animation and animation curves.",
      "cover": "assets/media/after-effects-text/1.mp4",
      "media": [
        {
          "video": "assets/media/after-effects-text/0.mp4",
          "poster": "assets/media/after-effects-text/0.jpg"
        },
        {
          "video": "assets/media/after-effects-text/1.mp4",
          "poster": "assets/media/after-effects-text/1.jpg"
        },
        {
          "video": "assets/media/after-effects-text/2.mp4",
          "poster": "assets/media/after-effects-text/2.jpg"
        },
        {
          "video": "assets/media/after-effects-text/3.mp4",
          "poster": "assets/media/after-effects-text/3.jpg"
        }
      ]
    }
  ],
  "cv": {
    "title": "Creature Technical Director",
    "printTitle": "Creature Technical Director · CG Artist",
    "bio": "CG artist with over a decade of experience, now focused on creature simulation for film and series. I specialise in muscle, skin, fur and cloth, blending artistic instinct with technical problem-solving, shaped by projects across the Middle East and the UK, from music videos and ads to VR and research.",
    "location": "London, UK",
    "jobs": [
      {
        "start": "Jan 2024",
        "end": "Present",
        "role": "Creature Technical Director",
        "org": "Industrial Light & Magic (ILM)",
        "points": [
          "Use Houdini and proprietary tools to create high-quality simulations of muscles, skin, fur and cloth.",
          "Collaborate with rigging, animation and lighting teams to ensure seamless integration.",
          "Develop and share tools to streamline workflows and improve efficiency.",
          "Support colleagues by sharing knowledge and troubleshooting technical challenges."
        ]
      },
      {
        "start": "Nov 2021",
        "end": "Dec 2023",
        "role": "Tech Anim Key Artist",
        "org": "Moving Picture Company (MPC)",
        "points": [
          "Worked on creature simulations for fur, feathers, skin and fat using Houdini and in-house tools.",
          "Developed custom tools and solutions to enhance workflow efficiency.",
          "Contributed to projects including Prehistoric Planet, Sonic, Percy Jackson, Halo and Disenchanted."
        ]
      },
      {
        "start": "Oct 2020",
        "end": "Oct 2021",
        "role": "Research Assistant",
        "org": "University of Dundee",
        "points": [
          "Used advanced scanning technology to reconstruct human faces for research purposes.",
          "Created textures, hair systems and eye rigs using Blender.",
          "Integrated digital models with facial adornments like jewellery and glasses."
        ]
      },
      {
        "start": "Aug 2019",
        "end": "Aug 2020",
        "role": "Digital Design Teacher",
        "org": "Wellspring Learning Community",
        "points": [
          "Designed and taught a curriculum focused on coding, 3D design and AR animation.",
          "Introduced students to Blender 3D and programming concepts."
        ],
        "printPoints": [
          "Designed and taught a curriculum focused on coding, 3D design and AR animation, introducing students to Blender 3D and programming."
        ]
      },
      {
        "start": "Jun 2015",
        "end": "Aug 2017",
        "role": "Digital Designer / Team Leader",
        "org": "Cre8mania",
        "points": [
          "Led the 3D department, working on holograms, VR, mobile gaming and visualisation projects.",
          "Created projection mapping for Black Nightclub and stereoscopic holograms for Smart Valley."
        ]
      },
      {
        "start": "Feb 2013",
        "end": "Apr 2013",
        "role": "3D Generalist",
        "org": "Spatial Thinking",
        "points": [
          "Created 3D graphics and integrated them with EON Reality (VR software) to develop a stereoscopic interactive program.",
          "Trained 12 employees at EON Reality in the UK on 3ds Max."
        ],
        "early": true
      },
      {
        "start": "Nov 2012",
        "end": "May 2013",
        "role": "Digital Artist",
        "org": "Feer Mcqueen",
        "points": [
          "Worked alongside graphic designers to create website animations and 3D visualisations for marketing.",
          "Produced corporate videos and motion graphics."
        ],
        "early": true
      },
      {
        "start": "Jan 2011",
        "end": "Oct 2012",
        "role": "Compositor",
        "org": "W&P Productions",
        "points": [
          "Post-production for music videos: green screen keying, compositing, title animation and colour grading."
        ],
        "early": true
      },
      {
        "start": "Jun 2010",
        "end": "Nov 2010",
        "role": "Animator",
        "org": "Global Aim",
        "points": [
          "Created animations and worked on compositing and post-production for client websites and music videos.",
          "Travelled to Qatar to assist in the TV broadcast of the Doha music festival."
        ],
        "early": true
      }
    ],
    "education": [
      {
        "start": "Sep 2017",
        "end": "Sep 2018",
        "degree": "MA in Digital Effects",
        "school": "Bournemouth University",
        "note": "Awarded a Chevening Scholarship to study in the United Kingdom for a year. Completed the MA with Distinction.",
        "short": "Chevening Scholarship, Distinction"
      },
      {
        "start": "Sep 2006",
        "end": "Jun 2010",
        "degree": "BSc in Computer Science",
        "school": "Notre Dame University",
        "note": "Concentration in graphics and animation.",
        "short": "Graphics & animation"
      }
    ],
    "software": [
      {
        "name": "Houdini",
        "use": "Procedural simulations"
      },
      {
        "name": "Blender",
        "use": "3D modelling & animation"
      },
      {
        "name": "3ds Max",
        "use": "3D modelling"
      },
      {
        "name": "Nuke",
        "use": "Compositing"
      },
      {
        "name": "Katana",
        "use": "Look development"
      },
      {
        "name": "DaVinci Resolve",
        "use": "Colour grading"
      },
      {
        "name": "Adobe Suite",
        "use": "Design & animation"
      }
    ],
    "certificates": [
      {
        "name": "Chevening Scholarship",
        "from": "UK Foreign & Commonwealth Office",
        "year": "2017"
      },
      {
        "name": "IELTS English language assessment (7.5)",
        "from": "British Council",
        "year": "2016"
      },
      {
        "name": "3ds Max Certified Professional",
        "from": "Autodesk",
        "year": "2013"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "level": "Native"
      },
      {
        "name": "English",
        "level": "Fluent"
      },
      {
        "name": "French",
        "level": "Conversational"
      }
    ],
    "interests": [
      "Music",
      "Technology",
      "Culinary arts",
      "Videography",
      "Comics",
      "Coffee"
    ],
    "printNote": "References available upon request"
  }
};
