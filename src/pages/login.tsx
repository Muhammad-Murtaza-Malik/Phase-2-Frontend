import React from 'react';
import AuthForms from '../components/AuthForms';
import Layout from '../components/Layout';

const LoginPage: React.FC = () => {
  return (
    <Layout title="Login">
      <AuthForms type="login" />
    </Layout>
  );
};

export default LoginPage;