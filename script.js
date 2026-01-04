document.addEventListener('DOMContentLoaded', () => {
    // 确保配置已加载
    if (typeof appConfig === 'undefined') {
        console.error('Configuration not found. Please ensure config.js is loaded.');
        return;
    }

    const { header, projects, socials } = appConfig;

    // 1. 渲染 Header
    const headerEl = document.getElementById('header');
    if (headerEl) {
        headerEl.innerHTML = `
            <h1>${header.title}</h1>
            <p class="subtitle">${header.subtitle}</p>
            <p class="description">${header.description}</p>
        `;
    }

    // 2. 渲染 Projects
    const gridEl = document.getElementById('project-grid');
    if (gridEl) {
        projects.forEach((project, index) => {
            const card = document.createElement('article');
            card.className = 'card';
            // 设置自定义光晕颜色和动画延迟
            card.style.setProperty('--glow-color', project.color || 'rgba(255,255,255,0.1)');
            card.style.animationDelay = `${index * 100}ms`;
            
            // 构建卡片内容
            // SVG 图标
            const arrowIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
            
            const tagsHtml = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
            
            card.innerHTML = `
                <div class="card-content">
                    <div class="card-tags">${tagsHtml}</div>
                    <h2>${project.title}</h2>
                    <p>${project.description}</p>
                </div>
                <div class="card-footer">
                    <a href="${project.link}" class="card-link" target="_blank" rel="noopener noreferrer">
                        ${project.previewText || 'View Project'}
                        ${arrowIcon}
                    </a>
                </div>
            `;
            
            gridEl.appendChild(card);
            
            // 绑定单个卡片的交互事件
            initCardInteraction(card);
        });
    }

    // 3. 渲染 Footer
    const footerEl = document.getElementById('footer');
    if (footerEl && socials) {
        const socialLinks = socials.map(social => 
            `<a href="${social.url}" class="social-link" target="_blank">${social.name}</a>`
        ).join('');
        
        footerEl.innerHTML = `
            <div class="social-links">
                ${socialLinks}
            </div>
            <p style="margin-top: 2rem; opacity: 0.4; font-size: 0.8rem;">
                © ${new Date().getFullYear()} ${header.title}. All rights reserved.
            </p>
        `;
    }

    // 全局鼠标交互 (可选：背景视差)
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        // 移动背景光斑
        const ambientLight = document.querySelector('.ambient-light');
        if (ambientLight) {
            const moveX = (x - 0.5) * 50;
            const moveY = (y - 0.5) * 50;
            ambientLight.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
        }
    });
});

/**
 * 初始化卡片的高级交互效果
 * 1. 鼠标移动时的光晕追踪
 * 2. 3D 倾斜效果 (可选，视性能而定)
 */
function initCardInteraction(card) {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // 更新 CSS 变量用于光晕定位
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        
        // 可选：添加轻微的 3D 倾斜效果
        // 计算鼠标在卡片内的归一化坐标 (-1 到 1)
        // const centerX = rect.width / 2;
        // const centerY = rect.height / 2;
        // const rotateX = ((y - centerY) / centerY) * -2; // 极小的旋转角度
        // const rotateY = ((x - centerX) / centerX) * 2;
        
        // card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    // 鼠标离开时重置
    // card.addEventListener('mouseleave', () => {
    //     card.style.transform = '';
    // });
}
