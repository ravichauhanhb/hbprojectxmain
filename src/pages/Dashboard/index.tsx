import AuthorizedLayout from "../../components/layouts/authorized";
import Dashboard from "../../features/users/components/Dashboard";

const DashboardPage = () => {
  return (
    <AuthorizedLayout>
      <Dashboard />
    </AuthorizedLayout>
  );
};

export default DashboardPage;
