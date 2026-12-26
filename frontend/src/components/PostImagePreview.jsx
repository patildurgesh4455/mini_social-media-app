import React, { useState } from 'react';
import { Box, Chip, Dialog, DialogContent, IconButton } from '@mui/material';
import ZoomInRoundedIcon from '@mui/icons-material/ZoomInRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

// Component 1: Fixed-size post image with smooth hover zoom and full-view lightbox
function PostImagePreview({ src, alt, height = { xs: 240, sm: 340 } }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Box
        onClick={() => setOpen(true)}
        sx={{
          position: 'relative',
          height,
          width: '100%',
          borderRadius: 3.5,
          overflow: 'hidden',
          border: '1px solid #e2e8f0',
          bgcolor: '#f1f5f9',
          cursor: 'pointer',
          '&:hover .post-img': {
            transform: 'scale(1.045)',
          },
          '&:hover .zoom-badge': {
            opacity: 1,
            transform: 'translateY(0)',
          },
        }}
      >
        <Box
          component="img"
          src={src}
          alt={alt}
          loading="lazy"
          className="post-img"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover', // Keeps every post image crisp with fixed height
            display: 'block',
            transition: 'transform 0.35s ease',
          }}
        />

        {/* Subtle hover badge */}
        <Chip
          className="zoom-badge"
          icon={<ZoomInRoundedIcon sx={{ color: '#fff !important', fontSize: 16 }} />}
          label="View photo"
          size="small"
          sx={{
            position: 'absolute',
            bottom: 12,
            right: 12,
            bgcolor: 'rgba(15, 23, 42, 0.72)',
            color: '#fff',
            backdropFilter: 'blur(6px)',
            fontWeight: 600,
            fontSize: '0.74rem',
            opacity: 0,
            transform: 'translateY(6px)',
            transition: 'opacity 0.22s ease, transform 0.22s ease',
          }}
        />
      </Box>

      {/* Full-size image lightbox dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: { bgcolor: '#0f172a', borderRadius: 3, overflow: 'hidden' },
          },
        }}
      >
        <IconButton
          onClick={() => setOpen(false)}
          aria-label="Close preview"
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            zIndex: 2,
            bgcolor: 'rgba(255,255,255,0.16)',
            color: '#fff',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.28)' },
          }}
        >
          <CloseRoundedIcon />
        </IconButton>
        <DialogContent sx={{ p: 0, display: 'grid', placeItems: 'center', bgcolor: '#0f172a' }}>
          <Box
            component="img"
            src={src}
            alt={alt}
            sx={{ width: '100%', maxHeight: '82vh', objectFit: 'contain', display: 'block' }}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}

export default PostImagePreview;
