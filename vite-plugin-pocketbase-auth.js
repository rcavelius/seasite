@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 200 15% 15%;
    
    --card: 200 20% 98%;
    --card-foreground: 200 15% 15%;
    
    --popover: 0 0% 100%;
    --popover-foreground: 200 15% 15%;
    
    --primary: 195 65% 45%;
    --primary-foreground: 0 0% 100%;
    
    --secondary: 35 25% 85%;
    --secondary-foreground: 200 15% 15%;
    
    --muted: 200 15% 95%;
    --muted-foreground: 200 10% 40%;
    
    --accent: 185 55% 35%;
    --accent-foreground: 0 0% 100%;
    
    --destructive: 0 72% 51%;
    --destructive-foreground: 0 0% 100%;
    
    --border: 200 15% 88%;
    --input: 200 15% 88%;
    --ring: 195 65% 45%;
    
    --radius: 0.75rem;
    
    --sidebar-background: 0 0% 98%;
    --sidebar-foreground: 240 5.3% 26.1%;
    --sidebar-primary: 240 5.9% 10%;
    --sidebar-primary-foreground: 0 0% 98%;
    --sidebar-accent: 240 4.8% 95.9%;
    --sidebar-accent-foreground: 240 5.9% 10%;
    --sidebar-border: 220 13% 91%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
  
  .dark {
    --background: 200 20% 8%;
    --foreground: 200 10% 95%;
    
    --card: 200 18% 12%;
    --card-foreground: 200 10% 95%;
    
    --popover: 200 20% 8%;
    --popover-foreground: 200 10% 95%;
    
    --primary: 195 65% 55%;
    --primary-foreground: 200 20% 8%;
    
    --secondary: 200 15% 18%;
    --secondary-foreground: 200 10% 95%;
    
    --muted: 200 15% 15%;
    --muted-foreground: 200 10% 65%;
    
    --accent: 185 55% 45%;
    --accent-foreground: 0 0% 100%;
    
    --destructive: 0 72% 51%;
    --destructive-foreground: 0 0% 100%;
    
    --border: 200 15% 20%;
    --input: 200 15% 20%;
    --ring: 195 65% 55%;
    
    --sidebar-background: 240 5.9% 10%;
    --sidebar-foreground: 240 4.8% 95.9%;
    --sidebar-primary: 224.3 76.3% 48%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 240 3.7% 15.9%;
    --sidebar-accent-foreground: 240 4.8% 95.9%;
    --sidebar-border: 240 3.7% 15.9%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
  
  * {
    border-color: hsl(var(--border));
  }
  
  html {
    scroll-behavior: smooth;
  }
  
  body {
    font-family: "DM Sans", sans-serif;
    background-color: hsl(var(--background));
    color: hsl(var(--foreground));
    overflow-x: clip;
    font-variant-numeric: tabular-nums;
  }
  
  h1, h2, h3, h4, h5, h6 {
    font-family: "Playfair Display", serif;
    text-wrap: balance;
    letter-spacing: -0.02em;
  }
  
  p {
    line-height: 1.625;
    max-width: 65ch;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}