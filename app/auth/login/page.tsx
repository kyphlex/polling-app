import LoginForm from '../../../components/LoginForm';

export const metadata = {
  title: 'Login - Authentication Demo',
  description: 'Login to your account',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <LoginForm />
    </div>
  );
}