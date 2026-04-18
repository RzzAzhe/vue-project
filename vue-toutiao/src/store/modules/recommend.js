const mockRecommendData = {
    hotArticles: [
        {
            id: 5001,
            title: '2026年最值得关注的10大科技趋势',
            intro: '从人工智能到量子计算，从元宇宙到绿色科技，2026年将是技术创新的关键一年...',
            source: '科技日报',
            comment: 6789,
            time: '1小时前',
            images: [
                'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=future%20technology%20trends%202026%20AI%20quantum%20computing%20metaverse&image_size=square'
            ]
        },
        {
            id: 5002,
            title: '春节档电影大盘点：哪部是你心中的最佳？',
            intro: '今年春节档共有8部影片上映，涵盖喜剧、动作、科幻、动画等多种类型...',
            source: '娱乐周刊',
            comment: 12345,
            time: '3小时前',
            images: [
                'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20movie%20theater%20spring%20festival%20blockbuster%20poster%20collection&image_size=square'
            ]
        },
        {
            id: 5003,
            title: '新手理财必看：2026年投资指南',
            intro: '面对不断变化的市场环境，普通人应该如何规划自己的投资组合？本文为你详细解读...',
            source: '财经时报',
            comment: 4567,
            time: '5小时前',
            images: []
        },
        {
            id: 5004,
            title: '健康生活：这5个习惯让你远离疾病',
            intro: '专家研究表明，养成以下5个良好的生活习惯，可以显著降低患慢性病的风险...',
            source: '健康生活',
            comment: 3456,
            time: '8小时前',
            images: [
                'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=healthy%20lifestyle%20exercise%20meditation%20balanced%20diet%20wellness&image_size=square'
            ]
        }
    ],
    hotVideos: [
        {
            id: 6001,
            title: '2026年春晚最精彩的10个节目回顾',
            images: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20spring%20festival%20gala%20stage%20performance%20colorful%20dance&image_size=landscape_16_9',
            time: '15:23',
            source: '央视综艺',
            video_num: 2345678
        },
        {
            id: 6002,
            title: '探访中国最美乡村：婺源春天的花海',
            images: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wuyuan%20jiangxi%20china%20rapeseed%20flowers%20spring%20ancient%20village&image_size=landscape_16_9',
            time: '08:45',
            source: '旅行日记',
            video_num: 987654
        },
        {
            id: 6003,
            title: '美食教程：在家也能做出正宗川菜',
            images: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sichuan%20cuisine%20cooking%20class%20mapo%20tofu%20kung%20pao%20chicken&image_size=landscape_16_9',
            time: '12:30',
            source: '美食厨房',
            video_num: 654321
        },
        {
            id: 6004,
            title: '科技测评：2026年旗舰手机横评',
            images: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smartphone%20comparison%20tech%20review%202026%20flagship%20devices&image_size=landscape_16_9',
            time: '20:15',
            source: '科技测评',
            video_num: 1234567
        }
    ],
    hotTopics: [
        { title: '#2026春晚#', hot: 892, isNew: true },
        { title: '#人工智能改变生活#', hot: 756, isNew: false },
        { title: '#春节返程高峰#', hot: 634, isNew: true },
        { title: '#新能源汽车#', hot: 521, isNew: false },
        { title: '#2026年考研成绩#', hot: 489, isNew: false },
        { title: '#新电影上映#', hot: 367, isNew: true },
        { title: '#房价走势#', hot: 289, isNew: false },
        { title: '#健康饮食#', hot: 234, isNew: false }
    ]
}

const recommend = {
    state: {
        hotArticles: [],
        hotVideos: [],
        hotTopics: [],
        loading: false,
        end: false
    },
    actions: {
        getRecommendList ({commit, state}) {
            if (state.hotArticles.length > 0) return
            state.loading = true
            return new Promise( (resolve) => {
                setTimeout(() => {
                    state.loading = false
                    state.end = true
                    commit('GETRECOMMENDLIST', mockRecommendData)
                    resolve(mockRecommendData)
                }, 500)
            })
        }
    },
    mutations: {
        GETRECOMMENDLIST (state, data) {
            state.hotArticles = data.hotArticles
            state.hotVideos = data.hotVideos
            state.hotTopics = data.hotTopics
        }
    }
}

export default recommend
