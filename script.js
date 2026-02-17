// ===== 页面加载时跳转到顶部 =====
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

// 立即跳转到顶部
window.scrollTo(0, 0);

// ===== 平滑滚动 =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== 导航栏高亮 =====
const navLinks = document.querySelectorAll('.nav-link');
const navSections = ['about', 'videos', 'records', 'essays'];

window.addEventListener('scroll', () => {
    let current = '';
    
    // 如果在页面顶部，高亮"关于我"
    if (pageYOffset < 100) {
        current = 'top';
    } else {
        // 检查每个section的位置
        navSections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section) {
                const sectionTop = section.offsetTop;
                if (pageYOffset >= sectionTop - 200) {
                    current = sectionId;
                }
            }
        });
    }

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href').substring(1); // 移除 #
        if (href === current || (current === 'top' && href === 'top')) {
            link.classList.add('active');
        }
    });
});

// ===== 头像错误处理 =====
const avatarImg = document.getElementById('avatarImg');
if (avatarImg) {
    avatarImg.addEventListener('error', function() {
        // 如果图片加载失败，使用默认占位图
        this.src = 'https://via.placeholder.com/200/FF69B4/FFFFFF?text=Tamako';
    });
}

// ===== 视频卡片动画 =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 为所有视频卡片添加观察
document.querySelectorAll('.video-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ===== 动态添加视频函数 =====
// 这个函数可以用来动态添加视频卡片
function addVideo(container, videoData) {
    const videoCard = document.createElement('div');
    videoCard.className = 'video-card';
    
    const isFavorite = container === 'myFavorites';
    
    videoCard.innerHTML = `
        <a href="${videoData.url}" target="_blank" class="video-link">
            <div class="video-cover">
                <img src="${videoData.cover}" alt="视频封面">
                <div class="video-duration">${videoData.duration}</div>
                <div class="play-icon">
                    <i class="fas fa-play"></i>
                </div>
                ${isFavorite ? '<div class="favorite-badge"><i class="fas fa-star"></i></div>' : ''}
            </div>
            <div class="video-info">
                <h3 class="video-title">${videoData.title}</h3>
                <div class="video-meta">
                    <span><i class="fas fa-play-circle"></i> ${videoData.views}</span>
                    <span><i class="fas fa-comment"></i> ${videoData.comments}</span>
                </div>
                ${isFavorite ? 
                    `<p class="video-author">UP主: ${videoData.author}</p>` : 
                    `<p class="video-date">${videoData.date}</p>`
                }
            </div>
        </a>
    `;
    
    const containerElement = document.getElementById(container);
    if (containerElement) {
        containerElement.appendChild(videoCard);
        // 添加动画观察
        videoCard.style.opacity = '0';
        videoCard.style.transform = 'translateY(20px)';
        videoCard.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(videoCard);
    }
}

// ===== B站视频数据 =====
// 由于浏览器跨域限制，视频封面需要手动获取
// 获取方法：
// 1. 访问视频页面
// 2. 右键点击封面图，选择"在新标签页中打开图片"
// 3. 复制图片地址，替换下面的cover链接

const biliVideos = [
    {
        bvid: 'BV1cX3neEExK',
        title: '"一个平常的夜晚"',
        cover: 'https://i0.hdslb.com/bfs/archive/f0c0e8c0c0e8c0c0e8c0c0e8c0c0e8c0c0e8c0c0.jpg',
        views: '243',
        likes: '2'
    },
    {
        bvid: 'BV1cX3neEExK',
        title: '"一个平常的夜晚"',
        cover: 'https://i0.hdslb.com/bfs/archive/f0c0e8c0c0e8c0c0e8c0c0e8c0c0e8c0c0e8c0c0.jpg',
        views: '243',
        likes: '2'
    },
    {
        bvid: 'BV1cX3neEExK',
        title: '"一个平常的夜晚"',
        cover: 'https://i0.hdslb.com/bfs/archive/f0c0e8c0c0e8c0c0e8c0c0e8c0c0e8c0c0e8c0c0.jpg',
        views: '243',
        likes: '2'
    }
];

// 如果需要更新视频封面，修改上面的cover链接即可
console.log('📺 视频数据已加载:', biliVideos.length, '个视频');

// ===== B站按钮特效 =====
const bilibiliBtn = document.querySelector('.bilibili-btn');
if (bilibiliBtn) {
    bilibiliBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    bilibiliBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
}

// 星星效果已禁用

// ===== 图片画廊功能 =====
const cityGalleries = {
    wuhan: {
        name: '武汉',
        images: [
            'wuhan1.jpg',
            'wuhan2.jpg',
            'wuhan3.jpg',
            'wuhan4.jpg',
            'wuhan5.jpg',
            'wuhan6.jpg',
            'wuhan7.jpg',
            'wuhan8.jpg',
            'wuhan9.jpg'
        ]
    },
    chongqing: {
        name: '重庆',
        images: [
            'chongqing1.jpg',
            'chongqing2.jpg',
            'chongqing3.jpg',
            'chongqing4.jpg',
            'chongqing5.jpg',
            'chongqing6.jpg',
            'chongqing7.jpg',
            'chongqing8.jpg',
            'chongqing9.jpg'
        ]
    },
    chengdu: {
        name: '成都',
        images: [
            'chengdu1.jpg',
            'chengdu2.jpg',
            'chengdu3.jpg',
            'chengdu4.jpg',
            'chengdu5.jpg',
            'chengdu6.jpg',
            'chengdu7.jpg',
            'chengdu8.jpg',
            'chengdu9.jpg'
        ]
    }
};

let currentGallery = null;
let currentImageIndex = 0;

// 获取DOM元素
const imageGalleryModal = document.getElementById('imageGallery');
const galleryTitle = document.getElementById('galleryTitle');
const galleryTrack = document.getElementById('galleryTrack');
const galleryClose = document.getElementById('galleryClose');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');
const currentIndexSpan = document.getElementById('currentIndex');
const totalImagesSpan = document.getElementById('totalImages');

// 更新当前显示的图片
function updateCurrentImage() {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach((item, index) => {
        if (index === currentImageIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// 打开画廊
function openGallery(city) {
    currentGallery = cityGalleries[city];
    if (!currentGallery) return;
    
    currentImageIndex = 0;
    
    // 清空并添加图片
    galleryTrack.innerHTML = '';
    currentGallery.images.forEach((imageSrc, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        if (index === 0) item.classList.add('active');
        item.innerHTML = `<img src="${imageSrc}" alt="${currentGallery.name} ${index + 1}">`;
        galleryTrack.appendChild(item);
    });
    
    imageGalleryModal.classList.add('active');
}

// 关闭画廊
function closeGallery() {
    imageGalleryModal.classList.remove('active');
    currentGallery = null;
}

// 事件监听
document.querySelectorAll('.record-card').forEach(card => {
    card.addEventListener('click', function() {
        const city = this.dataset.city;
        openGallery(city);
    });
});

// 键盘导航
document.addEventListener('keydown', (e) => {
    if (!imageGalleryModal.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
        closeGallery();
    }
});

// 滚轮切换图片
let scrollAccumulator = 0;
const scrollThreshold = 2; // 滚动2格切换图片

imageGalleryModal.addEventListener('wheel', (e) => {
    if (!imageGalleryModal.classList.contains('active')) return;
    e.preventDefault();
    
    scrollAccumulator += e.deltaY;
    
    if (Math.abs(scrollAccumulator) >= scrollThreshold) {
        if (scrollAccumulator > 0) {
            // 向下滚动 - 下一张
            if (currentGallery && currentImageIndex < currentGallery.images.length - 1) {
                currentImageIndex++;
                updateCurrentImage();
            }
        } else {
            // 向上滚动 - 上一张
            if (currentImageIndex > 0) {
                currentImageIndex--;
                updateCurrentImage();
            }
        }
        scrollAccumulator = 0;
    }
}, { passive: false });

// 鼠标右键关闭
imageGalleryModal.addEventListener('contextmenu', (e) => {
    if (!imageGalleryModal.classList.contains('active')) return;
    e.preventDefault();
    closeGallery();
});


// ===== 随笔多窗口功能 =====
const essayWindowsContainer = document.getElementById('essayWindowsContainer');
let essayWindowIdCounter = 0;
let maxZIndex = 3000;

// 随笔数据
const essayData = {
    essay1: {
        date: '2026.01.17',
        title: '想你的时候我不想你',
        content: `<p>嗯</p>
<p>外面一直下着雨呢<br>却好像我的五脏六腑平铺开来晾晒着太阳</p>
<p>想你的时候我笑<br>像扑在泥地上灿烂的雨水花</p>
<p>想你的时候我还没见过你<br>我想见你也不想见你<br>想你的时候我竟一宿睡不着<br>我想睡着也不想睡着</p>
<p>天都已经亮了<br>那么多的早安想让你知道也不想让你知道</p>
<div class="essay-image-container">
    <img src="suibi1.jpg" alt="随笔配图" class="essay-image">
</div>`
    },
    essay2: {
        date: '2025.06.09',
        title: '夏帆',
        content: `<p>最后留在记忆深处的总是些虚无缥缈的东西，就像你记住一个人往往不是因为她的美，很多年后你连她的样子都忘记了，可偶然在人流如织的街头闻到她惯用的香水味，你在惊悚中下意识地回过头去，却只看见万千过客的背影。你这才想起即便刚才和你擦肩而过的确实是她，即便你跟她面面相对，你也未必能认出她今天的样子了。</p>
<div class="essay-image-container">
    <img src="suibi2.jpg" alt="随笔配图" class="essay-image">
</div>`
    }
};

// 创建随笔窗口
function createEssayWindow(essayId) {
    const essay = essayData[essayId];
    if (!essay) return;
    
    const windowId = `essay-window-${essayWindowIdCounter++}`;
    
    // 创建窗口HTML
    const windowHTML = `
        <div id="${windowId}" class="essay-window" style="z-index: ${++maxZIndex}">
            <button class="essay-modal-close" onclick="closeEssayWindow('${windowId}')">
                <i class="fas fa-times"></i>
            </button>
            <div class="essay-modal-body">
                <div class="essay-modal-date">${essay.date}</div>
                <h2 class="essay-modal-title">${essay.title}</h2>
                <div class="essay-modal-text">${essay.content}</div>
            </div>
        </div>
    `;
    
    essayWindowsContainer.insertAdjacentHTML('beforeend', windowHTML);
    
    const windowElement = document.getElementById(windowId);
    
    // 使用transform居中，避免offsetHeight计算问题
    windowElement.style.left = '50%';
    windowElement.style.top = '50%';
    windowElement.style.transform = 'translate(-50%, -50%)';
    
    // 淡入动画
    setTimeout(() => {
        windowElement.classList.add('active');
    }, 10);
    
    // 添加拖动功能
    makeWindowDraggable(windowElement);
    
    // 点击窗口时提升到最前
    windowElement.addEventListener('mousedown', () => {
        windowElement.style.zIndex = ++maxZIndex;
    });
}

// 关闭随笔窗口
function closeEssayWindow(windowId) {
    const windowElement = document.getElementById(windowId);
    if (windowElement) {
        windowElement.classList.remove('active');
        setTimeout(() => {
            windowElement.remove();
        }, 300);
    }
}

// 使窗口可拖动
function makeWindowDraggable(windowElement) {
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    
    windowElement.addEventListener('mousedown', dragStart);
    
    function dragStart(e) {
        // 如果点击的是关闭按钮，不启动拖动
        if (e.target.closest('.essay-modal-close')) {
            return;
        }
        
        isDragging = true;
        windowElement.classList.add('dragging');
        
        // 转换为像素定位
        const rect = windowElement.getBoundingClientRect();
        windowElement.style.left = `${rect.left}px`;
        windowElement.style.top = `${rect.top}px`;
        windowElement.style.transform = 'none';
        
        initialX = e.clientX - rect.left;
        initialY = e.clientY - rect.top;
        
        document.addEventListener('mousemove', drag);
        document.addEventListener('mouseup', dragEnd);
    }
    
    function drag(e) {
        if (isDragging) {
            e.preventDefault();
            
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
            
            windowElement.style.left = `${currentX}px`;
            windowElement.style.top = `${currentY}px`;
        }
    }
    
    function dragEnd() {
        isDragging = false;
        windowElement.classList.remove('dragging');
        
        document.removeEventListener('mousemove', drag);
        document.removeEventListener('mouseup', dragEnd);
    }
}

// 随笔卡片点击事件
document.querySelectorAll('.essay-card').forEach(card => {
    card.addEventListener('click', function() {
        const essayId = this.dataset.essay;
        createEssayWindow(essayId);
    });
});

console.log('🌸 欢迎来到 Tamako 的个人空间！');
console.log('📸 图片画廊已加载，共', Object.keys(cityGalleries).length, '个城市');
