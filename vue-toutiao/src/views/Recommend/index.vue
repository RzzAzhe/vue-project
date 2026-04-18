<template>
    <article class="recommend-wrapper">
        <div class="recommend-header">
            <h2>今日推荐</h2>
            <p>为您精选今日热门内容</p>
        </div>
        
        <div class="recommend-banner">
            <div class="banner-item">
                <img :src="bannerData.image" alt="">
                <div class="banner-info">
                    <h3>{{bannerData.title}}</h3>
                    <span class="banner-tag">热门推荐</span>
                </div>
            </div>
        </div>

        <div class="recommend-section">
            <div class="section-title">
                <span class="title-icon"></span>
                <h3>热门文章</h3>
            </div>
            <ul class="article-list">
                <li v-for="(item, index) in hotArticles" :key="item.id" class="article-item border-half-bottom" @click="skip($router, item.id)">
                    <div class="article-content">
                        <h4>{{item.title}}</h4>
                        <p class="article-intro">{{item.intro}}</p>
                        <div class="article-meta">
                            <span class="source">{{item.source}}</span>
                            <span class="comments">评论 {{item.comment}}</span>
                            <span class="time">{{item.time}}</span>
                        </div>
                    </div>
                    <div class="article-image" v-if="item.images.length > 0">
                        <img :src="item.images[0]" alt="">
                    </div>
                </li>
            </ul>
        </div>

        <div class="recommend-section">
            <div class="section-title">
                <span class="title-icon hot"></span>
                <h3>热门视频</h3>
            </div>
            <div class="video-grid">
                <div v-for="item in hotVideos" :key="item.id" class="video-card">
                    <div class="video-thumbnail">
                        <img :src="item.images" alt="">
                        <div class="play-icon">
                            <Icon name="play"></Icon>
                        </div>
                        <span class="video-duration">{{item.time}}</span>
                    </div>
                    <div class="video-info">
                        <h4>{{item.title}}</h4>
                        <div class="video-meta">
                            <span>{{item.source}}</span>
                            <span>{{item.video_num}}次播放</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="recommend-section">
            <div class="section-title">
                <span class="title-icon topic"></span>
                <h3>热门话题</h3>
            </div>
            <div class="topic-list">
                <div v-for="(item, index) in hotTopics" :key="index" class="topic-item">
                    <span class="topic-rank" :class="{'top-three': index < 3}">{{index + 1}}</span>
                    <div class="topic-content">
                        <h4>{{item.title}}</h4>
                        <span class="topic-hot">{{item.hot}}万热度</span>
                    </div>
                    <span class="topic-tag" v-if="item.isNew">新</span>
                </div>
            </div>
        </div>

        <NoneData v-if="recommendEnd"></NoneData>
    </article>
</template>
<script>
    import { mapGetters } from 'vuex'
    import NoneData from 'components/NoneData'
    import Icon from 'components/Icon-svg/index.vue'
    
    export default {
        components: {
            NoneData,
            Icon
        },
        data () {
            return {
                bannerData: {
                    title: '2026年科技趋势预测：AI将如何改变我们的生活',
                    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=future%20technology%20AI%20artificial%20intelligence%20smart%20city%20digital%20transformation&image_size=landscape_16_9'
                }
            }
        },
        created () {
            this.$store.dispatch('getRecommendList')
        },
        methods: {
            skip (router, id) {
                router.push({path: `/article/${id}`})
            }
        },
        computed: {
            ...mapGetters([
                'hotArticles',
                'hotVideos',
                'hotTopics',
                'recommendLoading',
                'recommendEnd'
            ])
        }
    }
