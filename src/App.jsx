
import { useState } from "react";
import {
  Home, Compass, Music, Bell, User, Settings, Plus, Search,
  Heart, MessageCircle, Eye, Users, Gamepad2, Palette, Camera,
  BookOpen, Film, Shirt, Utensils, PawPrint, Trophy, Laptop,
  GraduationCap, FlaskConical, Plane, Leaf, Laugh, Sparkles,
  Image, PenLine, X, ChevronRight, MoreHorizontal, ArrowLeft,
  UserPlus, AtSign, Bookmark, Send, Hash, Headphones, Menu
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
  { name: "Luna", username: "@lunaa", avatar: "🌙", mutuals: "12 mutual friends", followers: 1280, following: 342 },
  { name: "Alex", username: "@alexplays", avatar: "🪐", mutuals: "5 mutual friends", followers: 856, following: 219 },
  { name: "Mia", username: "@miacreates", avatar: "🦋", mutuals: "8 mutual friends", followers: 2340, following: 518 },
];

const posts = [
  {
    user: "Luna", username: "@lunaa", avatar: "🌙", time: "2 hours ago",
    text: "Little moments that make life feel magical. ✨",
    likes: 245, comments: 38, views: 1200, image: "🌷",
    imageClass: "flower-art",
  },
  {
    user: "Alex", username: "@alexplays", avatar: "🪐", time: "4 hours ago",
    text: "What's everyone's favorite game right now?",
    likes: 189, comments: 52, views: 980, image: "🎮",
    imageClass: "gaming-art",
  },
];

const videos = [
  {
    user: "Mia", username: "@miacreates", avatar: "🦋", time: "1 hour ago",
    text: "A little creative project I have been working on!",
    likes: 580, comments: 64, views: 4500, image: "🎨",
  },
  {
    user: "Alex", username: "@alexplays", avatar: "🪐", time: "3 hours ago",
    text: "This game genuinely scared me...",
    likes: 390, comments: 42, views: 2800, image: "👻",
  },
];

const communities = [
  {
    name: "Cozy Corner", icon: "☁️",
    banner: "community-cloud",
    bio: "A cozy little community to meet people and make friends.",
    tags: ["Social", "Friends", "Lifestyle"], members: 1240,
  },
  {
    name: "Pixel Players", icon: "🎮",
    banner: "community-pixel",
    bio: "For gamers, gaming friends, and everything in between.",
    tags: ["Gaming", "Community"], members: 860,
  },
  {
    name: "Creative Space", icon: "🎨",
    banner: "community-creative",
    bio: "Share your creations, ideas, and inspiration.",
    tags: ["Art", "Creativity"], members: 520,
  },
];

const musicSections = [
  { name: "Discover", icon: Compass },
  { name: "Taste Test", icon: Heart },
  { name: "My Library", icon: Music },
  { name: "Music Matches", icon: Users },
  { name: "Trending", icon: Sparkles },
];

const sampleSongs = [
  { title: "Midnight City", artist: "M83", genre: "Electronic", emoji: "🌃" },
  { title: "Sweater Weather", artist: "The Neighbourhood", genre: "Alternative", emoji: "🌧️" },
  { title: "505", artist: "Arctic Monkeys", genre: "Indie Rock", emoji: "🌙" },
  { title: "Ocean Eyes", artist: "Billie Eilish", genre: "Pop", emoji: "🌊" },
  { title: "The Night We Met", artist: "Lord Huron", genre: "Indie", emoji: "🌌" },
];

const musicMatches = [
  { name: "Luna", username: "@lunaa", avatar: "🌙", compatibility: 96, shared: "12 shared artists" },
  { name: "Mia", username: "@miacreates", avatar: "🦋", compatibility: 89, shared: "8 shared artists" },
  { name: "Alex", username: "@alexplays", avatar: "🪐", compatibility: 82, shared: "6 shared artists" },
];

const notificationFilters = [
  "All", "Likes", "Comments", "Replies", "Follows", "Mentions", "Communities", "Music",
];

