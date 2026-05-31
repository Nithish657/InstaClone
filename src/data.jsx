export const stories = [
  { id: 1, name: "Your story", img: "https://i.pravatar.cc/150?img=11" },
  { id: 2, name: "rahul", img: "https://i.pravatar.cc/150?img=12" },
  { id: 3, name: "sneha", img: "https://i.pravatar.cc/150?img=13" },
  { id: 4, name: "travel", img: "https://i.pravatar.cc/150?img=14" },
  { id: 5, name: "gym", img: "https://i.pravatar.cc/150?img=15" },
  { id: 6, name: "coding", img: "https://i.pravatar.cc/150?img=16" },
];

export const posts = [
  {
    id: 1,
    user: "nithish_reddy",
    verified: true,
    location: "Hyderabad, India",
    avatar: "https://i.pravatar.cc/150?img=21",
    image: "https://images.pexels.com/photos/3075993/pexels-photo-3075993.jpeg",
    caption: "Building my Instagram clone using React 🔥",
    likes: 1250,
    comments: 84,
    time: "2 hours ago",
  },
  {
    id: 2,
    user: "travel_world",
    verified: false,
    location: "Goa Beach",
    avatar: "https://i.pravatar.cc/150?img=22",
    image: "https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg",
    caption: "Weekend travel vibes ✈️🌊",
    likes: 8920,
    comments: 241,
    time: "5 hours ago",
  },
  {
    id: 3,
    user: "style_daily",
    verified: true,
    location: "Mumbai",
    avatar: "https://i.pravatar.cc/150?img=23",
    image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg",
    caption: "Street style look of the day 😎",
    likes: 3400,
    comments: 120,
    time: "1 day ago",
  },
];

export const reels = [
  {
    id: 1,
    user: "travel_vibes",
    video: "https://videos.pexels.com/video-files/857195/857195-hd_720_1280_25fps.mp4",
    caption: "POV: You finally took the trip ✈️",
    likes: "12.5K",
    comments: "421",
    shares: "98",
  },
  {
    id: 2,
    user: "fitness_life",
    video: "https://videos.pexels.com/video-files/3195394/3195394-uhd_1440_2560_25fps.mp4",
    caption: "Morning workout motivation 💪",
    likes: "8.2K",
    comments: "199",
    shares: "45",
  },
  {
    id: 3,
    user: "nature_clicks",
    video: "https://videos.pexels.com/video-files/3121459/3121459-uhd_1440_2560_24fps.mp4",
    caption: "Nature always hits different 🌿",
    likes: "20K",
    comments: "870",
    shares: "210",
  },
];

export const searchData = [...posts, ...reels];