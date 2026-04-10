let currentPostId = null;
let currentFollowType = 'following';
let uploadedImage = null;

document.addEventListener('DOMContentLoaded', function() {
    initData();
    initApp();
});

function initApp() {
    renderFeed();
    setupNavigation();
    setupTabs();
    setupProfileTabs();
    setupFollowTabs();
    setupUpload();
    checkLoginStatus();
}

function renderFeed() {
    const posts = getPosts();
    const leftColumn = document.getElementById('waterfall-left');
    const rightColumn = document.getElementById('waterfall-right');
    
    leftColumn.innerHTML = '';
    rightColumn.innerHTML = '';
    
    let leftHeight = 0;
    let rightHeight = 0;
    
    posts.forEach((post, index) => {
        const card = createPostCard(post);
        if (leftHeight <= rightHeight) {
            leftColumn.appendChild(card);
            leftHeight += post.height;
        } else {
            rightColumn.appendChild(card);
            rightHeight += post.height;
        }
    });
}

function createPostCard(post) {
    const card = document.createElement('div');
    card.className = 'post-card';
    card.onclick = function() { openPostDetail(post.id); };
    
    card.innerHTML = `
        <img src="${post.image}" alt="${post.title}" class="cover">
        <div class="content">
            <div class="title">${post.title}</div>
            <div class="footer">
                <div class="author">
                    <img src="${post.author.avatar}" alt="${post.author.name}">
                    <span>${post.author.name}</span>
                </div>
                <div class="actions">
                    <div class="action-btn ${post.isLiked ? 'liked' : ''}" onclick="event.stopPropagation(); toggleLike(${post.id})">
                        <i class="${post.isLiked ? 'fas' : 'far'} fa-heart"></i>
                        <span>${post.likes}</span>
                    </div>
                    <div class="action-btn ${post.isCollected ? 'collected' : ''}" onclick="event.stopPropagation(); toggleCollect(${post.id})">
                        <i class="${post.isCollected ? 'fas' : 'far'} fa-star"></i>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

function toggleLike(postId) {
    const posts = getPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.isLiked = !post.isLiked;
        post.likes += post.isLiked ? 1 : -1;
        savePosts(posts);
        
        const currentUser = getCurrentUser();
        if (post.isLiked) {
            if (!currentUser.liked.includes(postId)) {
                currentUser.liked.push(postId);
            }
        } else {
            currentUser.liked = currentUser.liked.filter(id => id !== postId);
        }
        saveCurrentUser(currentUser);
        
        renderFeed();
        updateProfileTabs();
        
        if (currentPostId === postId) {
            updateDetailLike(post);
        }
    }
}

function toggleCollect(postId) {
    const posts = getPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.isCollected = !post.isCollected;
        savePosts(posts);
        
        const currentUser = getCurrentUser();
        if (post.isCollected) {
            if (!currentUser.collected.includes(postId)) {
                currentUser.collected.push(postId);
            }
            showToast('收藏成功');
        } else {
            currentUser.collected = currentUser.collected.filter(id => id !== postId);
            showToast('已取消收藏');
        }
        saveCurrentUser(currentUser);
        
        renderFeed();
        updateProfileTabs();
        
        if (currentPostId === postId) {
            updateDetailCollect(post);
        }
    }
}

function openPostDetail(postId) {
    const posts = getPosts();
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    
    currentPostId = postId;
    
    document.getElementById('detail-image').src = post.image;
    document.getElementById('detail-author-avatar').src = post.author.avatar;
    document.getElementById('detail-author-name').textContent = post.author.name;
    document.getElementById('detail-post-time').textContent = post.time;
    document.getElementById('detail-title').textContent = post.title;
    document.getElementById('detail-content').textContent = post.content;
    document.getElementById('detail-like-count').textContent = post.likes;
    
    const tagsContainer = document.getElementById('detail-tags');
    tagsContainer.innerHTML = post.tags.map(tag => `<span class="post-tag">#${tag}</span>`).join('');
    
    updateDetailLike(post);
    updateDetailCollect(post);
    updateFollowButton(post.author.id);
    
    renderComments(post.comments);
    
    document.getElementById('post-detail-modal').classList.add('active');
}

function closePostDetail() {
    document.getElementById('post-detail-modal').classList.remove('active');
    currentPostId = null;
}

function updateDetailLike(post) {
    const likeBtn = document.getElementById('detail-like-btn');
    const likeCount = document.getElementById('detail-like-count');
    
    if (post.isLiked) {
        likeBtn.classList.add('liked');
        likeBtn.querySelector('i').className = 'fas fa-heart';
    } else {
        likeBtn.classList.remove('liked');
        likeBtn.querySelector('i').className = 'far fa-heart';
    }
    likeCount.textContent = post.likes;
}

