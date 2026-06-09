<?php
/**
 * index.php — Main template, Portfolio Mạnh WordPress Theme
 */
?><!DOCTYPE html>
<html lang="vi" data-theme="">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Chuyên viên SEO 5+ năm kinh nghiệm. Kết quả thực chiến, số liệu minh bạch. Tăng organic traffic bền vững.">
  <meta name="robots" content="index, follow">

  <!-- Open Graph -->
  <meta property="og:type"        content="website">
  <meta property="og:title"       content="Portfolio Mạnh — Chuyên viên SEO">
  <meta property="og:description" content="Chuyên viên SEO 5+ năm. Kết quả thực chiến, số liệu minh bạch.">


  <?php wp_head(); ?>
</head>
<body>

<!-- ===== HEADER ===== -->
<header class="header" role="banner">
  <div class="container">
    <div class="header__inner">
      <a href="#hero" class="header__logo" aria-label="Trang chủ">Mạnh<span>.</span>SEO</a>
      <nav id="mainNav" class="nav" role="navigation" aria-label="Menu chính">
        <a href="#about"        class="nav__link">Về tôi</a>
        <a href="#stats"        class="nav__link">Thành tích</a>
        <a href="#skills"       class="nav__link">Kỹ năng</a>
        <a href="#case-studies" class="nav__link">Case Study</a>
        <a href="#services"     class="nav__link">Dịch vụ</a>
        <a href="#contact"      class="nav__link">Liên hệ</a>
      </nav>
      <div class="header__actions">
        <button id="themeToggle" class="theme-toggle" aria-label="Đổi chế độ sáng/tối">
          <span class="theme-toggle__thumb">☀️</span>
        </button>
        <button id="hamburger" class="hamburger" aria-label="Mở menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </div>
</header>

<!-- ===== HERO ===== -->
<section id="hero" class="hero section">
  <div class="container">
    <div class="hero__inner">
      <div class="hero__content">
        <div class="hero__tag">✦ Chuyên viên SEO · 5+ Năm</div>
        <h1 class="hero__name">
            Lê Xuân Mạnh
        </h1>
        <p class="hero__title">Chuyên viên SEO · Technical SEO · Content Strategy</p>
        <p class="hero__tagline">Tôi không chỉ đẩy từ khóa lên top — tôi xây dựng hệ sinh thái nội dung bền vững giúp website của bạn tăng organic traffic liên tục, ngay cả khi Google cập nhật thuật toán.</p>
        <div class="hero__ctas">
          <a href="#contact"      class="btn btn--primary">💬 Tư vấn miễn phí</a>
          <a href="#case-studies" class="btn btn--outline">📈 Xem Case Study</a>
        </div>
      </div>
      <div class="hero__visual" aria-hidden="true">
        <div class="hero__avatar-wrap">
          <div class="hero__avatar-bg">🧑‍💻</div>
          <div class="hero__avatar-ring"></div>
          <div class="hero__badge hero__badge--1"><span>+312%</span><small>Organic Traffic</small></div>
          <div class="hero__badge hero__badge--2"><span>#1</span><small>Google Rankings</small></div>
          <div class="hero__badge hero__badge--3"><span>850+</span><small>Keywords Top 3</small></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== ABOUT ===== -->
<section id="about" class="section section--alt">
  <div class="container">
    <div class="about__inner">
      <div class="about__img-wrap reveal reveal--left">
        <div class="about__img" role="img" aria-label="Ảnh chân dung">🧑‍💻</div>
        <div class="about__exp-badge">
          <span class="num">5+</span>
          <span class="lbl">Năm kinh nghiệm</span>
        </div>
      </div>
      <div class="about__content reveal reveal--right">
        <span class="section__eyebrow">Về tôi</span>
        <h2>Tôi nghĩ như Google,<br>viết cho con người</h2>
        <p>Tôi bắt đầu với SEO từ năm 2019, khi còn là sinh viên đam mê tìm hiểu tại sao một trang web có thể xuất hiện ở vị trí số 1 mà không cần chạy quảng cáo. Từ đó đến nay, tôi đã làm việc với hơn 45 dự án từ startup nhỏ đến doanh nghiệp vừa.</p>
        <p>Triết lý của tôi: SEO tốt = Nội dung hữu ích + Kỹ thuật vững + Hiểu người dùng. Tôi không dùng thủ thuật tắt lối — tôi xây dựng nền tảng bền vững, mang lại traffic chất lượng và chuyển đổi thực sự.</p>
        <p>Ngoài công việc, tôi thích chia sẻ kiến thức SEO qua blog cá nhân và tham gia cộng đồng SEO Việt Nam để cùng nhau nâng tầm ngành.</p>
        <div class="about__values">
          <div class="about__value"><div class="about__value-icon">🎯</div><h4>Kết quả đo lường được</h4><p>Mọi chiến lược đều gắn với KPI rõ ràng</p></div>
          <div class="about__value"><div class="about__value-icon">🔬</div><h4>Dựa trên dữ liệu</h4><p>Quyết định từ data, không từ cảm tính</p></div>
          <div class="about__value"><div class="about__value-icon">🌱</div><h4>Bền vững dài hạn</h4><p>Xây dựng traffic không phụ thuộc ads</p></div>
          <div class="about__value"><div class="about__value-icon">🤝</div><h4>Minh bạch tuyệt đối</h4><p>Báo cáo đầy đủ, không che giấu số liệu</p></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== STATS ===== -->
