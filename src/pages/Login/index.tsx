import { lazy } from 'react';
import UnAuthorizedLayout from '../../components/layouts/unAuthorized';

const Login = lazy(() => import('../../features/users/components/Login'));

const LoginPage = () => {
  return (
    <UnAuthorizedLayout>
      <Login />
    </UnAuthorizedLayout>
  );
};

export default LoginPage;