function updateDetailCollect(post) {
    const collectBtn = document.getElementById('detail-collect-btn');
    
    if (post.isCollected) {
        collectBtn.classList.add('collected');
        collectBtn.querySelector('i').className = 'fas fa-star';
    } else {
        collectBtn.classList.remove('collected');
        collectBtn.querySelector('i').className = 'far fa-star';
    }
}

function toggleDetailLike() {
    if (currentPostId) {
        toggleLike(currentPostId);
    }
}

function toggleDetailCollect() {
    if (currentPostId) {
        toggleCollect(currentPostId);
    }
}

function renderComments(comments) {
    const commentsList = document.getElementById('comments-list');
    document.getElementById('comment-count').textContent = `(${comments.length})`;
    
    if (comments.length === 0) {
        commentsList.innerHTML = '<div class="empty-state"><i class="far fa-comment"></i><p>暂无评论，快来抢沙发吧~</p></div>';
        return;
    }
    
    commentsList.innerHTML = comments.map(comment => `
        <div class="comment-item">
            <img src="${comment.avatar}" alt="${comment.author}" class="comment-avatar">
            <div class="comment-content">
                <div class="comment-author">${comment.author}</div>
                <div class="comment-text">${comment.content}</div>
                <div class="comment-actions">
                    <span class="comment-time">${comment.time}</span>
                    <span class="comment-action ${comment.isLiked ? 'liked' : ''}" onclick="toggleCommentLike(${comment.id})">
                        <i class="${comment.isLiked ? 'fas' : 'far'} fa-heart"></i> ${comment.likes}
                    </span>
                    <span class="comment-action" onclick="replyComment('${comment.author}')">回复</span>
                </div>
            </div>
        </div>
    `).join('');
}

function toggleCommentLike(commentId) {
    const posts = getPosts();
    const post = posts.find(p => p.id === currentPostId);
    if (post) {
        const comment = post.comments.find(c => c.id === commentId);
        if (comment) {
            comment.isLiked = !comment.isLiked;
            comment.likes += comment.isLiked ? 1 : -1;
            savePosts(posts);
            renderComments(post.comments);
        }
    }
}

function replyComment(author) {
    const input = document.getElementById('comment-input');
    input.value = `@${author} `;
    input.focus();
}

function submitComment() {
    const input = document.getElementById('comment-input');
    const content = input.value.trim();
    
    if (!content) {
        showToast('请输入评论内容');
        return;
    }
    
    if (!isLoggedIn()) {
        showToast('请先登录');
        showLoginModal();
        return;
    }
    
    const posts = getPosts();
    const post = posts.find(p => p.id === currentPostId);
    if (post) {
        const currentUser = getCurrentUser();
        const newComment = {
            id: Date.now(),
            author: currentUser.username,
            avatar: currentUser.avatar,
            content: content,
            likes: 0,
            isLiked: false,
            time: '刚刚'
        };
        post.comments.unshift(newComment);
        savePosts(posts);
        renderComments(post.comments);
        input.value = '';
        showToast('评论成功');
    }
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const page = this.dataset.page;
            if (page === 'publish') {
                if (!isLoggedIn()) {
                    showToast('请先登录');
                    showLoginModal();
                    return;
                }
            }
            showPage(page);
        });
    });
}

function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`${pageName}-page`).classList.add('active');
    
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === pageName) {
            item.classList.add('active');
        }
    });
    
    if (pageName === 'profile') {
        updateProfile();
    }
}

function setupTabs() {
    const tabs = document.querySelectorAll('.tabs .tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function setupProfileTabs() {
    const tabs = document.querySelectorAll('.profile-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const tabName = this.dataset.tab;
            document.querySelectorAll('.profile-content > div').forEach(grid => {
                grid.classList.add('hidden');
            });
            document.getElementById(`${tabName}-grid`).classList.remove('hidden');
            
            updateProfileTabs();
        });
    });
}