<section id="stats" class="section stats">
  <div class="container">
    <div class="section__header">
      <span class="section__eyebrow">Thành tích</span>
      <h2 class="section__title">Con số nói lên tất cả</h2>
      <p class="section__subtitle">Kết quả thực chiến sau 5+ năm làm SEO</p>
    </div>
    <div class="stats__grid">
      <div class="stat-card reveal delay-1">
        <div class="stat-card__icon">📁</div>
        <div class="stat-card__number"><span class="counter" data-target="45" data-suffix="+">0</span></div>
        <div class="stat-card__label">Dự án SEO</div>
      </div>
      <div class="stat-card reveal delay-2">
        <div class="stat-card__icon">📈</div>
        <div class="stat-card__number"><span class="counter" data-target="312" data-suffix="%">0</span></div>
        <div class="stat-card__label">Tăng Organic Traffic TB</div>
      </div>
      <div class="stat-card reveal delay-3">
        <div class="stat-card__icon">🏆</div>
        <div class="stat-card__number"><span class="counter" data-target="850" data-suffix="+">0</span></div>
        <div class="stat-card__label">Từ khóa Top 3</div>
      </div>
      <div class="stat-card reveal delay-4">
        <div class="stat-card__icon">⭐</div>
        <div class="stat-card__number"><span class="counter" data-target="4" data-suffix=".8">0</span></div>
        <div class="stat-card__label">Đánh giá trung bình</div>
      </div>
    </div>
  </div>
</section>

<!-- ===== SKILLS ===== -->
<section id="skills" class="section">
  <div class="container">
    <div class="section__header">
      <span class="section__eyebrow">Kỹ năng</span>
      <h2 class="section__title">Chuyên môn &amp; Công cụ</h2>
      <p class="section__subtitle">Bộ kỹ năng toàn diện từ kỹ thuật đến nội dung</p>
    </div>
    <div class="skills__grid">
      <div class="skill-card reveal delay-1">
        <div class="skill-card__icon">⚙️</div>
        <h3>Technical SEO</h3>
        <p>Audit kỹ thuật toàn diện: crawl budget, Core Web Vitals, Schema Markup, Canonical, Hreflang, Log File Analysis.</p>
        <div class="tags"><span class="tag">Core Web Vitals</span><span class="tag">Schema</span><span class="tag">Crawl Budget</span><span class="tag">Log Analysis</span></div>
      </div>
      <div class="skill-card reveal delay-2">
        <div class="skill-card__icon">🗺️</div>
        <h3>Topical Map &amp; Content</h3>
        <p>Xây dựng topical authority bằng nội dung clusters, internal linking có chiến lược và content gap analysis.</p>
        <div class="tags"><span class="tag">Topical Authority</span><span class="tag">Content Clusters</span><span class="tag">Content Gap</span><span class="tag">E-E-A-T</span></div>
      </div>
      <div class="skill-card reveal delay-3">
        <div class="skill-card__icon">🔍</div>
        <h3>Keyword Research</h3>
        <p>Phân tích search intent sâu, khai thác long-tail, phân tích đối thủ để tìm cơ hội từ khóa có giá trị cao.</p>
        <div class="tags"><span class="tag">Search Intent</span><span class="tag">Long-tail</span><span class="tag">Competitor Gap</span><span class="tag">SERP Analysis</span></div>
      </div>
      <div class="skill-card reveal delay-1">
        <div class="skill-card__icon">🔗</div>
        <h3>Internal Linking</h3>
        <p>Thiết kế kiến trúc internal link tối ưu PageRank flow, silo structure, giúp bot crawl và user navigate hiệu quả.</p>
        <div class="tags"><span class="tag">PageRank Flow</span><span class="tag">Silo Structure</span><span class="tag">Anchor Text</span><span class="tag">Link Audit</span></div>
      </div>
      <div class="skill-card reveal delay-2">
        <div class="skill-card__icon">📊</div>
        <h3>Phân tích &amp; Báo cáo</h3>
        <p>Dashboard theo dõi KPI real-time, phân tích attribution, đọc hiểu dữ liệu GSC, GA4 để ra quyết định chính xác.</p>
        <div class="tags"><span class="tag">GA4</span><span class="tag">GSC</span><span class="tag">Looker Studio</span><span class="tag">Data Studio</span></div>
      </div>
      <div class="skill-card reveal delay-3">
        <div class="skill-card__icon">🏗️</div>
        <h3>Local &amp; E-commerce SEO</h3>
        <p>Tối ưu Google Business Profile, local citation, product schema, category page optimization cho e-commerce.</p>
        <div class="tags"><span class="tag">GBP Optimization</span><span class="tag">Product Schema</span><span class="tag">Local Citation</span><span class="tag">Category SEO</span></div>
      </div>
    </div>
    <div class="tools-row" aria-label="Công cụ SEO">
      <div class="tool-badge"><span>🔵</span>Ahrefs</div>
      <div class="tool-badge"><span>🔴</span>Semrush</div>
      <div class="tool-badge"><span>🟢</span>Google Search Console</div>
      <div class="tool-badge"><span>🕷️</span>Screaming Frog</div>
      <div class="tool-badge"><span>🟡</span>Surfer SEO</div>
      <div class="tool-badge"><span>📊</span>Looker Studio</div>
      <div class="tool-badge"><span>🔎</span>Moz Pro</div>
      <div class="tool-badge"><span>⚡</span>PageSpeed Insights</div>
    </div>
  </div>
