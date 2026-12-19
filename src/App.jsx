import { useState } from "react";
import {
  Home,
  Compass,
  Music,
  Bell,
  User,
  Settings,
  Plus,
  Search,
  Heart,
  MessageCircle,
  Eye,
  Users,
  Gamepad2,
  Palette,
  Camera,
  BookOpen,
  Film,
  Shirt,
  Utensils,
  PawPrint,
  Trophy,
  Laptop,
  GraduationCap,
  FlaskConical,
  Plane,
  Leaf,
  Laugh,
  Sparkles,
  Image,
  PenLine,
  X,
  ChevronRight,
  MoreHorizontal,
  ArrowLeft,
} from "lucide-react";

import "./App.css";

const categories = [
  { name: "Communities", icon: Users },
  { name: "Gaming", icon: Gamepad2 },
  { name: "Music", icon: Music },
  { name: "Art & Creativity", icon: Palette },
  { name: "Lifestyle", icon: Sparkles },
  { name: "Entertainment", icon: Film },
  { name: "Photography", icon: Camera },
  { name: "Writing", icon: PenLine },
  { name: "Reading", icon: BookOpen },
  { name: "Movies & TV", icon: Film },
  { name: "Anime & Manga", icon: Image },
  { name: "Fashion", icon: Shirt },
  { name: "Food", icon: Utensils },
  { name: "Animals", icon: PawPrint },
  { name: "Sports", icon: Trophy },
  { name: "Technology", icon: Laptop },
  { name: "Education", icon: GraduationCap },
  { name: "Science", icon: FlaskConical },
  { name: "Travel", icon: Plane },
  { name: "Nature", icon: Leaf },
  { name: "DIY & Crafts", icon: Palette },
  { name: "Humor", icon: Laugh },
  { name: "Fandoms", icon: Heart },
];

const people = [
  {
    name: "Luna",
    username: "@lunaa",
    avatar: "🌙",
    mutuals: "12 mutual friends",
    followers: 1280,
    following: 342,
  },
  {
    name: "Alex",
    username: "@alexplays",
    avatar: "🪐",
    mutuals: "5 mutual friends",
    followers: 856,
    following: 219,
  },
  {
    name: "Mia",
    username: "@miacreates",
    avatar: "🦋",
    mutuals: "8 mutual friends",
    followers: 2340,
    following: 518,
  },
];

const posts = [
  {
    user: "Luna",
    username: "@lunaa",
    avatar: "🌙",
    time: "2 hours ago",
    text: "Little moments that make life feel magical. ✨",
    likes: 245,
    comments: 38,
    views: 1200,
    image: "🌷",
  },
  {
    user: "Alex",
    username: "@alexplays",
    avatar: "🪐",
    time: "4 hours ago",
    text: "What's everyone's favorite game right now?",
    likes: 189,
    comments: 52,
    views: 980,
    image: "🎮",
  },
];

const videos = [
  {
    user: "Mia",
    username: "@miacreates",
    avatar: "🦋",
    time: "1 hour ago",
    text: "A little creative project I have been working on!",
    likes: 580,
    comments: 64,
    views: 4500,
    image: "🎨",
  },
  {
    user: "Alex",
    username: "@alexplays",
    avatar: "🪐",
    time: "3 hours ago",
    text: "This game genuinely scared me...",
    likes: 390,
    comments: 42,
    views: 2800,
    image: "👻",
  },
];

const communities = [
  {
    name: "Cozy Corner",
    icon: "☁️",
    banner: "linear-gradient(120deg, #b8c9ff, #d8c1ff)",
    bio: "A cozy little community to meet people and make friends.",
    tags: ["Social", "Friends", "Lifestyle"],
    members: 1240,
  },
  {
    name: "Pixel Players",
    icon: "🎮",
    banner: "linear-gradient(120deg, #a5a4ff, #d3aaff)",
    bio: "For gamers, gaming friends, and everything in between.",
    tags: ["Gaming", "Community"],
    members: 860,
  },
  {
    name: "Creative Space",
    icon: "🎨",
    banner: "linear-gradient(120deg, #d4b4ff, #f2c6e8)",
    bio: "Share your creations, ideas, and inspiration.",
    tags: ["Art", "Creativity"],
    members: 520,
  },
];

