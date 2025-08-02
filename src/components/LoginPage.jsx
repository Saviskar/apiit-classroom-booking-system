import React from "react";
import { useState } from "react";
import Input from "./Input.jsx";
import Button from "./Button.jsx"

const LoginPage = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });

  const handleSubmit = () => {
    onLogin(credentials);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            APIIT Classroom Booking System
          </h2>
          <p className="mt-2 text-sm text-gray-600">Sign in to your account</p>
        </div>

        <div className="bg-white py-8 px-6 shadow-lg rounded-lg">
          <div className="space-y-6">
            <Input
              label="Email"
              type="email"
              value={credentials.email}
              onChange={(e) =>
                setCredentials((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="Enter your email"
              required
            />
            <Input
              label="Password"
              type="password"
              value={credentials.password}
              onChange={(e) =>
                setCredentials((prev) => ({
                  ...prev,
                  password: e.target.value,
                }))
              }
              placeholder="Enter your password"
              required
            />
            <Button onClick={handleSubmit} className="w-full">
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