</section>

<!-- ===== CASE STUDIES ===== -->
<section id="case-studies" class="section case-studies">
  <div class="container">
    <div class="section__header">
      <span class="section__eyebrow">Case Study</span>
      <h2 class="section__title">Kết quả thực chiến</h2>
      <p class="section__subtitle">Mỗi con số đều có câu chuyện — đây là những dự án tôi tự hào nhất</p>
    </div>
    <div id="filter-tabs" class="filter-tabs" role="tablist">
      <button class="filter-btn active" data-filter="all">Tất cả</button>
      <button class="filter-btn" data-filter="ecommerce">E-Commerce</button>
      <button class="filter-btn" data-filter="fintech">Tài chính</button>
      <button class="filter-btn" data-filter="health">Sức khoẻ</button>
      <button class="filter-btn" data-filter="saas">SaaS / Tech</button>
    </div>
    <div id="cases-grid" class="case-studies__grid">

      <article class="case-card reveal delay-1" data-industry="ecommerce">
        <div class="case-card__header">
          <span class="case-card__industry">E-Commerce</span>
          <h3 class="case-card__title">Shop Thời Trang Nữ</h3>
          <p class="case-card__domain">thoitrangnuonline.vn</p>
        </div>
        <div class="case-card__body">
          <div class="case-card__step"><strong>Vấn đề</strong>Traffic giảm 60% sau Google Core Update. 80% trang category không index được. Tốc độ tải mobile chỉ 28/100.</div>
          <div class="case-card__step"><strong>Giải pháp</strong>Audit kỹ thuật toàn diện, xây lại sitemap, tối ưu Core Web Vitals, triển khai Product Schema, viết lại 120 trang category theo topical cluster.</div>
          <div class="case-card__step">
            <strong>Before / After — Traffic/tháng</strong>
            <div class="before-after">
              <div class="ba-row"><span class="ba-lbl">Trước</span><div class="ba-track"><div class="ba-fill ba-fill--before" data-width="22%"></div></div><span class="ba-val">8.200</span></div>
              <div class="ba-row"><span class="ba-lbl">Sau</span><div class="ba-track"><div class="ba-fill ba-fill--after" data-width="85%"></div></div><span class="ba-val">34.500</span></div>
            </div>
          </div>
          <div class="case-card__metrics">
            <div class="metric"><div class="metric__val">+321%</div><div class="metric__lbl">Organic Traffic</div></div>
            <div class="metric"><div class="metric__val">145</div><div class="metric__lbl">Từ khóa Top 3</div></div>
            <div class="metric"><div class="metric__val">6 tháng</div><div class="metric__lbl">Thời gian</div></div>
          </div>
        </div>
      </article>

      <article class="case-card reveal delay-2" data-industry="fintech">
        <div class="case-card__header">
          <span class="case-card__industry">Tài chính</span>
          <h3 class="case-card__title">Cổng Thông Tin Tài Chính</h3>
          <p class="case-card__domain">taichinh247.com</p>
        </div>
        <div class="case-card__body">
          <div class="case-card__step"><strong>Vấn đề</strong>Nội dung mỏng, thiếu E-E-A-T. Cạnh tranh cao với các trang lớn. Bounce rate 78%, thời gian trên trang chỉ 45 giây.</div>
          <div class="case-card__step"><strong>Giải pháp</strong>Xây dựng topical map 200+ bài viết theo cluster. Tối ưu E-E-A-T với author bio, cite nguồn uy tín. Internal linking toàn diện.</div>
          <div class="case-card__step">
            <strong>Before / After — Traffic/tháng</strong>
            <div class="before-after">
              <div class="ba-row"><span class="ba-lbl">Trước</span><div class="ba-track"><div class="ba-fill ba-fill--before" data-width="15%"></div></div><span class="ba-val">5.100</span></div>
              <div class="ba-row"><span class="ba-lbl">Sau</span><div class="ba-track"><div class="ba-fill ba-fill--after" data-width="92%"></div></div><span class="ba-val">62.800</span></div>
            </div>
          </div>
          <div class="case-card__metrics">
            <div class="metric"><div class="metric__val">+1131%</div><div class="metric__lbl">Organic Traffic</div></div>
            <div class="metric"><div class="metric__val">280</div><div class="metric__lbl">Từ khóa Top 5</div></div>
            <div class="metric"><div class="metric__val">9 tháng</div><div class="metric__lbl">Thời gian</div></div>
          </div>
        </div>
      </article>

      <article class="case-card reveal delay-3" data-industry="health">
        <div class="case-card__header">
          <span class="case-card__industry">Sức khoẻ</span>
          <h3 class="case-card__title">Phòng Khám Chuyên Khoa</h3>
          <p class="case-card__domain">phongkhamdakhoasg.com</p>
        </div>
        <div class="case-card__body">
          <div class="case-card__step"><strong>Vấn đề</strong>Website mới 100%, zero domain authority. Cần cạnh tranh với các bệnh viện lớn. Ngân sách SEO hạn chế.</div>
          <div class="case-card__step"><strong>Giải pháp</strong>Tập trung Local SEO + long-tail intent. Tối ưu GBP, xây dựng local citation, tạo 80 landing page dịch vụ với schema MedicalClinic.</div>
          <div class="case-card__step">
            <strong>Before / After — Cuộc hẹn/tháng</strong>
            <div class="before-after">
              <div class="ba-row"><span class="ba-lbl">Trước</span><div class="ba-track"><div class="ba-fill ba-fill--before" data-width="10%"></div></div><span class="ba-val">12 hẹn</span></div>
              <div class="ba-row"><span class="ba-lbl">Sau</span><div class="ba-track"><div class="ba-fill ba-fill--after" data-width="78%"></div></div><span class="ba-val">96 hẹn</span></div>
            </div>
          </div>
          <div class="case-card__metrics">
            <div class="metric"><div class="metric__val">+700%</div><div class="metric__lbl">Lượt đặt hẹn</div></div>
            <div class="metric"><div class="metric__val">#1</div><div class="metric__lbl">Google Maps Pack</div></div>
            <div class="metric"><div class="metric__val">4 tháng</div><div class="metric__lbl">Thời gian</div></div>
          </div>
        </div>
      </article>

      <article class="case-card reveal delay-1" data-industry="saas">
        <div class="case-card__header">
          <span class="case-card__industry">SaaS / Tech</span>
          <h3 class="case-card__title">Phần Mềm Quản Lý Nhà Hàng</h3>
          <p class="case-card__domain">restopos.vn</p>
        </div>
        <div class="case-card__body">
          <div class="case-card__step"><strong>Vấn đề</strong>Traffic cao (30k/tháng) nhưng chuyển đổi cực thấp 0.3%. Từ khóa sai intent — kéo traffic không mua hàng.</div>
          <div class="case-card__step"><strong>Giải pháp</strong>Phân tích lại toàn bộ keyword theo BOFU/MOFU. Tái cấu trúc landing page, A/B test CTA, tối ưu conversion path.</div>
          <div class="case-card__step">
            <strong>Before / After — Conversion Rate</strong>
            <div class="before-after">
              <div class="ba-row"><span class="ba-lbl">Trước</span><div class="ba-track"><div class="ba-fill ba-fill--before" data-width="8%"></div></div><span class="ba-val">0.3%</span></div>
              <div class="ba-row"><span class="ba-lbl">Sau</span><div class="ba-track"><div class="ba-fill ba-fill--after" data-width="72%"></div></div><span class="ba-val">2.7%</span></div>
            </div>
          </div>
          <div class="case-card__metrics">
            <div class="metric"><div class="metric__val">+800%</div><div class="metric__lbl">Tỷ lệ chuyển đổi</div></div>
            <div class="metric"><div class="metric__val">-42%</div><div class="metric__lbl">Bounce Rate</div></div>
            <div class="metric"><div class="metric__val">3 tháng</div><div class="metric__lbl">Thời gian</div></div>
          </div>
        </div>
      </article>

      <article class="case-card reveal delay-2" data-industry="ecommerce">
        <div class="case-card__header">
          <span class="case-card__industry">E-Commerce</span>
          <h3 class="case-card__title">Shop Đồ Gia Dụng</h3>
          <p class="case-card__domain">giadungviet.com</p>
        </div>
        <div class="case-card__body">
          <div class="case-card__step"><strong>Vấn đề</strong>5.000 sản phẩm, 80% trang bị Google đánh giá là "thin content". Duplicate content từ mô tả nhà sản xuất.</div>
          <div class="case-card__step"><strong>Giải pháp</strong>Xây template nội dung tự động + chỉnh tay 200 sản phẩm chủ lực. Triển khai canonical, noindex trang trùng. Xây dựng 50 review guide dài.</div>
          <div class="case-card__step">
            <strong>Before / After — Traffic/tháng</strong>
            <div class="before-after">
              <div class="ba-row"><span class="ba-lbl">Trước</span><div class="ba-track"><div class="ba-fill ba-fill--before" data-width="18%"></div></div><span class="ba-val">12.400</span></div>
              <div class="ba-row"><span class="ba-lbl">Sau</span><div class="ba-track"><div class="ba-fill ba-fill--after" data-width="80%"></div></div><span class="ba-val">48.200</span></div>
            </div>
          </div>
          <div class="case-card__metrics">
            <div class="metric"><div class="metric__val">+289%</div><div class="metric__lbl">Organic Traffic</div></div>
            <div class="metric"><div class="metric__val">320</div><div class="metric__lbl">Từ khóa Top 10</div></div>
            <div class="metric"><div class="metric__val">8 tháng</div><div class="metric__lbl">Thời gian</div></div>
          </div>
        </div>
      </article>

      <article class="case-card reveal delay-3" data-industry="health">
        <div class="case-card__header">
          <span class="case-card__industry">Sức khoẻ</span>
          <h3 class="case-card__title">Blog Sức Khoẻ &amp; Dinh Dưỡng</h3>
          <p class="case-card__domain">suckhoetoday.com</p>
        </div>
        <div class="case-card__body">
          <div class="case-card__step"><strong>Vấn đề</strong>Blog 3 năm tuổi, 400 bài nhưng traffic giậm chân tại chỗ. Không có topical structure, nội dung rải rác.</div>
          <div class="case-card__step"><strong>Giải pháp</strong>Audit và phân loại 400 bài. Merge/redirect 150 bài trùng. Xây topical map 8 cluster chính. Cải thiện internal linking.</div>
          <div class="case-card__step">
            <strong>Before / After — Impressions GSC (nghìn)</strong>
            <div class="before-after">
              <div class="ba-row"><span class="ba-lbl">Trước</span><div class="ba-track"><div class="ba-fill ba-fill--before" data-width="20%"></div></div><span class="ba-val">85k</span></div>
              <div class="ba-row"><span class="ba-lbl">Sau</span><div class="ba-track"><div class="ba-fill ba-fill--after" data-width="88%"></div></div><span class="ba-val">380k</span></div>
            </div>
          </div>
          <div class="case-card__metrics">
            <div class="metric"><div class="metric__val">+347%</div><div class="metric__lbl">Impressions</div></div>
            <div class="metric"><div class="metric__val">+215%</div><div class="metric__lbl">Clicks</div></div>
            <div class="metric"><div class="metric__val">5 tháng</div><div class="metric__lbl">Thời gian</div></div>
          </div>
        </div>
      </article>

    </div>
  </div>
