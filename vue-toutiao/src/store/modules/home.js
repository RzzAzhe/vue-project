import { newsList } from './classify'
import { Local } from 'utils/storage'
import axios from 'src/utils/fetch'
import Vue from 'vue'

const mockHomeData = {
    1: [
        {
            id: 1001,
            title: '2026年春节假期全国旅游收入超5000亿元',
            intro: '据文化和旅游部数据中心测算，2026年春节假期全国国内旅游出游4.74亿人次，同比增长12.6%，实现国内旅游收入5139亿元，同比增长14.8%。',
            source: '人民日报',
            comment: 3456,
            time: '2小时前',
            images: [
                'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20spring%20festival%20tourists%20crowd%20at%20famous%20scenic%20spot%20red%20lanterns&image_size=square'
            ]
        },
        {
            id: 1002,
            title: '我国首个商业航天发射场建成启用',
            intro: '我国首个商业航天发射场在海南文昌建成并正式启用，标志着我国商业航天产业进入新的发展阶段。',
            source: '新华社',
            comment: 2345,
            time: '4小时前',
            images: [
                'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=rocket%20launch%20pad%20hainan%20wenchang%20commercial%20space%20center%20blue%20sky&image_size=square',
                'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=space%20rocket%20technology%20china%20modern%20engineering&image_size=square'
            ]
        },
        {
            id: 1003,
            title: '人工智能大模型助力医疗诊断准确率提升30%',
            intro: '最新研究表明，基于大语言模型的AI辅助诊断系统在多种疾病的早期筛查中表现优异，准确率比传统方法提升了30%以上。',
            source: '科技日报',
            comment: 1890,
            time: '6小时前',
            images: []
        },
        {
            id: 1004,
            title: '新能源汽车出口量创历史新高',
            intro: '据海关总署数据，2025年我国新能源汽车出口达580万辆，同比增长67.2%，继续保持全球第一大新能源汽车出口国地位。',
            source: '经济参考报',
            comment: 4567,
            time: '8小时前',
            images: [
                'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=electric%20cars%20shipping%20container%20port%20export%20logistics%20global%20trade&image_size=square'
            ]
        },
        {
            id: 1005,
            title: '2026年考研成绩公布，报考人数首次突破500万',
            intro: '2026年全国硕士研究生招生考试成绩公布，今年报考人数达520万，较去年增加30万，创历史新高。',
            source: '中国青年报',
            comment: 8901,
            time: '10小时前',
            images: []
        }
    ],
    2: [
        {
            id: 2001,
            title: '国产动画电影《哪吒3》票房破60亿',
            intro: '国产动画电影《哪吒3：重生》上映仅20天，票房已突破60亿元，成为中国影史动画电影票房冠军。',
            source: '猫眼电影',
            comment: 12345,
            time: '1小时前',
            images: [
                'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20animation%20movie%20nezha%20mythical%20character%20cinema%20poster%20epic&image_size=square'
            ]
        },
        {
            id: 2002,
            title: '热门综艺《歌手2026》首播收视率破3%',
            intro: '音乐竞技类综艺节目《歌手2026》昨晚首播，全国网收视率达到3.2%，同时段排名第一。',
            source: '湖南卫视',
            comment: 5678,
            time: '3小时前',
            images: []
        }
    ],
    3: [
        {
            id: 3001,
            title: '国际奥委会宣布2036年夏季奥运会举办城市',
            intro: '国际奥委会第143次全会投票决定，卡塔尔多哈获得2036年夏季奥林匹克运动会举办权。',
            source: '国际奥委会',
            comment: 9876,
            time: '5小时前',
            images: [
                'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=olympic%20rings%20doha%20qatar%20modern%20stadium%20cityscape%20desert&image_size=square'
            ]
        }
    ]
}

const home = {
    state: {
        newsList: (function(){
            let newList = JSON.parse(Local.get('newList')) || newsList.slice(0, 12)
            newList.forEach( news => {
                if (news.list) delete news.title
            })
            Local.set('newList',  JSON.stringify(newList))
            return newList
        })(),
        newsIndex: 0,
        newsPrevIndex: 0,
        newsLoading: false,
        end: false
    },
    actions:{
        addHomeTag ({commit}, news) {
            commit('ADDHOMETAG', news)
        },
        delHomeTag ({commit}, news) {
            commit('DELHOMETAG', news)
        },
        getHomeList ({commit, state}, params) {
            let obj = state.newsList.find(v => v.id == params.id)
            if (obj.list) return
            state.newsLoading = true
            return new Promise( (resolve, reject) => {
                setTimeout(() => {
                    state.newsLoading = false
                    let list = mockHomeData[params.id] || mockHomeData[1]
                    if (list.length < 11) {
                        state.end = true
                    }
                    commit('GETHOMELIST', list)
                    resolve(list)
                }, 500)
            })
        }
    },
    mutations:{
        ADDHOMETAG (state, news) {
            if (state.newsList.every( tag => tag.title !== news.title)) {
                state.newsList.push(news)
                Local.set('newList',  JSON.stringify(state.newsList))
            }
        },
        DELHOMETAG (state, news) {
            let index = state.newsList.findIndex( tag => tag.title === news.title)
            state.newsList.splice(index, 1)
            Local.set('newList',  JSON.stringify(state.newsList))
        },
        GETHOMELIST (state, list) {
            state.newsList[state.newsIndex].list = list
            Vue.prototype.$set(state.newsList, state.newsIndex, state.newsList[state.newsIndex])
        }
    }
}
export default home