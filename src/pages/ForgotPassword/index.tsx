import { lazy } from 'react';
import UnAuthorizedLayout from '../../components/layouts/unAuthorized';

const ForgotPassword = lazy(() => import('../../features/users/components/ForgotPassword'));

const ForgotPasswordPage = () => {
  return (
    <UnAuthorizedLayout>
      <ForgotPassword />
    </UnAuthorizedLayout>
  );
};

export default ForgotPasswordPage;
