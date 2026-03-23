import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const NotificationDetail = ({ user, onLogout }) => {
  const { id } = useParams();
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    // 模拟获取通知详情
    const notifications = [
      {
        id: 1,
        title: '欢迎辞',
        content: '尊敬的各位专家、学者：\n\n欢迎参加2025年湖北省医学会肠外肠内营养学分学会学术年会！\n\n本次会议由湖北省医学会主办，华中科技大学同济医学院附属同济医院承办，将于2025年6月30日-7月1日在湖北武汉召开。\n\n我们诚挚地邀请您拨冗出席，共同探讨肠外肠内营养学领域的最新进展，分享学术成果，促进学科发展。\n\n期待与您相聚武汉！',
        image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=welcome%20speech%20icon%20traditional%20chinese%20building%20circle%20outline&image_size=square',
        date: '2025-06-01'
      },
      {
        id: 2,
        title: '组织结构',
        content: '大会组织结构：\n\n主办单位：湖北省医学会\n承办单位：华中科技大学同济医学院附属同济医院\n\n大会主席：陈安民教授\n执行主席：马丁教授\n\n学术委员会：由省内知名专家组成\n组织委员会：负责会议的组织和协调工作',
        image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=organization%20structure%20icon%20traditional%20chinese%20pagoda%20circle%20outline&image_size=square',
        date: '2025-06-01'
      },
      {
        id: 3,
        title: '参会须知',
        content: '参会须知：\n\n1. 会议时间：2025年6月30日-7月1日\n2. 会议地点：武汉市某酒店\n3. 报到时间：6月30日 8:00-14:00\n4. 报到地点：酒店大堂\n\n5. 会议注册费：\n   - 正式代表：800元/人\n   - 学生代表：400元/人（需提供学生证）\n\n6. 住宿安排：会议统一安排住宿，费用自理。',
        image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=conference%20guidelines%20icon%20modern%20building%20circle%20outline&image_size=square',
        date: '2025-06-01'
      },
      {
        id: 4,
        title: '会议信息',
        content: '会议信息：\n\n会议主题：肠外肠内营养的最新进展与临床应用\n\n会议内容：\n1. 特邀专家讲座\n2. 学术论文交流\n3. 病例讨论\n4. 新技术、新方法展示\n\n会议学分：参会代表可获得国家级继续教育学分。',
        image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=conference%20information%20icon%20bridge%20landmark%20circle%20outline&image_size=square',
        date: '2025-06-01'
      },
      {
        id: 5,
        title: '会议日程',
        content: '会议日程：\n\n6月30日：\n- 08:00-14:00 报到\n- 14:30-17:30 开幕式及特邀报告\n- 18:00-20:00 欢迎晚宴\n\n7月1日：\n- 08:00-12:00 学术论文交流\n- 13:30-16:30 病例讨论及新技术展示\n- 16:30-17:00 闭幕式',
        image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=conference%20schedule%20icon%20traditional%20chinese%20gate%20circle%20outline&image_size=square',
        date: '2025-06-01'
      },
      {
        id: 6,
        title: '交通信息',
        content: '交通信息：\n\n会议酒店地址：武汉市江汉区解放大道123号\n\n交通方式：\n1. 机场：乘坐机场大巴到汉口火车站，换乘地铁2号线到江汉路站，步行10分钟即到。\n2. 火车站：\n   - 汉口站：乘坐地铁2号线到江汉路站，步行10分钟即到。\n   - 武昌站：乘坐地铁4号线到洪山广场站，换乘2号线到江汉路站，步行10分钟即到。\n   - 武汉站：乘坐地铁4号线到洪山广场站，换乘2号线到江汉路站，步行10分钟即到。',
        image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=transportation%20information%20icon%20train%20station%20circle%20outline&image_size=square',
        date: '2025-06-01'
      },
      {
        id: 7,
        title: '扫码注册',
        content: '扫码注册：\n\n请扫描下方二维码进行会议注册：\n\n[二维码图片]\n\n注册流程：\n1. 扫描二维码进入注册页面\n2. 填写个人信息\n3. 缴纳注册费\n4. 完成注册\n\n如有疑问，请联系会议秘书处：\n电话：027-12345678\n邮箱：conference@example.com',
        image: 'https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=QR%20code%20registration%20icon%20colorful%20building%20circle%20outline&image_size=square',
        date: '2025-06-01'
      }
    ];

    const foundNotification = notifications.find(n => n.id === parseInt(id));
    setNotification(foundNotification);
  }, [id]);

  if (!notification) {
    return <div className="container">加载中...</div>;
  }

  return (
    <div>
      <nav className="navbar">
        <div className="container">
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
            <h1>通知通告</h1>
          </Link>
          <div className="user-info">
            <span>欢迎, {user?.username}</span>
            <button onClick={onLogout}>退出</button>
          </div>
        </div>
      </nav>
      <div className="container">
        <div className="notification-detail">
          <h2>{notification.title}</h2>
          <img src={notification.image} alt={notification.title} />
          <div className="content">
            {notification.content.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="meta">
            <p>发布日期: {notification.date}</p>
          </div>
          <div style={{ marginTop: '20px' }}>
            <Link to="/" style={{ color: '#4CAF50', textDecoration: 'none' }}>
              返回首页
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationDetail;