import NextLink from "next/link";
import { Box, Button, Card, CardContent, Typography } from "@mui/material";

// Match editing hasn't been built yet: say so plainly instead of showing an empty page.
export const MtchEditResults = () => (
  <Card>
    <CardContent>
      <Typography variant="h6" sx={{ mb: 1 }}>
        Match editing is coming soon
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3, maxWidth: 560 }}>
        You&apos;ll be able to update fixtures, teams and results for this team manager here. For now,
        go back to the team managers list.
      </Typography>
      <Box>
        <NextLink href="/tmanager-list" passHref>
          <Button component="a" variant="contained">
            Back to team managers
          </Button>
        </NextLink>
      </Box>
    </CardContent>
  </Card>
);
