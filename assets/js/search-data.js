// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "post-encountering-massive-activations-in-gemma-3",
        
          title: "Encountering Massive Activations in Gemma 3",
        
        description: "Dimensions 1038, 443 and 2339 in Gemma 3 1B, 4B and 12B models.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/massive-activations-gemma-3/";
          
        },
      },{id: "post-into-the-sae-verse",
        
          title: "Into the SAE-verse",
        
        description: "Introducing Sparse Autoencoders for mechanistic interpretability.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/into-the-sae-verse/";
          
        },
      },{id: "post-assorted-notes-from-cecs1031",
        
          title: "Assorted Notes from CECS1031",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/cecs1031-assorted-notes/";
          
        },
      },{id: "post-flowing-with-the-charts",
        
          title: "Flowing with the charts",
        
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
