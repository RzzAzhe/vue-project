import axios from 'src/utils/fetch'

const mockHeadlineData = [
    {
        id: 1,
        name: '科技前沿',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tech%20company%20logo%20modern%20blue%20futuristic%20design&image_size=square',
        time: 2,
        tag: '科技',
        attention: false,
        intro: '【重磅消息】全球首款通用人工智能助手"智元3.0"今日正式发布！这款由中国团队自主研发的AI助手不仅能理解复杂语境，还能进行创造性思考。实测显示，它在编程、写作、设计等多个领域的表现已超越人类专家水平。未来已来，你准备好了吗？#人工智能 #科技创新 #智元3.0',
        images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=artificial%20intelligence%20brain%20digital%20neural%20network%20glowing%20blue%20technology&image_size=square',
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20user%20interface%20holographic%20display%20modern%20tech&image_size=square',
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20visualization%20charts%20analytics%20dashboard%20dark%20theme&image_size=square'
        ],
        read_num: 125678,
        opinion_num: 3456,
        comment_num: 8901,
        like_num: 56789,
        islike: false
    },
    {
        id: 2,
        name: '美食探店',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=food%20blogger%20chef%20avatar%20cartoon%20cute&image_size=square',
        time: 5,
        tag: '美食',
        attention: true,
        intro: '今天打卡了一家隐藏在老巷子里的私房菜馆！老板是一位有着30年经验的老厨师，每道菜都用心到极致。推荐他们家的招牌红烧肉，肥而不腻，入口即化，配上一碗白米饭简直绝了！人均消费也不贵，大概80块钱就能吃得很好。地址就在鼓楼西大街123号，想去的朋友记得提前预约哦！#美食探店 #私房菜 #老北京味道',
        images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20braised%20pork%20belly%20red%20cooked%20delicious%20food%20restaurant&image_size=square',
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20restaurant%20interior%20old%20style%20wooden%20furniture&image_size=square'
        ],
        read_num: 89234,
        opinion_num: 2345,
        comment_num: 6789,
        like_num: 45678,
        islike: true
    },
    {
        id: 3,
        name: '旅行日记',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=travel%20backpacker%20avatar%20world%20map%20adventure&image_size=square',
        time: 8,
        tag: '旅行',
        attention: false,
        intro: '【云南大理3日游攻略】终于完成了我心心念念的大理之旅！给大家分享一下我的行程安排：Day1：抵达大理古城，逛人民路、洋人街，晚上在古城看夜景；Day2：环洱海骑行，途经双廊古镇、挖色镇，一路风景绝美；Day3：苍山索道，感受"苍山雪"的壮观，下午返回。Tips：1. 环洱海建议租电动车，一天大概50元；2. 双廊的海景客栈一定要提前订；3. 大理紫外线很强，记得做好防晒。这趟旅行人均花费大概1500元，性价比超高！#大理旅行 #云南旅游 #旅行攻略',
        images: [
            'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dali%20yunnan%20erhai%20lake%20beautiful%20scenery%20mountains%20blue%20sky&image_size=square'
        ],
        read_num: 234567,
        opinion_num: 5678,
        comment_num: 12345,
        like_num: 78901,
        islike: false
    },
    {
        id: 4,
        name: '职场笔记',
        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20professional%20avatar%20office%20suit%20confident&image_size=square',
        time: 12,
        tag: '职场',
        attention: true,
        intro: '【职场干货】工作5年，总结出这10条让我受益匪浅的职场法则：1. 永远不要等准备好再开始，边做边学才是最快的成长方式；2. 向上管理不是拍马屁，而是让领导知道你的价值；3. 拒绝是一门艺术，学会说"不"才能赢得尊重；4. 每天花30分钟复盘，进步速度是别人的3倍；5. 人脉的本质是价值交换，你有用才有人脉；6. 不要在情绪激动时做决定，冷静24小时再说；7. 主动承担责任，是获得信任最快的方式；8. 学会用数据说话，比空泛的描述更有说服力；9. 保持学习的习惯，这个时代淘汰的从不学习的人；10. 健康最重要，没有好身体一切都是零。分享给正在职场打拼的你，共勉！#职场 #成长 #干货分享',
        images: [],
        read_num: 156789,
        opinion_num: 4567,
        comment_num: 9876,
        like_num: 34567,
        islike: true
    }
]

const headline = {
    state: {
        list: [],
        loading: false,
        loadingMore: false,
        end: false
    },
    actions: {
        getHeadlineList ({commit, state}, params = {}) {
            if (state.loadingMore) return 
            state.loading = true
            return new Promise( (resolve, reject) => {
                setTimeout(() => {
                    state.loading = false
                    let startIndex = (params.pageindex - 1) * 2
                    let list = mockHeadlineData.slice(startIndex, startIndex + 2)
                    if (list.length < 2 || startIndex + 2 >= mockHeadlineData.length) {
                        state.loadingMore = true
                        state.end = true
                    }
                    commit('GETHEADLINELIST', list)
                    resolve(list)
                }, 500)
            })
        },
        addHeadline ({commit, state}, params) {
            state.loading = true
            return new Promise( (resolve, reject) => {
                setTimeout(() => {
                    state.loading = false
                    let newHeadline = {
                        id: Date.now(),
                        name: '我',
                        avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20default%20profile%20picture&image_size=square',
                        time: 0,
                        tag: '原创',
                        attention: false,
                        intro: params.content || '',
                        images: params.images || [],
                        read_num: 0,
                        opinion_num: 0,
                        comment_num: 0,
                        like_num: 0,
                        islike: false
                    }
                    commit('ADDHEADLINE', newHeadline)
                    resolve(newHeadline)
                }, 300)
            })
        }
    },
    mutations: {
        GETHEADLINELIST (state, list) {
            state.list = state.list.concat(list)
        },
        ADDHEADLINE (state, info) {
            state.list.unshift(info)
        }
    }
}
export default headline
