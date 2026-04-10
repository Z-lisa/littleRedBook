const defaultPosts = [
    {
        id: 1,
        title: "春日穿搭分享｜温柔系少女感搭配",
        image: "https://picsum.photos/400/500?random=1",
        imageType: "portrait",
        author: {
            id: 1,
            name: "时尚小仙女",
            avatar: "https://picsum.photos/100/100?random=101"
        },
        likes: 2341,
        collected: false,
        liked: false,
        comments: [
            { id: 1, userId: 10, userName: "穿搭达人", avatar: "https://picsum.photos/100/100?random=201", text: "太好看了吧！求链接", liked: false, likeCount: 12 },
            { id: 2, userId: 11, userName: "小可爱", avatar: "https://picsum.photos/100/100?random=202", text: "这个配色真的绝了", liked: true, likeCount: 8 }
        ]
    },
    {
        id: 2,
        title: "居家咖啡馆｜周末惬意下午茶时光",
        image: "https://picsum.photos/400/400?random=2",
        imageType: "square",
        author: {
            id: 2,
            name: "生活家Lily",
            avatar: "https://picsum.photos/100/100?random=102"
        },
        likes: 1892,
        collected: false,
        liked: false,
        comments: [
            { id: 1, userId: 12, userName: "咖啡控", avatar: "https://picsum.photos/100/100?random=203", text: "环境看起来好棒", liked: false, likeCount: 5 }
        ]
    },
    {
        id: 3,
        title: "治愈系甜品｜草莓奶油蛋糕做法分享",
        image: "https://picsum.photos/400/550?random=3",
        imageType: "portrait",
        author: {
            id: 3,
            name: "烘焙小厨",
            avatar: "https://picsum.photos/100/100?random=103"
        },
        likes: 3456,
        collected: false,
        liked: false,
        comments: []
    },
    {
        id: 4,
        title: "城市漫步｜上海武康路拍照打卡点",
        image: "https://picsum.photos/400/300?random=4",
        imageType: "landscape",
        author: {
            id: 4,
            name: "摄影师小王",
            avatar: "https://picsum.photos/100/100?random=104"
        },
        likes: 987,
        collected: false,
        liked: false,
        comments: [
            { id: 1, userId: 13, userName: "旅行爱好者", avatar: "https://picsum.photos/100/100?random=204", text: "下次去打卡！", liked: false, likeCount: 3 }
        ]
    },
    {
        id: 5,
        title: "极简护肤｜敏感肌救星推荐",
        image: "https://picsum.photos/400/400?random=5",
        imageType: "square",
        author: {
            id: 5,
            name: "美妆达人Amy",
            avatar: "https://picsum.photos/100/100?random=105"
        },
        likes: 5678,
        collected: false,
        liked: false,
        comments: [
            { id: 1, userId: 14, userName: "敏感肌女孩", avatar: "https://picsum.photos/100/100?random=205", text: "真的有用吗？", liked: false, likeCount: 20 }
        ]
    },
    {
        id: 6,
        title: "健身打卡｜30天马甲线养成记",
        image: "https://picsum.photos/400/500?random=6",
        imageType: "portrait",
        author: {
            id: 6,
            name: "健身少女",
            avatar: "https://picsum.photos/100/100?random=106"
        },
        likes: 4521,
        collected: false,
        liked: false,
        comments: []
    },
    {
        id: 7,
        title: "读书推荐｜提升格局必看的5本书",
        image: "https://picsum.photos/400/400?random=7",
        imageType: "square",
        author: {
            id: 7,
            name: "书单君",
            avatar: "https://picsum.photos/100/100?random=107"
        },
        likes: 2134,
        collected: false,
        liked: false,
        comments: [
            { id: 1, userId: 15, userName: "书虫", avatar: "https://picsum.photos/100/100?random=206", text: "收藏了慢慢看", liked: false, likeCount: 15 }
        ]
    },
    {
        id: 8,
        title: "宠物日常｜我家猫咪的迷惑行为大赏",
        image: "https://picsum.photos/400/400?random=8",
        imageType: "square",
        author: {
            id: 8,
            name: "铲屎官小李",
            avatar: "https://picsum.photos/100/100?random=108"
        },
        likes: 7890,
        collected: false,
        liked: false,
        comments: [
            { id: 1, userId: 16, userName: "猫奴", avatar: "https://picsum.photos/100/100?random=207", text: "太可爱了！", liked: true, likeCount: 50 },
            { id: 2, userId: 17, userName: "狗狗主人", avatar: "https://picsum.photos/100/100?random=208", text: "哈哈哈太真实了", liked: false, likeCount: 30 }
        ]
    },
    {
        id: 9,
        title: "旅行攻略｜云南大理7天6晚深度游",
        image: "https://picsum.photos/400/500?random=9",
        imageType: "portrait",
        author: {
            id: 9,
            name: "旅行家陈",
            avatar: "https://picsum.photos/100/100?random=109"
        },
        likes: 6234,
        collected: false,
        liked: false,
        comments: []
    },
    {
        id: 10,
        title: "美食探店｜成都必吃的老火锅",
        image: "https://picsum.photos/400/300?random=10",
        imageType: "landscape",
        author: {
            id: 10,
            name: "吃货小分队",
            avatar: "https://picsum.photos/100/100?random=110"
        },
        likes: 4567,
        collected: false,
        liked: false,
        comments: [
            { id: 1, userId: 18, userName: "火锅爱好者", avatar: "https://picsum.photos/100/100?random=209", text: "看着就流口水了", liked: false, likeCount: 25 }
        ]
    }
];

const defaultUsers = [
    { id: 1, name: "时尚小仙女", avatar: "https://picsum.photos/100/100?random=101", isFollowed: false },
    { id: 2, name: "生活家Lily", avatar: "https://picsum.photos/100/100?random=102", isFollowed: true },
    { id: 3, name: "烘焙小厨", avatar: "https://picsum.photos/100/100?random=103", isFollowed: false },
    { id: 4, name: "摄影师小王", avatar: "https://picsum.photos/100/100?random=104", isFollowed: true },
    { id: 5, name: "美妆达人Amy", avatar: "https://picsum.photos/100/100?random=105", isFollowed: false },
    { id: 6, name: "健身少女", avatar: "https://picsum.photos/100/100?random=106", isFollowed: false },
    { id: 7, name: "书单君", avatar: "https://picsum.photos/100/100?random=107", isFollowed: true },
    { id: 8, name: "铲屎官小李", avatar: "https://picsum.photos/100/100?random=108", isFollowed: false },
];

const currentUserData = {
    id: 0,
    username: "",
    avatar: "https://picsum.photos/100/100?random=999",
    background: "https://picsum.photos/800/300?random=998",
    following: 3,
    followers: 5,
    likes: 128,
    followingList: [2, 4, 7],
    followerList: [1, 3, 5, 6, 8]
};

function initData() {
    localStorage.clear();
    localStorage.setItem('posts', JSON.stringify(defaultPosts));
    localStorage.setItem('users', JSON.stringify(defaultUsers));
    localStorage.setItem('currentUser', JSON.stringify(currentUserData));
    localStorage.removeItem('isLoggedIn');
}

function getPosts() {
    return JSON.parse(localStorage.getItem('posts')) || defaultPosts;
}

function savePosts(posts) {
    localStorage.setItem('posts', JSON.stringify(posts));
}

function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || defaultUsers;
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser')) || currentUserData;
}

function saveCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

function setLoggedIn(status) {
    localStorage.setItem('isLoggedIn', status ? 'true' : 'false');
}