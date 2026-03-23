import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = ({ user, onLogout }) => {
  const notifications = [
    {
      id: 1,
      title: '欢迎辞',
      content: '会议欢迎辞',
      image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=welcome%20speech%20icon%20traditional%20chinese%20building%20circle%20outline&image_size=square'
    },
    {
      id: 2,
      title: '组织结构',
      content: '会议组织结构',
      image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=organization%20structure%20icon%20traditional%20chinese%20pagoda%20circle%20outline&image_size=square'
    },
    {
      id: 3,
      title: '参会须知',
      content: '参会注意事项',
      image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=conference%20guidelines%20icon%20modern%20building%20circle%20outline&image_size=square'
    },
    {
      id: 4,
      title: '会议信息',
      content: '会议详细信息',
      image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=conference%20information%20icon%20bridge%20landmark%20circle%20outline&image_size=square'
    },
    {
      id: 5,
      title: '会议日程',
      content: '会议日程安排',
      image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=conference%20schedule%20icon%20traditional%20chinese%20gate%20circle%20outline&image_size=square'
    },
    {
      id: 6,
      title: '交通信息',
      content: '交通指南',
      image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=transportation%20information%20icon%20train%20station%20circle%20outline&image_size=square'
    },
    {
      id: 7,
      title: '扫码注册',
      content: '扫描二维码注册',
      image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=QR%20code%20registration%20icon%20colorful%20building%20circle%20outline&image_size=square'
    }
  ];

  return (
    <div>
      <nav className="navbar">
        <div className="container">
          <h1>通知通告</h1>
          <div className="user-info">
            <span>欢迎, {user?.username}</span>
            <button onClick={onLogout}>退出</button>
          </div>
        </div>
      </nav>
      <div className="container">
        <div className="header">
          <img 
            src="https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=2025%20Hubei%20Provincial%20Medical%20Association%20Parenteral%20and%20Enteral%20Nutrition%20Society%20Academic%20Annual%20Meeting%20banner%20Wuhan%20city%20skyline%20with%20traditional%20Chinese%20pagoda%20blue%20background&image_size=landscape_16_9" 
            alt="2025年湖北省医学会肠外肠内营养学分学会学术年会"
          />
        </div>
        <div className="notification-grid">
          {notifications.map(notification => (
            <Link to={`/notification/${notification.id}`} key={notification.id} style={{ textDecoration: 'none' }}>
              <div className="notification-item">
                <img src={notification.image} alt={notification.title} />
                <div className="content">
                  <h3>{notification.title}</h3>
                  <p>{notification.content}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;