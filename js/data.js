const mockPosts = [
    {
        id: 1,
        title: "周末探店｜发现一家超美的咖啡厅",
        content: "今天和朋友一起探店了这家隐藏在小巷里的咖啡厅，环境超级棒！推荐他们的拿铁和芝士蛋糕，味道绝了~",
        image: "https://picsum.photos/400/500?random=1",
        author: {
            id: 101,
            name: "咖啡爱好者",
            avatar: "https://i.pravatar.cc/100?img=1"
        },
        likes: 1234,
        isLiked: false,
        isCollected: false,
        comments: [
            { id: 1, author: "小红薯", avatar: "https://i.pravatar.cc/100?img=5", content: "看起来好棒！在哪里呀？", likes: 23, isLiked: false, time: "2小时前" },
            { id: 2, author: "美食达人", avatar: "https://i.pravatar.cc/100?img=6", content: "下次也要去打卡！", likes: 15, isLiked: false, time: "1小时前" }
        ],
        tags: ["咖啡", "探店", "周末"],
        time: "3小时前",
        height: 250
    },
    {
        id: 2,
        title: "护肤心得分享",
        content: "坚持用了两个月的护肤 routine，皮肤状态真的变好了很多！分享给大家我的护肤步骤~",
        image: "https://picsum.photos/400/600?random=2",
        author: {
            id: 102,
            name: "护肤小达人",
            avatar: "https://i.pravatar.cc/100?img=2"
        },
        likes: 856,
        isLiked: false,
        isCollected: false,
        comments: [
            { id: 1, author: "爱美的我", avatar: "https://i.pravatar.cc/100?img=7", content: "求推荐产品！", likes: 45, isLiked: false, time: "5小时前" }
        ],
        tags: ["护肤", "美妆"],
        time: "5小时前",
        height: 300
    },
    {
        id: 3,
        title: "今日穿搭分享",
        content: "春天来了，分享一套清新风格的穿搭~",
        image: "https://picsum.photos/400/550?random=3",
        author: {
            id: 103,
            name: "穿搭博主",
            avatar: "https://i.pravatar.cc/100?img=3"
        },
        likes: 2341,
        isLiked: false,
        isCollected: false,
        comments: [],
        tags: ["穿搭", "春季"],
        time: "6小时前",
        height: 275
    },
    {
        id: 4,
        title: "自制网红甜品教程",
        content: "在家也能做出超好吃的甜品！详细教程来啦~",
        image: "https://picsum.photos/400/450?random=4",
        author: {
            id: 104,
            name: "甜品控",
            avatar: "https://i.pravatar.cc/100?img=4"
        },
        likes: 3567,
        isLiked: false,
        isCollected: false,
        comments: [
            { id: 1, author: "烘焙新手", avatar: "https://i.pravatar.cc/100?img=8", content: "太棒了，明天就试试！", likes: 67, isLiked: false, time: "1天前" }
        ],
        tags: ["甜品", "教程", "美食"],
        time: "1天前",
        height: 225
    },
    {
        id: 5,
        title: "旅行攻略｜小众景点推荐",
        content: "发现了一个超级小众的旅行目的地，人少景美，强烈推荐！",
        image: "https://picsum.photos/400/500?random=5",
        author: {
            id: 105,
            name: "旅行家",
            avatar: "https://i.pravatar.cc/100?img=5"
        },
        likes: 4521,
        isLiked: false,
        isCollected: false,
        comments: [],
        tags: ["旅行", "攻略"],
        time: "2天前",
        height: 250
    },
    {
        id: 6,
        title: "健身打卡Day30",
        content: "坚持健身一个月了，分享一下我的变化~",
        image: "https://picsum.photos/400/600?random=6",
        author: {
            id: 106,
            name: "健身达人",
            avatar: "https://i.pravatar.cc/100?img=6"
        },
        likes: 1892,
        isLiked: false,
        isCollected: false,
        comments: [
            { id: 1, author: "运动小白", avatar: "https://i.pravatar.cc/100?img=9", content: "太励志了！", likes: 34, isLiked: false, time: "2天前" }
        ],
        tags: ["健身", "运动"],
        time: "2天前",
        height: 300
    },
    {
        id: 7,
        title: "读书笔记分享",
        content: "最近读的一本书，收获很多，分享给大家~",
        image: "https://picsum.photos/400/400?random=7",
        author: {
            id: 107,
            name: "书虫",
            avatar: "https://i.pravatar.cc/100?img=7"
        },
        likes: 678,
        isLiked: false,
        isCollected: false,
        comments: [],
        tags: ["读书", "分享"],
        time: "3天前",
        height: 200
    },
    {
        id: 8,
        title: "养猫日常",
        content: "我家的小猫咪太可爱了，忍不住分享~",
        image: "https://picsum.photos/400/550?random=8",
        author: {
            id: 108,
            name: "铲屎官",
            avatar: "https://i.pravatar.cc/100?img=8"
        },
        likes: 5678,
        isLiked: false,
        isCollected: false,
        comments: [
            { id: 1, author: "猫奴一号", avatar: "https://i.pravatar.cc/100?img=10", content: "好可爱！！！", likes: 89, isLiked: false, time: "3天前" }
        ],
        tags: ["猫咪", "宠物"],
        time: "3天前",
        height: 275
    },
    {
        id: 9,
        title: "美食制作｜家常菜谱",
        content: "超简单的家常菜做法，新手也能学会~",
        image: "https://picsum.photos/400/500?random=9",
        author: {
            id: 109,
            name: "美食博主",
            avatar: "https://i.pravatar.cc/100?img=9"
        },
        likes: 2345,
        isLiked: false,
        isCollected: false,
        comments: [],
        tags: ["美食", "菜谱"],
        time: "4天前",
        height: 250
    },
    {
        id: 10,
        title: "手机摄影技巧",
        content: "用手机也能拍出大片感，分享一些摄影技巧~",
        image: "https://picsum.photos/400/450?random=10",
        author: {
            id: 110,
            name: "摄影师",
            avatar: "https://i.pravatar.cc/100?img=10"
        },
        likes: 3456,
        isLiked: false,
        isCollected: false,
        comments: [],
        tags: ["摄影", "技巧"],
        time: "4天前",
        height: 225
    }
];

