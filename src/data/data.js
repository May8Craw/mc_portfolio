export const about = {
    name: "⋆｡‧˚ʚ Maya Crawford ɞ˚‧｡⋆",
    role: "Designer // Artist // Game Developer // Creative Storyteller",
    about: "Pleased to meet you! My name is Maya Crawford, and I am a game developer, UI/UX designer, and artist!! My dream is to be a part of something that inspires and fills others with joy, just like games, shows, and movies have had an impact on me. I love tackling creative challenges and working with others to bring meaningful experiences to life, and I would love to tell unique stories about underrepresented communities with you! ٩(ˊᗜˋ*)و ♡ ",
    email: "mayacrawford9108@gmail.com",
};

export const seo = {
    title: `${about.name} | ${about.role}`,
    description: "Minimal, clean Next.js portfolio template for developers seeking a simple, professional online presence without extra complexity.",
    keywords: "portfolio, web developer, Next.js, developer portfolio, minimal portfolio",
}

export const forms = {
    formspreeUrl: "https://formspree.io/f/<url>",
}

export const skills = [
    { name: "Html", alt: "html logo", icon: "/html.svg" },
    { name: "Css", alt: "css logo", icon: "/css.svg" },
    { name: "Js", alt: "js logo", icon: "/js.svg" },
    { name: "Tailwind", alt: "tailwind logo", icon: "/tailwind.svg" },
    { name: "React Js", alt: "react logo", icon: "/react.svg" },
    { name: "Next Js", alt: "nextjs logo", icon: "/nextjs.svg" },
];

export const socials = {
    github: "https://github.com/May8Craw",
    artstation: "https://may_craw.artstation.com/",
    linkedin: "https://www.linkedin.com/in/maya-craw/",
};

