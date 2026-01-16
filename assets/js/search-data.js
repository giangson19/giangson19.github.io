// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-people",
          title: "people",
          description: "supervisors and mentees",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "post-assorted-notes-from-cecs1031",
        
          title: "Assorted Notes from CECS1031",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/cecs1031-assorted-notes/";
          
        },
      },{id: "post-recent-papers-in-flowchart-understanding-with-vlms",
        
          title: "Recent papers in flowchart understanding with VLMs",
        
        description: "Summaries of recent papers about flowchart-to-code task. Adapted from my knowledge sharing session at Continental-NTU Corplab.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/recent-papers-in-flowchart-understanding-with-vlms/";
          
        },
      },{id: "post-renting-gpus-to-do-deep-learning-homework",
        
          title: "Renting GPUs to do Deep Learning homework",
        
        description: "Quick tips on renting GPUs to train large ML models.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/renting-gpus-to-do-homework/";
          
        },
      },{id: "post-quick-introduction-to-federated-learning",
        
          title: "Quick introduction to Federated Learning",
        
        description: "A short technical introduction to federated learning, a framework for privacy preserving machine learning.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/quick-introduction-to-federated-learning/";
          
        },
      },{id: "post-what-s-it-like-to-study-in-a-master-s",
        
          title: 'What’s it like to study in a Master’s? <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "Quick notes on how studying in a Master&#39;s differs from other levels",
        section: "Posts",
        handler: () => {
          
            window.open("https://giangson.me/blog/whats-it-like-to-study-in-a-masters/", "_blank");
          
        },
      },{id: "post-gentle-introduction-to-linear-regression",
        
          title: "Gentle Introduction to Linear Regression",
        
        description: "A gentle introduction to linear regression.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/gentle-introduction-to-linear-regression/";
          
        },
      },{id: "post-969-days-in-the-life-of-a-data-analyst",
        
          title: "969 days in the life of a Data Analyst",
        
        description: "A summary of what I did in my previous industry job.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/969-days-in-the-life-of-a-data-analyst/";
          
        },
      },{id: "post-becoming-the-mentor-that-i-needed-when-i-was-younger",
        
          title: "Becoming the mentor that I needed when I was younger",
        
        description: "Recounting some of my tutoring experience.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/becoming-the-mentor-that-i-needed-when-i-was-younger/";
          
        },
      },{id: "news-my-last-day-as-data-analyst-at-one-mount-group",
          title: '👋 My last day as Data Analyst at One Mount Group.',
          description: "",
          section: "News",},{id: "news-️-i-was-awarded-the-vingroup-science-and-technology-scholarship-for-master-39-s-study",
          title: '✈️ I was awarded the Vingroup Science and Technology Scholarship for Master&amp;#39;s study....',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024_07_06_vingroup_scholarship/";
            },},{id: "news-i-have-started-my-master-s-study-in-data-science-at-nanyang-technological-university",
          title: '📚 I have started my Master’s study in Data Science at Nanyang Technological...',
          description: "",
          section: "News",},{id: "news-i-am-joining-continental-ntu-corporate-lab-as-an-intern-in-the-ai-for-software-engineering-project",
          title: '👨🏻‍💻 I am joining Continental-NTU Corporate Lab as an intern in the AI...',
          description: "",
          section: "News",},{id: "news-we-submitted-a-technology-disclosure-for-a-novel-multi-step-vlm-based-system",
          title: '💡 We submitted a Technology Disclosure for a novel multi-step VLM-based system.',
          description: "",
          section: "News",},{id: "news-i-graduated-from-ntu-s-msc-data-science-i-was-nominated-class-champion-of-the-msc-data-science-class-of-2025-my-story-was-featured-in-ntu-ccds-s-newsletter-from-finance-to-future-facing-ai",
          title: '🎓 I graduated from NTU’s MSc Data Science. 🏆 I was nominated Class...',
          description: "",
          section: "News",},{id: "news-i-m-joining-vinuni-cecs-as-a-research-assistant-working-on-the-machine-translation-project",
          title: '🏫 I’m joining VinUni CECS as a Research Assistant, working on the Machine...',
          description: "",
          section: "News",},{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/giangson19", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/nguyengiangson", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/nguyengiang_son", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