</section>

<!-- ===== SERVICES ===== -->
<section id="services" class="section">
  <div class="container">
    <div class="section__header">
      <span class="section__eyebrow">Dịch vụ</span>
      <h2 class="section__title">Gói dịch vụ SEO</h2>
      <p class="section__subtitle">Linh hoạt theo nhu cầu, minh bạch về kết quả</p>
    </div>
    <div class="services__grid">
      <div class="service-card reveal delay-1">
        <div class="service-card__icon">🔍</div>
        <h3 class="service-card__name">SEO Audit &amp; Chiến lược</h3>
        <p class="service-card__price">Từ 3.500.000₫</p>
        <p class="service-card__desc">Phân tích toàn diện website hiện tại và xây dựng roadmap SEO 6-12 tháng chi tiết.</p>
        <ul class="service-card__feats">
          <li class="service-card__feat">Technical SEO Audit đầy đủ</li>
          <li class="service-card__feat">Keyword Research 200+ từ khóa</li>
          <li class="service-card__feat">Competitor Analysis chi tiết</li>
          <li class="service-card__feat">Topical Map đề xuất</li>
          <li class="service-card__feat">Roadmap 12 tháng</li>
        </ul>
        <a href="#contact" class="btn btn--outline" style="width:100%;justify-content:center;">Tìm hiểu thêm</a>
      </div>
      <div class="service-card service-card--featured reveal delay-2">
        <span class="service-card__badge">Phổ biến nhất</span>
        <div class="service-card__icon">🚀</div>
        <h3 class="service-card__name">SEO Toàn Diện</h3>
        <p class="service-card__price">Từ 12.000.000₫/tháng</p>
        <p class="service-card__desc">Dịch vụ SEO trọn gói: kỹ thuật, nội dung, link building và báo cáo hàng tháng.</p>
        <ul class="service-card__feats">
          <li class="service-card__feat">Tất cả trong gói Audit</li>
          <li class="service-card__feat">Technical SEO liên tục</li>
          <li class="service-card__feat">8 bài content/tháng</li>
          <li class="service-card__feat">Internal linking optimization</li>
          <li class="service-card__feat">Monthly report + call tư vấn</li>
          <li class="service-card__feat">Ưu tiên phản hồi trong 4h</li>
        </ul>
        <a href="#contact" class="btn btn--primary" style="width:100%;justify-content:center;">Đăng ký tư vấn</a>
      </div>
      <div class="service-card reveal delay-3">
        <div class="service-card__icon">🎓</div>
        <h3 class="service-card__name">Tư Vấn &amp; Training</h3>
        <p class="service-card__price">Từ 800.000₫/giờ</p>
        <p class="service-card__desc">1-1 coaching cho team nội bộ, workshop SEO thực chiến, review và feedback chi tiết.</p>
        <ul class="service-card__feats">
          <li class="service-card__feat">1-on-1 SEO coaching</li>
          <li class="service-card__feat">Workshop nhóm (tối đa 8 người)</li>
          <li class="service-card__feat">Review content + feedback</li>
          <li class="service-card__feat">Q&amp;A không giới hạn trong giờ</li>
          <li class="service-card__feat">Tài liệu học tập đi kèm</li>
        </ul>
        <a href="#contact" class="btn btn--outline" style="width:100%;justify-content:center;">Tìm hiểu thêm</a>
      </div>
    </div>
  </div>
