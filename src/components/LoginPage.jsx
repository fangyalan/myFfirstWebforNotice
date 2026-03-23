import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showQR, setShowQR] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // 模拟登录
    onLogin({ username });
  };

  const generateQRCode = () => {
    setShowQR(true);
    // 模拟二维码有效期
    setTimeout(() => {
      setShowQR(false);
    }, 60000);
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>登录</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">用户名</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">密码</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <button type="submit">登录</button>
          </div>
        </form>
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <p>或使用扫码登录</p>
          <button 
            onClick={generateQRCode}
            style={{
              padding: '10px',
              backgroundColor: '#2196F3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            生成二维码
          </button>
        </div>
        {showQR && (
          <div className="qr-code-container">
            <QRCodeSVG value="https://example.com/login?token=123456" size={200} />
            <p>请使用手机扫描二维码登录</p>
            <p style={{ fontSize: '12px', color: '#999' }}>二维码将在60秒后失效</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;