const notificationData = [
  { id: 1, type: "Likes", user: "Luna", username: "@lunaa", avatar: "🌙", text: "liked your post.", time: "2 minutes ago", preview: "🌷", unread: true },
  { id: 2, type: "Comments", user: "Alex", username: "@alexplays", avatar: "🪐", text: 'commented on your post: "This is so cool!"', time: "15 minutes ago", preview: "🎮", unread: true },
  { id: 3, type: "Follows", user: "Mia", username: "@miacreates", avatar: "🦋", text: "started following you.", time: "30 minutes ago", unread: true },
  { id: 4, type: "Replies", user: "Luna", username: "@lunaa", avatar: "🌙", text: 'replied to your comment: "I agree!!"', time: "1 hour ago", preview: "💬", unread: false },
  { id: 5, type: "Mentions", user: "Alex", username: "@alexplays", avatar: "🪐", text: "mentioned you in a post.", time: "2 hours ago", preview: "✨", unread: true },
  { id: 6, type: "Communities", user: "Cozy Corner", username: "Community", avatar: "☁️", text: "posted an announcement in a community you're in.", time: "3 hours ago", preview: "📢", unread: false },
  { id: 7, type: "Music", user: "Mia", username: "@miacreates", avatar: "🦋", text: "has a 92% music compatibility match with you!", time: "4 hours ago", preview: "🎧", unread: true },
  { id: 8, type: "Likes", user: "Alex", username: "@alexplays", avatar: "🪐", text: "liked your video.", time: "5 hours ago", preview: "👻", unread: false },
  { id: 9, type: "Follows", user: "Luna", username: "@lunaa", avatar: "🌙", text: "started following you.", time: "Yesterday", unread: false },
  { id: 10, type: "Communities", user: "Pixel Players", username: "Community", avatar: "🎮", text: "has a new community event coming up.", time: "Yesterday", preview: "🎉", unread: false },
];

const sidebarCommunities = [
  { icon: "☁️", name: "Cozy Corner" },
  { icon: "🎮", name: "Pixel Players" },
  { icon: "🎨", name: "Creative Space" },
  { icon: "🌙", name: "Moonlight Club" },
];

