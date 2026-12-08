import Head from "next/head";
import NextLink from "next/link";
import { Box, Button, Card, CardContent, Container, Grid, Typography } from "@mui/material";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import LoginIcon from "@mui/icons-material/Login";
import { DashboardLayout } from "../components/dashboard-layout";

const actions = [
  {
    title: "Team managers",
    text: "See every school's team manager, check who is verified, and open their matches.",
    href: "/tmanager-list",
    cta: "Open the list",
    icon: <FormatListBulletedIcon />,
  },
  {
    title: "Create a school",
    text: "Register a new school with its details so its team manager can be added.",
    href: "/create-school",
    cta: "Add a school",
    icon: <AddCircleOutlineIcon />,
  },
  {
    title: "Sign in",
    text: "SLC staff sign in to manage schools, team managers and fixtures.",
    href: "/login",
    cta: "Go to sign in",
    icon: <LoginIcon />,
  },
];

const Page = () => (
  <>
    <Head>
      <title>Overview | crickSLeven</title>
    </Head>
    <Box component="main" sx={{ flexGrow: 1, py: { xs: 5, md: 8 } }}>
      <Container maxWidth="lg">
        {/* hero: a floodlit scoreboard headline */}
        <Box sx={{ position: "relative", mb: { xs: 5, md: 7 } }}>
          <Typography color="primary.light" sx={{ mb: 1.5, fontWeight: 600 }}>
            Sri Lanka Cricket, school season
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.4rem", sm: "3.2rem", md: "4.2rem" },
              maxWidth: 820,
              mb: 2.5,
              background: "linear-gradient(90deg, #E8ECFF 0%, #E8ECFF 55%, #FFD58A 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Every school team, one dashboard.
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 600, fontSize: "1.1rem" }}>
            crickSLeven helps SLC staff register schools, verify team managers and keep match
            records in one place.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {actions.map((a) => (
            <Grid item xs={12} md={4} key={a.href}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      color: "primary.light",
                      border: "1px solid rgba(255,184,77,0.4)",
                      backgroundColor: "rgba(255,184,77,0.08)",
                      mb: 2.5,
                    }}
                  >
                    {a.icon}
                  </Box>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {a.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mb: 3, flexGrow: 1 }}>
                    {a.text}
                  </Typography>
                  <Box>
                    <NextLink href={a.href} passHref>
                      <Button component="a" variant="outlined">
                        {a.cta}
                      </Button>
                    </NextLink>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  </>
);

Page.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;

export default Page;
