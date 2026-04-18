<template>
    <article class="headline-wrapper">
        <div class="header-container" v-scroll="loadingMore">
            <div class="header-box">
                <section class="category-section" v-for="(category, catIndex) in headlineCategories" :key="category.id">
                    <div class="category-title">
                        <span class="category-name">{{category.title}}</span>
                        <span class="category-more">更多 ></span>
                    </div>
                    <ul class="news-list">
                        <li class="news-item border-half-bottom" v-for="(item, index) in category.list" :key="item.id" @click="skip($router, item.id)">
                            <div class="news-rank" :class="'rank-' + (index + 1)">
                                <span>{{index + 1}}</span>
                            </div>
                            <div class="news-content">
                                <div class="news-header">
                                    <h4 class="news-title">{{item.title}}</h4>
                                    <div class="hot-badge">
                                        <span class="hot-icon">🔥</span>
                                        <span class="hot-value">{{formatHot(item.hot)}}</span>
                                    </div>
                                </div>
                                <p class="news-intro">{{item.intro}}</p>
                                <div class="news-images" v-if="item.images.length > 0">
                                    <img :src="img" :class="item.images.length > 2 ? 'three-images': item.images.length === 2 ? 'two-images':'one-image'" v-for="(img, imgIndex) in item.images" :key="imgIndex">
                                </div>
                                <div class="news-meta">
                                    <span class="meta-source">{{item.source}}</span>
                                    <span class="meta-comment">评论 {{item.comment}}</span>
                                    <span class="meta-time">{{item.time}}</span>
                                </div>
                            </div>
                        </li>
                    </ul>
                </section>
            </div>
        </div>

        <DefaultLoading v-show="headlineLoading"></DefaultLoading>
    </article>
</template>
<script>
    import { mapGetters } from 'vuex'
    export default {
        data () {
            return {
                pageindex: 1
            }
        },
        created () {
            this.$store.dispatch('getHeadlineList')
        },
        methods: {
            loadingMore () {
                return new Promise( async (resolve, reject) => {
                    resolve()
                })
            },
            formatHot (hot) {
                if (hot >= 10000) {
                    return (hot / 10000).toFixed(1) + 'w'
                }
                return Math.floor(hot).toString()
            }
        },
        computed: {
            ...mapGetters([
                'headlineCategories',
                'headlineLoading',
                'headlineEnd'
            ])
        }
    }
</script>
<style lang="less" scoped>
    .header-container {
        height: 100%;
        overflow-y: scroll;
        background: #f4f4f4;
    }
    .header-box {
        padding-bottom: 0.1rem;
    }
    .category-section {
        background: #fff;
        margin-bottom: 0.1rem;
        &:last-child {
            margin-bottom: 0;
        }
    }
    .category-title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.15rem 0.1rem;
        border-bottom: 1px solid #eee;
        .category-name {
            font-size: 0.18rem;
            font-weight: bold;
            color: #333;
            padding-left: 0.06rem;
            border-left: 0.04rem solid @theme-red;
        }
        .category-more {
            font-size: 0.14rem;
            color: #999;
        }
    }
    .news-list {
        padding: 0 0.1rem;
    }
    .news-item {
        display: flex;
        padding: 0.15rem 0;
        &:last-child {
            border-bottom: none;
        }
    }
    .news-rank {
        width: 0.3rem;
        height: 0.3rem;
        border-radius: 0.04rem;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 0.1rem;
        flex-shrink: 0;
        span {
            font-size: 0.16rem;
            font-weight: bold;
            color: #fff;
        }
        &.rank-1 {
            background: linear-gradient(135deg, #ff6b6b, #ee5a5a);
        }
        &.rank-2 {
            background: linear-gradient(135deg, #ffa502, #ff9500);
        }
        &.rank-3 {
            background: linear-gradient(135deg, #feca57, #f39c12);
        }
    }
    .news-content {
        flex: 1;
        min-width: 0;
    }
    .news-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 0.06rem;
    }
    .news-title {
        font-size: 0.16rem;
        font-weight: bold;
        color: #333;
        line-height: 0.22rem;
        flex: 1;
        margin-right: 0.1rem;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    .hot-badge {
        display: flex;
        align-items: center;
        background: linear-gradient(135deg, #ff6b6b, #ff4757);
        padding: 0.02rem 0.06rem;
        border-radius: 0.1rem;
        flex-shrink: 0;
        .hot-icon {
            font-size: 0.12rem;
            margin-right: 0.02rem;
        }
        .hot-value {
            font-size: 0.12rem;
            color: #fff;
            font-weight: bold;
        }
    }
    .news-intro {
        font-size: 0.14rem;
        color: #666;
        line-height: 0.2rem;
        margin-bottom: 0.1rem;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    .news-images {
        display: flex;
        align-items: flex-start;
        flex-wrap: wrap;
        margin-bottom: 0.1rem;
        img {
            border-radius: 0.04rem;
            object-fit: cover;
        }
        .one-image {
            width: 60%;
            height: 0.9rem;
        }
        .two-images {
            width: 45%;
            height: 0.7rem;
            margin-right: 5%;
            &:last-child {
                margin-right: 0;
            }
        }
        .three-images {
            width: 30%;
            height: 0.6rem;
            margin-right: 3%;
            &:last-child {
                margin-right: 0;
            }
        }
    }
    .news-meta {
        display: flex;
        align-items: center;
        font-size: 0.12rem;
        color: #999;
        span {
            margin-right: 0.1rem;
            &:last-child {
                margin-right: 0;
            }
        }
    }
</style>
