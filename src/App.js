import React, { useState } from "react";
import "./App.css";
import { stories, posts, reels, searchData } from "./data";
import {
  Home,
  Search,
  Film,
  User,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  PlusSquare,
} from "lucide-react";

function App() {
  const [page, setPage] = useState("home");
  const [likedPosts, setLikedPosts] = useState({});
  const [savedPosts, setSavedPosts] = useState({});
  const [search, setSearch] = useState("");

  const toggleLike = (id) => {
    setLikedPosts({ ...likedPosts, [id]: !likedPosts[id] });
  };

  const toggleSave = (id) => {
    setSavedPosts({ ...savedPosts, [id]: !savedPosts[id] });
  };

  const filteredResults = searchData.filter((item) =>
    item.user.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="topbar">
        <h2>Instagram</h2>
        <div className="top-icons">
          <PlusSquare size={24} />
          <Heart size={24} />
          <Send size={24} />
        </div>
      </header>

      {page === "home" && (
        <main className="content">
          <div className="stories">
            {stories.map((story) => (
              <div className="story" key={story.id}>
                <div className="story-ring">
                  <img src={story.img} alt={story.name} />
                </div>
                <p>{story.name}</p>
              </div>
            ))}
          </div>

          {posts.map((post) => (
            <div className="post" key={post.id}>
              <div className="post-head">
                <img src={post.avatar} alt={post.user} />
                <div>
                  <b>
                    {post.user} {post.verified && <span className="verified">✔</span>}
                  </b>
                  <p>{post.location}</p>
                </div>
                <MoreHorizontal className="more" size={22} />
              </div>

              <img
                className="post-img"
                src={post.image}
                alt="post"
                onDoubleClick={() => toggleLike(post.id)}
              />

              <div className="actions">
                <div>
                  <button onClick={() => toggleLike(post.id)}>
                    <Heart
                      size={27}
                      fill={likedPosts[post.id] ? "red" : "none"}
                      color={likedPosts[post.id] ? "red" : "black"}
                    />
                  </button>
                  <button>
                    <MessageCircle size={27} />
                  </button>
                  <button>
                    <Send size={27} />
                  </button>
                </div>

                <button onClick={() => toggleSave(post.id)}>
                  <Bookmark
                    size={27}
                    fill={savedPosts[post.id] ? "black" : "none"}
                  />
                </button>
              </div>

              <p className="likes">
                {(likedPosts[post.id] ? post.likes + 1 : post.likes).toLocaleString()} likes
              </p>

              <p className="caption">
                <b>{post.user}</b> {post.caption}
              </p>

              <p className="comments">View all {post.comments} comments</p>
              <p className="time">{post.time}</p>
            </div>
          ))}
        </main>
      )}

      {page === "search" && (
        <main className="content">
          <input
            className="search-box"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="grid">
            {filteredResults.map((item) => (
              <div className="grid-item" key={item.id + item.user}>
                {item.image ? (
                  <img src={item.image} alt={item.user} />
                ) : (
                  <video src={item.video} muted />
                )}
              </div>
            ))}
          </div>
        </main>
      )}

      {page === "reels" && (
        <main className="reels-page">
          {reels.map((reel) => (
            <div className="reel" key={reel.id}>
              <video src={reel.video} controls loop playsInline />
              <div className="reel-title">Reels</div>

              <div className="reel-info">
                <h3>@{reel.user}</h3>
                <p>{reel.caption}</p>
                <small>♫ Original audio</small>
              </div>

              <div className="reel-actions">
                <Heart size={30} />
                <small>{reel.likes}</small>
                <MessageCircle size={30} />
                <small>{reel.comments}</small>
                <Send size={30} />
                <small>{reel.shares}</small>
                <Bookmark size={28} />
              </div>
            </div>
          ))}
        </main>
      )}

      {page === "profile" && (
        <main className="content">
          <div className="profile-top">
            <h3>nithish_reddy</h3>
          </div>

          <div className="profile">
            <img src="https://i.pravatar.cc/150?img=30" alt="profile" />
            <div className="stats">
              <div><b>12</b><p>Posts</p></div>
              <div><b>1.2K</b><p>Followers</p></div>
              <div><b>320</b><p>Following</p></div>
            </div>
          </div>

          <div className="bio">
            <b>Nithish Reddy</b>
            <p>Frontend Developer | React Student</p>
            <p>Building Instagram Clone 🚀</p>
          </div>

          <button className="edit-btn">Edit Profile</button>

          <div className="grid">
            {posts.map((post) => (
              <div className="grid-item" key={post.id}>
                <img src={post.image} alt="profile post" />
              </div>
            ))}
          </div>
        </main>
      )}

      <nav className="bottom-nav">
        <button onClick={() => setPage("home")}><Home /></button>
        <button onClick={() => setPage("search")}><Search /></button>
        <button onClick={() => setPage("reels")}><Film /></button>
        <button onClick={() => setPage("profile")}><User /></button>
      </nav>
    </div>
  );
}

export default App;