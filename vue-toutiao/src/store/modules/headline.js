import Vue from 'vue'

const calculateHot = (comment, like, read) => {
    return comment * 10 + like * 5 + read * 0.1
}

const mockHeadlineData = [
    {
        id: 1,
        title: '国际热点',
        list: [
            {
                id: 101,
                title: '联合国气候峰会达成历史性协议，195国承诺2050年实现碳中和',
                intro: '第30届联合国气候变化大会在阿联酋迪拜圆满闭幕，与会195个国家一致通过《迪拜共识》，承诺到2050年实现全球碳中和目标。这是气候变化谈判史上具有里程碑意义的协议。',
                source: '新华社',
                comment: 12567,
                like_num: 56789,
                read_num: 2345678,
                time: '2小时前',
                images: [
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=united%20nations%20climate%20conference%20world%20leaders%20handshake%20global%20agreement%20dubai&image_size=square'
                ],
                hot: 0
            },
            {
                id: 102,
                title: '美联储宣布首次降息，全球股市应声大涨',
                intro: '美国联邦储备委员会宣布将联邦基金利率下调25个基点，这是美联储两年来首次降息。消息公布后，道琼斯指数上涨2.5%，纳斯达克指数上涨3.1%，全球资本市场一片欢呼。',
                source: '华尔街日报',
                comment: 8923,
                like_num: 45678,
                read_num: 1892345,
                time: '5小时前',
                images: [],
                hot: 0
            },
            {
                id: 103,
                title: '俄乌冲突迎来重大转机，双方签署临时停火协议',
                intro: '在联合国和多国斡旋下，俄罗斯与乌克兰代表在土耳其伊斯坦布尔签署临时停火协议，协议将于明日零时生效。双方同意在停火期间开启全面和平谈判，国际社会对此表示谨慎乐观。',
                source: '路透社',
                comment: 6789,
                like_num: 34567,
                read_num: 1567890,
                time: '8小时前',
                images: [
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=peace%20talks%20diplomats%20signing%20agreement%20ceasefire%20hope%20international&image_size=square',
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20dove%20olive%20branch%20peace%20symbol%20blue%20sky&image_size=square'
                ],
                hot: 0
            },
            {
                id: 104,
                title: '欧盟通过数字市场法案，科技巨头面临巨额罚款风险',
                intro: '欧盟理事会正式通过《数字市场法案》，谷歌、苹果、亚马逊等科技巨头将被强制开放其生态系统。违反规定者最高可被处以全球年营收10%的罚款，这一法案预计将于明年初正式实施。',
                source: '金融时报',
                comment: 4567,
                like_num: 23456,
                read_num: 987654,
                time: '12小时前',
                images: [],
                hot: 0
            },
            {
                id: 105,
                title: '日本宣布新一轮30万亿日元经济刺激计划',
                intro: '日本政府宣布总额达30万亿日元的经济刺激计划，旨在应对通胀压力和提振国内消费。计划包括现金补贴、企业扶持和基础设施投资等多项措施，预计将推动日本GDP增长1.5个百分点。',
                source: '日经新闻',
                comment: 3456,
                like_num: 18923,
                read_num: 765432,
                time: '15小时前',
                images: [
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tokyo%20financial%20district%20japan%20economy%20yen%20currency%20modern%20city&image_size=square'
                ],
                hot: 0
            }
        ]
    },
    {
        id: 2,
        title: '国内热点',
        list: [
            {
                id: 201,
                title: '2026年春运首日全国铁路发送旅客1500万人次，创历史新高',
                intro: '2026年春运正式拉开帷幕，首日全国铁路预计发送旅客1500万人次，同比增长25%，创历史新高。全国铁路共开行旅客列车12000列，其中动车组列车8500列，运力充足保障旅客出行。',
                source: '人民日报',
                comment: 15678,
                like_num: 67890,
                read_num: 3456789,
                time: '1小时前',
                images: [
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20spring%20festival%20travel%20rush%20train%20station%20crowd%20happy%20reunion&image_size=square',
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=high%20speed%20train%20china%20railway%20modern%20station%20platform%20bullet%20train&image_size=square',
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=family%20reunion%20chinese%20new%20year%20warm%20home%20love%20parents%20children&image_size=square'
                ],
                hot: 0
            },
            {
                id: 202,
                title: '国家发改委宣布下调国内成品油价格，加满一箱油省15元',
                intro: '国家发展改革委宣布，根据近期国际市场油价变化情况，按照现行成品油价格形成机制，自今日24时起，国内汽、柴油价格每吨分别降低200元和190元。折合92号汽油每升下调0.16元，0号柴油每升下调0.16元。',
                source: '央视新闻',
                comment: 9876,
                like_num: 56789,
                read_num: 2345678,
                time: '4小时前',
                images: [],
                hot: 0
            },
            {
                id: 203,
                title: '2026年考研成绩公布，国家线预计较去年持平',
                intro: '2026年全国硕士研究生招生考试成绩今日起陆续公布，考生可通过中国研究生招生信息网查询。据教育部门透露，今年全国报考人数达485万人，较去年略有下降，国家线预计与去年基本持平。',
                source: '中国教育报',
                comment: 8765,
                like_num: 45678,
                read_num: 1892345,
                time: '6小时前',
                images: [
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=students%20studying%20library%20exam%20preparation%20graduate%20admission%20china&image_size=square'
                ],
                hot: 0
            },
            {
                id: 204,
                title: '多地迎来2026年首场降雪，银装素裹美不胜收',
                intro: '受强冷空气影响，我国华北、黄淮等地迎来2026年首场大范围降雪天气。北京、天津、石家庄、济南等城市银装素裹，雪景美不胜收。气象部门提醒公众注意防寒保暖，出行注意安全。',
                source: '新华社',
                comment: 5678,
                like_num: 34567,
                read_num: 1234567,
                time: '10小时前',
                images: [
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beijing%20snow%20forbidden%20city%20winter%20white%20palace%20beautiful%20scenery&image_size=square',
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=snow%20covered%20trees%20winter%20wonderland%20china%20landscape%20peaceful&image_size=square'
                ],
                hot: 0
            },
            {
                id: 205,
                title: '新能源汽车购置税减免政策延续至2027年底',
                intro: '财政部、税务总局、工业和信息化部联合发布公告，明确新能源汽车车辆购置税减免政策延续至2027年12月31日。业内人士表示，这一政策将进一步推动我国新能源汽车产业高质量发展。',
                source: '经济日报',
                comment: 4567,
                like_num: 28923,
                read_num: 987654,
                time: '16小时前',
                images: [],
                hot: 0
            }
        ]
    },
    {
        id: 3,
        title: '娱乐热点',
        list: [
            {
                id: 301,
                title: '2026年春节档总票房突破150亿，刷新全球单周票房纪录',
                intro: '据国家电影局统计，2026年春节档全国电影总票房突破150亿元，刷新了全球单一市场单周票房纪录。《唐人街探案4》《哪吒之魔童闹海》《流浪地球3》等8部影片竞争激烈，观众口碑爆棚。',
                source: '猫眼电影',
                comment: 23456,
                like_num: 89012,
                read_num: 4567890,
                time: '30分钟前',
                images: [
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20movie%20cinema%20spring%20festival%20blockbuster%20poster%20collection%20red%20gold&image_size=square',
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20theater%20audience%20watching%20film%20chinese%20new%20year%20entertainment&image_size=square'
                ],
                hot: 0
            },
            {
                id: 302,
                title: '周杰伦全新专辑《时光机》上线，首日销量破500万张',
                intro: '华语乐坛天王周杰伦时隔三年发布全新专辑《时光机》，上线仅24小时数字专辑销量就突破500万张，刷新了他自己保持的销售记录。专辑主打歌《回到过去的未来》迅速登上各大音乐榜单榜首。',
                source: 'QQ音乐',
                comment: 18923,
                like_num: 78901,
                read_num: 3456789,
                time: '2小时前',
                images: [],
                hot: 0
            },
            {
                id: 303,
                title: '《狂飙2》首播收视率破8%，张译张颂文再度联手引爆荧屏',
                intro: '年度最受期待剧集《狂飙2》今日在央视八套和爱奇艺同步首播，第一集收视率就突破8%，同时段市场占有率超过30%。张译、张颂文再度联手，演技炸裂，网友直呼"这才是国产剧该有的样子！"',
                source: '爱奇艺',
                comment: 15678,
                like_num: 67890,
                read_num: 2892345,
                time: '5小时前',
                images: [
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20tv%20drama%20actors%20performance%20crime%20thriller%20dramatic%20scene&image_size=square'
                ],
                hot: 0
            },
            {
                id: 304,
                title: '肖战王一博罕见同框，微博话题阅读量破100亿',
                intro: '在某品牌发布会现场，肖战和王一博罕见同框，引发粉丝疯狂尖叫。相关话题#肖战王一博同框#迅速登上微博热搜第一位，阅读量在2小时内突破100亿，创造了新的社交媒体纪录。',
                source: '新浪娱乐',
                comment: 45678,
                like_num: 123456,
                read_num: 8901234,
                time: '8小时前',
                images: [
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20event%20red%20carpet%20celebrities%20chinese%20stars%20elegant%20style&image_size=square',
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fans%20crowd%20excited%20concert%20event%20lights%20cheering&image_size=square'
                ],
                hot: 0
            },
            {
                id: 305,
                title: '2025年度微博之夜盛大举行，众星云集闪耀红毯',
                intro: '2025年度微博之夜在北京国家体育场盛大举行，黄晓明、杨幂、迪丽热巴、易烊千玺等近百位明星盛装出席。红毯环节星光熠熠，众多爆款造型引发网友热议，相关话题霸占热搜榜。',
                source: '微博娱乐',
                comment: 12345,
                like_num: 56789,
                read_num: 2345678,
                time: '12小时前',
                images: [],
                hot: 0
            }
        ]
    },
    {
        id: 4,
        title: '科技热点',
        list: [
            {
                id: 401,
                title: '华为发布Mate 70系列，搭载自研鸿蒙5.0系统性能提升50%',
                intro: '华为今日在上海举办新品发布会，正式推出年度旗舰Mate 70系列手机。新机搭载华为自研麒麟9100处理器和鸿蒙5.0操作系统，综合性能较上一代提升50%，AI能力大幅增强，起售价4999元。',
                source: '中关村在线',
                comment: 18923,
                like_num: 78901,
                read_num: 3456789,
                time: '3小时前',
                images: [
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=huawei%20smartphone%20launch%20event%20modern%20technology%20china%20innovation&image_size=square',
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20smartphone%20design%20sleek%20modern%20tech%20device%20display&image_size=square'
                ],
                hot: 0
            },
            {
                id: 402,
                title: '字节跳动发布豆包4.0，多模态能力比肩GPT-4 Turbo',
                intro: '字节跳动今日正式发布大语言模型豆包4.0，在文本理解、代码生成、图像理解等多个维度实现重大突破。官方测试数据显示，豆包4.0在多项基准测试中表现优异，综合能力已接近甚至超越GPT-4 Turbo。',
                source: '36氪',
                comment: 12345,
                like_num: 56789,
                read_num: 2345678,
                time: '6小时前',
                images: [],
                hot: 0
            },
            {
                id: 403,
                title: '特斯拉FSD入华获批，全自动驾驶时代即将到来',
                intro: '据消息人士透露，特斯拉完全自动驾驶系统（FSD）已获得中国相关部门批准，将在华正式落地。这是外资自动驾驶技术首次获准进入中国市场，预计将推动国内自动驾驶技术加速发展。',
                source: '虎嗅网',
                comment: 9876,
                like_num: 45678,
                read_num: 1892345,
                time: '10小时前',
                images: [
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tesla%20electric%20car%20self%20driving%20technology%20future%20transportation&image_size=square'
                ],
                hot: 0
            },
            {
                id: 404,
                title: '苹果Vision Pro 2发布，价格减半体验翻倍',
                intro: '苹果公司今日发布第二代Vision Pro混合现实头显，售价从第一代的29999元降至14999元，价格几乎减半。新品采用更轻更舒适的设计，显示分辨率提升50%，续航时间延长至3小时，将于下月开售。',
                source: '爱范儿',
                comment: 7654,
                like_num: 34567,
                read_num: 1234567,
                time: '14小时前',
                images: [],
                hot: 0
            },
            {
                id: 405,
                title: '国内首条量子计算云平台正式上线，面向公众开放',
                intro: '中国科学院量子信息与量子科技创新研究院宣布，国内首条面向公众开放的量子计算云平台"祖冲之号"正式上线。用户可通过云平台访问64量子比特的量子计算机，进行量子算法实验和应用开发。',
                source: '科技日报',
                comment: 5432,
                like_num: 28923,
                read_num: 987654,
                time: '18小时前',
                images: [
                    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=quantum%20computer%20laboratory%20china%20scientific%20research%20future%20technology&image_size=square'
                ],
                hot: 0
            }
        ]
    }
]

mockHeadlineData.forEach(category => {
    category.list.forEach(item => {
        item.hot = calculateHot(item.comment, item.like_num, item.read_num)
    })
    category.list.sort((a, b) => b.hot - a.hot)
    category.list = category.list.slice(0, 3)
})

const headline = {
    state: {
        categories: mockHeadlineData,
        loading: false,
        end: true
    },
    actions: {
        getHeadlineList ({commit, state}) {
            if (state.categories.length > 0) return Promise.resolve(state.categories)
            state.loading = true
            return new Promise( (resolve, reject) => {
                setTimeout(() => {
                    state.loading = false
                    commit('GETHEADLINELIST', mockHeadlineData)
                    resolve(mockHeadlineData)
                }, 500)
            })
        }
    },
    mutations: {
        GETHEADLINELIST (state, categories) {
            state.categories = categories
        }
    }
}

export default headline
