/*
  ============================================================
  SITE CONTENT — edit this file to change what the site shows.
  ============================================================

  FILM & TV CREDITS
    - Listed in the order below (newest first).
    - poster: an image in assets/img/posters/

  PROJECTS
    - featured: a number puts the project on the home page, in that
      order (1 = first, large). Remove it (or set null) to show the
      project only on the "All projects" page.
    - hidden: true hides a project everywhere.
    - cover: the image used on cards. Any item from media works.
    - media: images and videos shown on the project page, in order.
        { img: "url", caption: "optional" }
        { video: "url.mp4", caption: "optional" }   (plays inline, muted, looped)
        { youtube: "VIDEO_ID" }  or  { vimeo: "VIDEO_ID" }
    - To use your own images, put them in assets/img/projects/
      and write e.g. img: "assets/img/projects/glacier-01.jpg".
*/

window.SITE = {
  reel: { vimeo: "868736096" },
  heroVideo: "https://va.media.tumblr.com/tumblr_qw8wy27HjK1yppeoj_720.mp4",
  heroPoster: "https://64.media.tumblr.com/a9632630636358d459d3e9e714f031f1/7a660158064bf007-b1/s1280x1920/e8a1ce13afe94eade81e87b70e339a54373d0f41.gifv",
  email: "rany.bechara@gmail.com",
  skillshare: "https://www.skillshare.com/en/user/ranybechara",
  social: [
    { label: "Vimeo", url: "https://vimeo.com/user16376878" },
    { label: "YouTube", url: "https://www.youtube.com/ranybechara" },
    { label: "Instagram", url: "https://www.instagram.com/ranygb/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ranybechara/" }
  ],

  credits: [
    { title: "Avengers: Doomsday", type: "Film", year: 2026, poster: "assets/img/posters/avengers-doomsday.jpg" },
    { title: "Fantastic Four: First Steps", type: "Film", year: 2025, poster: "assets/img/posters/fantastic-four.jpg" },
    { title: "Mufasa", type: "Film", year: 2024, poster: "assets/img/posters/mufasa.jpg" },
    { title: "Life on Our Planet", type: "Series", year: 2023, poster: "assets/img/posters/life-on-our-planet.jpg" },
    { title: "Percy Jackson", type: "Series", year: 2023, poster: "assets/img/posters/percy-jackson.jpg" },
    { title: "Prehistoric Planet", type: "Series", year: 2022, poster: "assets/img/posters/prehistoric-planet.jpg" },
    { title: "Nope", type: "Film", year: 2022, poster: "assets/img/posters/nope.jpg" },
    { title: "Sonic the Hedgehog 2", type: "Film", year: 2022, poster: "assets/img/posters/sonic-2.jpg" },
    { title: "Halo", type: "Series", year: 2022, poster: "assets/img/posters/halo.jpg" },
    { title: "Disenchanted", type: "Film", year: 2022, poster: "assets/img/posters/disenchanted.jpg" }
  ],

  courses: [
    { img: "https://64.media.tumblr.com/ff48626263bd842a72910d1652a9df21/9aa91c420cba5d66-ba/s1280x1920/f6fd67f23fdb4d3d433516554127cf401155c9d5.png", alt: "Minimal geometric scene course" },
    { img: "https://64.media.tumblr.com/2911cad1715405ee7f5248265e4e02c5/9aa91c420cba5d66-e8/s2048x3072/babdc39b7b47a5368f179df81b2c2b3efd04ccaf.jpg", alt: "Glowing sci-fi cube course" }
  ],

  projects: [
    {
      slug: "icelandic-environment",
      title: "Icelandic environment",
      cardTitle: "Icelandic environment: Breiðamerkurjökull glacier",
      tool: "Blender",
      tags: ["Blender", "Shaders"],
      year: 2021,
      featured: 1,
      summary: "Displacement and shading of the Breiðamerkurjökull glacier in Iceland, using generated maps from World Creator.",
      details: { Software: "Blender 3.0 (Cycles), World Creator", Focus: "Displacement, terrain shading" },
      cover: "https://64.media.tumblr.com/a9632630636358d459d3e9e714f031f1/7a660158064bf007-b1/s1280x1920/e8a1ce13afe94eade81e87b70e339a54373d0f41.gifv",
      media: [
        { img: "https://64.media.tumblr.com/a9632630636358d459d3e9e714f031f1/7a660158064bf007-b1/s1280x1920/e8a1ce13afe94eade81e87b70e339a54373d0f41.gifv" },
        { video: "https://va.media.tumblr.com/tumblr_qw8wy27HjK1yppeoj_720.mp4" },
        { img: "https://64.media.tumblr.com/89a41b94f004f62de9078a5e86d506ce/7a660158064bf007-bf/s640x960/8e67594cdd3168a7ea1a916bf876a1655f20c77e.gifv", caption: "Breakdown: shader nodes, viewport and the masks generated in World Creator." }
      ]
    },
    {
      slug: "glass-acetate",
      title: "Glass & procedural acetate",
      tool: "Blender",
      tags: ["Blender", "Shaders"],
      year: 2021,
      featured: 2,
      summary: "Glasses model and procedural cellulose acetate shader in Blender.",
      details: { Software: "Blender (Cycles, Eevee)", Focus: "Modelling, procedural shading" },
      cover: "https://64.media.tumblr.com/d4d9acf43e785f67f2f902df54dcbf9c/2db9188335bd66de-a3/s2048x3072/39cb5320dad012d7ce44d63e91c90fef47fb84ce.png",
      media: [
        { img: "https://64.media.tumblr.com/b10a7bec719adb76babf95ef417a7076/2db9188335bd66de-c9/s500x750/54a1756e14c94584cc00bdec5be2bdc723d060dc.gifv" },
        { img: "https://64.media.tumblr.com/4e4dc8f4bf0f2313a4219e28a52a40fb/2db9188335bd66de-13/s540x810/7de34ef9be6b790117f2e4a08cec2a16ab39a909.gifv" },
        { img: "https://64.media.tumblr.com/1d79a60b0d82ba5fc405552e3987e4d9/2db9188335bd66de-1e/s540x810/d32b9ee91a0304abb114d886f23c50009b7e0d93.gifv" },
        { img: "https://64.media.tumblr.com/858a86c6acabcddda5ad4479d1f80187/2db9188335bd66de-12/s500x750/5e38123d9f6cc8c0cb275aa3cbe76822243c0507.png" },
        { img: "https://64.media.tumblr.com/d4d9acf43e785f67f2f902df54dcbf9c/2db9188335bd66de-a3/s2048x3072/39cb5320dad012d7ce44d63e91c90fef47fb84ce.png" }
      ]
    },
    {
      slug: "face-rig",
      title: "Face rig, skin & hair shader",
      tool: "Blender",
      tags: ["Blender", "Shaders", "Scanning"],
      year: 2021,
      featured: 3,
      summary: "Head rig from 3D scans with skin shader and hair applied.",
      details: { Software: "Blender (Cycles)", Focus: "Rigging, skin and hair shading" },
      cover: "https://64.media.tumblr.com/b8879f113f471ad759403a7cfed2da86/64f0adcb67d00732-17/s640x960/d2e6e13d83877553d82fee242e270df7f04ba3d2.gifv",
      media: [
        { img: "https://64.media.tumblr.com/ef29250d33f454346de2880af02f24cc/64f0adcb67d00732-0b/s540x810/d3d8a5556c1ac8f0e9e2d83ccb68d3117041c9fd.gifv" },
        { img: "https://64.media.tumblr.com/b8879f113f471ad759403a7cfed2da86/64f0adcb67d00732-17/s640x960/d2e6e13d83877553d82fee242e270df7f04ba3d2.gifv" },
        { img: "https://64.media.tumblr.com/9988d932136ef79db93c12341d2a9088/64f0adcb67d00732-88/s500x750/3f20bc80d3a6375fb1c64c8b735d3de2bd5dfe95.gifv" }
      ]
    },
    {
      slug: "saint-seiya",
      title: "Saint Seiya",
      tool: "Blender",
      tags: ["Blender"],
      year: 2020,
      featured: 4,
      summary: "As part of my Blender learning journey I decided to model some characters and texture them all inside Blender. It’s still a work in progress that I am working on in my free time.",
      body: [
        "I chose Saint Seiya, my favourite anime growing up.",
        "The models are based on <a href=\"https://www.behance.net/krening\">Thiago Krening’s 2D drawings</a>. Check his work out!"
      ],
      details: { Software: "Blender (Eevee)", Focus: "Character modelling and texturing" },
      cover: "https://64.media.tumblr.com/839fae0959beb9c58e641fbff8e6ee47/98d9476fd360a674-b3/s1280x1920/e7b0eca5e0fa003c09185b307bcbae9d8e125a67.png",
      media: [
        { img: "https://64.media.tumblr.com/839fae0959beb9c58e641fbff8e6ee47/98d9476fd360a674-b3/s1280x1920/e7b0eca5e0fa003c09185b307bcbae9d8e125a67.png" },
        { img: "https://64.media.tumblr.com/0cd1ec070b5d435979642e05212a3a5b/98d9476fd360a674-e2/s640x960/e40e040bc5ed6b6e077130eeaa714e4131a5cade.gifv" },
        { img: "https://64.media.tumblr.com/1ad2ed40c7d35987d5c304d39459bd1f/98d9476fd360a674-7a/s1280x1920/66b21d0493e825fc182aeafabaa3a2fe1f8b394a.png" },
        { img: "https://64.media.tumblr.com/e612d4176a20b43edf5f39841772da0b/98d9476fd360a674-b5/s1280x1920/0abaf702b6697c9781cd3d8a7e1f8c9038e56841.png" }
      ]
    },
    {
      slug: "procedural-goo",
      title: "Procedural goo",
      tool: "Houdini",
      tags: ["Houdini"],
      year: 2019,
      featured: 5,
      summary: "A basic procedural (no simulation) goo asset in Houdini. I made it while I was working on a chocolate simulation project and didn’t end up using it.",
      body: ["Hip file included in the video description."],
      details: { Software: "Houdini, Redshift", Focus: "Procedural asset" },
      cover: "https://64.media.tumblr.com/b4d11f6a93f17c8d70c92ec5192132c2/3b6c1ecb7c9ba8bb-dd/s500x750/89daa3df96d8e0b4dcce5b79d945bee73b685843.gifv",
      media: [
        { img: "https://64.media.tumblr.com/b4d11f6a93f17c8d70c92ec5192132c2/3b6c1ecb7c9ba8bb-dd/s500x750/89daa3df96d8e0b4dcce5b79d945bee73b685843.gifv" },
        { img: "https://64.media.tumblr.com/fffae007c90a272e5e48d9287ed9a9a0/3b6c1ecb7c9ba8bb-81/s400x600/214799fc4bb70486967cdbd3b1994d1d5053cabd.gifv" },
        { youtube: "GiNHme7EaPM" }
      ]
    },
    {
      slug: "procedural-eyes",
      title: "Procedural eyes",
      tool: "Blender",
      tags: ["Blender", "Shaders"],
      year: 2021,
      summary: "Procedural eyes shader in Blender with controls for sclera and veins, iris size, colors and bump.",
      cover: "https://64.media.tumblr.com/73ac5dce20cec55ca91fa1f450c64303/c3fb83c69198efd5-b7/s640x960/58f0483212503731aeff9e60a5f5f866e4a47967.gifv",
      media: [
        { img: "https://64.media.tumblr.com/989725e6ed167b035025a4c5aa82ea51/c3fb83c69198efd5-9a/s640x960/d2fe9de7a79ad790743ec96e90f3e9bd648dcb9b.gifv" },
        { img: "https://64.media.tumblr.com/73ac5dce20cec55ca91fa1f450c64303/c3fb83c69198efd5-b7/s640x960/58f0483212503731aeff9e60a5f5f866e4a47967.gifv" }
      ]
    },
    {
      slug: "megascans-nishita-sky",
      title: "Megascans & Nishita sky",
      tool: "Blender",
      tags: ["Blender"],
      year: 2021,
      summary: "Testing some Megascans in Blender Cycles and the Nishita sky model.",
      cover: "https://64.media.tumblr.com/67ffc6e2aa2142d34eae4d6094d594ba/201385e17f974134-2c/s640x960/f8c0250c60ffbbd49d3d58b006593df562413211.gifv",
      media: [
        { img: "https://64.media.tumblr.com/35e41752a0450a0625c1ac5bdd4a60a3/201385e17f974134-68/s500x750/8a0259fe2be59bd8ca70f47c6be18379fbdaf636.gifv" },
        { img: "https://64.media.tumblr.com/67ffc6e2aa2142d34eae4d6094d594ba/201385e17f974134-2c/s640x960/f8c0250c60ffbbd49d3d58b006593df562413211.gifv" }
      ]
    },
    {
      slug: "photogrammetry-unity",
      title: "Photogrammetry & Unity",
      tool: "Scanning",
      tags: ["Scanning"],
      year: 2024,
      summary: "Photogrammetry capture brought into Unity for real time.",
      cover: "https://64.media.tumblr.com/9e071bf8768528fd55401a3ee99c4425/feebee253fd4ff47-14/s2048x3072/8617a71512c7fd8227c350608152a88a92fd9aea.jpg",
      media: [
        { img: "https://64.media.tumblr.com/9e071bf8768528fd55401a3ee99c4425/feebee253fd4ff47-14/s2048x3072/8617a71512c7fd8227c350608152a88a92fd9aea.jpg" },
        { video: "https://va.media.tumblr.com/tumblr_sp7r1mh0Wu1yppeoj_720.mp4" },
        { img: "https://64.media.tumblr.com/bc896087253a0f84c39f355654009dc5/feebee253fd4ff47-c7/s1280x1920/57196cae755e8160d11dcb64fb363762a4703eb9.gifv" }
      ]
    },
    {
      slug: "a-christmas-carol",
      title: "A Christmas Carol: compositing",
      tool: "Nuke",
      tags: ["Nuke"],
      year: 2020,
      summary: "Nuke compositing I did for the film “A Christmas Carol”, directed by Jacqui Morris. I worked on around 50 shots.",
      body: ["Tasks included camera tracking, footage cleanup, rotoscoping, mesh generation (for masking and cleanup) and adding snow particles."],
      details: { Software: "Nuke", Focus: "3D projection, cleanup, compositing" },
      links: [{ label: "A Christmas Carol on IMDb", url: "https://www.imdb.com/title/tt9136058/" }],
      cover: "https://64.media.tumblr.com/4dc6a6796b4f030557b6ba50ed737de6/c7193b3e6120e82b-d1/s540x810/1a84bd475d46b6f72bcfb51c802c6f4c27c3397c.gifv",
      media: [
        { video: "https://va.media.tumblr.com/tumblr_q6brs8M9hs1yppeoj_720.mp4" },
        { img: "https://64.media.tumblr.com/4dc6a6796b4f030557b6ba50ed737de6/c7193b3e6120e82b-d1/s540x810/1a84bd475d46b6f72bcfb51c802c6f4c27c3397c.gifv" }
      ]
    },
    {
      slug: "postcards-bruises",
      title: "Postcards: Bruises",
      tool: "Machine learning",
      tags: ["Video"],
      year: 2024,
      summary: "I used machine learning to generate images of Beirut and its people, then synced the visuals to Postcards’ new song ‘Bruises’.",
      cover: "https://i.ytimg.com/vi/kkVn7G4OfIE/hqdefault.jpg",
      media: [{ youtube: "kkVn7G4OfIE" }]
    },
    {
      slug: "chocolate-sim",
      title: "Chocolate simulation",
      tool: "Houdini",
      tags: ["Houdini"],
      year: 2019,
      summary: "FLIP simulation previews and test renders in Houdini for a chocolate ad.",
      details: { Software: "Houdini (FLIP), Redshift", Focus: "Fluid simulation" },
      cover: "https://64.media.tumblr.com/5b70187b9c789334e76e8b307e65f3d4/36a1751be5eeff88-01/s500x750/b037b58dfdfb0aecf792f97dd3ec85fc17a01005.gifv",
      media: [
        { img: "https://64.media.tumblr.com/92f077ab95055ef5ecc67a465d0e439b/36a1751be5eeff88-1a/s640x960/672f642359f454071dacf3bb8fd6a1f52eef9e99.gifv", caption: "Viewport flipbook" },
        { img: "https://64.media.tumblr.com/4140340ff5c5d119579a01f191358de5/36a1751be5eeff88-e6/s640x960/249d31457ab6ad8f4b398940b598aa21fc8e7b2e.gifv" },
        { img: "https://64.media.tumblr.com/5b70187b9c789334e76e8b307e65f3d4/36a1751be5eeff88-01/s500x750/b037b58dfdfb0aecf792f97dd3ec85fc17a01005.gifv", caption: "Test renders using Redshift" },
        { img: "https://64.media.tumblr.com/a7a64b1882cbb1141e5df26c1b292292/36a1751be5eeff88-0b/s500x750/ad805e653945132ecf404e4d2e2dec794bf1f080.gifv" }
      ]
    },
    {
      slug: "clouds-rnd",
      title: "Clouds R&D",
      tool: "Houdini",
      tags: ["Houdini"],
      year: 2018,
      summary: "Previews and look-dev of the cloudscape and storm I made for our final project at Bournemouth University.",
      body: ["I made a digital asset in Houdini that scatters clouds on an object, with parameters to control their size and shape."],
      links: [
        { label: "My contribution to the project", url: "https://vimeo.com/298000293" },
        { label: "The final project", url: "https://vimeo.com/286768426" }
      ],
      cover: "https://64.media.tumblr.com/b31a94b4278f9de1cd46c59b84222b84/fd730f4ca32be95f-15/s540x810/f0acc1288befdf406a55cc66e621c74ad0d39bc1.gif",
      media: [
        { img: "https://64.media.tumblr.com/b31a94b4278f9de1cd46c59b84222b84/fd730f4ca32be95f-15/s540x810/f0acc1288befdf406a55cc66e621c74ad0d39bc1.gif" },
        { img: "https://64.media.tumblr.com/a635306a456b6fa0a3f09b7e903ce4f5/fd730f4ca32be95f-05/s540x810/a3e209672b2beeb6759b800fcfb3b0fbf97cac74.gif" }
      ]
    },
    {
      slug: "poppy-fluid",
      title: "Poppy fluid",
      tool: "Houdini",
      tags: ["Houdini"],
      year: 2019,
      summary: "Fiddling with the POP Fluid node in Houdini particles.",
      details: { Software: "Houdini, Mantra" },
      cover: null,
      media: [{ video: "https://va.media.tumblr.com/tumblr_ptd0m2DuWc1yppeoj.mp4" }]
    },
    {
      slug: "discovering-blender",
      title: "Discovering Blender",
      tool: "Blender",
      tags: ["Blender", "Teaching"],
      year: 2020,
      summary: "I started learning Blender to teach it to my Digital Design students at Wellspring Learning Community. I wanted them to learn about open-source software and what is achievable with free applications and online communities.",
      body: ["I was really impressed with Eevee, Blender’s real-time render engine. These tests are part of a series of exercises for students to learn shaders and materials."],
      cover: "https://64.media.tumblr.com/f5240e662eb5f5009f2b4e1aafa6332e/f6d0a5e8a714a5b3-67/s500x750/e6a23869773b8070c66ffeb903147b1761fe508e.gifv",
      media: [
        { img: "https://64.media.tumblr.com/f5240e662eb5f5009f2b4e1aafa6332e/f6d0a5e8a714a5b3-67/s500x750/e6a23869773b8070c66ffeb903147b1761fe508e.gifv", caption: "The spheres have an emission shader mixed with a Principled BSDF. The spheres are static while the ocean surface and camera move." },
        { img: "https://64.media.tumblr.com/f96dc99ac3b3951f98864d68a4359947/f6d0a5e8a714a5b3-02/s500x750/4107cf19b0d25897c85c333f60f121f28f3633fb.gifv", caption: "The spheres are constrained to the ocean surface using a subdivided plane and the Shrinkwrap modifier." },
        { img: "https://64.media.tumblr.com/ec348deb910b04e7d5a4d70a8fea8461/f6d0a5e8a714a5b3-74/s500x750/218f319fe4dc4ee227634a79dce31d499fbb3b71.gifv", caption: "Fixed lighting and a higher-resolution ocean surface." }
      ]
    },
    {
      slug: "poster-exercises",
      title: "Poster exercises",
      tool: "Design",
      tags: ["Design", "Teaching"],
      year: 2019,
      summary: "Mock-up posters I created while teaching Illustrator and Photoshop.",
      cover: "https://64.media.tumblr.com/bb178acc7cff94c18d8ea28d5d69e141/dc3b187d091e2128-71/s1280x1920/a9304e8f580030640ad0bb768a836ed33dfa63f8.jpg",
      media: [
        { img: "https://64.media.tumblr.com/bb178acc7cff94c18d8ea28d5d69e141/dc3b187d091e2128-71/s1280x1920/a9304e8f580030640ad0bb768a836ed33dfa63f8.jpg" },
        { img: "https://64.media.tumblr.com/42e393d133ab84710472e6005ec55b0b/dc3b187d091e2128-30/s1280x1920/f129a3ee521d6ce1a6dc4579baf0dceb21905863.jpg" },
        { img: "https://64.media.tumblr.com/1b0f8b5fb1b48c8c696f4bb855d621a3/dc3b187d091e2128-a6/s1280x1920/d7472ed9cc147bdde008a8be03d37e0d169980cd.jpg" },
        { img: "https://64.media.tumblr.com/ac57d5b24b87b2ab17036ac3abca0265/dc3b187d091e2128-8a/s1280x1920/1aeff759337b75a6db858978fd57885932168db0.jpg" }
      ]
    },
    {
      slug: "animated-logo",
      title: "Animated 2D logo",
      tool: "After Effects",
      tags: ["Design", "Teaching"],
      year: 2019,
      summary: "Animated 2D logo for Wellspring Learning Community using a write-on effect, with noisy shadows for a stylised look.",
      cover: "https://64.media.tumblr.com/ea59b25b5b89c35b4371654b2d79b302/eb519e22a897dbe6-70/s500x750/4871e725bb2153c2ee6621bfc0dfb0c44de71d35.gifv",
      media: [
        { img: "https://64.media.tumblr.com/ea59b25b5b89c35b4371654b2d79b302/eb519e22a897dbe6-70/s500x750/4871e725bb2153c2ee6621bfc0dfb0c44de71d35.gifv" },
        { img: "https://64.media.tumblr.com/5d47d8752909db42e7f9672c5f17b3ca/eb519e22a897dbe6-e8/s500x750/91eac5be0738a4f8f3479e322527b6cda2d56ac8.gifv" }
      ]
    },
    {
      slug: "after-effects-text",
      title: "After Effects text exercises",
      tool: "After Effects",
      tags: ["Design", "Teaching"],
      year: 2019,
      summary: "Text exercises I made for my students to learn keyframe animation and animation curves.",
      cover: "https://64.media.tumblr.com/8fdd15700b116b2c5571e688a9fb26ef/c89ef3a42ed5090a-67/s1280x1920/7c2e6ca1d9129820a05afe6a730de9be9e563689.gifv",
      media: [
        { img: "https://64.media.tumblr.com/a20bab6c58cad512a6d9a685a7a7725d/c89ef3a42ed5090a-45/s540x810/590e0d5ab3f21e08f1a087a721c99458cd2a398d.gifv" },
        { img: "https://64.media.tumblr.com/8fdd15700b116b2c5571e688a9fb26ef/c89ef3a42ed5090a-67/s1280x1920/7c2e6ca1d9129820a05afe6a730de9be9e563689.gifv" },
        { img: "https://64.media.tumblr.com/d843c1b78e60c313f63488892c26cf09/c89ef3a42ed5090a-bd/s1280x1920/bbb4359701b1ee60a01d64a6dbc8ea0d69d6aa49.gifv" },
        { img: "https://64.media.tumblr.com/f594d3bb5d92b0cd563b68e9b024bbd3/c89ef3a42ed5090a-9b/s1280x1920/d51269f01f41741bfce687809a345b438472eb71.gifv" }
      ]
    }
  ]
};
