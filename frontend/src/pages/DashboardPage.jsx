import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
    const { logout } = useAuth();

    return (
        <div className="dashboard-page">
            <header className="dashboard-header">
                <div className="header-content">
                    <Link to="/" className="logo">ThinkAloud<span>.ai</span></Link>
                    <button className="btn btn-outline" onClick={logout}>Logout</button>
                </div>
            </header>

            <main className="dashboard-main">
                <div className="dashboard-content">
                    <h1>Welcome to ThinkAloud.ai! 🎉</h1>
                    <p>You're successfully logged in. This is your dashboard.</p>

                    <div className="dashboard-card">
                        <h2>🚀 Coming Soon</h2>
                        <ul>
                            <li>DSA Problem Sets</li>
                            <li>AI Think-Aloud Sessions</li>
                            <li>Progress Tracking</li>
                            <li>Interview Preparation</li>
                        </ul>
                    </div>
                </div>
            </main>
        </div>
    );
}
