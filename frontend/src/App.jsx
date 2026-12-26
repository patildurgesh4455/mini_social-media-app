import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from '@mui/material';
import { fetchCurrentUser, fetchPosts } from './api';
import Navbar from './components/Navbar';
import AuthForm from './components/AuthForm';
import CreatePost from './components/CreatePost';
import PostCard from './components/PostCard';
import ProfileSidebar from './components/ProfileSidebar';
import FeaturedHighlights from './components/FeaturedHighlights';
import RightSidebar from './components/RightSidebar';

const POSTS_PER_PAGE = 6;

function App() {
  const [user, setUser] = useState(null);
  const [authModalMode, setAuthModalMode] = useState(null);

  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'images' | 'mine'
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  const [loadingFeed, setLoadingFeed] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [feedError, setFeedError] = useState('');

  const composerRef = useRef(null);

  // Restore saved session on first load
  useEffect(() => {
    const token = localStorage.getItem('minisocial_token');
    if (!token) return;

    fetchCurrentUser()
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem('minisocial_token');
        setUser(null);
      });
  }, []);

  const loadFeed = useCallback(
    async ({ targetPage = 1, activeFilter = filter, append = false, activeUser = user } = {}) => {
      if (append) setLoadingMore(true);
      else setLoadingFeed(true);
      setFeedError('');

      try {
        const data = await fetchPosts({
          page: targetPage,
          limit: POSTS_PER_PAGE,
          filter: activeFilter,
          userId: activeUser?.id || '',
        });

        setPosts((prev) => (append ? [...prev, ...data.posts] : data.posts));
        setPage(data.page);
        setTotal(data.total);
        setHasMore(data.hasMore);
      } catch (err) {
        setFeedError(err.message);
      } finally {
        setLoadingFeed(false);
        setLoadingMore(false);
      }
    },
    [filter, user]
  );

  useEffect(() => {
    loadFeed({ targetPage: 1, activeFilter: filter, append: false, activeUser: user });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, user?.id]);

  // Live summary stats for the left profile sidebar
  const stats = useMemo(() => {
    const likes = posts.reduce((sum, p) => sum + (p.likes?.length || 0), 0);
    const comments = posts.reduce((sum, p) => sum + (p.comments?.length || 0), 0);
    return { posts: total, likes, comments };
  }, [posts, total]);

  function handleAuthSuccess(token, loggedInUser) {
    localStorage.setItem('minisocial_token', token);
    setUser(loggedInUser);
    setAuthModalMode(null);
  }

  function handleLogout() {
    localStorage.removeItem('minisocial_token');
    setUser(null);
    if (filter === 'mine') setFilter('all');
  }

  function handlePostCreated(newPost) {
    if (filter === 'images' && !newPost.image) {
      setFilter('all');
      return;
    }
    setPosts((prev) => [newPost, ...prev]);
    setTotal((prev) => prev + 1);
  }

  function handlePostUpdated(updatedPost) {
    setPosts((prev) =>
      prev.map((post) => (post._id === updatedPost._id ? updatedPost : post))
    );
  }

  function handlePostDeleted(postId) {
    setPosts((prev) => prev.filter((post) => post._id !== postId));
    setTotal((prev) => Math.max(0, prev - 1));
  }

  function handleNavigateFeed() {
    setFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleFocusComposer() {
    if (!user) {
      setAuthModalMode('login');
      return;
    }
    composerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    composerRef.current?.querySelector('textarea')?.focus();
  }

  return (
    <Box sx={{ minHeight: '100vh', pb: { xs: 10, sm: 6 } }}>
      <Navbar
        user={user}
        onOpenAuth={setAuthModalMode}
        onLogout={handleLogout}
        onNavigateFeed={handleNavigateFeed}
        onFocusComposer={handleFocusComposer}
      />

      {/* Responsive 3-column layout: Left Sidebar | Main Feed | Right Sidebar */}
      <Container maxWidth="lg" sx={{ pt: 3 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: '240px minmax(0, 1fr)',
              lg: '260px minmax(0, 1fr) 280px',
            },
            gap: 3,
            alignItems: 'start',
          }}
        >
          {/* Left Sidebar (hidden on very small phones to keep feed first) */}
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <ProfileSidebar
              user={user}
              filter={filter}
              stats={stats}
              onSelectFilter={setFilter}
              onOpenAuth={setAuthModalMode}
              onFocusComposer={handleFocusComposer}
            />
          </Box>

          {/* Center Main Feed */}
          <Stack spacing={2.5} sx={{ minWidth: 0 }}>
            {/* 4-Card Featured Highlights with fixed images & hover effects */}
            <FeaturedHighlights />

            <CreatePost
              user={user}
              composerRef={composerRef}
              onPostCreated={handlePostCreated}
              onRequireAuth={setAuthModalMode}
            />

            {/* Filter Chips */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1}>
              <Stack direction="row" spacing={1}>
                <Chip
                  label="All Posts"
                  clickable
                  color={filter === 'all' ? 'primary' : 'default'}
                  variant={filter === 'all' ? 'filled' : 'outlined'}
                  onClick={() => setFilter('all')}
                  sx={{ fontWeight: 600, bgcolor: filter === 'all' ? undefined : '#fff' }}
                />
                <Chip
                  label="With Photos"
                  clickable
                  color={filter === 'images' ? 'primary' : 'default'}
                  variant={filter === 'images' ? 'filled' : 'outlined'}
                  onClick={() => setFilter('images')}
                  sx={{ fontWeight: 600, bgcolor: filter === 'images' ? undefined : '#fff' }}
                />
                {user && (
                  <Chip
                    label="My Posts"
                    clickable
                    color={filter === 'mine' ? 'primary' : 'default'}
                    variant={filter === 'mine' ? 'filled' : 'outlined'}
                    onClick={() => setFilter('mine')}
                    sx={{ fontWeight: 600, bgcolor: filter === 'mine' ? undefined : '#fff' }}
                  />
                )}
              </Stack>

              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                {total} {total === 1 ? 'post' : 'posts'}
              </Typography>
            </Stack>

            {feedError && (
              <Alert
                severity="error"
                action={
                  <Button
                    color="inherit"
                    size="small"
                    onClick={() => loadFeed({ targetPage: 1, activeFilter: filter, append: false })}
                  >
                    Retry
                  </Button>
                }
              >
                {feedError}
              </Alert>
            )}

            {loadingFeed ? (
              <Card>
                <CardContent sx={{ py: 5, textAlign: 'center' }}>
                  <CircularProgress size={30} />
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                    Loading feed...
                  </Typography>
                </CardContent>
              </Card>
            ) : posts.length === 0 ? (
              <Card>
                <CardContent sx={{ py: 5, textAlign: 'center' }}>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    No posts yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {filter === 'mine'
                      ? 'You have not shared anything yet. Create your first post above!'
                      : filter === 'images'
                        ? 'No photo posts yet. Upload an image to get started!'
                        : 'Be the first person to share a post with the community.'}
                  </Typography>
                </CardContent>
              </Card>
            ) : (
              <Stack spacing={2}>
                {posts.map((post) => (
                  <PostCard
                    key={post._id}
                    post={post}
                    currentUser={user}
                    onPostUpdated={handlePostUpdated}
                    onPostDeleted={handlePostDeleted}
                    onRequireAuth={setAuthModalMode}
                  />
                ))}
              </Stack>
            )}

            {!loadingFeed && hasMore && (
              <Box sx={{ textAlign: 'center', pt: 1 }}>
                <Button
                  variant="outlined"
                  disabled={loadingMore}
                  onClick={() => loadFeed({ targetPage: page + 1, append: true })}
                >
                  {loadingMore ? 'Loading more...' : 'Load More Posts'}
                </Button>
              </Box>
            )}
          </Stack>

          {/* Right Sidebar (desktop lg+) */}
          <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
            <RightSidebar posts={posts} />
          </Box>
        </Box>
      </Container>

      {authModalMode && (
        <AuthForm
          initialMode={authModalMode}
          onClose={() => setAuthModalMode(null)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}
    </Box>
  );
}

export default App;