</section>

<!-- ===== TESTIMONIALS ===== -->
<section id="testimonials" class="section testimonials">
  <div class="container">
    <div class="section__header">
      <span class="section__eyebrow">Đánh giá</span>
      <h2 class="section__title">Khách hàng nói gì?</h2>
      <p class="section__subtitle">Phản hồi thực từ những người tôi đã làm việc cùng</p>
    </div>
    <div class="testimonials__grid">
      <div class="testi-card reveal delay-1">
        <div class="testi-card__stars">★★★★★</div>
        <p class="testi-card__text">"Mạnh đã giúp shop chúng tôi tăng từ 8.000 lên 34.500 lượt truy cập organic chỉ trong 6 tháng. Anh ấy luôn giải thích rõ từng bước và minh bạch về kết quả."</p>
        <div class="testi-card__author">
          <div class="testi-card__avatar">👩</div>
          <div><p class="testi-card__name">Nguyễn Thị Hương</p><p class="testi-card__role">CEO — Thời Trang Nữ Online</p></div>
        </div>
      </div>
      <div class="testi-card reveal delay-2">
        <div class="testi-card__stars">★★★★★</div>
        <p class="testi-card__text">"Trước khi làm việc với Mạnh, chúng tôi có traffic nhưng conversion gần bằng 0. Sau 3 tháng, tỷ lệ chuyển đổi tăng từ 0.3% lên 2.7%. Rất đáng đầu tư."</p>
        <div class="testi-card__author">
          <div class="testi-card__avatar">👨</div>
          <div><p class="testi-card__name">Trần Văn Minh</p><p class="testi-card__role">Founder — RestoPos Vietnam</p></div>
        </div>
      </div>
      <div class="testi-card reveal delay-3">
        <div class="testi-card__stars">★★★★★</div>
        <p class="testi-card__text">"Tôi đã thuê 3 agency SEO trước đó và đều thất vọng. Với Mạnh thì khác — anh ấy hiểu sâu ngành y tế và kết quả Local SEO vượt kỳ vọng."</p>
        <div class="testi-card__author">
          <div class="testi-card__avatar">👨‍⚕️</div>
          <div><p class="testi-card__name">BS. Lê Hoàng Nam</p><p class="testi-card__role">Giám đốc — Phòng Khám Đa Khoa SG</p></div>
        </div>
      </div>
      <div class="testi-card reveal delay-1">
        <div class="testi-card__stars">★★★★★</div>
        <p class="testi-card__text">"Workshop SEO của Mạnh cực kỳ thực chiến. Team 4 người của tôi sau 2 buổi đã tự triển khai được topical map và audit kỹ thuật cơ bản."</p>
        <div class="testi-card__author">
          <div class="testi-card__avatar">👩‍💼</div>
          <div><p class="testi-card__name">Phạm Thị Lan</p><p class="testi-card__role">Marketing Manager — TechStart VN</p></div>
        </div>
      </div>
      <div class="testi-card reveal delay-2">
        <div class="testi-card__stars">★★★★☆</div>
        <p class="testi-card__text">"Tài chính là ngành khó, cạnh tranh cao. Mạnh đã kiên nhẫn xây dựng topical authority cho chúng tôi từ số 0. Sau 9 tháng, traffic tăng hơn 10 lần."</p>
        <div class="testi-card__author">
          <div class="testi-card__avatar">👨‍💼</div>
          <div><p class="testi-card__name">Đỗ Quang Hùng</p><p class="testi-card__role">CEO — TaiChinh247</p></div>
        </div>
      </div>
      <div class="testi-card reveal delay-3">
        <div class="testi-card__stars">★★★★★</div>
        <p class="testi-card__text">"Điều tôi thích nhất ở Mạnh là anh ấy không bán ảo. Từ buổi tư vấn đầu tiên đã nói thẳng: cần bao nhiêu tháng, làm gì, kết quả kỳ vọng bao nhiêu."</p>
        <div class="testi-card__author">
          <div class="testi-card__avatar">👩‍💻</div>
          <div><p class="testi-card__name">Vũ Thị Mai</p><p class="testi-card__role">Owner — GiaDungViet</p></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== CONTACT ===== -->
