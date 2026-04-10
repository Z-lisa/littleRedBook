document.addEventListener('DOMContentLoaded', function() {
    initData();
    renderPosts();
    renderProfile();
    initEventListeners();
});

function initEventListeners() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            const page = this.dataset.page;
            if (page === 'publish') {
                alert('发布功能演示中...');
                return;
            }
            switchPage(page);
        });
    });

    document.getElementById('close-login').addEventListener('click', closeLoginModal);
    document.getElementById('do-login').addEventListener('click', handleLogin);

    document.getElementById('close-detail').addEventListener('click', closeDetailModal);
    document.getElementById('close-user-list').addEventListener('click', closeUserListModal);

    document.getElementById('close-share').addEventListener('click', closeShareSheet);
    document.querySelector('.share-sheet-overlay').addEventListener('click', function(e) {
        if (e.target === this) closeShareSheet();
    });

    document.querySelectorAll('.share-option').forEach(option => {
        option.addEventListener('click', function() {
            const text = this.querySelector('span').textContent;
            alert(text + ' - 演示功能');
            closeShareSheet();
        });
    });

    document.querySelector('.modal-overlay').addEventListener('click', function(e) {
        if (e.target === this) closeLoginModal();
    });
}

function switchPage(page) {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    document.querySelector(`.nav-item[data-page="${page}"]`).classList.add('active');
    document.getElementById(`${page}-page`).classList.add('active');

    const header = document.getElementById('header');
    if (page === 'profile') {
        header.querySelector('.header-title').textContent = '我的';
    } else {
        header.querySelector('.header-title').textContent = '小红书';
    }

    if (page === 'profile') {
        renderProfile();
    }
}

