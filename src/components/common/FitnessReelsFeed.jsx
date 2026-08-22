import React, { useEffect, useRef, useState } from "react";
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Disc3,
  Flame,
  Heart,
  MessageCircle,
  Music,
  Pause,
  Play,
  Quote,
  Search,
  Send,
  Share2,
  Sparkles,
  UserPlus,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import { FITNESS_REELS, REELS_CATEGORIES } from "../../constants/reelsData";

export default function FitnessReelsFeed({ compact = false }) {
  const [activeCategory, setActiveCategory] = useState("🔥 All & Trending");
  const [searchQuery, setSearchQuery] = useState("");
  const [likedReels, setLikedReels] = useState({});
  const [savedReels, setSavedReels] = useState({});
  const [followingAthletes, setFollowingAthletes] = useState({});
  const [mutedStates, setMutedStates] = useState({});
  const [activeModalIndex, setActiveModalIndex] = useState(null);
  const [showShareToast, setShowShareToast] = useState(false);
  const [doubleTapHeart, setDoubleTapHeart] = useState(null);
  const [commentsMap, setCommentsMap] = useState({});
  const [commentInput, setCommentInput] = useState("");
  const [showCommentPanel, setShowCommentPanel] = useState(false);

  const videoRefs = useRef({});
  const modalVideoRef = useRef(null);

  // Filtered Reels Catalog
  const filteredReels = FITNESS_REELS.filter((reel) => {
    const matchesCategory =
      activeCategory === "🔥 All & Trending" ||
      reel.category === activeCategory ||
      (activeCategory.includes("Motivation") &&
        reel.category.includes("Motivation")) ||
      (activeCategory.includes("Heavy PRs") &&
        reel.category.includes("Heavy PRs")) ||
      (activeCategory.includes("HIIT") && reel.category.includes("HIIT")) ||
      (activeCategory.includes("Calisthenics") &&
        reel.category.includes("Calisthenics")) ||
      (activeCategory.includes("Fat Loss") &&
        reel.category.includes("Fat Loss")) ||
      (activeCategory.includes("Mobility") &&
        reel.category.includes("Mobility"));

    const matchesSearch =
      searchQuery.trim() === "" ||
      reel.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reel.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reel.athlete.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reel.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reel.musicTrack.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const reelsToDisplay = compact ? filteredReels.slice(0, 4) : filteredReels;

  function toggleLike(id, e) {
    if (e) e.stopPropagation();
    setLikedReels((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function toggleSave(id, e) {
    if (e) e.stopPropagation();
    setSavedReels((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function toggleFollow(athlete, e) {
    if (e) e.stopPropagation();
    setFollowingAthletes((prev) => ({
      ...prev,
      [athlete]: !prev[athlete],
    }));
  }

  function toggleMute(id, e) {
    if (e) e.stopPropagation();
    const isMuted = mutedStates[id] !== false; // default true
    setMutedStates((prev) => ({ ...prev, [id]: !isMuted }));
    if (videoRefs.current[id]) {
      videoRefs.current[id].muted = !isMuted;
    }
  }

  function handleShare(reel, e) {
    if (e) e.stopPropagation();
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 2500);
  }

  function handleDoubleTap(id) {
    setLikedReels((prev) => ({ ...prev, [id]: true }));
    setDoubleTapHeart(id);
    setTimeout(() => setDoubleTapHeart(null), 800);
  }

  function handleOpenModal(index) {
    setActiveModalIndex(index);
  }

  function handleCloseModal() {
    setActiveModalIndex(null);
    setShowCommentPanel(false);
  }

  function handleNextModalReel() {
    if (activeModalIndex === null) return;
    setActiveModalIndex((prev) => (prev + 1) % filteredReels.length);
  }

  function handlePrevModalReel() {
    if (activeModalIndex === null) return;
    setActiveModalIndex(
      (prev) => (prev - 1 + filteredReels.length) % filteredReels.length
    );
  }

  function handleAddComment(reelId) {
    if (!commentInput.trim()) return;
    const newComment = {
      id: Date.now(),
      user: "You (@athlete)",
      text: commentInput.trim(),
      time: "Just now",
    };
    setCommentsMap((prev) => ({
      ...prev,
      [reelId]: [newComment, ...(prev[reelId] || [])],
    }));
    setCommentInput("");
  }

  // Keyboard navigation for Fullscreen Reels
  useEffect(() => {
    function handleKeyDown(e) {
      if (activeModalIndex === null) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        handleNextModalReel();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        handlePrevModalReel();
      } else if (e.key === "Escape") {
        handleCloseModal();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalIndex, filteredReels.length]);

  const activeReel =
    activeModalIndex !== null ? filteredReels[activeModalIndex] : null;

  return (
    <div className={`fitness-reels-section ${compact ? "compact" : ""}`}>
      {/* Toast Notification */}
      {showShareToast && (
        <div className="reels-share-toast">
          <Check size={16} color="var(--lime)" />
          <span>Reel link copied to clipboard!</span>
        </div>
      )}

      {/* Header Bar */}
      <div className="reels-section-head">
        <div className="reels-title-wrap">
          <Flame size={24} color="var(--track-red)" />
          <div>
            <h3 className="reels-heading">
              {compact
                ? "Athlete Reels & Daily Motivation"
                : "Athlete Reels & Motivation Feed (105+ Shorts)"}
            </h3>
            <p className="reels-sub">
              Watch viral motivation, PR lift breakdowns, calisthenics, and high-intensity shorts from world-class athletes.
            </p>
          </div>
        </div>

        <div className="reels-head-stats">
          <span className="reels-live-chip">
            <Sparkles size={13} /> {filteredReels.length} Active Reels
          </span>
        </div>
      </div>

      {/* Search & Category Filter Navigation */}
      {!compact && (
        <div className="reels-controls-bar">
          {/* Search Input */}
          <div className="reels-search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search quotes, coaches, audio tracks (#cbum, #deadlift)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="reels-search-input"
            />
            {searchQuery && (
              <button
                className="search-clear-btn"
                onClick={() => setSearchQuery("")}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Category Filter Chips */}
          <div className="reels-categories-chips" role="tablist">
            {REELS_CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`reel-cat-chip ${
                  activeCategory === cat ? "active" : ""
                }`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Instagram 9:16 Reels Grid */}
      <div className="reels-cards-scroll-container">
        {reelsToDisplay.length === 0 ? (
          <div className="no-reels-found glass-card">
            <Quote size={32} color="var(--slate)" />
            <h4>No Reels Found Matching "{searchQuery}"</h4>
            <p>Try searching for #mindset, #power, or clear your filters.</p>
            <button
              className="primary-action small"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("🔥 All & Trending");
              }}
            >
              Reset Search & Filters
            </button>
          </div>
        ) : (
          reelsToDisplay.map((reel, idx) => {
            const isLiked = likedReels[reel.id];
            const isSaved = savedReels[reel.id];
            const isMuted = mutedStates[reel.id] !== false;
            const isFollowing = followingAthletes[reel.athlete];

            return (
              <article
                key={reel.id}
                className="fitness-reel-card glass-card"
                onClick={() => handleOpenModal(idx)}
                onDoubleClick={() => handleDoubleTap(reel.id)}
              >
                <div className="reel-video-wrapper">
                  <video
                    ref={(el) => (videoRefs.current[reel.id] = el)}
                    className="reel-video-element"
                    src={reel.videoUrl}
                    poster={reel.poster}
                    loop
                    autoPlay
                    muted={isMuted}
                    playsInline
                  />
                  <div className="reel-video-overlay" />

                  {/* Double Tap Heart Animation */}
                  {doubleTapHeart === reel.id && (
                    <div className="double-tap-heart-pop">
                      <Heart size={64} fill="#ff2a5f" color="#ff2a5f" />
                    </div>
                  )}

                  {/* Top Bar: Tag & Sound Toggle */}
                  <div className="reel-top-bar">
                    <span className="reel-tag-pill">{reel.tag}</span>
                    <button
                      className="reel-sound-toggle"
                      onClick={(e) => toggleMute(reel.id, e)}
                      aria-label={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    </button>
                  </div>

                  {/* Right Side Social Actions Column */}
                  <div
                    className="reel-side-actions"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      className={`reel-action-btn ${isLiked ? "liked" : ""}`}
                      onClick={(e) => toggleLike(reel.id, e)}
                      aria-label="Like"
                    >
                      <Heart
                        size={22}
                        fill={isLiked ? "var(--track-red)" : "none"}
                        color={isLiked ? "var(--track-red)" : "#ffffff"}
                      />
                      <span>{isLiked ? "Liked" : reel.likes}</span>
                    </button>

                    <button
                      className="reel-action-btn"
                      onClick={() => handleOpenModal(idx)}
                      aria-label="Comments"
                    >
                      <MessageCircle size={22} />
                      <span>{reel.comments}</span>
                    </button>

                    <button
                      className={`reel-action-btn ${isSaved ? "saved" : ""}`}
                      onClick={(e) => toggleSave(reel.id, e)}
                      aria-label="Save"
                    >
                      <Bookmark
                        size={22}
                        fill={isSaved ? "var(--volt)" : "none"}
                        color={isSaved ? "var(--volt)" : "#ffffff"}
                      />
                      <span>Save</span>
                    </button>

                    <button
                      className="reel-action-btn"
                      onClick={(e) => handleShare(reel, e)}
                      aria-label="Share"
                    >
                      <Share2 size={22} />
                      <span>{reel.shares}</span>
                    </button>
                  </div>

                  {/* Quote Banner Box */}
                  <div className="reel-quote-chip">
                    <Quote size={12} color="var(--volt)" />
                    <span>"{reel.quote}"</span>
                  </div>

                  {/* Bottom Athlete Info & Caption */}
                  <div className="reel-bottom-info">
                    <div className="reel-athlete-row">
                      <strong className="reel-athlete-name">
                        {reel.athlete}
                      </strong>
                      <button
                        className={`reel-follow-chip ${
                          isFollowing ? "following" : ""
                        }`}
                        onClick={(e) => toggleFollow(reel.athlete, e)}
                      >
                        {isFollowing ? (
                          <>
                            <Check size={11} /> Following
                          </>
                        ) : (
                          <>
                            <UserPlus size={11} /> Follow
                          </>
                        )}
                      </button>
                    </div>

                    <h4 className="reel-video-title">{reel.title}</h4>
                    <p className="reel-caption-text">{reel.caption}</p>

                    {/* Audio Marquee Pill */}
                    <div className="reel-music-row">
                      <Disc3 size={13} className="rotating-disc" />
                      <div className="music-marquee-wrap">
                        <span className="music-marquee-text">
                          {reel.musicTrack}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Fullscreen Instagram Reels Player Modal */}
      {activeReel && (
        <div className="fullscreen-reel-modal-overlay" onClick={handleCloseModal}>
          <div
            className="fullscreen-reel-modal-card glass-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Navigation & Close */}
            <div className="modal-player-top">
              <span className="player-tag-pill">{activeReel.tag}</span>
              <div className="player-top-actions">
                <button
                  className="player-icon-btn"
                  onClick={(e) => toggleMute(activeReel.id, e)}
                >
                  {mutedStates[activeReel.id] !== false ? (
                    <VolumeX size={18} />
                  ) : (
                    <Volume2 size={18} />
                  )}
                </button>
                <button className="player-icon-btn close" onClick={handleCloseModal}>
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Video Container */}
            <div
              className="player-video-box"
              onDoubleClick={() => handleDoubleTap(activeReel.id)}
            >
              <video
                ref={modalVideoRef}
                className="fullscreen-video-element"
                src={activeReel.videoUrl}
                poster={activeReel.poster}
                loop
                autoPlay
                muted={mutedStates[activeReel.id] !== false}
                playsInline
              />
              <div className="player-video-gradient" />

              {/* Double Tap Heart Pop */}
              {doubleTapHeart === activeReel.id && (
                <div className="double-tap-heart-pop">
                  <Heart size={80} fill="#ff2a5f" color="#ff2a5f" />
                </div>
              )}

              {/* Up/Down Scroll Navigation Buttons */}
              <div className="player-nav-arrows">
                <button
                  className="player-arrow-btn"
                  onClick={handlePrevModalReel}
                  title="Previous Reel (Up Arrow)"
                >
                  <ChevronUp size={22} />
                </button>
                <button
                  className="player-arrow-btn"
                  onClick={handleNextModalReel}
                  title="Next Reel (Down Arrow)"
                >
                  <ChevronDown size={22} />
                </button>
              </div>

              {/* Right Side Social Bar */}
              <div className="player-side-actions">
                <button
                  className={`player-action-btn ${
                    likedReels[activeReel.id] ? "liked" : ""
                  }`}
                  onClick={(e) => toggleLike(activeReel.id, e)}
                >
                  <Heart
                    size={26}
                    fill={likedReels[activeReel.id] ? "var(--track-red)" : "none"}
                    color={likedReels[activeReel.id] ? "var(--track-red)" : "#ffffff"}
                  />
                  <span>{activeReel.likes}</span>
                </button>

                <button
                  className="player-action-btn"
                  onClick={() => setShowCommentPanel(!showCommentPanel)}
                >
                  <MessageCircle size={26} />
                  <span>{activeReel.comments}</span>
                </button>

                <button
                  className={`player-action-btn ${
                    savedReels[activeReel.id] ? "saved" : ""
                  }`}
                  onClick={(e) => toggleSave(activeReel.id, e)}
                >
                  <Bookmark
                    size={26}
                    fill={savedReels[activeReel.id] ? "var(--volt)" : "none"}
                    color={savedReels[activeReel.id] ? "var(--volt)" : "#ffffff"}
                  />
                  <span>Save</span>
                </button>

                <button
                  className="player-action-btn"
                  onClick={(e) => handleShare(activeReel, e)}
                >
                  <Share2 size={26} />
                  <span>{activeReel.shares}</span>
                </button>
              </div>

              {/* Bottom Quote & Info */}
              <div className="player-bottom-details">
                <div className="player-quote-card">
                  <Quote size={14} color="var(--volt)" />
                  <strong>"{activeReel.quote}"</strong>
                </div>

                <div className="player-athlete-row">
                  <span className="player-athlete-title">
                    {activeReel.athlete}
                  </span>
                  <button
                    className={`player-follow-btn ${
                      followingAthletes[activeReel.athlete] ? "following" : ""
                    }`}
                    onClick={(e) => toggleFollow(activeReel.athlete, e)}
                  >
                    {followingAthletes[activeReel.athlete] ? (
                      <>
                        <Check size={12} /> Following
                      </>
                    ) : (
                      <>
                        <UserPlus size={12} /> Follow
                      </>
                    )}
                  </button>
                </div>

                <h3 className="player-title">{activeReel.title}</h3>
                <p className="player-caption">{activeReel.caption}</p>

                <div className="player-music-track">
                  <Disc3 size={15} className="rotating-disc" />
                  <span>{activeReel.musicTrack}</span>
                </div>
              </div>
            </div>

            {/* Interactive Comment Drawer */}
            {showCommentPanel && (
              <div className="player-comments-drawer glass-card">
                <div className="comments-header">
                  <h4>Comments ({activeReel.comments})</h4>
                  <button
                    className="comments-close-btn"
                    onClick={() => setShowCommentPanel(false)}
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="comments-list">
                  <div className="comment-item">
                    <strong className="comment-author">
                      Coach Marcus (@marcus_lifts)
                    </strong>
                    <p className="comment-text">
                      Form is spot on. Keep that lat packing tight on the pull! 💪🔥
                    </p>
                    <span className="comment-time">2h ago</span>
                  </div>

                  <div className="comment-item">
                    <strong className="comment-author">
                      Elena Vance (@elena_boxing)
                    </strong>
                    <p className="comment-text">
                      That intensity is unreal! Adding this combo to tomorrow's circuit. 🥊
                    </p>
                    <span className="comment-time">4h ago</span>
                  </div>

                  {(commentsMap[activeReel.id] || []).map((c) => (
                    <div key={c.id} className="comment-item user-comment">
                      <strong className="comment-author">{c.user}</strong>
                      <p className="comment-text">{c.text}</p>
                      <span className="comment-time">{c.time}</span>
                    </div>
                  ))}
                </div>

                <div className="comment-input-row">
                  <input
                    type="text"
                    placeholder="Add a comment for the coach..."
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleAddComment(activeReel.id);
                    }}
                  />
                  <button
                    className="comment-send-btn"
                    onClick={() => handleAddComment(activeReel.id)}
                  >
                    <Send size={15} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