export const projects = {
    pinProjects: [
        {
            id: "TBS",
            title: "To Be Seen",
            description: "An Unreal Engine video game about seeing the world and past memories through new eyes",
            longDescription:
                "To Be Seen is my graduate school capstone project; me and 8 other students are making a narrative video game using Unreal Engine 5. I started the project as more of a concept artist and narrative designer while I learned UE5; now that I am more comfortable with the software, I am moving to more UI/UX tasks. Development of this project is still ongoing, so check back soon to hear updates!",
            images: [
                {   src: "images/stills/famportrait.png", 
                    alt: "Family Portrait in the game",
                    tab: "synopsis",
                    caption: "A Family Portrait featured in the game" },
                {   src: "images/stills/settings.png", 
                    alt: "Settings Screen UI",
                    tab: "synopsis",
                    caption: "Settings UI for To Be Seen" },
            ],
            link: "https://www.2bdstudios.com/",
            tags: ["Unreal Engine 5", "Figma", "Krita", "Jira", "Notion"],
        },
        {
            id: "pinata",
            title: "Piñata Despapaye",
            description: "A Unity video game about using mexican candy to attack evil piñatas.",
            longDescription:
                "The game follows the store owners of a candy store in Mexico that is suddenly attacked by evil sentient piñatas. Work together to defeat these enemies using the very thing you are surrounded by: deliciously unpredictable candy! Combine the effects of certain candies for a stronger combo attack, and protect each other until morning when help arrives!",
            images: [
                {   src: "images/stills/pinataui.png", 
                    alt: "Piñata Despapaye Gameplay UI",
                    tab: "synopsis",
                    caption: "Gameplay of Piñata Despapaye"},
                {   src: "images/stills/pinataicon.png", 
                    alt: "Game icon for Piñata Despapaye",
                    tab: "synopsis",
                    caption: "The game's icon!" },
                {   src: "images/stills/papelpicadoconcept1.png", 
                    alt: "Piñata Despapaye Indoor and Icon Concepts",
                    tab: "process",
                    caption: "A UI concept for the game" },
                {   src: "images/stills/papelpicadoconcept2.png", 
                    alt: "Another iteration of Piñata Despapaye Indoor and Icon Concepts",
                    tab: "process",
                    caption: "Another UI concept" },
                {   src: "images/stills/pinatachars.png", 
                    alt: "Piñata Despapaye Main Characters",
                    tab: "process",
                    caption: "The two main characters of the game!" },
            ],
            process: "★ UI/UX Design - I primarily worked on the UI of Piñata Despapaye’s main gameplay screen. I was able to go through several iterations of the main screens in the game with various peer and mentor feedback until I landed on something that was readable, cohesive, and thematically designed. \n\n ★ Environmental Concepts, Art, and Design - After receiving whitebox blockouts from our team’s level designer, I designed the atmosphere and game feel of the candy store. Since our game experimented with a mixture of 2D and 3D assets, I was responsible for making the game’s textures match our original concepts.",
            link: "https://may_craw.artstation.com/projects/G1vggB",
            tags: ["Unity", "Figma", "Krita"],
        },
        {
            id: "trinamic",
            title: "Trinamic: A Twine Visual Novel",
            description: "A Twine and Krita short visual novel with a branching narrative.",
            longDescription:
                "For my Visual Arts Capstone course, I decided to create a visual novel and ‘choose your own adventure’ game called Trinamic. I primarily utilized Krita (an open source drawing software) and Twine (an interactive storytelling application that utilizes HTML, CSS, and Javascript) to create this game. Trinamic follows three roommates trying to navigate the aftermath of a pivotal event in a world where most people have relatively small and weak magical abilities. When these abilities combine, however, they can become amplified and harder to control.",
            images: [
                {   src: "images/stills/trinamicframe1.png", 
                    alt: "An early frame in Trinamic",
                    tab: "reflections",
                    caption: "A Trinamic frame (my favorite!) " },
                {   src: "images/stills/trinamiccard.png", 
                    alt: "A later frame in Trinamic",
                    tab: "process",
                    caption: "Another frame in Trinamic" },
                {   src: "images/stills/trinamichappy.png", 
                    alt: "A frame in Trinamic",
                    tab: "synopsis",
                    caption: "An early Trinamic frame" }
            ],
            process: "★ Art Direction - I created the concepts and final pieces for everything in Trinamic! I always enjoyed trying to figure out what to draw and how to draw it in a way that meaningfully connected to the narrative. Furthermore, I tried to be very intentional with the colors in the game; the colors tended to match the tone of the current scene. \n\n ★ Narrative and Dialogue - Since Trinamic is a choose your own adventure game with multiple endings, I grouped the writing in frames representing specific choices or outcomes. This made it a lot easier to later add details to each chunk of writing and connect them to each other to create a fluid and succinct story.\n\n ★ Frontend Design and Scripting - While Twine has a pretty clear and easy to use UI, I needed to customize certain elements in the game (fonts, writing placement and grouping) further than what the software already provided. These changes were made using Javascript, HTML, and CSS integration within Twine itself.\n\n ★ Project Management - While Trinamic was a Visual Arts Capstone assignment, every detail of what it became was up to me. Instead of creating a traditional art piece, I created a game that I felt is very true to me over the course of my final undergraduate semester. Each week, I planned and organized what work I would complete and adjusted as needed until Trinamic was complete.",
            reflections: "I feel as though, in a general sense, I accomplished what I set out to do and that I am very proud of this game. While there were a few hiccups along the way for this project, it made me think of a topic that really resonated with me that I learned as an artist and game developer, which is that limits on your creative work tend to create the most interesting pieces. Since you are unable to have all of the time and resources that you would like, you tend to sacrifice as best as you can and bring out the essence of a concept a lot better than if you had all that you could ever want while creating something. This idea really helped me through this project; even though I wasn’t able to create what I originally imagined, I still completed something technically and artistically challenging with what I had, and it might even be more impactful than my original idea! \n\n If I had more time to work on Trinamic or a similar project, I think that I would like to build a much stronger, longer, and more nuanced narrative. I wanted to do a lot more writing revisions that I ended up having time for, as I wanted to emphasize the visual pieces of the game a bit more than the actual story for the sake of this capstone. Concepting and creating each of the frames took a lot of time, but I think that it was necessary to devote more time to the visual art for this specific project. I also could have done a better job at letting some of the narrative emerge from each frame rather than always creating each frame based off of each part of the story. Environmental storytelling is a game design topic that I find very interesting, so I would like to practice it a lot more in the future!",
            link: "https://twig-under-weapingwillow.itch.io/trinamic",
            tags: ["Twine", "Krita", "HTML", "CSS", "Javascript"],
        },
                {
            id: "projectjam",
            title: "Project Jam",
            description: "A Unity rhythm game where you return color and music to a world overcome by robots.",
            longDescription:
                "Project Jam is a rhythm game created in Unity about fighting robots and giving more vibrant color and original music to the world! On the Project Jam team, I was primarily the UI/UX Designer and VFX artist. I not only helped create the game's overarching message and mechanics, but I gave it a fun and readable user interface that landed our group in the top 3 in design out of 22 other games that were showcased for the 11th Annual Gameheads showcase, as well as presentation in the Black in Gaming Fest at GDC!",
            images: [
                {   src: "images/stills/projectjam.png", 
                    alt: "Title screen art in Project Jam",
                    tab: "synopsis",
                    caption: "Part of Project Jam's title screen" },
                {   src: "images/stills/jamtitleconcept.png", 
                    alt: "An early concept for Project Jam's title screen",
                    tab: "process",
                    caption: "A Project Jam title concept" },
                {   src: "images/stills/jamendscreen.png", 
                    alt: "The results screen UI for Project Jam",
                    tab: "reflections",
                    caption: "Project Jam's results screen" },
            ],
            process: " ★ Game Design - Our entire team really wanted to make a rhythm game, but we needed to think about how Project Jam would set itself apart from other games in the same genre. Through frequent team meetings where we bounced ideas off of each other, we landed on having players ignore certain notes rather than hit them to create our fun new mechanic! \n\n ★ UI/UX Research and Design - I was super excited to get so much outside feedback about Project Jam, as I was able to do some basic user research and design our widgets and icons based on iterative feedback. Our title screen, settings, tutorial screen, controls (our game supported both keyboard and controller players), and gameplay UI were each concepts I first created in Adobe XD. After getting various peer, mentor, and supervisor feedback, I was able to use iterative design to land on a UI that was more cohesive while still matching our fun and energetic tone!\n\n ★ Concept Art and Final Assets - While our team’s lovely primary artist worked on character design, animations, and banner/icon art, I was able to support her work by designing our game’s widgets, notes, and background/title screen art using Krita. I wanted to create designs that were very colorful and lively without being overwhelming, and a lot of mentors mentioned how much they liked the alternative punk and rock theming. \n\n ★ Visual Effects and Scripting - A primary element of Project Jam was that we wanted to make the player feel like they were fighting against robots who aimed to drain the color from the world. In order to do this, I created a post processing effect that reduces the saturation of the entire game screen based on player performance. This gave more visual feedback to players about what notes they could hit.",
            reflections: " Project Jam is the first game that I made where I realized how much joy you could bring to the people around you through game design. I knew from the many games I had played that other people’s games could have a huge positive effect on me, but Project Jam helped me realize that I (along with my awesome and talented teammates) could make a difference for others. This game reached farther than I ever thought possible, and it was so wonderful to watch people from different backgrounds play and connect with it at the Black in Gaming Fest. I was very lucky to have been a part of this team! I certainly realized the importance of iterative game design and user feedback when making this game, as I believe this is the primary reason we could turn Project Jam into what it was. If I were to create a game like Project Jam again, I would try to do even more playtests with people who have never played before to continue getting a fresh perspective on how everything looked and felt. Furthermore, despite the fact that the wild and expressive UI matched our game’s theming, I would like to push myself to make cleaner and more stylized UI in my future projects.", 
            link: "https://gameheads.itch.io/project-jam",
            tags: ["Unity", "Krita", "Adobe XD"],
        },

        {
            id: "leave",
            title: "Leave: An Escape Game",
            description: "A Pico8 adventure game with multiple endings",
            longDescription:
                "Leave is a short Pico8 game that I made almost entirely from scratch in one of my Game Development classes. I utilized the Lua programming language as well as Pico8’s other game development tools in order to make an eerie and mysterious game about learning more about yourself and those around you in unexpected ways. Help the main character and their injured companion escape the house by finding the three hidden statuettes; in your search, you might find way more than you ever intended.",
            images: [
                {   src: "images/stills/leave.png", 
                    alt: "A gameplay frame in Leave",
                    tab: "synopsis",
                    caption: "Gameplay of Leave" },
                {   src: "images/stills/leaveroom.png", 
                    alt: "A gameplay frame in Leave",
                    tab: "process",
                    caption: "A room in Leave" },
                {   src: "images/stills/leavestart.png", 
                    alt: "An early gameplay frame in Leave",
                    tab: "reflections",
                    caption: "The start of Leave"
                 },
            ],
            process: " ★ Level Design - I designed each of the six rooms in the house from scratch (kitchen, living room, bedroom, etc.), placing switches and items in different areas in order to encourage exploration of the entire map rather than staying in one place. \n\n ★ Game Assets and Art Direction - Pico8 only allows you to utilize 16 different preset colors at a time; with this limitation in mind, I created assets and characters that not only stylistically matched each other and were recognizable but added an atmosphere to correspond with the darker tone of the game. \n\n ★ Lua Scripting and UI - I programmed this game from scratch including character movements and each interaction within the game. Since Pico8 is a bit more rudimentary than other game engines, a lot of the gravity, acceleration, and movement calculations had to be done from scratch and stored in the character. The dialogue system was created by another developer, but I needed to adjust the size and color of the dialogue boxes to fit Leave better while making sure the dialogue was triggered at the right time. \n\n ★ Narrative and Dialogue - The overarching story and each instance of character dialogue in this game with multiple endings was written by me. My goal with this writing was to give the needed game exposition and develop clear and complex characters without directly telling the player what everything means. This way, players can not only explore the house they are trapped in, but explore their interpretation of the story. \n\n ★ Project Management - This project was a class assignment created over the course of a month. In order to make sure I finished the game by the deadline, I had to not only plan the game’s development timeline, but also manage game feature implementation alongside other university coursework and clubs. By the end of the project, my professor expressed that it had been one of her favorites!",
            reflections: "Leave was both the first game I completed as a solo developer and the first game that I made in Pico8, a platform that I hadn’t used before taking this particular course. Therefore, I knew this game would be a massive challenge and a new experience to make, but it is very difficult to understand the sheer amount of work and fine-tuning that goes into a video game until you make one entirely yourself. There are so many different intricate pieces of game development that have to work together for a game to come to fruition, and I am glad that Leave was able to teach me this while allowing me to appreciate the teams of future games I would work on so much more than I already did. If I were to develop a game similar to Leave again, I would give a lot more attention to the game’s exploration system and feedback. While finding a particular switch or item in the game gives clear visual and sound cues, players have to blindly explore until they find any of these. I would definitely highlight searchable areas once a player gets close to them to indicate where interactable objects actually are, as this gives player feedback that they are actually exploring instead of just wandering around. In addition to this, I would add decoy search areas (still highlighted) so that players are encouraged to explore rather than immediately find success in the first places they look, adding more challenge and fun variability to the game!",
            link: "https://twig-under-weapingwillow.itch.io/leave",
            tags: ["Pico8", "Lua", "Piskel"],
        },
                {
            id: "understudy",
            title: "Understudy",
            description: "A Unity 'choose your own adventure' game about choosing whether or not you want to stay in the spotlight. ",
            longDescription:
                "Understudy is a game I made along with five other designers in my first summer of Gameheads! After finding out that they are now the lead of their school play, the understudy must make a pivotal choice; do they stick to the script and conform to what is expected of them, or do they risk scrutiny to put their own unique spin on things? This game has two endings, so try and find them both!",
            images: [
                {   src: "images/stills/understudytitle.png", 
                    alt: "Understudy Title Screen",
                    tab: "synopsis",
                    caption: "The game's title screen." },
                {   src: "images/stills/uconcept.png", 
                    alt: "A gameplay/environment concept for Understudy",
                    tab: "process", 
                    caption: "Environment concept for Understudy"},
                {   src: "images/stills/understudy.png", 
                    alt: "A gameplay frame in Understudy", 
                    tab: "reflections",
                    caption: "Understudy Gameplay"},
            ],
            process: " ★ Game, Level, and Environmental Design - I drew each of the items, props, and set decoration in the game, which was in a pixelated style and from a semi top-down perspective. I was also tasked with deciding where each of these items would be placed both backstage and on-stage. \n\n ★ Concept Art, Character Design, and Animation - I was responsible for creating the concepts, sprite sheets and animations for each of the characters in Understudy. On top of making sure these animations worked outside of the game, I implemented these animations within Unity itself.  \n\n ★ UI/UX Design - While I did not primarily focus on UI in Understudy, I drew the game’s dialogue boxes as a paper scroll as a way to match the content of the game and separate it from the dialogue within the play (as opposed to dialogue spoken backstage).  \n\n ★ Scripting - I provided help for small bug fixes and technical problems that arose during the Understudy’s creation utilizing C#. For instance, I helped ensure that the game’s changing room properly cycled through the different outfit options, as the original script had an array handling error that made re-entering the changing room difficult for players.",
            reflections: "Understudy will always have a special place in my heart for being the first game that I created and completed on a team. I learned so much about working on video games with others through the game that influenced each and every team I worked on thereafter. It was a lot of fun to design Understudy; I was able to see for the first time how an idea can come to life, which was incredible! Despite it being my first team game, I was proud of how communicative and in-sync with the other members of the team that I was. \n\n If I were to work on a game like Understudy again, I would like to spend a lot more time fine-tuning the gameplay and game design of the experience. While I believe that we had a very strong premise, I think that it would be very fun to see a game like this continue to evolve over several iterations and experiments.",
            link: "https://gameheads.itch.io/understudy",
            tags: ["Unity", "Figma", "Piskel", "Krita"],
        },
    ],
    otherProjects: [

    ],
};