function renderPosts() {
    const posts = getPosts();
    const waterfall = document.getElementById('waterfall');
    waterfall.innerHTML = posts.map(post => `
        <div class="waterfall-card" onclick="openPostDetail(${post.id})">
            <img src="${post.image}" class="card-image ${post.imageType}" alt="${post.title}">
            <div class="card-info">
                <div class="card-title">${post.title}</div>
                <div class="card-author">
                    <div class="author-info">
                        <img src="${post.author.avatar}" class="author-avatar" alt="${post.author.name}">
                        <span class="author-name">${post.author.name}</span>
                    </div>
                    <div class="card-likes ${post.liked ? 'liked' : ''}" onclick="event.stopPropagation(); toggleLike(${post.id})">
                        <i class="${post.liked ? 'ri-heart-fill' : 'ri-heart-line'}"></i>
                        <span>${post.likes}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function toggleLike(postId) {
    if (!checkLogin()) return;
    
    const posts = getPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        savePosts(posts);
        renderPosts();
    }
}

function openPostDetail(postId) {
    const posts = getPosts();
    const post = posts.find(p => p.id === postId);
    const user = getCurrentUser();
    if (!post) return;

    const content = document.getElementById('detail-content');
    content.innerHTML = `
        <div class="detail-body">
            <img src="${post.image}" class="detail-image" alt="${post.title}">
            <div class="detail-content">
                <h2 class="detail-title">${post.title}</h2>
                <div class="detail-author">
                    <div class="detail-author-left">
                        <img src="${post.author.avatar}" class="detail-author-avatar" alt="${post.author.name}">
                        <span class="detail-author-name">${post.author.name}</span>
                    </div>
                    <button class="follow-btn ${user.followingList.includes(post.author.id) ? 'followed' : ''}" onclick="toggleAuthorFollow(${post.author.id}, this)">
                        ${user.followingList.includes(post.author.id) ? '已关注' : '关注'}
                    </button>
                </div>
                <div class="detail-actions">
                    <div class="action-item ${post.liked ? 'liked' : ''}" onclick="toggleDetailLike(${post.id}, this)">
                        <i class="${post.liked ? 'ri-heart-fill' : 'ri-heart-line'}"></i>
                        <span>${post.likes}</span>
                    </div>
                    <div class="action-item ${post.collected ? 'collected' : ''}" onclick="toggleCollect(${post.id}, this)">
                        <i class="${post.collected ? 'ri-star-fill' : 'ri-star-line'}"></i>
                        <span>收藏</span>
                    </div>
                    <div class="action-item" onclick="openShareSheet()">
                        <i class="ri-share-line"></i>
                        <span>分享</span>
                    </div>
                </div>
                <div class="comment-section">
                    <div class="comment-title">评论 (${post.comments.length})</div>
                    ${post.comments.map(comment => `
                        <div class="comment-item">
                            <img src="${comment.avatar}" class="comment-avatar" alt="${comment.userName}">
                            <div class="comment-content">
                                <div class="comment-user">${comment.userName}</div>
                                <div class="comment-text">${comment.text}</div>
                                <div class="comment-footer">
                                    <div class="comment-like ${comment.liked ? 'liked' : ''}" onclick="toggleCommentLike(${postId}, ${comment.id}, this)">
                                        <i class="${comment.liked ? 'ri-heart-fill' : 'ri-heart-line'}"></i>
                                        <span>${comment.likeCount}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
        <div class="comment-input-wrapper">
            <div class="comment-input-area" style="margin: 0; padding: 0; border: none;">
                <input type="text" class="comment-input" placeholder="说点什么..." id="comment-input-${postId}">
                <button class="comment-send" onclick="sendComment(${postId})">发送</button>
            </div>
        </div>
    `;

    document.getElementById('detail-modal').classList.add('active');
}

function closeDetailModal() {
    document.getElementById('detail-modal').classList.remove('active');
    renderPosts();
    renderProfile();
}

function toggleDetailLike(postId, el) {
    if (!checkLogin()) return;
    
    const posts = getPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        savePosts(posts);
        
        el.classList.toggle('liked');
        el.querySelector('i').className = post.liked ? 'ri-heart-fill' : 'ri-heart-line';
        el.querySelector('span').textContent = post.likes;
        renderPosts();
    }
}

function toggleCollect(postId, el) {
    if (!checkLogin()) return;
    
    const posts = getPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.collected = !post.collected;
        savePosts(posts);
        
        el.classList.toggle('collected');
        el.querySelector('i').className = post.collected ? 'ri-star-fill' : 'ri-star-line';
    }
}

function toggleCommentLike(postId, commentId, el) {
    if (!checkLogin()) return;
    
    const posts = getPosts();
    const post = posts.find(p => p.id === postId);
    const comment = post.comments.find(c => c.id === commentId);
    if (comment) {
        comment.liked = !comment.liked;
        comment.likeCount += comment.liked ? 1 : -1;
        savePosts(posts);
        
        el.classList.toggle('liked');
        el.querySelector('i').className = comment.liked ? 'ri-heart-fill' : 'ri-heart-line';
        el.querySelector('span').textContent = comment.likeCount;
    }
}

function sendComment(postId) {
    if (!checkLogin()) return;
    
    const input = document.getElementById(`comment-input-${postId}`);
    const text = input.value.trim();
    if (!text) {
        alert('请输入评论内容');
        return;
    }

    const posts = getPosts();
    const post = posts.find(p => p.id === postId);
    const user = getCurrentUser();
    
    post.comments.push({
        id: Date.now(),
        userId: user.id,
        userName: user.username || '游客',
        avatar: user.avatar,
        text: text,
        liked: false,
        likeCount: 0
    });
    
    savePosts(posts);
    input.value = '';
    openPostDetail(postId);
    alert('评论成功！');
}

function toggleAuthorFollow(authorId, el) {
    if (!checkLogin()) return;
    
    const user = getCurrentUser();
    const index = user.followingList.indexOf(authorId);
    
    if (index > -1) {
        user.followingList.splice(index, 1);
        user.following = Math.max(0, user.following - 1);
        el.textContent = '关注';
        el.classList.remove('followed');
    } else {
        user.followingList.push(authorId);
        user.following += 1;
        el.textContent = '已关注';
        el.classList.add('followed');
    }
    
    saveCurrentUser(user);
}

function openShareSheet() {
    document.getElementById('share-sheet').classList.add('active');
}

function closeShareSheet() {
    document.getElementById('share-sheet').classList.remove('active');
}

function renderProfile() {
    const user = getCurrentUser();
    const loggedIn = isLoggedIn();
    const posts = getPosts();
    
    const myPosts = posts.slice(0, 6);
    const likedPosts = posts.filter(p => p.liked);
    const collectedPosts = posts.filter(p => p.collected);

    const content = document.getElementById('profile-content');
    content.innerHTML = `
        <div class="profile-header">
            <div class="profile-bg"></div>
        </div>
        <div class="profile-info">
            <img src="${user.avatar}" class="profile-avatar" alt="avatar">
            <div class="profile-name">${loggedIn ? user.username : '点击登录'}</div>
            <div class="profile-desc">${loggedIn ? '记录美好生活' : '登录后查看更多精彩内容'}</div>
            <div class="profile-stats">
                <div class="stat-item" onclick="openUserList('following')">
                    <div class="stat-value">${user.following}</div>
                    <div class="stat-label">关注</div>
                </div>
                <div class="stat-item" onclick="openUserList('followers')">
                    <div class="stat-value">${user.followers}</div>
                    <div class="stat-label">粉丝</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${user.likes}</div>
                    <div class="stat-label">获赞</div>
                </div>
            </div>
            <div class="profile-actions">
                ${loggedIn ? 
                    `<button class="btn btn-light">编辑资料</button>` : 
                    `<button class="btn btn-primary" onclick="openLoginModal()">登录</button>`
                }
            </div>
        </div>
        <div class="profile-tabs">
            <div class="profile-tab active" data-tab="works" onclick="switchProfileTab('works', this)">作品</div>
            <div class="profile-tab" data-tab="liked" onclick="switchProfileTab('liked', this)">赞过</div>
            <div class="profile-tab" data-tab="collected" onclick="switchProfileTab('collected', this)">收藏</div>
        </div>
        <div class="profile-grid" id="profile-grid">
            ${renderGrid(myPosts)}
        </div>
    `;
}

function renderGrid(posts) {
    if (posts.length === 0) {
        return `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="ri-image-line"></i>
                <p>暂无内容</p>
            </div>
        `;
    }
    return posts.map(post => `
        <div class="grid-item" onclick="openPostDetail(${post.id})">
            <img src="${post.image}" alt="${post.title}">
        </div>
    `).join('');
}

function switchProfileTab(tabName, el) {
    document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');

    const posts = getPosts();
    let filteredPosts = [];
    
    switch(tabName) {
        case 'works':
            filteredPosts = posts.slice(0, 6);
            break;
        case 'liked':
            filteredPosts = posts.filter(p => p.liked);
            break;
        case 'collected':
            filteredPosts = posts.filter(p => p.collected);
            break;
    }

    document.getElementById('profile-grid').innerHTML = renderGrid(filteredPosts);
}

function openUserList(type) {
    if (!checkLogin()) return;
    
    const users = getUsers();
    const user = getCurrentUser();
    const title = type === 'following' ? '关注' : '粉丝';
    
    document.getElementById('user-list-title').textContent = title;
    
    let filteredUsers = users;
    if (type === 'following') {
        filteredUsers = users.filter(u => user.followingList.includes(u.id));
    } else {
        filteredUsers = users.filter(u => user.followerList.includes(u.id));
    }
    
    const content = document.getElementById('user-list-content');
    
    if (filteredUsers.length === 0) {
        content.innerHTML = `
            <div class="empty-state" style="min-height: 300px;">
                <i class="ri-user-line"></i>
                <p>暂无${title}数据</p>
            </div>
        `;
    } else {
        content.innerHTML = filteredUsers.map(u => {
            const isFollowed = user.followingList.includes(u.id);
            let btnClass = 'follow';
            let btnText = '关注';
            
            if (type === 'followers' && isFollowed) {
                btnClass = 'mutual';
                btnText = '互关';
            } else if (isFollowed) {
                btnClass = 'following';
                btnText = '已关注';
            }
            
            return `
                <div class="user-list-item">
                    <div class="user-list-left">
                        <img src="${u.avatar}" class="user-list-avatar" alt="${u.name}">
                        <span class="user-list-name">${u.name}</span>
                    </div>
                    <button class="user-follow-btn ${btnClass}" onclick="toggleUserFollow(${u.id}, this, '${type}')">${btnText}</button>
                </div>
            `;
        }).join('');
    }

    document.getElementById('user-list-modal').classList.add('active');
}

function closeUserListModal() {
    document.getElementById('user-list-modal').classList.remove('active');
    renderProfile();
}

function toggleUserFollow(userId, el, listType) {
    const user = getCurrentUser();
    const index = user.followingList.indexOf(userId);
    const isFollower = user.followerList.includes(userId);
    
    if (index > -1) {
        user.followingList.splice(index, 1);
        user.following = Math.max(0, user.following - 1);
        el.className = 'user-follow-btn follow';
        el.textContent = '关注';
    } else {
        user.followingList.push(userId);
        user.following += 1;
        if (listType === 'followers' || isFollower) {
            el.className = 'user-follow-btn mutual';
            el.textContent = '互关';
        } else {
            el.className = 'user-follow-btn following';
            el.textContent = '已关注';
        }
    }
    
    saveCurrentUser(user);
    
    setTimeout(() => openUserList(listType), 100);
}

function openLoginModal() {
    document.getElementById('login-modal').classList.add('active');
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.remove('active');
}

function handleLogin() {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();

    if (!username || !password) {
        alert('请输入用户名和密码');
        return;
    }

    if (password.length < 4) {
        alert('密码至少4位');
        return;
    }

    const user = getCurrentUser();
    user.username = username;
    saveCurrentUser(user);
    setLoggedIn(true);

    closeLoginModal();
    renderProfile();
    alert('登录成功！');
}

function checkLogin() {
    if (!isLoggedIn()) {
        openLoginModal();
        return false;
    }
    return true;
}