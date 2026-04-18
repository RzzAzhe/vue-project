import axios from 'src/utils/fetch'

const mockVideoData = [
    {
        id: 1,
        title: '2026年春节联欢晚会精彩回顾',
        images: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20spring%20festival%20gala%20tv%20show%20colorful%20stage%20performers&image_size=landscape_16_9',
        video: '',
        video_num: 1256789,
        time: '12:34',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20tv%20host%20professional%20portrait%20smile&image_size=square',
        source: '央视综艺',
        comment_num: 34567,
        attention: false,
        playBol: false
    },
    {
        id: 2,
        title: '国产大飞机C919首次商业飞行全程记录',
        images: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=commercial%20airplane%20c919%20china%20flying%20in%20blue%20sky%20clouds&image_size=landscape_16_9',
        video: '',
        video_num: 892345,
        time: '08:45',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pilot%20uniform%20portrait%20professional%20airline&image_size=square',
        source: '中国民航',
        comment_num: 12345,
        attention: true,
        playBol: false
    },
    {
        id: 3,
        title: '人工智能机器人舞蹈大赛决赛现场',
        images: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=humanoid%20robots%20dancing%20competition%20stage%20colorful%20lights%20futuristic&image_size=landscape_16_9',
        video: '',
        video_num: 678901,
        time: '15:20',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tech%20engineer%20portrait%20young%20professional%20lab&image_size=square',
        source: '科技前沿',
        comment_num: 8901,
        attention: false,
        playBol: false
    },
    {
        id: 4,
        title: '2026年冬奥会中国代表团夺金时刻',
        images: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=winter%20olympics%20china%20athlete%20gold%20medal%20podium%20flag%20ceremony&image_size=landscape_16_9',
        video: '',
        video_num: 2345678,
        time: '05:30',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20winter%20sports%20athlete%20portrait%20skating&image_size=square',
        source: '体育频道',
        comment_num: 56789,
        attention: true,
        playBol: false
    },
    {
        id: 5,
        title: '新能源汽车自动驾驶技术演示',
        images: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=electric%20car%20self%20driving%20technology%20dashboard%20screen%20hud%20display&image_size=landscape_16_9',
        video: '',
        video_num: 456789,
        time: '10:15',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=automotive%20engineer%20portrait%20modern%20car%20designer&image_size=square',
        source: '汽车之家',
        comment_num: 6789,
        attention: false,
        playBol: false
    },
    {
        id: 6,
        title: '绝美自然风光：九寨沟四季变幻',
        images: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=jiuzhaigou%20national%20park%20china%20turquoise%20lake%20colorful%20forest%20autumn&image_size=landscape_16_9',
        video: '',
        video_num: 987654,
        time: '08:00',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=nature%20photographer%20portrait%20outdoor%20camera&image_size=square',
        source: '国家地理',
        comment_num: 23456,
        attention: true,
        playBol: false
    }
]

const video = {
    state: {
        list: [],
        loading: false,
        loadingMore: false,
        end: false
    },
    actions: {
        getVideoList ({commit, state}, params = {}) {
            if (state.loadingMore) return 
            state.loading = true
            return new Promise( (resolve, reject) => {
                setTimeout(() => {
                    state.loading = false
                    let startIndex = (params.pageindex - 1) * 3
                    let list = mockVideoData.slice(startIndex, startIndex + 3)
                    if (list.length < 3 || startIndex + 3 >= mockVideoData.length) {
                        state.loadingMore = true
                        state.end = true
                    }
                    commit('GETVIDEOLIST', list)
                    resolve(list)
                }, 500)
            })
        }
    },
    mutations: {
        GETVIDEOLIST (state, list) {
            state.list = state.list.concat(list)
        }
    }
}
export default video