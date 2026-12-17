import { useState, useEffect, useCallback } from "react";
import api from "../api/api";
import socket from "../socket/socket";
import MonthlySales from "../components/MonthlySales";
import TopCustomers from "../components/TopCustomers";
import "../styles/dashboard.css";

const Dashboard = ({ onLogout }) => {
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [monthlySales, setMonthlySales] = useState([]);
  const [topCustomers, setTopCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async (showSpinner = false) => {
    try {
      if (showSpinner) {
        setLoading(true);
      }
      setError("");

      const [revenueRes, salesRes, customersRes] = await Promise.all([
        api.get("/analytics/revenue"),
        api.get("/analytics/monthly-sales"),
        api.get("/analytics/top-customers"),
      ]);

      setTotalRevenue(revenueRes.data.totalRevenue);
      setMonthlySales(salesRes.data);
      setTopCustomers(customersRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load dashboard data");
    } finally {
      if (showSpinner) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadDashboard(true);

    const handleNewOrder = () => {
      loadDashboard(false);
    };

    socket.auth = { token: localStorage.getItem("token") };
    socket.connect();
    socket.on("new-order", handleNewOrder);

    return () => {
      socket.off("new-order", handleNewOrder);
      socket.disconnect();
    };
  }, [loadDashboard]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header Section */}
      <div className="dashboard-header dashboard-header-row">
        <div>
          <h1 className="dashboard-title">Shopsphere Analytics Dashboard</h1>
          <p className="dashboard-subtitle">Premium insights with real-time updates</p>
        </div>
        {onLogout && (
          <button type="button" className="logout-button" onClick={onLogout}>
            Logout
          </button>
        )}
      </div>

      {error && (
        <div className="dashboard-error-banner">
          <span>{error}</span>
          <button type="button" className="retry-button" onClick={() => loadDashboard(true)}>
            Retry
          </button>
        </div>
      )}

      {/* Stats Grid */}
      <div className="stats-grid">
        {/* Revenue Card */}
        <div className="stat-card">
          <div className="stat-card-header">
            <h3 className="stat-card-title">Total Revenue</h3>
            <div className="stat-icon-container revenue-icon">
              <svg className="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="stat-value gold-text">
            ₹ {totalRevenue.toLocaleString()}
          </div>
          <p className="stat-description">All-time completed orders</p>
        </div>

        {/* Orders Card */}
        <div className="stat-card">
          <div className="stat-card-header">
            <h3 className="stat-card-title">Monthly Orders</h3>
            <div className="stat-icon-container orders-icon">
              <svg className="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>
          <div className="stat-value gold-text">
            {monthlySales.reduce((sum, month) => sum + (month.totalSales > 0 ? 1 : 0), 0)}
          </div>
          <p className="stat-description">Active sales months</p>
        </div>

        {/* Customers Card */}
        <div className="stat-card">
          <div className="stat-card-header">
            <h3 className="stat-card-title">Top Customers</h3>
            <div className="stat-icon-container customers-icon">
              <svg className="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
          <div className="stat-value gold-text">
            {topCustomers.length}
          </div>
          <p className="stat-description">High-value customers</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Monthly Sales Chart */}
        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Monthly Sales Performance</h3>
            <span className="chart-badge">Live Updates</span>
          </div>
          <div className="chart-content">
            <MonthlySales data={monthlySales} />
          </div>
        </div>

        {/* Top Customers List */}
        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Top Customers by Spending</h3>
            <span className="chart-badge">Royal Ranking</span>
          </div>
          <div style={{ maxHeight: "320px", overflowY: "auto" }}>
            <TopCustomers customers={topCustomers} />
          </div>
        </div>
      </div>

      {/* Live Indicator */}
      <div className="live-indicator">
        <div className="live-dot"></div>
        <span className="live-text">Live data streaming active</span>
      </div>
    </div>
  );
};

export default Dashboard;