export const experience = [
    {
        title: "2BD Studios",
        role: "UI/UX Design Lead, Game Artist, Narrative Designer",
        description:
            "Designed the user interface and experience of an Unreal Engine video game to help players navigate the familial and memory-based narrative experience. Analyzed user playtest data to identify patterns in player behavior and target areas of uncertainty, utilizing and providing iterative feedback to address bottlenecks in the game’s progression and ease of use.",
        date: "10/2025 - Present",
        skills: [
      {
        name: "Unreal Engine",
        description: "Utilized Blueprints, Widgets, and the Material Editor to integrate UI assets and effects.",
      },
      {
        name: "Figma",
        description: "Created medium fidelity prototypes of various in-game screens and scaleable UI icons.",
      },
            {
        name: "Krita",
        description: "Produced illustrations of various in-game assets.",
      },
                  {
        name: "Jira",
        description: "Managed given studio tasks with appropriate prioritization.",
      },
    ],
        image: "images/logos/2BDlogo.png",
        imageAlt: "2BD Studios Logo",
    },
            {
        title: "Front Desk Representative, Graduate Student Assistant",
        role: "The Arts Annex",
        description:
            "Registered an average of 40+ students, faculty, staff, and their guests daily for use of arts supplies and dance studio space while maintaining cleanliness and providing tailored solutions to patron concerns. Designed posters and promotional materials in order to encourage clean and nurtured community art spaces.",
        date: "09/2023 - Present",
        skills: [
      {
        name: "Krita and Canva",
        description: "Created vibrant graphic designs to instruct patrons on how to clean brushes.",
      },
      {
        name: "Communication",
        description: "Greeted visitors, provided professional and swift service when needed.",
      },
    ],
        image: "images/logos/artsannexlogo.png",
        imageAlt: "Duke Arts Annex Logo",
    },
        {
        title: "Alterea",
        role: "UI/UX Summer Intern",
        description:
            "Audited 50+ screens within Alterea’s Agents of Influence game to meet official WCAG guidelines, allowing all students to engage with content through responsive UI. Performed quality assurance tests for accessibility and cross-platform functionality while maintaining technical documentation of bugs and appropriately prioritizing bug fixes.",
        date: "06/2026 - 08/2026",
        skills: [
      {
        name: "UI Research",
        description: "Utilized official WCAG documentation and screen readers to ensure Agents of Influence met accessibility standards.",
      },
        {
        name: "Quality Assurance Testing",
        description: "Ensured Agents of Influence's login screens were functional and clear.",
      },
      {
        name: "Google Drive",
        description: "Collaborated virtually with other design interns and leads, maintaining detailed design documentation and bug recordings.",
      },
    ],
        image: "images/logos/alterealogo.png",
        imageAlt: "Alterea Logo",
    },
        {
        title: "1347 Games",
        role: "UI/UX Summer Intern",
        description:
            "Conducted extensive design and gameplay research on video games involving military battles to assist in the development of an educational multiplayer simulation created for the modern classroom. Designed low to medium fidelity wireframes of the user experience, focusing on simplicity and efficiency for a wide range of student abilities and thorough consideration of accessibility.",
        date: "06/2026",
        skills: [
      {
        name: "Krita",
        description: "Sketched low-fidelity wireframes by hand and created iterative designs for icon concepts.",
      },
      {
        name: "Google Applications (Google Drive, Google Chat, etc.)",
        description: "Collaborated virtually with other design interns and leads, maintaining detailed design documentation.",
      },
    ],
        image: "images/logos/1347logo.png",
        imageAlt: "1347 Games Logo",
    },
        {
        title: "Formation",
        role: "Netflix x Formation Externship Fellow",
        description:
            "One of 50 fellows selected out of 990+ applicants for a rigorous externship, working with industry mentors at FAANG companies to enhance understanding in software engineering principles and systems design. Proactively sought out the competitive opportunity to fill gaps in current knowledge and enhance understanding, focusing on long-term personal and professional development.",
        date: "05/2024 - 11/2024",
        skills: [
      {
        name: "Data Structures and Algorithms",
        description: "Learned common data structures and algorithms, building a strong foundation in fundamental computer science principles.",
      },
      {
        name: "Communication",
        description: "Frequently corresponded with industry mentors, taking their feedback and guidance into account.",
      },
    ],
        image: "images/logos/formationlogo.png",
        imageAlt: "Formation Logo",
    },
];


