import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../api/auth';

export default function ForgotPasswordPage() {
    const [step, setStep] = useState('request'); // request, reset
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRequest = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await authAPI.forgotPassword({ email });
            setStep('reset');
            setSuccess('If email exists, OTP has been sent.');
        } catch (err) {
            setError(err.response?.data?.detail || 'Request failed');
        } finally {
            setLoading(false);
        }
    };

    const handleReset = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await authAPI.resetPassword({
                email,
                otp,
                new_password: newPassword,
            });
            setSuccess('Password reset successful!');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.detail || 'Reset failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <Link to="/" className="auth-logo">ThinkAloud<span>.ai</span></Link>
                        {step === 'request' ? (
                            <>
                                <h1>Forgot password?</h1>
                                <p>Enter your email to receive a reset OTP</p>
                            </>
                        ) : (
                            <>
                                <h1>Reset password</h1>
                                <p>Enter OTP and your new password</p>
                            </>
                        )}
                    </div>

                    {step === 'request' ? (
                        <form onSubmit={handleRequest} className="auth-form">
                            {error && <div className="auth-error">{error}</div>}

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    required
                                />
                            </div>

                            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                                {loading ? 'Sending...' : 'Send OTP'}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleReset} className="auth-form">
                            {error && <div className="auth-error">{error}</div>}
                            {success && <div className="auth-success">{success}</div>}

                            <div className="form-group">
                                <label htmlFor="otp">Enter OTP</label>
                                <input
                                    id="otp"
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    placeholder="1234"
                                    maxLength={4}
                                    className="otp-input"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="newPassword">New Password</label>
                                <input
                                    id="newPassword"
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="••••••••"
                                    minLength={8}
                                    required
                                />
                            </div>

                            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                                {loading ? 'Resetting...' : 'Reset Password'}
                            </button>
                        </form>
                    )}

                    <div className="auth-footer">
                        <p>Remember your password? <Link to="/login">Sign in</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