<section id="contact" class="section">
  <div class="container">
    <div class="section__header">
      <span class="section__eyebrow">Liên hệ</span>
      <h2 class="section__title">Hãy nói chuyện về dự án của bạn</h2>
      <p class="section__subtitle">Tư vấn miễn phí 30 phút — không cam kết, không bán hàng ép buộc</p>
    </div>
    <div class="contact__inner">
      <div class="contact__info reveal reveal--left">
        <h2>Liên hệ<br><span style="color:var(--accent)">trực tiếp</span></h2>
        <p>Tôi sẽ phản hồi trong vòng <strong>24 giờ làm việc</strong>. Hãy mô tả ngắn gọn về website và mục tiêu SEO của bạn.</p>
        <div class="contact__channels">
          <a href="mailto:manh@manhseo.com" class="contact__ch">
            <div class="contact__ch-icon">📧</div>
            <div class="contact__ch-text"><strong>Email</strong><span>manh@manhseo.com</span></div>
          </a>
          <a href="https://zalo.me/0912345678" class="contact__ch">
            <div class="contact__ch-icon">💬</div>
            <div class="contact__ch-text"><strong>Zalo</strong><span>0912 345 678</span></div>
          </a>
          <a href="https://linkedin.com/in/manhseo" class="contact__ch" rel="noopener noreferrer" target="_blank">
            <div class="contact__ch-icon">💼</div>
            <div class="contact__ch-text"><strong>LinkedIn</strong><span>linkedin.com/in/manhseo</span></div>
          </a>
          <a href="https://fb.com/manhseo" class="contact__ch" rel="noopener noreferrer" target="_blank">
            <div class="contact__ch-icon">📘</div>
            <div class="contact__ch-text"><strong>Facebook</strong><span>fb.com/manhseo</span></div>
          </a>
        </div>
      </div>
      <div class="reveal reveal--right">
        <form id="contactForm" class="contact-form" novalidate>
          <h3>Gửi yêu cầu tư vấn</h3>
          <div class="form-row">
            <div class="form-group"><label for="cf-name">Họ và tên</label><input type="text" id="cf-name" name="name" placeholder="Nguyễn Văn A" required autocomplete="name"></div>
            <div class="form-group"><label for="cf-phone">Điện thoại</label><input type="tel" id="cf-phone" name="phone" placeholder="09xx xxx xxx" autocomplete="tel"></div>
          </div>
          <div class="form-group"><label for="cf-email">Email</label><input type="email" id="cf-email" name="email" placeholder="ban@email.com" required autocomplete="email"></div>
          <div class="form-group"><label for="cf-website">Website</label><input type="url" id="cf-website" name="website" placeholder="https://website-cua-ban.com"></div>
          <div class="form-group">
            <label for="cf-service">Dịch vụ quan tâm</label>
            <select id="cf-service" name="service">
              <option value="">-- Chọn dịch vụ --</option>
              <option value="audit">SEO Audit &amp; Chiến lược</option>
              <option value="fullseo">SEO Toàn Diện</option>
              <option value="training">Tư Vấn &amp; Training</option>
              <option value="other">Khác</option>
            </select>
          </div>
          <div class="form-group"><label for="cf-message">Mô tả dự án</label><textarea id="cf-message" name="message" placeholder="Website bạn đang kinh doanh gì? Mục tiêu SEO?" required></textarea></div>
          <button type="submit" class="btn btn--primary" style="width:100%;justify-content:center;font-size:1rem;padding:16px;">Gửi yêu cầu tư vấn miễn phí →</button>
        </form>
      </div>
    </div>
  </div>