const mockUsers = [
    { id: 101, name: "咖啡爱好者", avatar: "https://i.pravatar.cc/100?img=1", desc: "爱咖啡，爱生活", isFollowed: false },
    { id: 102, name: "护肤小达人", avatar: "https://i.pravatar.cc/100?img=2", desc: "分享护肤心得", isFollowed: false },
    { id: 103, name: "穿搭博主", avatar: "https://i.pravatar.cc/100?img=3", desc: "每日穿搭分享", isFollowed: true },
    { id: 104, name: "甜品控", avatar: "https://i.pravatar.cc/100?img=4", desc: "甜品制作爱好者", isFollowed: false },
    { id: 105, name: "旅行家", avatar: "https://i.pravatar.cc/100?img=5", desc: "走遍世界", isFollowed: true },
    { id: 106, name: "健身达人", avatar: "https://i.pravatar.cc/100?img=6", desc: "健身打卡中", isFollowed: false },
    { id: 107, name: "书虫", avatar: "https://i.pravatar.cc/100?img=7", desc: "读书笔记分享", isFollowed: false },
    { id: 108, name: "铲屎官", avatar: "https://i.pravatar.cc/100?img=8", desc: "猫奴一枚", isFollowed: true }
];

const defaultCurrentUser = {
    id: 1,
    username: "",
    avatar: "https://i.pravatar.cc/100?img=11",
    desc: "这个人很懒，什么都没写~",
    following: [103, 105, 108],
    followers: [101, 102, 104, 106],
    likes: 0,
    posts: [],
    liked: [],
    collected: []
};

function initData() {
    if (!localStorage.getItem('posts')) {
        localStorage.setItem('posts', JSON.stringify(mockPosts));
    }
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify(mockUsers));
    }
    if (!localStorage.getItem('currentUser')) {
        localStorage.setItem('currentUser', JSON.stringify(defaultCurrentUser));
    }
}

function getPosts() {
    const posts = localStorage.getItem('posts');
    return posts ? JSON.parse(posts) : mockPosts;
}

function savePosts(posts) {
    localStorage.setItem('posts', JSON.stringify(posts));
}

function getUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : mockUsers;
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : defaultCurrentUser;
}

function saveCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function isLoggedIn() {
    const user = getCurrentUser();
    return user && user.username && user.username.length > 0;
}