function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [trendingTab, setTrendingTab] = useState("Posts");
  const [followed, setFollowed] = useState([]);
  const [dismissed, setDismissed] = useState([]);
  const [liked, setLiked] = useState([]);

  const toggleFollow = (name) => {
    setFollowed((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  const toggleLike = (index) => {
    setLiked((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  const currentTrending =
    trendingTab === "Posts" ? posts : videos;

  return (
    <div className="app">
      <aside className="sidebar">
        <button
          className="logo"
          onClick={() => setActiveTab("Messages")}
          title="Messages"
        >
          v
        </button>

        <div className="sidebar-divider" />

        <button className="server-icon active-server">☁️</button>
        <button className="server-icon">🎮</button>
        <button className="server-icon">🎨</button>
        <button className="server-icon">🌙</button>

        <button className="add-server">
          <Plus size={22} />
        </button>

        <div className="sidebar-bottom">
          <button className="sidebar-button">
            <Settings size={21} />
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <nav className="top-navigation">
            {[
              { name: "Home", icon: Home },
              { name: "Explore", icon: Compass },
              { name: "Music", icon: Music },
              { name: "Notifications", icon: Bell },
              { name: "Profile", icon: User },
            ].map(({ name, icon: Icon }) => (
              <button
                key={name}
                className={`nav-tab ${
                  activeTab === name ||
                  (activeTab === "Categories" && name === "Explore")
                    ? "selected"
                    : ""
                }`}
                onClick={() => setActiveTab(name)}
              >
                <Icon size={18} />
                <span>{name}</span>
              </button>
            ))}
          </nav>

          <div className="topbar-right">
            <button className="icon-button">
              <Search size={20} />
            </button>
            <div className="my-avatar">🌙</div>
          </div>
        </header>

        <div className="page-content">

          {/* HOME PAGE */}

          {activeTab === "Home" && (
            <div className="home-layout">
              <section className="feed">
                <div className="welcome">
                  <div>
                    <p className="eyebrow">WELCOME BACK</p>
                    <h1>Your little corner of Vyra ✨</h1>
                    <p>See what's happening in your world.</p>
                  </div>
                  <div className="welcome-decoration">☁️</div>
                </div>

                <div className="create-post">
                  <div className="my-avatar">🌙</div>
                  <button className="post-input">
                    What's happening?
                  </button>
                  <button className="post-create-button">
                    <Plus size={18} />
                    Post
                  </button>
                </div>

                <div className="feed-heading">
                  <h2>Your feed</h2>
                  <button className="text-button">For you</button>
                </div>

                {posts.map((post, index) => (
                  <article className="post-card" key={index}>
                    <div className="post-header">
                      <div className="post-avatar">
                        {post.avatar}
                      </div>

                      <div className="post-user">
                        <strong>{post.user}</strong>
                        <span>
                          {post.username} · {post.time}
                        </span>
                      </div>

                      <button className="icon-button">
                        <MoreHorizontal size={21} />
                      </button>
                    </div>

                    <p className="post-text">{post.text}</p>

                    <div className="post-image">
                      {post.image}
                    </div>

                    <div className="post-actions">
                      <button onClick={() => toggleLike(index)}>
                        <Heart
                          size={19}
                          fill={
                            liked.includes(index)
                              ? "currentColor"
                              : "none"
                          }
                        />
                        {post.likes +
                          (liked.includes(index) ? 1 : 0)}
                      </button>

                      <button>
                        <MessageCircle size={19} />
                        {post.comments}
                      </button>

                      <button>
                        <Eye size={19} />
                        {post.views.toLocaleString()}
                      </button>
                    </div>
                  </article>
                ))}
              </section>

              {/* PEOPLE TO DISCOVER */}

              <aside className="discover-panel">
                <div className="panel-heading">
                  <h2>People to discover</h2>
                  <button className="text-button">See all</button>
                </div>

                {people
                  .filter(
                    (person) => !dismissed.includes(person.name)
                  )
                  .map((person) => (
                    <div className="person-card" key={person.name}>
                      <div className="person-avatar">
                        {person.avatar}
                      </div>

                      <div className="person-info">
                        <strong className="person-name">
                          {person.name}
                        </strong>

                        <span className="person-username">
                          {person.username}
                        </span>

                        <div className="person-social-stats">
                          <span>
                            <strong>
                              {person.following.toLocaleString()}
                            </strong>
                            Following
                          </span>

                          <span>
                            <strong>
                              {(
                                person.followers +
                                (followed.includes(person.name) ? 1 : 0)
                              ).toLocaleString()}
                            </strong>
                            Followers
                          </span>
                        </div>

                        <small className="person-mutuals">
                          {person.mutuals}
                        </small>
                      </div>

                      <div className="person-actions">
                        <button
                          className="follow-button"
                          onClick={() => toggleFollow(person.name)}
                        >
                          {followed.includes(person.name)
                            ? "Following"
                            : "Follow"}
                        </button>

                        <button
                          className="dismiss-button"
                          onClick={() =>
                            setDismissed((prev) => [
                              ...prev,
                              person.name,
                            ])
                          }
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  ))}

                <div className="panel-promo">
                  <Sparkles size={22} />
                  <h3>Find your people.</h3>
                  <p>
                    Discover communities and people who share
                    your interests.
                  </p>
                  <button onClick={() => setActiveTab("Explore")}>
                    Explore Vyra <ChevronRight size={16} />
                  </button>
                </div>
              </aside>
            </div>
          )}

          {/* EXPLORE PAGE */}

          {activeTab === "Explore" && (
            <section className="explore-page">
              <div className="page-title">
                <div>
                  <p className="eyebrow">
                    DISCOVER SOMETHING NEW
                  </p>
                  <h1>Explore Vyra</h1>
                  <p>
                    Find communities, posts, and people you'll love.
                  </p>
                </div>
              </div>

              <div className="explore-search">
                <Search size={20} />
                <input placeholder="Search Vyra..." />
              </div>

              {/* EXPLORE CATEGORIES */}

              <section className="explore-section">
                <div className="section-heading">
                  <h2>Explore categories</h2>

                  <button
                    className="see-all-categories"
                    onClick={() => setActiveTab("Categories")}
                  >
                    See all →
                  </button>
                </div>

                <div className="category-row">
                  {categories.slice(0, 6).map((category) => {
                    const Icon = category.icon;

                    return (
                      <button
                        className="category-card"
                        key={category.name}
                      >
                        <Icon size={23} />
                        <span>{category.name}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* TRENDING */}

              <section className="explore-section">
                <div className="section-heading">
                  <div>
                    <h2>Trending</h2>
                    <p>See what everyone is enjoying.</p>
                  </div>

                  <div className="trending-tabs">
                    <button
                      className={
                        trendingTab === "Posts" ? "active" : ""
                      }
                      onClick={() => setTrendingTab("Posts")}
                    >
                      Posts
                    </button>

                    <button
                      className={
                        trendingTab === "Videos" ? "active" : ""
                      }
                      onClick={() => setTrendingTab("Videos")}
                    >
                      Videos
                    </button>
                  </div>
                </div>

                <div className="trending-grid">
                  {currentTrending.map((item, index) => (
                    <article
                      className="trending-card"
                      key={index}
                    >
                      <div className="trending-image">
                        {item.image}
                        <span className="trending-label">
                          Trending
                        </span>
                      </div>

                      <div className="trending-content">
                        <div className="post-header">
                          <div className="post-avatar">
                            {item.avatar}
                          </div>

                          <div className="post-user">
                            <strong>{item.user}</strong>
                            <span>{item.username}</span>
                          </div>
                        </div>

                        <p>{item.text}</p>

                        <div className="trending-stats">
                          <span>
                            <Eye size={15} />
                            {item.views.toLocaleString()}
                          </span>

                          <span>
                            <Heart size={15} />
                            {item.likes}
                          </span>

                          <span>
                            <MessageCircle size={15} />
                            {item.comments}
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* POPULAR COMMUNITIES */}

              <section className="explore-section">
                <div className="section-heading">
                  <div>
                    <h2>Popular communities</h2>
                    <p>
                      Find your next favorite community.
                    </p>
                  </div>

                  <button className="text-button">
                    See all →
                  </button>
                </div>

                <div className="community-grid">
                  {communities.map((community) => (
                    <article
                      className="community-card"
                      key={community.name}
                    >
                      <div
                        className="community-banner"
                        style={{
                          background: community.banner,
                        }}
                      />

                      <div className="community-details">
                        <div className="community-icon">
                          {community.icon}
                        </div>

                        <h3>{community.name}</h3>
                        <p>{community.bio}</p>

                        <div className="community-tags">
                          {community.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>

                        <div className="community-footer">
                          <span>
                            <Users size={15} />
                            {community.members.toLocaleString()} members
                          </span>

                          <button>View community</button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </section>
          )}

          {/* SEPARATE CATEGORIES PAGE */}

          {activeTab === "Categories" && (
            <section className="explore-page categories-page">

              <div className="categories-page-header">
                <button
                  className="categories-back-button"
                  onClick={() => setActiveTab("Explore")}
                >
                  <ArrowLeft size={18} />
                  Back to Explore
                </button>

                <p className="eyebrow">
                  FIND YOUR COMMUNITY
                </p>

                <h1>Explore Categories</h1>

                <p>
                  Discover communities and content based on
                  your interests.
                </p>
              </div>

              <div className="category-grid">
                {categories.map((category) => {
                  const Icon = category.icon;

                  return (
                    <button
                      className="category-card"
                      key={category.name}
                    >
                      <Icon size={25} />
                      <span>{category.name}</span>
                    </button>
                  );
                })}
              </div>

            </section>
          )}

          {/* MUSIC */}

          {activeTab === "Music" && (
            <div className="placeholder-page">
              <Music size={42} />
              <h1>Music</h1>
              <p>Your music space is coming soon.</p>
            </div>
          )}

          {/* NOTIFICATIONS */}

          {activeTab === "Notifications" && (
            <div className="placeholder-page">
              <Bell size={42} />
              <h1>Notifications</h1>
              <p>You're all caught up!</p>
            </div>
          )}

          {/* PROFILE */}

          {activeTab === "Profile" && (
            <div className="placeholder-page">
              <User size={42} />
              <h1>Your profile</h1>
              <p>Your Vyra profile will live here.</p>
            </div>
          )}

          {/* MESSAGES */}

          {activeTab === "Messages" && (
            <div className="placeholder-page">
              <MessageCircle size={42} />
              <h1>Messages</h1>
              <p>Your DMs and group chats will live here.</p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;