function updateProfileTabs() {
    const currentUser = getCurrentUser();
    const posts = getPosts();
    
    const postsGrid = document.getElementById('posts-grid');
    const likedGrid = document.getElementById('liked-grid');
    const collectedGrid = document.getElementById('collected-grid');
    
    const userPosts = posts.filter(p => currentUser.posts.includes(p.id));
    if (userPosts.length > 0) {
        postsGrid.classList.add('has-items');
        postsGrid.innerHTML = userPosts.map(post => `<div class="grid-item" onclick="openPostDetail(${post.id})"><img src="${post.image}" alt="${post.title}"></div>`).join('');
    } else {
        postsGrid.classList.remove('has-items');
        postsGrid.innerHTML = '<div class="empty-state"><i class="far fa-images"></i><p>暂无作品</p></div>';
    }
    
    const likedPosts = posts.filter(p => currentUser.liked.includes(p.id));
    if (likedPosts.length > 0) {
        likedGrid.classList.add('has-items');
        likedGrid.innerHTML = likedPosts.map(post => `<div class="grid-item" onclick="openPostDetail(${post.id})"><img src="${post.image}" alt="${post.title}"></div>`).join('');
    } else {
        likedGrid.classList.remove('has-items');
        likedGrid.innerHTML = '<div class="empty-state"><i class="far fa-heart"></i><p>暂无点赞</p></div>';
    }
    
    const collectedPosts = posts.filter(p => currentUser.collected.includes(p.id));
    if (collectedPosts.length > 0) {
        collectedGrid.classList.add('has-items');
        collectedGrid.innerHTML = collectedPosts.map(post => `<div class="grid-item" onclick="openPostDetail(${post.id})"><img src="${post.image}" alt="${post.title}"></div>`).join('');
    } else {
        collectedGrid.classList.remove('has-items');
        collectedGrid.innerHTML = '<div class="empty-state"><i class="far fa-star"></i><p>暂无收藏</p></div>';
    }
}

function updateProfile() {
    const currentUser = getCurrentUser();
    const loggedIn = isLoggedIn();
    
    document.getElementById('profile-username').textContent = currentUser.username || '点击登录';
    document.getElementById('profile-id').textContent = loggedIn ? `小红书号：${currentUser.id}` : '';
    document.getElementById('profile-desc').textContent = currentUser.desc;
    document.getElementById('profile-avatar').src = loggedIn ? currentUser.avatar : 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgdmlld0JveD0iMCAwIDgwIDgwIj48Y2lyY2xlIGN4PSI0MCIgY3k9IjQwIiByPSI0MCIgZmlsbD0iI2U4ZThlOCIvPjxjaXJjbGUgY3g9IjQwIiBjeT0iMzIiIHI9IjEyIiBmaWxsPSIjOTk5OTk5Ii8+PHBhdGggZD0iTTIwIDY4YzAtMTggOS0yOCAyMC0yOHMyMCAxMCAyMCAyOCIgZmlsbD0iIzk5OTk5OSIvPjwvc3ZnPg==';
    document.getElementById('following-count').textContent = loggedIn ? currentUser.following.length : 0;
    document.getElementById('followers-count').textContent = loggedIn ? currentUser.followers.length : 0;
    document.getElementById('likes-count').textContent = loggedIn ? currentUser.likes : 0;
    
    const avatarWrapper = document.getElementById('profile-avatar-wrapper');
    avatarWrapper.onclick = function() {
        if (!isLoggedIn()) {
            showLoginModal();
        }
    };
    
    document.getElementById('profile-username').onclick = function() {
        if (!isLoggedIn()) {
            showLoginModal();
        }
    };
    
    updateProfileTabs();
}

function checkLoginStatus() {
    if (isLoggedIn()) {
        updateProfile();
    }
}

function showLoginModal() {
    document.getElementById('login-modal').classList.add('active');
}

function hideLoginModal() {
    document.getElementById('login-modal').classList.remove('active');
}

function handleLogin() {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();
    
    if (!username) {
        showToast('请输入用户名');
        return;
    }
    
    if (!password) {
        showToast('请输入密码');
        return;
    }
    
    const currentUser = getCurrentUser();
    currentUser.username = username;
    saveCurrentUser(currentUser);
    
    hideLoginModal();
    updateProfile();
    showToast('登录成功');
}

function setupUpload() {
    const uploadArea = document.getElementById('upload-area');
    const imageInput = document.getElementById('image-input');
    
    uploadArea.onclick = function() {
        imageInput.click();
    };
    
    imageInput.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                uploadedImage = e.target.result;
                const preview = document.getElementById('preview-image');
                preview.innerHTML = `<img src="${uploadedImage}" alt="预览">`;
                preview.classList.add('active');
                uploadArea.style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    };
}

function publishPost() {
    const title = document.getElementById('post-title').value.trim();
    const content = document.getElementById('post-content').value.trim();
    
    if (!uploadedImage) {
        showToast('请上传图片');
        return;
    }
    
    if (!title) {
        showToast('请填写标题');
        return;
    }
    
    const currentUser = getCurrentUser();
    const posts = getPosts();
    
    const newPost = {
        id: Date.now(),
        title: title,
        content: content,
        image: uploadedImage,
        author: {
            id: currentUser.id,
            name: currentUser.username,
            avatar: currentUser.avatar
        },
        likes: 0,
        isLiked: false,
        isCollected: false,
        comments: [],
        tags: [],
        time: '刚刚',
        height: 250
    };
    
    posts.unshift(newPost);
    savePosts(posts);
    
    currentUser.posts.push(newPost.id);
    saveCurrentUser(currentUser);
    
    uploadedImage = null;
    document.getElementById('preview-image').innerHTML = '';
    document.getElementById('preview-image').classList.remove('active');
    document.getElementById('upload-area').style.display = 'flex';
    document.getElementById('post-title').value = '';
    document.getElementById('post-content').value = '';
    
    renderFeed();
    showPage('home');
    showToast('发布成功');
}

