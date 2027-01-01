// app/data/projects.js
export const projects = [
  {
    title: "Migo Platform Website",
    description: "The official web portal for the Migo gig marketplace, serving as the central hub for user acquisition and app distribution.",
    tech: ["Web Development", "SEO", "Responsive Design"],
    link: "https://migogigs.com",
    image: "/migo-web.png"
  },
  {
    title: "AI Wafer Defect Detection",
    description: "An end-to-end Computer Vision pipeline that detects and classifies semiconductor manufacturing defects (WM-811K dataset) with 93% accuracy. Features a custom CNN architecture and 'Explainable AI' (Grad-CAM) to visualize failure patterns.",
    tech: ["Python", "TensorFlow", "Computer Vision", "Streamlit"],
    // Replace these with your actual links once deployed
    demoLink: "https://wafer-defect-demo.streamlit.app/", 
    repoLink: "https://github.com/dvadi/wafer-defect-demo",
    // You'll want to take a screenshot of your Grad-CAM result for this
    image: "/images/wafer-heatmap-demo.png" 
  },
  {
    title: "Migo - Gigs (iOS App)",
    description: "A mobile platform connecting users with local gig opportunities. Published iOS app developed using Swift and Firebase",
    tech: ["iOS", "Swift", "Xcode", "NoSQL", "App Store"],
    link: "https://apps.apple.com/app/migo-gigs/id6756591237",
    image: "/migo.png"
  },
  {
    title: "Streamlit Chatbot",
    description: "A chatbot, deployed on the cloud, using open-source models (Llama, GPT-OSS, Qwen) hosted by Groq to generate responses to user queries. Published in Streamlit using GitHub Codespaces, Python, and OpenAI API.",
    tech: ["Github Codespaces", "Streamlit", "Python", "Open-Source LLMs"],
    link: "https://dvadis-chatbot.streamlit.app/",
    image: "/GroqChatbot.png"
  },
  {
    title: "Transportation API Dashboard",
    description: "Automated pipeline that fetches data from Transportation.gov via Python and visualizes trends in Looker Studio.",
    tech: ["Python", "Looker Studio", "API Integration"],
    link: "https://lookerstudio.google.com/embed/reporting/9cf75f12-0d44-41f7-bd4d-dccdc1154ded/page/45nhF", 
    image: "/transportation.png"
  },
  {
    title: "Migo - Gigs (Android App)",
    description: "A mobile platform connecting users with local gig opportunities. Beta Android app developed using React Native framework, JSX, StyleSheet, and Firebase",
    tech: ["React Native", "JSX", "StyleSheet", "NoSQL"],
    link: "https://play.google.com/store/apps/details?id=com.dvadieras.migo",
    image: "/migo.png"
  },
  
];