function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [trendingTab, setTrendingTab] = useState("Posts");
  const [followed, setFollowed] = useState([]);
  const [dismissed, setDismissed] = useState([]);
  const [liked, setLiked] = useState([]);
  const [saved, setSaved] = useState([]);
  const [musicSection, setMusicSection] = useState("Discover");
  const [musicIndex, setMusicIndex] = useState(0);
  const [musicLiked, setMusicLiked] = useState([]);
  const [musicDisliked, setMusicDisliked] = useState([]);
  const [notificationFilter, setNotificationFilter] = useState("All");
  const [readNotifications, setReadNotifications] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleFollow = (name) => {
    setFollowed((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const toggleLike = (index) => {
    setLiked((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  const toggleSave = (index) => {
    setSaved((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  const currentTrending = trendingTab === "Posts" ? posts : videos;

  const voteSong = (likedSong) => {
    const song = sampleSongs[musicIndex];
    if (likedSong) {
      setMusicLiked((prev) =>
        prev.some((item) => item.title === song.title) ? prev : [...prev, song]
      );
      setMusicDisliked((prev) => prev.filter((item) => item.title !== song.title));
    } else {
      setMusicDisliked((prev) =>
        prev.some((item) => item.title === song.title) ? prev : [...prev, song]
      );
      setMusicLiked((prev) => prev.filter((item) => item.title !== song.title));
    }
    setMusicIndex((prev) => (prev + 1) % sampleSongs.length);
  };

  const filteredNotifications =
    notificationFilter === "All"
      ? notificationData
      : notificationData.filter((item) => item.type === notificationFilter);

  const markNotificationRead = (id) => {
    setReadNotifications((prev) =>
      prev.includes(id) ? prev : [...prev, id]
    );
  };

  const markAllNotificationsRead = () => {
    setReadNotifications(notificationData.map((item) => item.id));
  };

  const unreadCount = notificationData.filter(
    (item) => item.unread && !readNotifications.includes(item.id)
  ).length;

  const getNotificationIcon = (type) => {
    switch (type) {
      case "Likes": return <Heart size={15} />;
      case "Comments":
      case "Replies": return <MessageCircle size={15} />;
      case "Follows": return <UserPlus size={15} />;
      case "Mentions": return <AtSign size={15} />;
      case "Communities": return <Users size={15} />;
      case "Music": return <Music size={15} />;
      default: return <Bell size={15} />;
    }
  };

  const navItems = [
    { name: "Home", icon: Home },
    { name: "Explore", icon: Compass },
    { name: "Music", icon: Music },
    { name: "Notifications", icon: Bell },
    { name: "Profile", icon: User },
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${showMobileMenu ? "sidebar-open" : ""}`}>
        <button
          className="brand-mark"
          onClick={() => setActiveTab("Messages")}
          title="Open messages"
        >
          <span>v</span>
          <i>✦</i>
        </button>

        <div className="sidebar-label">YOUR SPACE</div>

        <button
          className="sidebar-home-button"
          onClick={() => setActiveTab("Messages")}
          title="Direct messages"
        >
          <MessageCircle size={20} />
        </button>

        <div className="sidebar-divider">
          <span />
        </div>

        <div className="sidebar-community-list">
          {sidebarCommunities.map((community, index) => (
            <button
              className={`server-icon ${index === 0 ? "active-server" : ""}`}
              key={community.name}
              title={community.name}
            >
              {community.icon}
            </button>
          ))}
        </div>

        <button className="add-server" title="Add a community">
          <Plus size={21} />
        </button>

        <div className="sidebar-bottom">
          <button className="sidebar-button" title="Settings">
            <Settings size={20} />
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-brand">
            <button
              className="mobile-menu-button"
              onClick={() => setShowMobileMenu((value) => !value)}
              aria-label="Toggle sidebar"
            >
              <Menu size={20} />
            </button>
            <span className="topbar-logo">vyra</span>
            <span className="brand-sparkle">✦</span>
          </div>

          <nav className="top-navigation">
            {navItems.map(({ name, icon: Icon }) => (
              <button
                key={name}
                className={`nav-tab ${
                  activeTab === name ||
                  (activeTab === "Categories" && name === "Explore")
                    ? "selected"
                    : ""
                }`}
                onClick={() => {
                  setActiveTab(name);
                  setShowMobileMenu(false);
                }}
              >
                <Icon size={17} />
                <span>{name}</span>
                {name === "Notifications" && unreadCount > 0 && (
                  <span className="nav-notification-dot" />
                )}
              </button>
            ))}
          </nav>

          <div className="topbar-right">
            <button
              className="icon-button top-search-button"
              onClick={() => setActiveTab("Explore")}
              title="Search Vyra"
            >
              <Search size={19} />
            </button>
            <button
              className="my-avatar"
              onClick={() => setActiveTab("Profile")}
              title="Your profile"
            >
              🌙
            </button>
          </div>
        </header>

        <div className="page-content">
          {activeTab === "Home" && (
            <div className="home-layout">
              <section className="feed">
                <div className="welcome">
                  <div className="welcome-copy">
                    <p className="eyebrow">A LITTLE SPACE TO BE YOU</p>
                    <h1>Your world, your people.</h1>
                    <p>Find your place, share your moments, and make connections.</p>
                    <button className="welcome-button" onClick={() => setActiveTab("Explore")}>
                      Explore Vyra <ChevronRight size={16} />
                    </button>
                  </div>
                  <div className="welcome-art" aria-hidden="true">
                    <span className="welcome-cloud">☁</span>
                    <span className="welcome-flower">✿</span>
                    <span className="welcome-star star-one">✧</span>
                    <span className="welcome-star star-two">✦</span>
                    <span className="welcome-moon">☾</span>
                  </div>
                </div>

                <div className="home-section-heading">
                  <div>
                    <p className="eyebrow">YOUR COMMUNITY</p>
                    <h2>What's happening?</h2>
                  </div>
                  <button className="text-button" onClick={() => setActiveTab("Explore")}>
                    Explore <ChevronRight size={15} />
                  </button>
                </div>

                <div className="create-post">
                  <div className="my-avatar">🌙</div>
                  <button className="post-input">Share something with your people...</button>
                  <button className="post-create-button">
                    <Plus size={17} />
                    <span>Post</span>
                  </button>
                </div>

                <div className="feed-heading">
                  <div>
                    <h2>Your feed</h2>
                    <p>A little bit of everything you follow.</p>
                  </div>
                  <button className="feed-sort">For you <ChevronRight size={14} /></button>
                </div>

                {posts.map((post, index) => (
                  <article className="post-card" key={index}>
                    <div className="post-header">
                      <div className="post-avatar">{post.avatar}</div>
                      <div className="post-user">
                        <strong>{post.user}</strong>
                        <span>{post.username} · {post.time}</span>
                      </div>
                      <button className="icon-button post-more" title="More options">
                        <MoreHorizontal size={21} />
                      </button>
                    </div>

                    <p className="post-text">{post.text}</p>
                    <div className={`post-image ${post.imageClass}`}>
                      <span>{post.image}</span>
                      <i>✧</i>
                    </div>

                    <div className="post-actions">
                      <button
                        className={liked.includes(index) ? "action-liked" : ""}
                        onClick={() => toggleLike(index)}
                      >
                        <Heart size={18} fill={liked.includes(index) ? "currentColor" : "none"} />
                        {post.likes + (liked.includes(index) ? 1 : 0)}
                      </button>
                      <button><MessageCircle size={18} />{post.comments}</button>
                      <button><Eye size={18} />{post.views.toLocaleString()}</button>
                      <button
                        className={`save-action ${saved.includes(index) ? "action-saved" : ""}`}
                        onClick={() => toggleSave(index)}
                        title="Save post"
                      >
                        <Bookmark size={18} fill={saved.includes(index) ? "currentColor" : "none"} />
                      </button>
                      <button title="Share"><Send size={17} /></button>
                    </div>
                  </article>
                ))}
              </section>

              <aside className="right-rail">
                <div className="discover-panel">
                  <div className="panel-heading">
                    <div>
                      <p className="eyebrow">NEW CONNECTIONS</p>
                      <h2>People to discover</h2>
                    </div>
                    <button className="round-arrow" title="See all people"><ChevronRight size={17} /></button>
                  </div>

                  {people
                    .filter((person) => !dismissed.includes(person.name))
                    .map((person) => (
                      <div className="person-card" key={person.name}>
                        <div className="person-avatar">{person.avatar}</div>
                        <div className="person-info">
                          <strong className="person-name">{person.name}</strong>
                          <span className="person-username">{person.username}</span>
                          <div className="person-social-stats">
                            <span><strong>{person.following.toLocaleString()}</strong>Following</span>
                            <span>
                              <strong>
                                {(person.followers + (followed.includes(person.name) ? 1 : 0)).toLocaleString()}
                              </strong>
                              Followers
                            </span>
                          </div>
                          <small className="person-mutuals">{person.mutuals}</small>
                        </div>
                        <div className="person-actions">
                          <button className="follow-button" onClick={() => toggleFollow(person.name)}>
                            {followed.includes(person.name) ? "Following" : "Follow"}
                          </button>
                          <button
                            className="dismiss-button"
                            onClick={() => setDismissed((prev) => [...prev, person.name])}
                            title="Dismiss suggestion"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      </div>
                    ))}

                  <div className="panel-promo">
                    <div className="promo-icon"><Sparkles size={19} /></div>
                    <h3>Your people are out there.</h3>
                    <p>Find communities and people who share the things you love.</p>
                    <button onClick={() => setActiveTab("Explore")}>
                      Discover more <ChevronRight size={15} />
                    </button>
                  </div>
                </div>

                <div className="rail-note">
                  <span>✿</span>
                  <div>
                    <strong>A little reminder</strong>
                    <p>You belong here. Make yourself at home.</p>
                  </div>
                </div>
              </aside>
            </div>
          )}

          {activeTab === "Explore" && (
            <section className="explore-page">
              <div className="page-hero explore-hero">
                <div>
                  <p className="eyebrow">A WORLD OF POSSIBILITIES</p>
                  <h1>Explore Vyra</h1>
                  <p>Find communities, posts, and people you'll love.</p>
                </div>
                <div className="page-hero-decoration">✿</div>
              </div>

              <div className="explore-search">
                <Search size={19} />
                <input
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="Search people, communities, and more..."
                />
              </div>

              <section className="explore-section">
                <div className="section-heading">
                  <div><h2>Explore categories</h2><p>Find your corner of Vyra.</p></div>
                  <button className="see-all-categories" onClick={() => setActiveTab("Categories")}>
                    See all <ChevronRight size={15} />
                  </button>
                </div>
                <div className="category-row">
                  {categories.slice(0, 6).map((category) => {
                    const Icon = category.icon;
                    return (
                      <button className="category-card" key={category.name}>
                        <span className="category-icon"><Icon size={19} /></span>
                        <span>{category.name}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="explore-section">
                <div className="section-heading">
                  <div><h2>Trending on Vyra</h2><p>The posts and videos people are enjoying.</p></div>
                  <div className="trending-tabs">
                    <button className={trendingTab === "Posts" ? "active" : ""} onClick={() => setTrendingTab("Posts")}>Posts</button>
                    <button className={trendingTab === "Videos" ? "active" : ""} onClick={() => setTrendingTab("Videos")}>Videos</button>
                  </div>
                </div>
                <div className="trending-grid">
                  {currentTrending.map((item, index) => (
                    <article className="trending-card" key={index}>
                      <div className="trending-image">
                        <span>{item.image}</span>
                        <span className="trending-label">✦ TRENDING</span>
                      </div>
                      <div className="trending-content">
                        <div className="post-header">
                          <div className="post-avatar">{item.avatar}</div>
                          <div className="post-user"><strong>{item.user}</strong><span>{item.username}</span></div>
                        </div>
                        <p>{item.text}</p>
                        <div className="trending-stats">
                          <span><Eye size={14} />{item.views.toLocaleString()}</span>
                          <span><Heart size={14} />{item.likes}</span>
                          <span><MessageCircle size={14} />{item.comments}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="explore-section">
                <div className="section-heading">
                  <div><h2>Communities you might love</h2><p>Find your people and join the conversation.</p></div>
                  <button className="text-button">See all <ChevronRight size={15} /></button>
                </div>
                <div className="community-grid">
                  {communities.map((community) => (
                    <article className="community-card" key={community.name}>
                      <div className={`community-banner ${community.banner}`}>
                        <span>✧</span><span>✿</span><span>☁</span>
                      </div>
                      <div className="community-details">
                        <div className="community-icon">{community.icon}</div>
                        <h3>{community.name}</h3>
                        <p>{community.bio}</p>
                        <div className="community-tags">
                          {community.tags.map((tag) => <span key={tag}>#{tag}</span>)}
                        </div>
                        <div className="community-footer">
                          <span><Users size={14} />{community.members.toLocaleString()} members</span>
                          <button>Explore <ChevronRight size={13} /></button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </section>
          )}

          {activeTab === "Categories" && (
            <section className="categories-page">
              <button className="categories-back-button" onClick={() => setActiveTab("Explore")}>
                <ArrowLeft size={17} /> Back to Explore
              </button>
              <div className="page-hero categories-hero">
                <div>
                  <p className="eyebrow">FIND YOUR COMMUNITY</p>
                  <h1>Explore Categories</h1>
                  <p>Discover communities and content based on your interests.</p>
                </div>
                <div className="page-hero-decoration">✧</div>
              </div>
              <div className="category-grid">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button className="category-card" key={category.name}>
                      <span className="category-icon"><Icon size={22} /></span>
                      <span>{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {activeTab === "Music" && (
            <section className="music-page">
              <div className="page-hero music-header">
                <div>
                  <p className="eyebrow">YOUR SOUND. YOUR PEOPLE.</p>
                  <h1>Music</h1>
                  <p>Discover music, find your sound, and meet people who get it.</p>
                </div>
                <div className="music-header-icon">🎧</div>
              </div>

              <div className="music-navigation">
                {musicSections.map(({ name, icon: Icon }) => (
                  <button
                    key={name}
                    className={musicSection === name ? "music-nav-active" : ""}
                    onClick={() => setMusicSection(name)}
                  >
                    <Icon size={17} /><span>{name}</span>
                  </button>
                ))}
              </div>

              {musicSection === "Discover" && (
                <>
                  <div className="music-hero">
                    <div>
                      <span className="music-tag">GET TO KNOW YOUR SOUND</span>
                      <h2>Find your sound.</h2>
                      <p>Take the music taste test and let Vyra learn what you love listening to.</p>
                      <button onClick={() => setMusicSection("Taste Test")}>Start taste test <ChevronRight size={16} /></button>
                    </div>
                    <div className="music-hero-art">♫</div>
                  </div>
                  <div className="music-stats">
                    <div><Heart size={19} /><strong>{musicLiked.length}</strong><span>Liked songs</span></div>
                    <div><Music size={19} /><strong>{musicDisliked.length}</strong><span>Disliked songs</span></div>
                    <div><Users size={19} /><strong>{musicMatches.length}</strong><span>Music matches</span></div>
                  </div>
                  <div className="music-section-heading"><h2>Start discovering</h2><p>Explore what Vyra Music has to offer.</p></div>
                  <div className="music-feature-grid">
                    <button onClick={() => setMusicSection("Taste Test")}><span>💗</span><strong>Music Taste Test</strong><small>Find out what you love.</small></button>
                    <button onClick={() => setMusicSection("Music Matches")}><span>👥</span><strong>Find Music People</strong><small>Meet people with similar taste.</small></button>
                    <button onClick={() => setMusicSection("My Library")}><span>🎵</span><strong>Your Music Library</strong><small>Keep track of your favorites.</small></button>
                    <button onClick={() => setMusicSection("Trending")}><span>✧</span><strong>Trending Music</strong><small>See what's popular.</small></button>
                  </div>
                </>
              )}

              {musicSection === "Taste Test" && (
                <div className="taste-test-page">
                  <div className="music-section-heading"><h2>Discover your music taste</h2><p>Listen, decide, and let Vyra learn your preferences.</p></div>
                  <div className="taste-progress"><div style={{ width: `${((musicIndex + 1) / sampleSongs.length) * 100}%` }} /></div>
                  <p className="taste-counter">SONG {musicIndex + 1} OF {sampleSongs.length}</p>
                  <div className="taste-song-card">
                    <div className="taste-song-art">{sampleSongs[musicIndex].emoji}</div>
                    <div className="taste-song-info">
                      <span>{sampleSongs[musicIndex].genre}</span>
                      <h2>{sampleSongs[musicIndex].title}</h2>
                      <p>{sampleSongs[musicIndex].artist}</p>
                    </div>
                    <div className="taste-preview-placeholder"><Headphones size={17} /><span>Song previews coming next!</span></div>
                  </div>
                  <div className="taste-voting">
                    <button className="taste-dislike" onClick={() => voteSong(false)}><X size={22} /><span>Not for me</span></button>
                    <button className="taste-like" onClick={() => voteSong(true)}><Heart size={22} /><span>I like it</span></button>
                  </div>
                  <p className="taste-hint">Your choices help Vyra understand your music taste.</p>
                  <button className="music-reset-button" onClick={() => setMusicIndex(0)}>Restart test</button>
                </div>
              )}

              {musicSection === "My Library" && (
                <div className="music-library">
                  <div className="music-section-heading"><h2>Your music library</h2><p>All the songs you've voted on.</p></div>
                  <div className="library-columns">
                    <div className="library-panel">
                      <h3>💗 Liked songs ({musicLiked.length})</h3>
                      {musicLiked.length === 0 ? <p>You haven't liked any songs yet.</p> : musicLiked.map((song) => (
                        <div className="library-song" key={song.title}><span>{song.emoji}</span><div><strong>{song.title}</strong><small>{song.artist}</small></div></div>
                      ))}
                    </div>
                    <div className="library-panel">
                      <h3>👎 Disliked songs ({musicDisliked.length})</h3>
                      {musicDisliked.length === 0 ? <p>You haven't disliked any songs yet.</p> : musicDisliked.map((song) => (
                        <div className="library-song" key={song.title}><span>{song.emoji}</span><div><strong>{song.title}</strong><small>{song.artist}</small></div></div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {musicSection === "Music Matches" && (
                <div className="music-matches-page">
                  <div className="music-section-heading"><h2>People who get your music taste</h2><p>Discover people with similar listening preferences.</p></div>
                  <div className="music-match-grid">
                    {musicMatches.map((person) => (
                      <div className="music-match-card" key={person.username}>
                        <div className="music-match-avatar">{person.avatar}</div>
                        <h3>{person.name}</h3><span>{person.username}</span>
                        <div className="compatibility"><strong>{person.compatibility}%</strong><small>Music compatibility</small></div>
                        <p>{person.shared}</p><button>View profile</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {musicSection === "Trending" && (
                <div className="music-trending-page">
                  <div className="music-section-heading"><h2>Trending music</h2><p>Discover songs people are enjoying.</p></div>
                  <div className="music-trending-list">
                    {sampleSongs.map((song, index) => (
                      <div className="music-trending-song" key={song.title}>
                        <span className="music-trending-number">{index + 1}</span>
                        <span className="music-trending-emoji">{song.emoji}</span>
                        <div><strong>{song.title}</strong><small>{song.artist}</small></div>
                        <span className="music-genre">{song.genre}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {activeTab === "Notifications" && (
            <section className="notifications-page">
              <div className="notifications-header">
                <div>
                  <p className="eyebrow">YOUR ACTIVITY</p>
                  <h1>Notifications</h1>
                  <p>All the little things happening around your Vyra world.</p>
                </div>
                {unreadCount > 0 && (
                  <button className="notification-mark-read" onClick={markAllNotificationsRead}>
                    Mark all as read
                  </button>
                )}
              </div>

              <div className="notification-filter-bar">
                {notificationFilters.map((filter) => (
                  <button
                    key={filter}
                    className={`notification-filter ${notificationFilter === filter ? "active" : ""}`}
                    onClick={() => setNotificationFilter(filter)}
                  >
                    {filter}
                    {filter === "All" && unreadCount > 0 && (
                      <span className="notification-filter-count">{unreadCount}</span>
                    )}
                  </button>
                ))}
              </div>

              <div className="notification-list">
                {filteredNotifications.length > 0 ? filteredNotifications.map((notification) => {
                  const isRead = readNotifications.includes(notification.id) || !notification.unread;
                  return (
                    <button
                      className={`notification-card ${!isRead ? "unread" : ""}`}
                      key={notification.id}
                      onClick={() => markNotificationRead(notification.id)}
                    >
                      <div className="notification-avatar-wrap">
                        <div className="notification-avatar">{notification.avatar}</div>
                        <div className={`notification-type-icon ${notification.type.toLowerCase()}`}>
                          {getNotificationIcon(notification.type)}
                        </div>
                      </div>
                      <div className="notification-content">
                        <div className="notification-line">
                          <strong>{notification.user}</strong>
                          <span>{notification.username}</span>
                        </div>
                        <p>{notification.text}</p>
                        <span className="notification-time">{notification.time}</span>
                      </div>
                      {notification.preview && <div className="notification-preview">{notification.preview}</div>}
                      {!isRead && <span className="notification-unread-dot" />}
                    </button>
                  );
                }) : (
                  <div className="notification-empty">
                    <div className="notification-empty-icon"><Bell size={28} /></div>
                    <h2>No {notificationFilter.toLowerCase()} yet</h2>
                    <p>When you get new {notificationFilter.toLowerCase()} notifications, they'll show up here.</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {activeTab === "Profile" && (
            <section className="profile-page">
              <div className="profile-cover">
                <span>✧</span><span>✿</span><span>☁</span><span>✦</span>
              </div>
              <div className="profile-card">
                <div className="profile-avatar">🌙</div>
                <div className="profile-details">
                  <p className="eyebrow">YOUR LITTLE CORNER</p>
                  <h1>Your profile</h1>
                  <p>@yourusername</p>
                  <p className="profile-bio">A little space to share who you are. ✨</p>
                  <div className="profile-stats">
                    <span><strong>0</strong> Posts</span>
                    <span><strong>0</strong> Followers</span>
                    <span><strong>0</strong> Following</span>
                  </div>
                </div>
                <button className="profile-edit-button">Edit profile</button>
              </div>
              <div className="profile-posts-empty">
                <div>✿</div><h2>Your story starts here.</h2><p>Your posts will appear here when you share something.</p>
              </div>
            </section>
          )}

          {activeTab === "Messages" && (
            <section className="messages-page">
              <div className="messages-heading">
                <p className="eyebrow">YOUR CONNECTIONS</p>
                <h1>Messages</h1>
                <p>Your DMs and group chats will live here.</p>
              </div>
              <div className="messages-empty">
                <div className="messages-empty-art"><MessageCircle size={34} /></div>
                <h2>Your conversations start here.</h2>
                <p>When you connect with people, your chats will show up here.</p>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
