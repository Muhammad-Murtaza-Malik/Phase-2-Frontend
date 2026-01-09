import React from 'react';
import AuthForms from '../components/AuthForms';
import Layout from '../components/Layout';

const RegisterPage: React.FC = () => {
  return (
    <Layout title="Register">
      <AuthForms type="register" />
    </Layout>
  );
};

export default RegisterPage;