</section>

<!-- ===== FOOTER ===== -->
<footer class="footer" role="contentinfo">
  <div class="container">
    <div class="footer__inner">
      <div class="footer__brand">
        <h3>Mạnh<span>.</span>SEO</h3>
        <p>Chuyên viên SEO giúp doanh nghiệp tăng trưởng bền vững qua organic search. Không ads, không thủ thuật — chỉ SEO thực sự.</p>
      </div>
      <div>
        <p class="footer__col-title">Điều hướng</p>
        <ul class="footer__links">
          <li><a href="#about"        class="footer__link">Về tôi</a></li>
          <li><a href="#skills"       class="footer__link">Kỹ năng</a></li>
          <li><a href="#case-studies" class="footer__link">Case Study</a></li>
          <li><a href="#services"     class="footer__link">Dịch vụ</a></li>
          <li><a href="#contact"      class="footer__link">Liên hệ</a></li>
        </ul>
      </div>
      <div>
        <p class="footer__col-title">Dịch vụ</p>
        <ul class="footer__links">
          <li><a href="#services" class="footer__link">SEO Audit</a></li>
          <li><a href="#services" class="footer__link">SEO Toàn Diện</a></li>
          <li><a href="#services" class="footer__link">Technical SEO</a></li>
          <li><a href="#services" class="footer__link">Content SEO</a></li>
          <li><a href="#services" class="footer__link">SEO Training</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <p class="footer__copy">© 2024 Portfolio Mạnh · Chuyên viên SEO. Bảo lưu mọi quyền.</p>
      <div class="footer__socials" aria-label="Mạng xã hội">
        <a href="https://linkedin.com/in/manhseo" class="footer__social" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">in</a>
        <a href="https://fb.com/manhseo"          class="footer__social" aria-label="Facebook" target="_blank" rel="noopener noreferrer">f</a>
        <a href="https://zalo.me/0912345678"      class="footer__social" aria-label="Zalo">Z</a>
        <a href="mailto:manh@manhseo.com"         class="footer__social" aria-label="Email">@</a>
      </div>
    </div>
  </div>
</footer>

<button class="back-to-top" aria-label="Lên đầu trang">↑</button>

<?php wp_footer(); ?>
</body>
</html>