function showFollowList(type) {
    if (!isLoggedIn()) {
        showToast('请先登录');
        showLoginModal();
        return;
    }
    
    currentFollowType = type;
    document.getElementById('follow-list-title').textContent = type === 'following' ? '关注列表' : '粉丝列表';
    
    document.querySelectorAll('.follow-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.type === type) {
            tab.classList.add('active');
        }
    });
    
    renderFollowList(type);
    document.getElementById('follow-list-modal').classList.add('active');
}

function closeFollowList() {
    document.getElementById('follow-list-modal').classList.remove('active');
}

function setupFollowTabs() {
    const tabs = document.querySelectorAll('.follow-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            currentFollowType = this.dataset.type;
            document.getElementById('follow-list-title').textContent = currentFollowType === 'following' ? '关注列表' : '粉丝列表';
            renderFollowList(currentFollowType);
        });
    });
}

function renderFollowList(type) {
    const currentUser = getCurrentUser();
    const users = getUsers();
    const followList = document.getElementById('follow-list');
    
    const ids = type === 'following' ? currentUser.following : currentUser.followers;
    const followUsers = users.filter(u => ids.includes(u.id));
    
    if (followUsers.length === 0) {
        followList.innerHTML = '<div class="empty-state"><i class="far fa-user"></i><p>暂无' + (type === 'following' ? '关注' : '粉丝') + '</p></div>';
        return;
    }
    
    followList.innerHTML = followUsers.map(user => {
        const isFollowed = currentUser.following.includes(user.id);
        const isFollower = currentUser.followers.includes(user.id);
        const isMutual = isFollowed && isFollower;
        
        let btnClass = 'follow-item-btn';
        let btnText = '关注';
        
        if (isMutual) {
            btnClass += ' mutual';
            btnText = '互关';
        } else if (isFollowed) {
            btnClass += ' followed';
            btnText = '已关注';
        }
        
        return `
            <div class="follow-item">
                <img src="${user.avatar}" alt="${user.name}" class="follow-item-avatar">
                <div class="follow-item-info">
                    <div class="follow-item-name">${user.name}</div>
                    <div class="follow-item-desc">${user.desc}</div>
                </div>
                <button class="${btnClass}" onclick="toggleFollow(${user.id})">${btnText}</button>
            </div>
        `;
    }).join('');
}

function toggleFollow(userId) {
    const currentUser = getCurrentUser();
    const isFollowed = currentUser.following.includes(userId);
    
    if (isFollowed) {
        currentUser.following = currentUser.following.filter(id => id !== userId);
        showToast('已取消关注');
    } else {
        currentUser.following.push(userId);
        showToast('关注成功');
    }
    
    saveCurrentUser(currentUser);
    renderFollowList(currentFollowType);
    updateProfile();
    
    if (currentPostId) {
        const posts = getPosts();
        const post = posts.find(p => p.id === currentPostId);
        if (post && post.author.id === userId) {
            updateFollowButton(userId);
        }
    }
}

function updateFollowButton(authorId) {
    const currentUser = getCurrentUser();
    const followBtn = document.getElementById('detail-follow-btn');
    
    if (currentUser.following.includes(authorId)) {
        followBtn.textContent = '已关注';
        followBtn.classList.add('followed');
    } else {
        followBtn.textContent = '关注';
        followBtn.classList.remove('followed');
    }
    
    followBtn.onclick = function() {
        toggleFollow(authorId);
    };
}

function showSharePanel() {
    document.getElementById('share-panel').classList.add('active');
}

function closeSharePanel() {
    document.getElementById('share-panel').classList.remove('active');
}

function shareToFriend() {
    showToast('分享给微信好友');
    closeSharePanel();
}

function shareToMoments() {
    showToast('分享到朋友圈');
    closeSharePanel();
}

function copyLink() {
    showToast('链接已复制');
    closeSharePanel();
}

function reportPost() {
    showToast('举报成功');
    closeSharePanel();
}

function showSettings() {
    showToast('设置功能开发中');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        if (e.target.id === 'login-modal') {
            hideLoginModal();
        } else if (e.target.id === 'post-detail-modal') {
            closePostDetail();
        } else if (e.target.id === 'follow-list-modal') {
            closeFollowList();
        }
    }
});
