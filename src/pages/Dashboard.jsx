import Layout from "../components/Layout";
import { Typography } from "@mui/material";

function Dashboard() {
  return (
    <Layout>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Welcome Admin
      </Typography>

      <Typography sx={{ mb: 4 }}>
        Manage your products and categories.
      </Typography>
    </Layout>
  );
}

export default Dashboard;
