import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Home, Compass, Music, Bell, User, Settings, Plus, Search,
  Heart, MessageCircle, Eye, Users, Gamepad2, Palette, Camera,
  BookOpen, Film, Shirt, Utensils, PawPrint, Trophy, Laptop,
  GraduationCap, FlaskConical, Plane, Leaf, Laugh, Sparkles,
  Image, PenLine, X, ChevronRight, ArrowLeft, UserPlus, AtSign,
  Bookmark, Send, Headphones, Menu, Sun, Moon, Library, Hash,
  Link, ImagePlus, TrendingUp, PanelLeft, PanelLeftClose, Volume2,
  Mic, Smile, Pin, ChevronDown, MoreHorizontal
} from "lucide-react";
import { supabase } from "./supabaseClient";
import "./App.css";

/* =========================================
   AUTHENTICATION SCREEN
========================================= */

function AuthScreen({ onLogin, onSignup, loading, error, message }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (mode === "signup") {
      onSignup({ email, password, username, displayName });
    } else {
      onLogin({ email, password });
    }
  };

  return (
    <div className="vyra-auth-page">
      <style>{`
        .vyra-auth-page {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px 18px;
          background:
            radial-gradient(ellipse at 15% 15%, rgba(151,105,214,.24), transparent 42%),
            radial-gradient(ellipse at 85% 85%, rgba(194,133,210,.18), transparent 42%),
            var(--bg, #100d19);
          color: var(--text, #f5efff);
          font-family: 'DM Sans', sans-serif;
        }
        .vyra-auth-card {
          width: 100%;
          max-width: 440px;
          padding: 42px;
          border-radius: 28px;
          border: 1px solid rgba(190,155,235,.2);
          background: rgba(31,24,46,.88);
          box-shadow: 0 25px 90px rgba(0,0,0,.28);
          backdrop-filter: blur(20px);
        }
        .vyra-auth-brand {
          text-align: center;
          margin-bottom: 30px;
        }
        .vyra-auth-brand-mark {
          width: 62px;
          height: 62px;
          display: grid;
          place-items: center;
          margin: 0 auto 13px;
          border-radius: 21px;
          background: linear-gradient(145deg,#a98add,#7655ae);
          color: white;
          font-size: 32px;
          box-shadow: 0 8px 28px rgba(153,112,210,.3);
        }
        .vyra-auth-brand h1 {
          margin: 0;
          font-family: 'Playfair Display', serif;
          font-size: 36px;
          color: #f6edff;
        }
        .vyra-auth-brand p {
          margin: 7px 0 0;
          color: #b9a9ce;
          font-size: 13px;
        }
        .vyra-auth-card h2 {
          margin: 0 0 7px;
          color: #f6edff;
          font-size: 23px;
        }
        .vyra-auth-subtitle {
          color: #b9a9ce;
          font-size: 13px;
          margin-bottom: 24px;
        }
        .vyra-auth-field {
          display: block;
          margin-bottom: 16px;
        }
        .vyra-auth-field span {
          display: block;
          margin-bottom: 8px;
          color: #ded0ef;
          font-size: 12px;
          font-weight: 700;
        }
        .vyra-auth-field input {
          width: 100%;
          box-sizing: border-box;
          padding: 13px 15px;
          border-radius: 13px;
          outline: none;
          border: 1px solid rgba(190,155,235,.22);
          background: rgba(16,13,27,.75);
          color: #f7f0ff;
          font: inherit;
          font-size: 14px;
          transition: .2s;
        }
        .vyra-auth-field input:focus {
          border-color: #ae8bdf;
          box-shadow: 0 0 0 3px rgba(174,139,223,.12);
        }
        .vyra-auth-submit {
          width: 100%;
          border: 0;
          border-radius: 14px;
          padding: 14px;
          margin-top: 7px;
          color: white;
          background: linear-gradient(120deg,#a887d9,#7956b6);
          font: inherit;
          font-weight: 800;
          cursor: pointer;
          transition: .2s;
        }
        .vyra-auth-submit:hover { filter: brightness(1.1); transform: translateY(-1px); }
        .vyra-auth-submit:disabled { opacity: .6; cursor: wait; transform: none; }
        .vyra-auth-switch {
          text-align: center;
          margin: 22px 0 0;
          color: #b9a9ce;
          font-size: 13px;
        }
        .vyra-auth-switch button {
          border: 0;
          background: none;
          color: #c5a5f2;
          font: inherit;
          font-weight: 800;
          cursor: pointer;
        }
        .vyra-auth-error, .vyra-auth-message {
          padding: 12px 14px;
          margin-bottom: 17px;
          border-radius: 12px;
          font-size: 13px;
          line-height: 1.5;
        }
        .vyra-auth-error {
          color: #ffd0dc;
          background: rgba(190,70,110,.15);
          border: 1px solid rgba(220,100,140,.25);
        }
        .vyra-auth-message {
          color: #e1d1ff;
          background: rgba(145,105,205,.15);
          border: 1px solid rgba(175,140,225,.25);
        }
        @media(max-width:480px) {
          .vyra-auth-card { padding: 30px 23px; }
        }
      `}</style>

      <div className="vyra-auth-card">
        <div className="vyra-auth-brand">
          <div className="vyra-auth-brand-mark">✦</div>
          <h1>vyra.</h1>
          <p>Discover. Create. Belong.</p>
        </div>

        <h2>{mode === "login" ? "Welcome back ♡" : "Find your place ♡"}</h2>
        <p className="vyra-auth-subtitle">
          {mode === "login"
            ? "Sign in to return to your Vyra world."
            : "Create an account and make Vyra yours."}
        </p>

        {error && <div className="vyra-auth-error">{error}</div>}
        {message && <div className="vyra-auth-message">{message}</div>}

        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <>
              <label className="vyra-auth-field">
                <span>USERNAME</span>
                <input
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Choose a username"
                  required
                  minLength={3}
                  maxLength={24}
                  autoComplete="username"
                />
              </label>

              <label className="vyra-auth-field">
                <span>DISPLAY NAME</span>
                <input
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                  placeholder="What should people call you?"
                  maxLength={40}
                  autoComplete="name"
                />
              </label>
            </>
          )}

          <label className="vyra-auth-field">
            <span>EMAIL</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
            />
          </label>

          <label className="vyra-auth-field">
            <span>PASSWORD</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
              minLength={6}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
          </label>

          <button className="vyra-auth-submit" type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign in"
                : "Create account"}
          </button>
        </form>

        <p className="vyra-auth-switch">
          {mode === "login" ? "New to Vyra? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
          >
            {mode === "login" ? "Create an account" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}


/* =========================================
   CREATE COMMUNITY MODAL
========================================= */

function CreateCommunityModal({
  onClose,
  onCreate,
  creating,
  error,
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("✦");
  const [communityImage, setCommunityImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState([]);
  const [visibility, setVisibility] = useState("public");

  const fileInputRef = useRef(null);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && !creating) onClose();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose, creating]);

  useEffect(() => {
    if (!communityImage) {
      setImagePreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(communityImage);
    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [communityImage]);

  const addTag = (value) => {
    const newTag = value.trim();

    if (!newTag) return;

    setTags((previous) => {
      if (
        previous.some(
          (tag) => tag.toLowerCase() === newTag.toLowerCase()
        )
      ) {
        return previous;
      }

      return [...previous, newTag];
    });
  };

  const handleTagChange = (event) => {
    const value = event.target.value;

    if (value.includes(",")) {
      const parts = value.split(",");

      parts.slice(0, -1).forEach(addTag);
      setTagInput(parts[parts.length - 1]);
    } else {
      setTagInput(value);
    }
  };

  const handleTagKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addTag(tagInput);
      setTagInput("");
    }

    if (
      event.key === "Backspace" &&
      !tagInput &&
      tags.length > 0
    ) {
      setTagInput(tags[tags.length - 1]);
      setTags((previous) => previous.slice(0, -1));
    }
  };

  const removeTag = (index) => {
    setTags((previous) =>
      previous.filter((_, tagIndex) => tagIndex !== index)
    );
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      setCommunityImage(file);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const finalTags = [...tags];

    if (tagInput.trim()) {
      const lastTag = tagInput.trim();

      if (
        !finalTags.some(
          (tag) => tag.toLowerCase() === lastTag.toLowerCase()
        )
      ) {
        finalTags.push(lastTag);
      }
    }

    onCreate({
      name: name.trim(),
      description: description.trim(),
      icon: icon.trim() || "✦",
      image: communityImage,
      visibility,
      tags: finalTags,
    });
  };

  return createPortal(
    <div
      className="comments-modal-overlay"
      onClick={() => !creating && onClose()}
      role="presentation"
    >
      <section
        className="comments-modal create-community-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-community-title"
        onClick={(event) => event.stopPropagation()}
      >
        <style>{`
          .create-community-modal {
            width: min(640px, calc(100vw - 32px));
            max-height: calc(100vh - 40px);
            overflow-y: auto;
            overscroll-behavior: contain;
            -webkit-overflow-scrolling: touch;
            padding: 34px;
            border-radius: 22px;
            box-sizing: border-box;
            text-align: center;
          }

          .comments-modal-overlay:has(.create-community-modal) {
            position: fixed;
            inset: 0;
            overflow-y: auto;
            overscroll-behavior: contain;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px 0;
          }

          .create-community-modal .comments-modal-header {
            margin-bottom: 27px;
            align-items: flex-start;
            text-align: left;
          }

          .create-community-modal .comments-modal-header h2 {
            font-size: 25px;
            line-height: 1.4;
            margin: 10px 0;
          }

          .create-community-modal .comments-modal-header p {
            font-size: 14px;
            line-height: 1.7;
            margin-top: 7px;
          }

          .create-community-form {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 25px;
          }

          .create-community-field {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 11px;
            width: 100%;
            min-width: 0;
            text-align: center;
          }

          .create-community-field > span {
            font-size: 13px;
            font-weight: 800;
            letter-spacing: .07em;
            color: var(--text, #f5efff);
          }

          .create-community-field input,
          .create-community-field textarea {
            width: 100%;
            box-sizing: border-box;
            border: 1px solid var(--border, rgba(190,155,235,.2));
            background: var(--surface, rgba(20,16,31,.8));
            color: var(--text, #f5efff);
            border-radius: 13px;
            padding: 15px 17px;
            font: inherit;
            font-size: 15px;
            line-height: 1.6;
            outline: none;
            text-align: center;
            transition: border-color .2s, box-shadow .2s;
          }

          .create-community-field input {
            min-height: 54px;
          }

          .create-community-field textarea {
            min-height: 115px;
            resize: vertical;
          }

          .create-community-field input::placeholder,
          .create-community-field textarea::placeholder {
            color: var(--muted, #aa9bbd);
            opacity: .8;
          }

          .create-community-field input:focus,
          .create-community-field textarea:focus {
            border-color: #a887d9;
            box-shadow: 0 0 0 3px rgba(168,135,217,.13);
          }

          /* COMMUNITY PFP */

          .create-community-pfp-field {
            gap: 12px;
            margin-bottom: 3px;
          }

          .create-community-pfp {
            position: relative;
            width: 124px;
            height: 124px;
            padding: 0;
            border: 2px solid rgba(190,155,235,.3);
            border-radius: 34px;
            overflow: hidden;
            display: grid;
            place-items: center;
            background: linear-gradient(145deg,#a98add,#7655ae);
            color: white;
            font-size: 55px;
            cursor: pointer;
            transition: transform .2s, border-color .2s;
          }

          .create-community-pfp:hover {
            transform: scale(1.04);
            border-color: #c5a5f5;
          }

          .create-community-pfp img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .create-community-pfp-hint {
            font-size: 12px;
            color: var(--muted, #aa9bbd);
          }

          .create-community-file-input {
            display: none !important;
          }

          /* CUSTOM TAGS */

          .create-community-tags {
            width: 100%;
            min-height: 54px;
            box-sizing: border-box;
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 9px;
            padding: 11px 13px;
            border: 1px solid var(--border, rgba(190,155,235,.2));
            background: var(--surface, rgba(20,16,31,.8));
            border-radius: 13px;
            transition: border-color .2s, box-shadow .2s;
          }

          .create-community-tags:focus-within {
            border-color: #a887d9;
            box-shadow: 0 0 0 3px rgba(168,135,217,.13);
          }

          .create-community-tags input {
            flex: 1;
            min-width: 120px;
            width: auto;
            min-height: 32px;
            padding: 4px;
            border: 0;
            background: transparent;
            box-shadow: none !important;
            text-align: left;
          }

          .create-community-tag {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 7px 11px;
            border-radius: 9px;
            background: rgba(168,135,217,.18);
            border: 1px solid rgba(168,135,217,.3);
            color: var(--text, #f5efff);
            font-size: 12px;
            font-weight: 700;
            max-width: 100%;
            overflow-wrap: anywhere;
          }

          .create-community-tag button {
            padding: 0;
            border: 0;
            background: transparent;
            color: inherit;
            cursor: pointer;
            font-size: 16px;
            line-height: 1;
          }

          .create-community-tag-hint {
            font-size: 11px;
            color: var(--muted, #aa9bbd);
          }

          /* VISIBILITY */

          .create-community-visibility {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 13px;
            width: 100%;
          }

          .create-community-visibility button {
            min-width: 0;
            min-height: 112px;
            padding: 17px 14px;
            border-radius: 14px;
            border: 1px solid var(--border, rgba(190,155,235,.2));
            background: var(--surface, rgba(20,16,31,.8));
            color: var(--text, #f5efff);
            cursor: pointer;
            text-align: center;
            transition: .2s;
          }

          .create-community-visibility button:hover {
            border-color: #a887d9;
            transform: translateY(-2px);
          }

          .create-community-visibility button.selected {
            border-color: #a887d9;
            background: rgba(168,135,217,.15);
            box-shadow: 0 0 0 2px rgba(168,135,217,.1);
          }

          .create-community-visibility strong {
            display: block;
            font-size: 14px;
            margin-bottom: 9px;
          }

          .create-community-visibility small {
            display: block;
            color: var(--muted, #aa9bbd);
            font-size: 11px;
            line-height: 1.6;
          }

          .create-community-note {
            width: 100%;
            box-sizing: border-box;
            padding: 17px 19px;
            border-radius: 14px;
            background: rgba(168,135,217,.1);
            color: var(--muted, #c4b6d5);
            font-size: 13px;
            line-height: 1.8;
            text-align: center;
          }

          .create-community-error {
            width: 100%;
            box-sizing: border-box;
            padding: 15px 17px;
            border-radius: 13px;
            color: #ffd0dc;
            background: rgba(190,70,110,.15);
            border: 1px solid rgba(220,100,140,.25);
            font-size: 14px;
            line-height: 1.6;
          }

          .create-community-actions {
            display: flex;
            justify-content: center;
            gap: 13px;
            width: 100%;
            margin-top: 5px;
          }

          .create-community-actions button {
            border: 0;
            border-radius: 13px;
            padding: 15px 23px;
            min-height: 49px;
            font: inherit;
            font-size: 14px;
            font-weight: 800;
            cursor: pointer;
            transition: .2s;
          }

          .create-community-actions button:hover:not(:disabled) {
            transform: translateY(-2px);
          }

          .create-community-cancel {
            color: var(--text, #f5efff);
            background: var(--surface, rgba(20,16,31,.8));
            border: 1px solid var(--border, rgba(190,155,235,.2)) !important;
          }

          .create-community-submit {
            color: white;
            background: linear-gradient(120deg,#a887d9,#7956b6);
          }

          .create-community-actions button:disabled {
            opacity: .55;
            cursor: wait;
          }

          @media(max-width:600px) {
            .create-community-modal {
              width: calc(100vw - 24px);
              padding: 23px;
            }

            .create-community-modal .comments-modal-header h2 {
              font-size: 22px;
            }

            .create-community-form {
              gap: 22px;
            }

            .create-community-visibility {
              grid-template-columns: 1fr;
            }

            .create-community-visibility button {
              min-height: auto;
              padding: 16px;
            }

            .create-community-actions {
              flex-direction: column-reverse;
            }

            .create-community-actions button {
              width: 100%;
            }
          }

          @media(max-width:380px) {
            .create-community-modal {
              padding: 19px;
            }

            .create-community-pfp {
              width: 108px;
              height: 108px;
            }
          }
        `}</style>

        <div className="comments-modal-header">
          <div>
            <span className="comments-modal-eyebrow">
              MAKE YOUR OWN SPACE
            </span>
            <h2 id="create-community-title">
              Create a community <span>✦</span>
            </h2>
            <p>Bring your people together on Vyra.</p>
          </div>

          <button
            className="comments-close-button"
            onClick={onClose}
            type="button"
            disabled={creating}
            aria-label="Close"
          >
            <X size={19} />
          </button>
        </div>

        <form className="create-community-form" onSubmit={handleSubmit}>

          {/* COMMUNITY PFP */}

          <div className="create-community-field create-community-pfp-field">
            <span>COMMUNITY PFP</span>

            <button
              type="button"
              className="create-community-pfp"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Choose community profile picture"
            >
              {imagePreview ? (
                <img src={imagePreview} alt="Community preview" />
              ) : (
                icon || "✦"
              )}
            </button>

            <input
              ref={fileInputRef}
              className="create-community-file-input"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            <span className="create-community-pfp-hint">
              Click to upload a community picture
            </span>
          </div>

          {/* COMMUNITY NAME */}

          <label className="create-community-field">
            <span>COMMUNITY NAME</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Cozy Corner"
              maxLength={50}
              required
            />
          </label>

          {/* DESCRIPTION */}

          <label className="create-community-field">
            <span>DESCRIPTION</span>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="What is your community about?"
              maxLength={300}
            />
          </label>

          {/* CUSTOM TAGS */}

          <div className="create-community-field">
            <span>CUSTOM TAGS</span>

            <div className="create-community-tags">
              {tags.map((tag, index) => (
                <span className="create-community-tag" key={`${tag}-${index}`}>
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(index)}
                    aria-label={`Remove ${tag}`}
                  >
                    ×
                  </button>
                </span>
              ))}

              <input
                value={tagInput}
                onChange={handleTagChange}
                onKeyDown={handleTagKeyDown}
                placeholder={
                  tags.length
                    ? "Add another tag..."
                    : "e.g. Cozy gaming, Art, Friends..."
                }
                aria-label="Custom community tags"
              />
            </div>

            <span className="create-community-tag-hint">
              Separate tags with commas. Multi-word tags are allowed.
            </span>
          </div>

          {/* VISIBILITY */}

          <div className="create-community-field">
            <span>VISIBILITY</span>

            <div className="create-community-visibility">
              <button
                type="button"
                className={visibility === "public" ? "selected" : ""}
                onClick={() => setVisibility("public")}
              >
                <strong>Public</strong>
                <small>
                  People can discover and join your community.
                </small>
              </button>

              <button
                type="button"
                className={visibility === "unlisted" ? "selected" : ""}
                onClick={() => setVisibility("unlisted")}
              >
                <strong>Unlisted</strong>
                <small>
                  Not shown in public discovery.
                </small>
              </button>

              <button
                type="button"
                className={visibility === "private" ? "selected" : ""}
                onClick={() => setVisibility("private")}
              >
                <strong>Private</strong>
                <small>
                  A private community.
                </small>
              </button>
            </div>
          </div>

          {visibility === "public" && (
            <div className="create-community-note">
              Public communities are submitted for discovery approval.
              Your community will be created immediately, but won't appear
              in public discovery until approved.
            </div>
          )}

          {error && (
            <div className="create-community-error">
              {error}
            </div>
          )}

          {/* ACTIONS */}

          <div className="create-community-actions">
            <button
              type="button"
              className="create-community-cancel"
              onClick={onClose}
              disabled={creating}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="create-community-submit"
              disabled={creating || !name.trim()}
            >
              {creating ? "Creating..." : "Create community"}
            </button>
          </div>

        </form>
      </section>
    </div>,
    document.body
  );
}