</script>
<style lang="less" scoped>
    .recommend-wrapper {
        overflow-y: scroll;
        padding-bottom: 0.2rem;
    }
    
    .recommend-header {
        padding: 0.3rem 0.2rem 0.2rem;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: #fff;
        
        h2 {
            font-size: 0.32rem;
            font-weight: bold;
            margin-bottom: 0.08rem;
        }
        
        p {
            font-size: 0.14rem;
            opacity: 0.9;
        }
    }
    
    .recommend-banner {
        margin: 0.2rem;
        border-radius: 0.12rem;
        overflow: hidden;
        box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        
        .banner-item {
            position: relative;
            
            img {
                width: 100%;
                height: 2.5rem;
                object-fit: cover;
            }
            
            .banner-info {
                position: absolute;
                bottom: 0;
                left: 0;
                right: 0;
                padding: 0.2rem;
                background: linear-gradient(transparent, rgba(0,0,0,0.7));
                
                h3 {
                    color: #fff;
                    font-size: 0.18rem;
                    font-weight: bold;
                    margin-bottom: 0.08rem;
                }
                
                .banner-tag {
                    display: inline-block;
                    padding: 0.04rem 0.12rem;
                    background: #ff4757;
                    color: #fff;
                    font-size: 0.12rem;
                    border-radius: 0.04rem;
                }
            }
        }
    }
    
    .recommend-section {
        margin: 0 0.2rem 0.3rem;
        
        .section-title {
            display: flex;
            align-items: center;
            margin-bottom: 0.16rem;
            
            .title-icon {
                width: 0.06rem;
                height: 0.2rem;
                background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
                border-radius: 0.03rem;
                margin-right: 0.1rem;
                
                &.hot {
                    background: linear-gradient(180deg, #ff6b6b 0%, #ff4757 100%);
                }
                
                &.topic {
                    background: linear-gradient(180deg, #ffa502 0%, #ff6348 100%);
                }
            }
            
            h3 {
                font-size: 0.18rem;
                font-weight: bold;
                color: #333;
            }
        }
    }
    
    .article-list {
        .article-item {
            display: flex;
            padding: 0.16rem 0;
            cursor: pointer;
            
            &:hover {
                background: #f9f9f9;
            }
            
            .article-content {
                flex: 1;
                padding-right: 0.16rem;
                
                h4 {
                    font-size: 0.16rem;
                    color: #333;
                    line-height: 0.24rem;
                    margin-bottom: 0.08rem;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                
                .article-intro {
                    font-size: 0.13rem;
                    color: #999;
                    line-height: 0.2rem;
                    margin-bottom: 0.08rem;
                    display: -webkit-box;
                    -webkit-line-clamp: 1;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                
                .article-meta {
                    font-size: 0.12rem;
                    color: #b0b0b0;
                    
                    span {
                        margin-right: 0.12rem;
                    }
                }
            }
            
            .article-image {
                width: 1.2rem;
                height: 0.9rem;
                flex-shrink: 0;
                
                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: 0.06rem;
                }
            }
        }
    }
    
    .video-grid {
        display: flex;
        flex-wrap: wrap;
        margin: 0 -0.08rem;
        
        .video-card {
            width: 50%;
            padding: 0 0.08rem 0.16rem;
            cursor: pointer;
            
            .video-thumbnail {
                position: relative;
                width: 100%;
                height: 1.8rem;
                border-radius: 0.08rem;
                overflow: hidden;
                margin-bottom: 0.1rem;
                
                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                
                .play-icon {
                    position: absolute;
                    left: 50%;
                    top: 50%;
                    transform: translate(-50%, -50%);
                    width: 0.5rem;
                    height: 0.5rem;
                    background: rgba(0,0,0,0.5);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    
                    svg {
                        color: #fff;
                        font-size: 0.24rem;
                        margin-left: 0.04rem;
                    }
                }
                
                .video-duration {
                    position: absolute;
                    right: 0.08rem;
                    bottom: 0.08rem;
                    padding: 0.02rem 0.08rem;
                    background: rgba(0,0,0,0.6);
                    color: #fff;
                    font-size: 0.11rem;
                    border-radius: 0.04rem;
                }
            }
            
            .video-info {
                h4 {
                    font-size: 0.14rem;
                    color: #333;
                    line-height: 0.2rem;
                    margin-bottom: 0.06rem;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                
                .video-meta {
                    font-size: 0.12rem;
                    color: #999;
                    
                    span {
                        &:first-child {
                            margin-right: 0.1rem;
                        }
                    }
                }
            }
        }
    }
    
    .topic-list {
        .topic-item {
            display: flex;
            align-items: center;
            padding: 0.14rem 0;
            border-bottom: 1px solid #f0f0f0;
            
            .topic-rank {
                width: 0.28rem;
                height: 0.28rem;
                line-height: 0.28rem;
                text-align: center;
                background: #f0f0f0;
                color: #999;
                font-size: 0.14rem;
                font-weight: bold;
                border-radius: 0.04rem;
                margin-right: 0.12rem;
                
                &.top-three {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: #fff;
                }
            }
            
            .topic-content {
                flex: 1;
                
                h4 {
                    font-size: 0.15rem;
                    color: #333;
                    margin-bottom: 0.04rem;
                }
                
                .topic-hot {
                    font-size: 0.12rem;
                    color: #ff4757;
                }
            }
            
            .topic-tag {
                padding: 0.02rem 0.06rem;
                background: #ff4757;
                color: #fff;
                font-size: 0.1rem;
                border-radius: 0.02rem;
            }
        }
    }
</style>
