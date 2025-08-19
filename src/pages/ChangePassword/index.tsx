import { lazy } from "react";
import UnAuthorizedLayout from "../../components/layouts/unAuthorized";

const PageComponent = lazy(
  () => import("../../features/users/components/ChangePassword")
);

const ChangePassword = () => {
  return (
    <UnAuthorizedLayout>
      <PageComponent />
    </UnAuthorizedLayout>
  );
};

export default ChangePassword;