/* =========================================
   DATA
========================================= */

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

const initialPosts = [
  {
    user: "Luna", username: "@lunaa", avatar: "🌙",
    time: "2 hours ago",
    text: "Little moments that make life feel magical. ✨",
    likes: 245, comments: 38, views: 1200,
    image: "🌷", imageClass: "flower-art",
  },
  {
    user: "Alex", username: "@alexplays", avatar: "🪐",
    time: "4 hours ago",
    text: "What's everyone's favorite game right now?",
    likes: 189, comments: 52, views: 980,
    image: "🎮", imageClass: "gaming-art",
  },
];

const videos = [
  { user: "Mia", username: "@miacreates", avatar: "🦋", time: "1 hour ago", text: "A little creative project I have been working on!", likes: 580, comments: 64, views: 4500, image: "🎨" },
  { user: "Alex", username: "@alexplays", avatar: "🪐", time: "3 hours ago", text: "This game genuinely scared me...", likes: 390, comments: 42, views: 2800, image: "👻" },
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

const notificationFilters = ["All", "Likes", "Comments", "Replies", "Follows", "Mentions", "Communities", "Music"];

const notificationData = [
  { id: 1, type: "Likes", user: "Luna", username: "@lunaa", avatar: "🌙", text: "liked your post.", time: "2 minutes ago", preview: "🌷", unread: true },
  { id: 2, type: "Comments", user: "Alex", username: "@alexplays", avatar: "🪐", text: 'commented on your post: "This is so cool!"', time: "15 minutes ago", preview: "🎮", unread: true },
  { id: 3, type: "Follows", user: "Mia", username: "@miacreates", avatar: "🦋", text: "started following you.", time: "30 minutes ago", preview: "🦋", unread: true },
  { id: 4, type: "Replies", user: "Luna", username: "@lunaa", avatar: "🌙", text: 'replied to your comment: "I agree!!"', time: "1 hour ago", preview: "💬", unread: false },
  { id: 5, type: "Mentions", user: "Alex", username: "@alexplays", avatar: "🪐", text: "mentioned you in a post.", time: "2 hours ago", preview: "✨", unread: true },
  { id: 6, type: "Communities", user: "Cozy Corner", username: "Community", avatar: "☁️", text: "posted an announcement in a community you're in.", time: "3 hours ago", preview: "📢", unread: false },
  { id: 7, type: "Music", user: "Mia", username: "@miacreates", avatar: "🦋", text: "has a 92% music compatibility match with you!", time: "4 hours ago", preview: "🎧", unread: true },
  { id: 8, type: "Likes", user: "Alex", username: "@alexplays", avatar: "🪐", text: "liked your video.", time: "5 hours ago", preview: "👻", unread: false },
  { id: 9, type: "Follows", user: "Luna", username: "@lunaa", avatar: "🌙", text: "started following you.", time: "Yesterday", unread: false },
  { id: 10, type: "Communities", user: "Pixel Players", username: "Community", avatar: "🎮", text: "has a new community event coming up.", time: "Yesterday", preview: "🎉", unread: false },
];

const whatsNew = [
  { image: "🎧", title: "New playlist drops in Music!", time: "2h ago" },
  { image: "🌙", title: "Your friend is now online ♡", time: "3h ago" },
  { image: "🌸", title: "Check out this amazing post!", time: "5h ago" },
];

const trendingTags = ["#billieeilish", "#gaming", "#aesthetic", "#cats", "#art"];

/* =========================================
   SERVER VIEW
========================================= */

function ServerView({
  community,
  channel,
  categories: channelCategories = [],
  uncategorizedChannels = [],
  members = [],
  messages = [],
  onSend,
  onBack,
  onSelectChannel,
  loading,
  error,
  expanded,
  setExpanded,
  onNavigate,
  onSwitchServer,
  communities = [],
  theme,
  toggleTheme,
  profile,
  onSignOut,
}) {
  const [draft, setDraft] = useState("");
  const [showMembers, setShowMembers] = useState(true);

  const displayName = profile?.display_name || profile?.username || "You";
  const avatar = profile?.avatar || "✦";
  const username = profile?.username ? `@${profile.username}` : "";
  const communityName = community?.name || "Community";
  const isVoice = channel?.channel_type === "voice";

  const regularNav = [
    { name: "Home", icon: Home },
    { name: "Explore", icon: Compass },
    { name: "Music", icon: Music },
    { name: "Communities", icon: Users },
    { name: "Create", icon: Plus },
    { name: "Library", icon: Library },
    { name: "Notifications", icon: Bell },
    { name: "Messages", icon: MessageCircle },
  ];

  const sendMessage = async (event) => {
    event.preventDefault();

    const content = draft.trim();
    if (!content || !channel || isVoice || loading) return;

    const success = await onSend(channel, content);
    if (success !== false) setDraft("");
  };

  const renderChannel = (item) => (
    <button
      key={item.id}
      className={`server-channel-link ${channel?.id === item.id ? "active" : ""}`}
      onClick={() => onSelectChannel(item)}
    >
      {item.channel_type === "voice"
        ? <Volume2 size={16} />
        : <Hash size={16} />}
      <span>{item.name}</span>
      {channel?.id === item.id && <span className="channel-active-dot" />}
    </button>
  );

  const renderMember = (member) => {
    const name = member.display_name || member.username || "Member";
    const memberAvatar = member.avatar || member.avatar_url || "✦";
    const roles = Array.isArray(member.roles) ? member.roles : [];

    return (
      <div className="server-member" key={member.member_id || member.user_id}>
        <div className="server-member-avatar">
          {memberAvatar}
          <span className="member-online-indicator" />
        </div>
        <div>
          <strong>{name}</strong>
          {roles.length > 0 && (
            <small>{roles.map((role) => role.name).join(", ")}</small>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`server-shell ${expanded ? "server-expanded" : "server-collapsed"}`}>
      <aside className="server-sidebar">
        <div className="server-sidebar-top">
          <button
            className="server-expand-button"
            onClick={() => setExpanded((value) => !value)}
            title={expanded ? "Collapse sidebar" : "Expand sidebar"}
          >
            {expanded ? <PanelLeftClose size={20} /> : <PanelLeft size={20} />}
          </button>
          {expanded && <strong className="server-brand-name">vyra.</strong>}
        </div>

        {expanded ? (
          <div className="server-expanded-navigation">
            <p className="server-nav-label">MAIN MENU</p>

            {regularNav.map(({ name, icon: Icon }) => (
              <button key={name} onClick={() => onNavigate(name)}>
                <Icon size={19} />
                <span>{name}</span>
              </button>
            ))}

            <div className="server-nav-divider" />

            <div className="server-nav-heading">
              <p className="server-nav-label">YOUR COMMUNITIES</p>
              <button title="Browse communities" onClick={() => onNavigate("Communities")}>
                <Plus size={16} />
              </button>
            </div>

            {communities.map((item) => (
              <button
                key={item.id}
                className={community?.id === item.id ? "selected-server-link" : ""}
                onClick={() => onSwitchServer(item)}
              >
                <span className="server-nav-community-icon">{item.icon || "✦"}</span>
                <span>{item.name}</span>
              </button>
            ))}

            <div className="server-nav-bottom">
              <button onClick={() => onNavigate("Profile")}>
                <span className="server-mini-avatar">{avatar}</span>
                <span>
                  <strong>{displayName}</strong>
                  <small>{username}</small>
                </span>
              </button>
              <button className="server-theme-button" onClick={toggleTheme}>
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        ) : (
          <div className="server-compact-navigation">
            {regularNav.map(({ name, icon: Icon }) => (
              <button key={name} title={name} onClick={() => onNavigate(name)}>
                <Icon size={21} />
              </button>
            ))}

            <div className="server-compact-divider" />

            {communities.map((item) => (
              <button
                key={item.id}
                title={item.name}
                className={`server-compact-community ${community?.id === item.id ? "active" : ""}`}
                onClick={() => onSwitchServer(item)}
              >
                {item.icon || "✦"}
              </button>
            ))}

            <div className="server-compact-bottom">
              <button title="Your profile" onClick={() => onNavigate("Profile")}>
                {avatar}
              </button>
              <button title="Change theme" onClick={toggleTheme}>
                {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
              </button>
            </div>
          </div>
        )}
      </aside>

      <aside className="server-channel-sidebar">
        <div className="server-channel-header">
          <button className="server-back-button" onClick={onBack} title="Back">
            <ArrowLeft size={17} />
          </button>

          <div className="server-channel-title">
            <strong>{communityName}</strong>
            <small>{Number(community?.member_count || 0).toLocaleString()} members</small>
          </div>

          <button className="server-header-menu" title="Server options">
            <MoreHorizontal size={20} />
          </button>
        </div>

        <div className="server-channel-scroll">
          <div className="server-channel-welcome">
            <span className="server-large-icon">{community?.icon || "✦"}</span>
            <h2>{communityName}</h2>
            <p>{community?.description || "Welcome to this community."}</p>
          </div>

          {loading ? (
            <p className="server-nav-label">Loading channels...</p>
          ) : (
            <>
              {channelCategories.map((group) => (
                <div className="server-channel-group" key={group.id}>
                  <div className="server-channel-group-heading">
                    <ChevronDown size={13} />
                    <span>{group.name}</span>
                  </div>
                  {(group.channels || []).map(renderChannel)}
                </div>
              ))}

              {uncategorizedChannels.length > 0 && (
                <div className="server-channel-group">
                  <div className="server-channel-group-heading">
                    <ChevronDown size={13} />
                    <span>CHANNELS</span>
                  </div>
                  {uncategorizedChannels.map(renderChannel)}
                </div>
              )}

              {!channelCategories.length && !uncategorizedChannels.length && (
                <p className="server-nav-label">No channels available.</p>
              )}
            </>
          )}
        </div>

        <div className="server-user-controls">
          <div className="server-user-avatar">{avatar}</div>
          <div className="server-user-info">
            <strong>{displayName}</strong>
            <small>Online</small>
          </div>
          <button title="Sign out" onClick={onSignOut}>
            <Settings size={17} />
          </button>
        </div>
      </aside>

      <section className="server-chat-area">
        <header className="server-chat-header">
          <div className="server-chat-header-title">
            {isVoice ? <Volume2 size={19} /> : <Hash size={19} />}
            <strong>{channel?.name || "Select a channel"}</strong>
            <span className="server-chat-header-description">
              {channel?.topic || (channel ? `Welcome to ${channel.name}` : "")}
            </span>
          </div>

          <div className="server-chat-header-actions">
            <button title="Pinned messages">
              <Pin size={18} />
            </button>
            <button
              title="Toggle member list"
              className={showMembers ? "active" : ""}
              onClick={() => setShowMembers((value) => !value)}
            >
              <Users size={19} />
            </button>
            <button title="Search messages">
              <Search size={19} />
            </button>
          </div>
        </header>

        <div className="server-messages-area">
          {loading ? (
            <div className="server-channel-start">
              <h2>Loading conversation...</h2>
            </div>
          ) : error ? (
            <div className="server-channel-start">
              <h2>Couldn't load this channel</h2>
              <p>{error}</p>
            </div>
          ) : !channel ? (
            <div className="server-channel-start">
              <h2>Welcome to {communityName}!</h2>
              <p>Select a channel to get started.</p>
            </div>
          ) : isVoice ? (
            <div className="server-channel-start">
              <div className="server-channel-start-icon">🎧</div>
              <h2>{channel.name}</h2>
              <p>Voice channel support is coming soon.</p>
            </div>
          ) : (
            <>
              <div className="server-channel-start">
                <div className="server-channel-start-icon">
                  {community?.icon || "✦"}
                </div>
                <h2>Welcome to #{channel.name}!</h2>
                <p>This is the beginning of the conversation.</p>
              </div>

              {messages.map((message) => (
                <article className="server-message" key={message.id}>
                  <div className="server-message-avatar">{message.avatar || "✦"}</div>
                  <div className="server-message-content">
                    <div className="server-message-heading">
                      <strong>{message.user}</strong>
                      {message.role === "Owner" && (
                        <span className="server-role owner">OWNER</span>
                      )}
                      {message.role === "Moderator" && (
                        <span className="server-role moderator">MOD</span>
                      )}
                      <time>{message.time}</time>
                    </div>
                    <p>{message.text}</p>
                  </div>
                </article>
              ))}
            </>
          )}
        </div>

        {channel && !isVoice && (
          <form className="server-message-form" onSubmit={sendMessage}>
            <button type="button" title="Add attachment">
              <Plus size={21} />
            </button>
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={`Message #${channel.name}`}
              aria-label={`Message ${channel.name}`}
              disabled={loading}
            />
            <button type="button" title="Add emoji">
              <Smile size={20} />
            </button>
            <button
              type="submit"
              className="server-send-button"
              title="Send message"
              disabled={!draft.trim() || loading}
            >
              <Send size={18} />
            </button>
          </form>
        )}
      </section>

      {showMembers && (
        <aside className="server-member-sidebar">
          <div className="server-member-header">
            <strong>Members</strong>
            <span>{members.length}</span>
          </div>

          <div className="server-member-group">
            <p>MEMBERS — {members.length}</p>
            {members.map(renderMember)}
          </div>
        </aside>
      )}
    </div>
  );
}


/* =========================================
   APP
========================================= */

function App() {
  /* AUTH STATE */
  const [authUser, setAuthUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authMessage, setAuthMessage] = useState("");
const navigate = (tab) => {
  setActiveTab(tab);
  setShowMobileMenu(false);
};

  const loadProfile = async (user) => {
    if (!user) {
      setProfile(null);
      return;
    }

    const metadata = user.user_metadata || {};

    const fallbackProfile = {
      id: user.id,
      username: metadata.username || user.email?.split("@")[0] || "user",
      display_name: metadata.display_name || metadata.username || "New user",
      avatar: metadata.avatar || "✦",
      bio: metadata.bio || "",
    };

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (error) {
      console.error("Profile loading error:", error);
      setProfile(fallbackProfile);
      return;
    }

    setProfile({ ...fallbackProfile, ...(data || {}) });
  };

  useEffect(() => {
    let active = true;

    const initializeAuth = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error) console.error("Session loading error:", error);
      if (!active) return;

      const user = data?.session?.user || null;
      setAuthUser(user);

      if (user) {
        await loadProfile(user);
      } else {
        setProfile(null);
      }

      if (active) setAuthLoading(false);
    };

    initializeAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;

      const user = session?.user || null;
      setAuthUser(user);

      if (!user) {
        setProfile(null);
        setAuthLoading(false);
        return;
      }

      setTimeout(() => {
        if (active) loadProfile(user);
      }, 0);

      setAuthLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async ({ email, password }) => {
    setAuthSubmitting(true);
    setAuthError("");
    setAuthMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) setAuthError(error.message);
    setAuthSubmitting(false);
  };

  const handleSignup = async ({ email, password, username, displayName }) => {
    setAuthSubmitting(true);
    setAuthError("");
    setAuthMessage("");

    const cleanUsername = username.trim().replace(/^@/, "").toLowerCase();

    if (!/^[a-z0-9_.]{3,24}$/.test(cleanUsername)) {
      setAuthError(
        "Usernames must be 3–24 characters and use only letters, numbers, underscores, or periods."
      );
      setAuthSubmitting(false);
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          username: cleanUsername,
          display_name: displayName.trim() || cleanUsername,
        },
      },
    });

    if (error) {
      setAuthError(error.message);
    } else if (data.session) {
      setAuthMessage("Your account has been created!");
    } else {
      setAuthMessage(
        "Account created! Check your email for a confirmation link, then sign in."
      );
    }

    setAuthSubmitting(false);
  };

  /* SIGN OUT */
  const handleSignOut = async () => {
    setAuthSubmitting(true);
    setAuthError("");

    const { error } = await supabase.auth.signOut();

    if (error) {
      setAuthError(error.message);
      setAuthSubmitting(false);
      return;
    }

    setAuthUser(null);
    setProfile(null);
    setAuthSubmitting(false);
    setActiveTab("Home");
  };

  /* APP STATE */
    const [activeTab, setActiveTab] = useState("Home");
  const [theme, setTheme] = useState("dark");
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

  const [posts, setPosts] = useState(
    initialPosts.map((post, index) => ({ ...post, id: index + 1 }))
  );

  const [postText, setPostText] = useState("");
  const [postMedia, setPostMedia] = useState(null);
  const [postError, setPostError] = useState("");
  const mediaInputRef = useRef(null);
  const homeMediaInputRef = useRef(null);

  const [commentsByPost, setCommentsByPost] = useState({});
  const [commentDrafts, setCommentDrafts] = useState({});
  const [activeCommentsPost, setActiveCommentsPost] = useState(null);

  /* COMMUNITY STATE */
  const [communityList, setCommunityList] = useState([]);
  const [communityLoading, setCommunityLoading] = useState(false);
  const [communityError, setCommunityError] = useState("");

  const [activeCommunity, setActiveCommunity] = useState(null);
  const [activeChannel, setActiveChannel] = useState(null);

  const [communityCategories, setCommunityCategories] = useState([]);
  const [uncategorizedChannels, setUncategorizedChannels] = useState([]);
  const [communityMembers, setCommunityMembers] = useState([]);

  const [serverMessages, setServerMessages] = useState([]);
  const [serverLoading, setServerLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const [serverSidebarExpanded, setServerSidebarExpanded] = useState(true);
  const [previousTab, setPreviousTab] = useState("Home");

  /* CREATE COMMUNITY STATE */
  const [showCreateCommunity, setShowCreateCommunity] = useState(false);
  const [creatingCommunity, setCreatingCommunity] = useState(false);
  const [createCommunityError, setCreateCommunityError] = useState("");

  /* THEME TOGGLE */
  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  /* CURRENT USER DISPLAY DATA */
  const currentUserName = profile?.display_name || profile?.username || "You";
  const currentUsername = profile?.username ? `@${profile.username}` : "@user";
  const currentAvatar = profile?.avatar || "✦";
  const currentBio = profile?.bio || "Welcome to my little corner of Vyra. ♡";

  /* JOINED COMMUNITIES */
  const joinedCommunities = communityList.filter(
    (community) =>
      community.is_member || community.owner_id === authUser?.id
  );

  /* MESSAGE TIME FORMAT */
  const formatMessageTime = (value) =>
    value
      ? new Date(value).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      : "";

  /* =========================================
     COMMUNITY DATA
  ========================================= */

  const loadCommunities = async () => {
    if (!authUser?.id) {
      setCommunityList([]);
      return;
    }

    setCommunityLoading(true);
    setCommunityError("");

    try {
      const [
        { data: discoverable, error: discoverError },
        { data: memberships, error: membershipError },
        { data: owned, error: ownedError },
      ] = await Promise.all([
        supabase.rpc("get_discoverable_communities"),
        supabase
          .from("community_members")
          .select("community_id")
          .eq("user_id", authUser.id),
        supabase
          .from("communities")
          .select("id, owner_id, name, description, icon, banner_url, created_at")
          .eq("owner_id", authUser.id),
      ]);

      if (discoverError) throw discoverError;
      if (membershipError) throw membershipError;
      if (ownedError) throw ownedError;

      const memberIds = new Set(
        (memberships || []).map((item) => item.community_id)
      );

      const merged = new Map();

      (discoverable || []).forEach((community) => {
        merged.set(community.id, {
          ...community,
          is_member:
            memberIds.has(community.id) ||
            community.owner_id === authUser.id ||
            community.is_member,
        });
      });

      (owned || []).forEach((community) => {
        merged.set(community.id, {
          ...community,
          is_member: true,
        });
      });

      setCommunityList(Array.from(merged.values()));
    } catch (error) {
      console.error("Community loading error:", error);
      setCommunityError(error.message || "Couldn't load communities.");
    } finally {
      setCommunityLoading(false);
    }
  };

  useEffect(() => {
    if (authUser?.id) {
      loadCommunities();
    } else {
      setCommunityList([]);
      setActiveCommunity(null);
      setActiveChannel(null);
      setCommunityCategories([]);
      setUncategorizedChannels([]);
      setCommunityMembers([]);
      setServerMessages([]);
    }
  }, [authUser?.id]);

  const loadServerMessages = async (channelId) => {
    if (!channelId) {
      setServerMessages([]);
      return false;
    }

    setServerLoading(true);
    setServerError("");

    try {
      const { data, error } = await supabase.rpc(
        "get_community_messages",
        { target_channel: channelId }
      );

      if (error) throw error;

      setServerMessages(
        (data || []).slice().reverse().map((message) => ({
          id: message.id,
          user: message.display_name || message.username || "Member",
          avatar: message.avatar || message.avatar_url || "✦",
          time: formatMessageTime(message.created_at),
          text: message.content || "",
          role: "Member",
        }))
      );

      return true;
    } catch (error) {
      console.error("Message loading error:", error);
      setServerError(error.message || "Couldn't load messages.");
      setServerMessages([]);
      return false;
    } finally {
      setServerLoading(false);
    }
  };

  const loadCommunityData = async (communityId, requestedChannelId = null) => {
    if (!communityId) return;

    setServerLoading(true);
    setServerError("");
    setActiveChannel(null);
    setServerMessages([]);

    try {
      const [
        { data: structure, error: structureError },
        { data: members, error: membersError },
      ] = await Promise.all([
        supabase.rpc("get_community_structure", {
          target_community: communityId,
        }),
        supabase.rpc("get_community_members", {
          target_community: communityId,
        }),
      ]);

      if (structureError) throw structureError;
      if (membersError) throw membersError;

      const nextCategories = structure?.categories || [];
      const nextUncategorized = structure?.uncategorized_channels || [];

      setCommunityCategories(nextCategories);
      setUncategorizedChannels(nextUncategorized);
      setCommunityMembers(members || []);

      const allChannels = [
        ...nextCategories.flatMap((category) => category.channels || []),
        ...nextUncategorized,
      ];

      const selectedChannel =
        allChannels.find((channel) => channel.id === requestedChannelId) ||
        allChannels[0] ||
        null;

      setActiveChannel(selectedChannel);

      if (selectedChannel && selectedChannel.channel_type !== "voice") {
        await loadServerMessages(selectedChannel.id);
      }
    } catch (error) {
      console.error("Community data error:", error);
      setServerError(error.message || "Couldn't load this community.");
    } finally {
      setServerLoading(false);
    }
  };

  const openCommunity = async (communityOrId) => {
    const selected =
      typeof communityOrId === "object"
        ? communityOrId
        : communityList.find(
            (community) =>
              community.id === communityOrId ||
              community.name === communityOrId
          );

    if (!selected) {
      setCommunityError("That community couldn't be found.");
      return;
    }

    setCommunityError("");

    const isOwner = selected.owner_id === authUser.id;

    if (!selected.is_member && !isOwner) {
      const { error } = await supabase.rpc("join_community", {
        target_community: selected.id,
      });

      if (error) {
        setCommunityError(error.message);
        return;
      }

      await loadCommunities();
    }

    setPreviousTab(activeTab === "Server" ? previousTab : activeTab);
    setActiveCommunity({
      ...selected,
      is_member: true,
    });
    setActiveTab("Server");
    setActiveChannel(null);
    setServerSidebarExpanded(false);
    setShowMobileMenu(false);

    await loadCommunityData(selected.id);
  };

  const switchServer = async (community) => {
    if (!community?.id) return;

    setActiveCommunity(community);
    setActiveChannel(null);
    setServerError("");

    await loadCommunityData(community.id);
  };

  const selectCommunityChannel = async (channel) => {
    setActiveChannel(channel);
    setServerError("");

    if (channel?.channel_type === "voice") {
      setServerMessages([]);
      return;
    }

    await loadServerMessages(channel.id);
  };

  const leaveServer = () => {
    setActiveCommunity(null);
    setActiveChannel(null);
    setServerMessages([]);
    setServerError("");
    setActiveTab(previousTab || "Home");
  };

  const sendServerMessage = async (channel, content) => {
    if (!authUser?.id || !channel?.id || !content.trim()) {
      return false;
    }

    const { error } = await supabase
      .from("community_messages")
      .insert({
        channel_id: channel.id,
        user_id: authUser.id,
        content: content.trim(),
      });

    if (error) {
      setServerError(error.message);
      return false;
    }

    await loadServerMessages(channel.id);
    return true;
  };


/* =========================================
   CREATE COMMUNITY
========================================= */

const handleCreateCommunity = async ({
  name,
  description,
  icon,
  visibility,
  image,
}) => {
  if (!authUser?.id) {
    setCreateCommunityError("You need to be signed in to create a community.");
    return;
  }

  if (!name?.trim()) {
    setCreateCommunityError("Please enter a community name.");
    return;
  }

  setCreatingCommunity(true);
  setCreateCommunityError("");

  try {
    let avatarUrl = null;

    // Upload community profile picture if one was selected
    if (image) {
      const extension = image.name?.split(".").pop()?.toLowerCase() || "png";
      const filePath = `community-avatars/${authUser.id}/${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("vyra media")
        .upload(filePath, image, {
          cacheControl: "3600",
          upsert: false,
          contentType: image.type || undefined,
        });

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from("vyra media")
        .getPublicUrl(filePath);

      avatarUrl = publicUrlData.publicUrl;
    }

    const { data, error } = await supabase
      .from("communities")
      .insert({
        owner_id: authUser.id,
        name: name.trim(),
        description: description?.trim() || "",
        icon: icon?.trim() || "✦",
        avatar_url: avatarUrl,
        visibility,
        discovery_status:
          visibility === "public" ? "pending" : "not_listed",
      })
      .select(
        "id, owner_id, name, description, icon, avatar_url, banner_url, created_at, visibility, discovery_status"
      )
      .single();

    if (error) throw error;

    const newCommunity = {
      ...data,
      is_member: true,
      member_count: 1,
    };

    setCommunityList((previous) => [
      newCommunity,
      ...previous.filter((community) => community.id !== data.id),
    ]);

    setShowCreateCommunity(false);
    setCreateCommunityError("");

    setPreviousTab("Communities");
    setActiveCommunity(newCommunity);
    setActiveTab("Server");
    setActiveChannel(null);
    setServerSidebarExpanded(false);
    setShowMobileMenu(false);

    await loadCommunityData(data.id);
    await loadCommunities();

  } catch (error) {
    console.error("Community creation error:", error);
    setCreateCommunityError(
      error.message || "Something went wrong while creating your community."
    );
  } finally {
    setCreatingCommunity(false);
  }
};

  /* =========================================
     POST CREATION
  ========================================= */

  const handleMediaSelect = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/") && !file.type.startsWith("video/")) {
      setPostError("Please choose an image or video.");
      event.target.value = "";
      return;
    }

    if (file.size > 100 * 1024 * 1024) {
      setPostError("Your file must be smaller than 100 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPostMedia({
        url: reader.result,
        type: file.type.startsWith("video/") ? "video" : "image",
        name: file.name,
      });
      setPostError("");
    };

    reader.onerror = () => {
      setPostError("Something went wrong while uploading your file.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const removePostMedia = () => {
    setPostMedia(null);
    if (mediaInputRef.current) mediaInputRef.current.value = "";
    if (homeMediaInputRef.current) homeMediaInputRef.current.value = "";
  };

  const publishPost = (event, shouldNavigate = true) => {
    event.preventDefault();

    if (!postText.trim() && !postMedia) {
      setPostError("Write something or add an image/video first.");
      return;
    }

    const newPost = {
      id: Date.now(),
      user: currentUserName,
      username: currentUsername,
      avatar: currentAvatar,
      time: "Just now",
      text: postText.trim(),
      likes: 0,
      comments: 0,
      views: 0,
      image: null,
      imageClass: "",
      mediaUrl: postMedia?.url || null,
      mediaType: postMedia?.type || null,
    };

    setPosts((previous) => [newPost, ...previous]);
    setPostText("");
    setPostMedia(null);
    setPostError("");

    if (mediaInputRef.current) mediaInputRef.current.value = "";
    if (homeMediaInputRef.current) homeMediaInputRef.current.value = "";

    if (shouldNavigate) navigate("Home");
  };

  const publishHomePost = (event) => {
    publishPost(event, false);
  };

  /* =========================================
     COMMENTS
  ========================================= */

  const openComments = (post) => setActiveCommentsPost(post);
  const closeComments = () => setActiveCommentsPost(null);

  const submitComment = (event, postId) => {
    event.preventDefault();

    const text = (commentDrafts[postId] || "").trim();
    if (!text) return;

    const newComment = {
      id: Date.now(),
      user: currentUserName,
      avatar: currentAvatar,
      text,
      time: "Just now",
    };

    setCommentsByPost((previous) => ({
      ...previous,
      [postId]: [...(previous[postId] || []), newComment],
    }));

    setPosts((previous) =>
      previous.map((post) =>
        post.id === postId
          ? { ...post, comments: post.comments + 1 }
          : post
      )
    );

    setCommentDrafts((previous) => ({
      ...previous,
      [postId]: "",
    }));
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

  const filteredNotifications = notificationFilter === "All"
    ? notificationData
    : notificationData.filter((item) => item.type === notificationFilter);

  const markNotificationRead = (id) => {
    setReadNotifications((prev) => prev.includes(id) ? prev : [...prev, id]);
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
    { name: "Communities", icon: Users },
    { name: "Create", icon: Plus },
    { name: "Library", icon: Library },
    { name: "Notifications", icon: Bell },
    { name: "Messages", icon: MessageCircle },
  ];

  /* AUTH GATE */
  if (authLoading) {
    return (
      <div className="vyra-auth-page">
        <div className="vyra-auth-brand">
          <div className="vyra-auth-brand-mark">✦</div>
          <h1>vyra.</h1>
          <p>Loading your world...</p>
        </div>
      </div>
    );
  }

  if (!authUser) {
    return (
      <AuthScreen
        onLogin={handleLogin}
        onSignup={handleSignup}
        loading={authSubmitting}
        error={authError}
        message={authMessage}
      />
    );
  }

  return (
    <div className={`app-shell ${theme === "light" ? "light-mode" : ""}`}>
      {activeTab === "Server" && activeCommunity ? (
        <ServerView
          community={activeCommunity}
          channel={activeChannel}
          categories={communityCategories}
          uncategorizedChannels={uncategorizedChannels}
          members={communityMembers}
          messages={serverMessages}
          onSend={sendServerMessage}
          onBack={leaveServer}
          onSelectChannel={selectCommunityChannel}
          loading={serverLoading}
          error={serverError}
          expanded={serverSidebarExpanded}
          setExpanded={setServerSidebarExpanded}
          onNavigate={navigate}
          onSwitchServer={switchServer}
          communities={joinedCommunities}
          theme={theme}
          toggleTheme={toggleTheme}
          profile={profile}
          onSignOut={handleSignOut}
        />
      ) : (
        <>
          <aside className={`sidebar ${showMobileMenu ? "mobile-open" : ""}`}>
            <button className="brand-mark" onClick={() => navigate("Home")} title="Vyra home">
              <span>✦</span><strong>vyra.</strong>
            </button>

            <nav className="sidebar-navigation">
              {navItems.map(({ name, icon: Icon }) => (
                <button
                  key={name}
                  className={`sidebar-nav-item ${activeTab === name ? "active" : ""}`}
                  onClick={() => navigate(name)}
                >
                  <Icon size={20} />
                  <span>{name}</span>
                  {name === "Notifications" && unreadCount > 0 && (
                    <span className="sidebar-count">{unreadCount}</span>
                  )}
                </button>
              ))}
            </nav>

            <div className="sidebar-divider" />

            <div className="sidebar-profile">
              <button className="sidebar-profile-button" onClick={() => navigate("Profile")}>
                <span className="sidebar-profile-avatar">{currentAvatar}</span>
                <span className="sidebar-profile-name">
                  <strong>{currentUserName}</strong>
                  <small>{currentUsername}</small>
                </span>
                <ChevronRight size={17} />
              </button>
            </div>

            <div className="sidebar-bottom">
              <button className="sidebar-button" title="Sign out" onClick={handleSignOut}>
                <User size={19} />
              </button>
              <button className="sidebar-button" onClick={toggleTheme} title="Change theme">
                {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
              </button>
            </div>
          </aside>

          <main className="main-area">
            <header className="topbar">
              <button
                className="mobile-menu-button"
                onClick={() => setShowMobileMenu((value) => !value)}
                aria-label="Toggle sidebar"
              >
                <Menu size={20} />
              </button>

              <div className="topbar-search">
                <Search size={19} />
                <input
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  onFocus={() => {
                    if (activeTab === "Home") navigate("Explore");
                  }}
                  placeholder="Search Vyra..."
                />
              </div>

              <div className="topbar-right">
                <button className="icon-button" title="Discover"><Sparkles size={20} /></button>
                <button className="icon-button" onClick={toggleTheme} title="Change theme">
                  {theme === "dark" ? <Moon size={21} /> : <Sun size={21} />}
                </button>
                <button className="my-avatar" onClick={() => navigate("Profile")} title="Your profile">
                  {currentAvatar}
                </button>
              </div>
            </header>

            <div className="page-content">
              {/* HOME */}
              {activeTab === "Home" && (
                <div className="home-layout">
                  <section className="feed">
                    <div className="welcome">
                      <div className="welcome-copy">
                        <h1>Hey {currentUserName} ♡</h1>
                        <p className="welcome-subtitle">Welcome back to Vyra.</p>
                        <p className="welcome-tagline">Discover. Create. Belong.</p>
                        <button className="welcome-button" onClick={() => navigate("Explore")}>
                          Explore more <ChevronRight size={16} />
                        </button>
                      </div>
                      <div className="welcome-art" aria-hidden="true">
                        <span className="welcome-star star-one">✦</span>
                        <span className="welcome-star star-two">✧</span>
                        <span className="welcome-star star-three">✦</span>
                        <span className="welcome-moon">☾</span>
                        <span className="welcome-flower">✿</span>
                      </div>
                    </div>

                    <form className="create-post" onSubmit={publishHomePost}>
                      <div className="my-avatar">{currentAvatar}</div>
                      <input
                        className="post-input"
                        value={postText}
                        onChange={(event) => {
                          setPostText(event.target.value);
                          setPostError("");
                        }}
                        placeholder="Create a post..."
                        aria-label="Write a post"
                      />
                      <input
                        ref={homeMediaInputRef}
                        type="file"
                        accept="image/*,video/*"
                        hidden
                        onChange={handleMediaSelect}
                      />
                      <button
                        type="button"
                        className="create-post-icon"
                        onClick={() => homeMediaInputRef.current?.click()}
                        title="Add image or video"
                      >
                        <ImagePlus size={19} />
                      </button>
                      <button
                        type="button"
                        className="create-post-icon"
                        onClick={() => setPostText((previous) => previous + " ♡")}
                        title="Add emoji"
                      >
                        <Smile size={19} />
                      </button>
                      <button
                        type="button"
                        className="create-post-icon"
                        onClick={() => setPostText((previous) => previous + "\n")}
                        title="Add a new line"
                      >
                        <PenLine size={19} />
                      </button>
                      <button type="submit" className="post-send-button" title="Publish post">
                        <Send size={18} />
                      </button>
                    </form>

                    {postMedia && (
                      <div className="home-post-preview">
                        {postMedia.type === "video" ? (
                          <video src={postMedia.url} controls playsInline />
                        ) : (
                          <img src={postMedia.url} alt="Post attachment preview" />
                        )}
                        <button type="button" onClick={removePostMedia} title="Remove attachment">
                          <X size={17} />
                        </button>
                      </div>
                    )}

                    {postError && <p className="post-error">{postError}</p>}

                    <div className="home-section-heading">
                      <h2>Your communities</h2>
                      <button className="text-button" onClick={() => navigate("Communities")}>
                        See all <ChevronRight size={15} />
                      </button>
                    </div>

                    {communityError && <p className="post-error">{communityError}</p>}

                    <div className="home-community-row">
                      {communityLoading ? (
                        <p>Loading your communities...</p>
                      ) : joinedCommunities.length === 0 ? (
                        <p>You haven't joined any communities yet.</p>
                      ) : (
                        joinedCommunities.map((community) => (
                          <button
                            className="home-community-card"
                            key={community.id}
                            onClick={() => openCommunity(community)}
                          >
                            <strong>{community.name}</strong>
                            <small>
                              {Number(community.member_count || 0).toLocaleString()} members
                            </small>
                          </button>
                        ))
                      )}
                    </div>

                    <div className="feed-heading">
                      <div>
                        <h2>Your feed</h2>
                        <p>A little bit of everything you follow.</p>
                      </div>
                      <button className="feed-sort">For you <ChevronRight size={14} /></button>
                    </div>

                    {posts.map((post) => (
                      <article className="post-card" key={post.id}>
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

                        {post.text && <p className="post-text">{post.text}</p>}

                        {post.mediaUrl ? (
                          <div className="post-uploaded-media">
                            {post.mediaType === "video" ? (
                              <video src={post.mediaUrl} controls playsInline />
                            ) : (
                              <img src={post.mediaUrl} alt="Post upload" />
                            )}
                          </div>
                        ) : post.image ? (
                          <div className={`post-image ${post.imageClass || ""}`}>
                            <span>{post.image}</span><i>✧</i>
                          </div>
                        ) : null}

                        <div className="post-actions">
                          <button
                            className={liked.includes(post.id) ? "action-liked" : ""}
                            onClick={() => toggleLike(post.id)}
                          >
                            <Heart size={18} fill={liked.includes(post.id) ? "currentColor" : "none"} />
                            {post.likes + (liked.includes(post.id) ? 1 : 0)}
                          </button>
                          <button onClick={() => openComments(post)}>
                            <MessageCircle size={18} />{post.comments}
                          </button>
                          <button><Eye size={18} />{post.views.toLocaleString()}</button>
                          <button
                            className={`save-action ${saved.includes(post.id) ? "action-saved" : ""}`}
                            onClick={() => toggleSave(post.id)}
                            title="Save post"
                          >
                            <Bookmark size={18} fill={saved.includes(post.id) ? "currentColor" : "none"} />
                          </button>
                          <button title="Share"><Send size={17} /></button>
                        </div>
                      </article>
                    ))}
                  </section>

                  <aside className="right-rail">
                    <div className="whats-new-panel">
                      <div className="panel-heading"><h2>✦ What's new?</h2></div>
                      {whatsNew.map((item) => (
                        <button className="whats-new-item" key={item.title}>
                          <span className="whats-new-image">{item.image}</span>
                          <span className="whats-new-copy">
                            <strong>{item.title}</strong><small>{item.time}</small>
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="trending-panel">
                      <div className="panel-heading"><h2><TrendingUp size={17} /> Trending now</h2></div>
                      <div className="trending-tags">
                        {trendingTags.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => {
                              setSearchValue(tag);
                              navigate("Explore");
                            }}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="discover-panel">
                      <div className="panel-heading">
                        <div>
                          <p className="eyebrow">NEW CONNECTIONS</p>
                          <h2>People to discover</h2>
                        </div>
                      </div>

                      {people.filter((person) => !dismissed.includes(person.name)).map((person) => (
                        <div className="person-card" key={person.name}>
                          <div className="person-avatar">{person.avatar}</div>
                          <div className="person-info">
                            <strong className="person-name">{person.name}</strong>
                            <span className="person-username">{person.username}</span>
                            <div className="person-stats">
                              <span><strong>{person.followers.toLocaleString()}</strong>Followers</span>
                              <span><strong>{person.following.toLocaleString()}</strong>Following</span>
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
                              aria-label={`Dismiss ${person.name}`}
                            >
                              <X size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </aside>
                </div>
              )}

              {/* EXPLORE */}
              {activeTab === "Explore" && (
                <section className="explore-page">
                  <div className="page-hero explore-hero">
                    <div>
                      <p className="eyebrow">A WORLD OF POSSIBILITIES</p>
                      <h1>Explore Vyra</h1>
                      <p>Find communities, posts, and people you'll love.</p>
                    </div>
                    <div className="page-hero-decoration">✧</div>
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
                      <button className="see-all-categories" onClick={() => navigate("Categories")}>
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
                        <article className="trending-card" key={item.id || index}>
                          <div className="trending-image">
                            <span>{item.image}</span><span className="trending-label">✦ TRENDING</span>
                          </div>
                          <div className="trending-content">
                            <div className="post-header">
                              <div className="post-avatar">{item.avatar}</div>
                              <div className="post-user">
                                <strong>{item.user}</strong><span>{item.username}</span>
                              </div>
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
                    </div>

                    {communityLoading && <p>Loading communities...</p>}
                    {communityError && <p className="post-error">{communityError}</p>}

                    <div className="community-grid">
                      {communityList.map((community, index) => (
                        <article className="community-card" key={community.id}>
                          <div className={`community-banner ${["community-music", "community-gaming", "community-art", "community-cloud"][index % 4]}`}>
                            <span>✧</span><span>✿</span><span>☁</span>
                          </div>
                          <div className="community-details">
                            <div className="community-icon">{community.icon || "✦"}</div>
                            <h3>{community.name}</h3>
                            <p>{community.description || "A place to find your people."}</p>
                            <div className="community-footer">
                              <span>
                                <Users size={14} />
                                {Number(community.member_count || 0).toLocaleString()} members
                              </span>
                              <button onClick={() => openCommunity(community)}>
                                {community.is_member ? "Open" : "Join"} <ChevronRight size={13} />
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>

                    {!communityLoading && communityList.length === 0 && (
                      <p>No communities found yet. Be the first to create one!</p>
                    )}
                  </section>
                </section>
              )}

              {/* CATEGORIES */}
              {activeTab === "Categories" && (
                <section className="categories-page">
                  <button className="categories-back-button" onClick={() => navigate("Explore")}>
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

              {/* COMMUNITIES */}
              {activeTab === "Communities" && (
                <section className="explore-page communities-page">
                  <div className="page-hero">
                    <div>
                      <p className="eyebrow">FIND YOUR PEOPLE</p>
                      <h1>Communities</h1>
                      <p>Explore the places where you belong.</p>
                    </div>

                    <div className="page-hero-decoration">✧</div>

                    <button
                      type="button"
                      className="welcome-button create-community-page-button"
                      onClick={() => {
                        setCreateCommunityError("");
                        setShowCreateCommunity(true);
                      }}
                    >
                      <Plus size={17} />
                      Create Community
                    </button>
                  </div>

                  {communityLoading && <p>Loading communities...</p>}
                  {communityError && <p className="post-error">{communityError}</p>}

                  <div className="community-grid">
                    {communityList.map((community, index) => (
                      <article className="community-card community-card-expanded" key={community.id}>
                        <div className={`community-banner ${["community-music", "community-gaming", "community-art", "community-cloud"][index % 4]}`}>
                          <span>✧</span><span>✿</span><span>☁</span>
                        </div>
                        <div className="community-details">
                          <div className="community-icon">{community.icon || "✦"}</div>
                          <h3>{community.name}</h3>
                          <p>{community.description || "A place to find your people."}</p>
                          <div className="community-footer">
                            <span>
                              <Users size={15} />
                              {Number(community.member_count || 0).toLocaleString()} members
                            </span>
                            <button onClick={() => openCommunity(community)}>
                              {community.is_member ? "Open" : "Join"} <ChevronRight size={14} />
                            </button>
                          </div>
                          <div className="community-status-row">
                            <span className="community-caught-up">
                              {community.is_member ? "You're a member ♡" : "Discover this community"}
                            </span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>

                  {!communityLoading && communityList.length === 0 && (
                    <div className="messages-empty">
                      <div className="messages-empty-art"><Users size={34} /></div>
                      <h2>No communities yet.</h2>
                      <p>Start your own community or come back when more are available.</p>
                      <button
                        type="button"
                        className="welcome-button"
                        onClick={() => {
                          setCreateCommunityError("");
                          setShowCreateCommunity(true);
                        }}
                      >
                        <Plus size={17} /> Create your first community
                      </button>
                    </div>
                  )}
                </section>
              )}

              {/* CREATE PAGE */}

{/* CREATE HUB */}
{activeTab === "Create" && (
  <section className="messages-page">
    <div className="messages-heading">
      <p className="eyebrow">YOUR CREATIVE SPACE</p>
      <h1>Create something ✨</h1>
      <p>What would you like to share with Vyra?</p>
    </div>

    <div className="create-hub-grid">
      <button
        className="create-hub-card"
        onClick={() => navigate("Long Post")}
      >
        <span className="create-hub-icon">📝</span>
        <strong>Write a Long Post</strong>
        <small>Share your thoughts, stories, and ideas.</small>
      </button>

      <button
        className="create-hub-card"
        onClick={() => navigate("Upload Video")}
      >
        <span className="create-hub-icon">🎬</span>
        <strong>Upload a Video</strong>
        <small>Share videos with the Vyra community.</small>
      </button>

      <button
        className="create-hub-card"
        onClick={() => navigate("Share Photo")}
      >
        <span className="create-hub-icon">📸</span>
        <strong>Share a Photo</strong>
        <small>Give everyone a glimpse of your world.</small>
      </button>

      <button
        className="create-hub-card"
        onClick={() => navigate("Share Music")}
      >
        <span className="create-hub-icon">🎵</span>
        <strong>Share Music</strong>
        <small>Share music you're enjoying.</small>
      </button>
    </div>
  </section>
)}

{/* LONG POST PAGE */}
{activeTab === "Long Post" && (
  <section className="messages-page">
    <div className="messages-heading">
      <button
        className="creation-back-button"
        onClick={() => navigate("Create")}
      >
        ← Back to Create
      </button>

      <p className="eyebrow">YOUR CREATIVE SPACE</p>
      <h1>Write a Long Post ✨</h1>
      <p>Take your time and share something meaningful.</p>
    </div>

    <form className="create-post-page" onSubmit={publishPost}>
      <div className="create-post-author">
        <div className="my-avatar">{currentAvatar}</div>
        <div>
          <strong>{currentUserName}</strong>
          <small>{currentUsername}</small>
        </div>
      </div>

      <textarea
        value={postText}
        onChange={(event) => {
          setPostText(event.target.value);
          setPostError("");
        }}
        placeholder={`What's on your mind, ${currentUserName}?`}
      />

      {postMedia && (
        <div className="post-media-preview">
          {postMedia.type === "video" ? (
            <video src={postMedia.url} controls playsInline />
          ) : (
            <img src={postMedia.url} alt="Upload preview" />
          )}

          <button
            type="button"
            onClick={removePostMedia}
            title="Remove media"
          >
            <X size={18} />
          </button>

          <small>{postMedia.name}</small>
        </div>
      )}

      {postError && <p className="post-error">{postError}</p>}

      <input
        ref={mediaInputRef}
        type="file"
        accept="image/*,video/*"
        hidden
        onChange={handleMediaSelect}
      />

      <div className="create-post-tools">
        <button
          type="button"
          onClick={() => mediaInputRef.current?.click()}
        >
          <ImagePlus size={18} /> Add image/video
        </button>

        <button
          type="button"
          onClick={() =>
            setPostText((previous) => previous + " ♡")
          }
        >
          <Smile size={18} /> Add emoji
        </button>

        <button
          type="button"
          onClick={() =>
            setPostText((previous) => previous + "\n")
          }
        >
          <PenLine size={18} /> Add text
        </button>

        <button type="submit" className="welcome-button">
          Publish Long Post <Send size={16} />
        </button>
      </div>
    </form>
  </section>
)}

{/* UPLOAD VIDEO PAGE */}
{activeTab === "Upload Video" && (
  <section className="messages-page">
    <div className="messages-heading">
      <button
        className="creation-back-button"
        onClick={() => navigate("Create")}
      >
        ← Back to Create
      </button>

      <p className="eyebrow">SHARE YOUR MOMENTS</p>
      <h1>Upload a Video 🎬</h1>
      <p>Share a video with the Vyra community.</p>
    </div>

    <div className="creation-placeholder">
      <span>🎥</span>
      <h2>Video uploads</h2>
      <p>We'll build your video upload page here.</p>
    </div>
  </section>
)}

{/* SHARE PHOTO PAGE */}
{activeTab === "Share Photo" && (
  <section className="messages-page">
    <div className="messages-heading">
      <button
        className="creation-back-button"
        onClick={() => navigate("Create")}
      >
        ← Back to Create
      </button>

      <p className="eyebrow">CAPTURED MOMENTS</p>
      <h1>Share a Photo 📸</h1>
      <p>Share your favorite pictures with Vyra.</p>
    </div>

    <div className="creation-placeholder">
      <span>🖼️</span>
      <h2>Photo sharing</h2>
      <p>We'll build your photo upload page here.</p>
    </div>
  </section>
)}

{/* SHARE MUSIC PAGE */}
{activeTab === "Share Music" && (
  <section className="messages-page">
    <div className="messages-heading">
      <button
        className="creation-back-button"
        onClick={() => navigate("Create")}
      >
        ← Back to Create
      </button>

      <p className="eyebrow">SOUNDTRACK YOUR WORLD</p>
      <h1>Share Music 🎵</h1>
      <p>Share songs and music you're enjoying.</p>
    </div>

    <div className="creation-placeholder">
      <span>🎶</span>
      <h2>Music sharing</h2>
      <p>We'll build your music sharing page here.</p>
    </div>
  </section>
)}

              {/* LIBRARY */}
              {activeTab === "Library" && (
                <section className="messages-page">
                  <div className="messages-heading">
                    <p className="eyebrow">YOUR SAVED CORNER</p>
                    <h1>Library</h1>
                    <p>Posts you've saved for later.</p>
                  </div>

                  {saved.length === 0 ? (
                    <div className="messages-empty">
                      <div className="messages-empty-art"><Bookmark size={34} /></div>
                      <h2>Your library is waiting.</h2>
                      <p>Save posts you love and they'll appear here.</p>
                    </div>
                  ) : posts.filter((post) => saved.includes(post.id)).map((post) => (
                    <article className="post-card" key={post.id}>
                      <div className="post-header">
                        <div className="post-avatar">{post.avatar}</div>
                        <div className="post-user">
                          <strong>{post.user}</strong>
                          <span>{post.username} · {post.time}</span>
                        </div>
                      </div>
                      {post.text && <p className="post-text">{post.text}</p>}
                      {post.mediaUrl ? (
                        <div className="post-uploaded-media">
                          {post.mediaType === "video" ? (
                            <video src={post.mediaUrl} controls playsInline />
                          ) : (
                            <img src={post.mediaUrl} alt="Saved post" />
                          )}
                        </div>
                      ) : post.image ? (
                        <div className={`post-image ${post.imageClass || ""}`}>
                          <span>{post.image}</span><i>✧</i>
                        </div>
                      ) : null}
                      <div className="post-actions">
                        <button
                          className={`save-action ${saved.includes(post.id) ? "action-saved" : ""}`}
                          onClick={() => toggleSave(post.id)}
                          title="Remove from saved posts"
                        >
                          <Bookmark size={18} fill={saved.includes(post.id) ? "currentColor" : "none"} />
                          Saved
                        </button>
                      </div>
                    </article>
                  ))}
                </section>
              )}

              {/* MUSIC */}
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
                          <button onClick={() => setMusicSection("Taste Test")}>
                            Start taste test <ChevronRight size={16} />
                          </button>
                        </div>
                        <div className="music-hero-art">♫</div>
                      </div>

                      <div className="music-stats">
                        <div><Heart size={19} /><strong>{musicLiked.length}</strong><span>Liked songs</span></div>
                        <div><Music size={19} /><strong>{musicDisliked.length}</strong><span>Disliked songs</span></div>
                        <div><Users size={19} /><strong>{musicMatches.length}</strong><span>Music matches</span></div>
                      </div>

                      <div className="music-section-heading">
                        <h2>Start discovering</h2>
                        <p>Explore what Vyra Music has to offer.</p>
                      </div>

                      <div className="music-feature-grid">
                        <button onClick={() => setMusicSection("Taste Test")}>
                          <span>💗</span><strong>Music Taste Test</strong><small>Find out what you love.</small>
                        </button>
                        <button onClick={() => setMusicSection("Music Matches")}>
                          <span>👥</span><strong>Find Music People</strong><small>Meet people with similar taste.</small>
                        </button>
                        <button onClick={() => setMusicSection("My Library")}>
                          <span>🎵</span><strong>Your Music Library</strong><small>Keep track of your favorites.</small>
                        </button>
                        <button onClick={() => setMusicSection("Trending")}>
                          <span>✧</span><strong>Trending Music</strong><small>See what's popular.</small>
                        </button>
                      </div>
                    </>
                  )}

                  {musicSection === "Taste Test" && (
                    <div className="taste-test-page">
                      <div className="music-section-heading">
                        <h2>Discover your music taste</h2>
                        <p>Listen, decide, and let Vyra learn your preferences.</p>
                      </div>
                      <div className="taste-progress">
                        <div style={{ width: `${((musicIndex + 1) / sampleSongs.length) * 100}%` }} />
                      </div>
                      <p className="taste-counter">SONG {musicIndex + 1} OF {sampleSongs.length}</p>
                      <div className="taste-song-card">
                        <div className="taste-song-art">{sampleSongs[musicIndex].emoji}</div>
                        <div className="taste-song-info">
                          <span>{sampleSongs[musicIndex].genre}</span>
                          <h2>{sampleSongs[musicIndex].title}</h2>
                          <p>{sampleSongs[musicIndex].artist}</p>
                        </div>
                        <div className="taste-preview-placeholder">
                          <Headphones size={17} /><span>Song previews coming next!</span>
                        </div>
                      </div>
                      <div className="taste-voting">
                        <button className="taste-dislike" onClick={() => voteSong(false)}>
                          <X size={22} /><span>Not for me</span>
                        </button>
                        <button className="taste-like" onClick={() => voteSong(true)}>
                          <Heart size={22} /><span>I like it</span>
                        </button>
                      </div>
                      <p className="taste-hint">Your choices help Vyra understand your music taste.</p>
                      <button className="music-reset-button" onClick={() => setMusicIndex(0)}>Restart test</button>
                    </div>
                  )}

                  {musicSection === "My Library" && (
                    <div className="library-columns">
                      <div className="library-panel">
                        <h3>💗 Liked songs ({musicLiked.length})</h3>
                        {musicLiked.length === 0 ? (
                          <p>You haven't liked any songs yet.</p>
                        ) : musicLiked.map((song) => (
                          <div className="library-song" key={song.title}>
                            <span>{song.emoji}</span>
                            <div><strong>{song.title}</strong><small>{song.artist}</small></div>
                          </div>
                        ))}
                      </div>
                      <div className="library-panel">
                        <h3>👎 Disliked songs ({musicDisliked.length})</h3>
                        {musicDisliked.length === 0 ? (
                          <p>You haven't disliked any songs yet.</p>
                        ) : musicDisliked.map((song) => (
                          <div className="library-song" key={song.title}>
                            <span>{song.emoji}</span>
                            <div><strong>{song.title}</strong><small>{song.artist}</small></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {musicSection === "Music Matches" && (
                    <div className="music-match-grid">
                      {musicMatches.map((person) => (
                        <div className="music-match-card" key={person.username}>
                          <div className="music-match-avatar">{person.avatar}</div>
                          <h3>{person.name}</h3>
                          <span>{person.username}</span>
                          <div className="compatibility">
                            <strong>{person.compatibility}%</strong>
                            <small>Music compatibility</small>
                          </div>
                          <p>{person.shared}</p>
                          <button>View profile</button>
                        </div>
                      ))}
                    </div>
                  )}

                  {musicSection === "Trending" && (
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
                  )}
                </section>
              )}

              {/* NOTIFICATIONS */}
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
                    {filteredNotifications.length > 0 ? (
                      filteredNotifications.map((notification) => {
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
                            {notification.preview && (
                              <div className="notification-preview">{notification.preview}</div>
                            )}
                            {!isRead && <span className="notification-unread-dot" />}
                          </button>
                        );
                      })
                    ) : (
                      <div className="notification-empty">
                        <div className="notification-empty-icon"><Bell size={28} /></div>
                        <h2>No {notificationFilter.toLowerCase()} yet</h2>
                        <p>When you get new {notificationFilter.toLowerCase()} notifications, they'll show up here.</p>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* PROFILE */}
              {activeTab === "Profile" && (
                <section className="profile-page">
                  <div className="profile-cover">
                    <span>✧</span><span>✿</span><span>☁</span><span>✦</span>
                  </div>
                  <div className="profile-card">
                    <div className="profile-avatar">{currentAvatar}</div>
                    <div className="profile-details">
                      <p className="eyebrow">YOUR LITTLE CORNER</p>
                      <h1>{currentUserName}</h1>
                      <p>{currentUsername}</p>
                      <p className="profile-bio">{currentBio}</p>
                      <div className="profile-stats">
                        <span><strong>{posts.filter((post) => post.username === currentUsername).length}</strong> Posts</span>
                        <span><strong>0</strong> Followers</span>
                        <span><strong>0</strong> Following</span>
                      </div>
                    </div>
                    <button className="profile-edit-button" onClick={handleSignOut}>
                      Sign out
                    </button>
                  </div>
                  <div className="profile-posts-empty">
                    <div>✧</div>
                    <h2>Your story starts here.</h2>
                    <p>Your posts will appear here when you share something.</p>
                  </div>
                </section>
              )}

              {/* MESSAGES */}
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
        </>
      )}

      {/* CREATE COMMUNITY MODAL */}
      {showCreateCommunity && (
        <CreateCommunityModal
          onClose={() => {
            if (!creatingCommunity) {
              setShowCreateCommunity(false);
              setCreateCommunityError("");
            }
          }}
          onCreate={handleCreateCommunity}
          creating={creatingCommunity}
          error={createCommunityError}
        />
      )}

      {/* COMMENTS POP-UP */}
      {activeCommentsPost && createPortal(
        <div
          className="comments-modal-overlay"
          onClick={closeComments}
          role="presentation"
        >
          <section
            className="comments-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="comments-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="comments-modal-header">
              <div>
                <span className="comments-modal-eyebrow">THE CONVERSATION</span>
                <h2 id="comments-modal-title">Comments <span>♡</span></h2>
                <p>{activeCommentsPost.comments} comments</p>
              </div>

              <button
                className="comments-close-button"
                onClick={closeComments}
                type="button"
                aria-label="Close comments"
              >
                <X size={19} />
              </button>
            </div>

            <div className="comments-modal-post">
              <div className="comments-modal-post-avatar">{activeCommentsPost.avatar}</div>
              <div>
                <strong>{activeCommentsPost.user}</strong>
                <p>{activeCommentsPost.text || "Shared a post."}</p>
              </div>
            </div>

            <div className="comments-modal-list">
              {(commentsByPost[activeCommentsPost.id] || []).length === 0 ? (
                <div className="comments-empty">
                  <span>☾</span>
                  <h3>It's quiet in here...</h3>
                  <p>Be the first to leave a little comment ♡</p>
                </div>
              ) : (
                commentsByPost[activeCommentsPost.id].map((comment) => (
                  <div className="popup-comment" key={comment.id}>
                    <div className="popup-comment-avatar">{comment.avatar}</div>
                    <div className="popup-comment-content">
                      <div className="popup-comment-heading">
                        <strong>{comment.user}</strong><span>{comment.time}</span>
                      </div>
                      <p>{comment.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              className="comments-modal-form"
              onSubmit={(event) => submitComment(event, activeCommentsPost.id)}
            >
              <div className="comments-modal-avatar">{currentAvatar}</div>
              <input
                value={commentDrafts[activeCommentsPost.id] || ""}
                onChange={(event) =>
                  setCommentDrafts((previous) => ({
                    ...previous,
                    [activeCommentsPost.id]: event.target.value,
                  }))
                }
                placeholder="Write something sweet..."
                aria-label="Write a comment"
              />
              <button type="submit" title="Send comment" aria-label="Send comment">
                <Send size={18} />
              </button>
            </form>
          </section>
        </div>,
        document.body
      )}
    </div>
  );
}

export default App;