export const artworks = [
  {
    id: "comic",
    title: "Comic Page",
    caption: "A single comic page from a personal story of mine.",
    image: "images/art/comicframe.png",
    alt: "Colorful and vibrant digital art painting of my original characters",
    description:
      "I made a comic frame for one of my illustration classes. It is supposed to be 'in medias res', or in the middle of a scene without a full explaination or context of what that scene was.\n\n My goal wasn't entirely to have the background make physical sense, but to represent the abstract feeling of bliss that these characters rarely felt in my story.",
  },
  {
    id: "totebag",
    title: "Frightfest Totebag Design",
    caption: "My totebag design for a Frightfest event on my campus.",
    image: "images/art/totebag.png",
    alt: "Black and white image of a pumpkin, zombie, skull, and ghost layered into eachother with spiders on their shoulder.",
    description:
      "When I was told that I could design the totebags for my school's October Frightfest, I knew I wanted to do something that I have never really seen before.\n\nI came up with a design where this monster appeared one way on the outside (a jack-o-lantern breathing smoke) but is actually several layers of many Halloween-esque creatures. At its core is a small and less intimidating ghost to show that a lot of fear is actually in the unknown.",
  },
    {
    id: "paintbrush",
    title: "Arts Annex Graphic Design",
    caption: "One of the pages of a graphic I made for the Arts Annex.",
    image: "images/art/returnpage.png",
    alt: "A graphic that says 'Step 4: Return to front desk with brush bristles up! where there is a character holding a thumbs up, a jar with brushes (bristles up), and other paint supplies on a table.",
    description:
      "I drew the character, the table, and all of the supplies (paintbrushes, canvas, paint containers) in this image!",
  },
];
