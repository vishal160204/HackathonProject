import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../api/auth';
import { useAuth } from '../context/AuthContext';

export default function SignupPage() {
    const [step, setStep] = useState('signup'); // signup, verify
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        otp: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await authAPI.signup({
                username: formData.username,
                email: formData.email,
                password: formData.password,
            });
            setStep('verify');
        } catch (err) {
            setError(err.response?.data?.detail || 'Signup failed');
        } finally {
            setLoading(false);
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await authAPI.verifySignup({
                email: formData.email,
                otp: formData.otp,
            });
            login(response.data);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.detail || 'Verification failed');
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = async () => {
        setError('');
        try {
            await authAPI.resendOTP({ email: formData.email });
            setError('OTP resent successfully!');
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to resend OTP');
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <Link to="/" className="auth-logo">ThinkAloud<span>.ai</span></Link>
                        {step === 'signup' ? (
                            <>
                                <h1>Create your account</h1>
                                <p>Start mastering DSA with AI guidance</p>
                            </>
                        ) : (
                            <>
                                <h1>Verify your email</h1>
                                <p>Enter the 4-digit OTP sent to {formData.email}</p>
                            </>
                        )}
                    </div>

                    {step === 'signup' ? (
                        <form onSubmit={handleSignup} className="auth-form">
                            {error && <div className="auth-error">{error}</div>}

                            <div className="form-group">
                                <label htmlFor="username">Username</label>
                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="johndoe"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">Password</label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    minLength={8}
                                    required
                                />
                                <span className="form-hint">At least 8 characters</span>
                            </div>

                            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                                {loading ? 'Creating account...' : 'Create Account'}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerify} className="auth-form">
                            {error && <div className={error.includes('success') ? 'auth-success' : 'auth-error'}>{error}</div>}

                            <div className="form-group">
                                <label htmlFor="otp">Enter OTP</label>
                                <input
                                    id="otp"
                                    name="otp"
                                    type="text"
                                    value={formData.otp}
                                    onChange={handleChange}
                                    placeholder="1234"
                                    maxLength={4}
                                    className="otp-input"
                                    required
                                />
                            </div>

                            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                                {loading ? 'Verifying...' : 'Verify Email'}
                            </button>

                            <button type="button" className="btn btn-outline btn-full" onClick={handleResendOTP}>
                                Resend OTP
                            </button>
                        </form>
                    )}

                    <div className="auth-footer">
                        <p>Already have an account? <Link to="/login">Sign in</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
