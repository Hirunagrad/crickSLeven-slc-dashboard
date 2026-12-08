import { Box, Typography } from "@mui/material";

export const MatchEditToolbar = (props) => (
  <Box {...props}>
    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
      Team managers
    </Typography>
    <Typography variant="h4">Edit match</Typography>
  </Box>
);
