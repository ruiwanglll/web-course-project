<!-- <script lang="ts" setup>
import { onMounted, ref } from 'vue';

const list = ref<ZhiHuHot[]>([]);

const api = 'https://m1.apifoxmock.com/m1/7074910-0-default'
const getData = async () => {
  const url = `${api}/zhihuHot/list`
  let response = await fetch(url);
  const res: ZhiHuHotList = await response.json();
  list.value = res.data;
};

onMounted(() => {
  getData();
});

const toggleHot = (id: number) => {
  window.open(`https://www.zhihu.com/question/${id}`);
};
</script>

<template>
  <div>{{list}}</div>
</template> -->
<script lang="ts" setup>
import { onMounted, ref } from 'vue';

const list = ref<ZhiHuHot[]>([]);

const api = 'https://m1.apifoxmock.com/m1/7074910-0-default'
const getData = async () => {
  const url = `${api}/zhihuHot/list`
  let response = await fetch(url);
  const res: ZhiHuHotList = await response.json();
  list.value = res.data;
};

onMounted(() => {
  getData();
});

const toggleHot = (id: number) => {
  window.open(`https://www.zhihu.com/question/${id}`);
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-4 md:p-8">
    <!-- 加载状态 -->
    <div v-if="list.length === 0" class="flex justify-center items-center h-40">
      <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
    
    <!-- 热榜列表 -->
    <div v-else class="max-w-4xl mx-auto">
      <h1 class="text-2xl md:text-3xl font-bold text-gray-800 mb-6 flex items-center">
        <span class="inline-block w-3 h-8 bg-red-500 mr-3"></span>
        知乎热榜
      </h1>
      
      <div class="bg-white rounded-xl shadow-sm overflow-hidden">
        <ul class="divide-y divide-gray-100">
          <li 
            v-for="(item, index) in list" 
            :key="item.id" 
            class="px-4 py-3 md:px-6 md:py-4 hover:bg-gray-50 transition-colors duration-150 cursor-pointer"
            @click="toggleHot(item.target.id)"
          >
            <div class="flex items-center space-x-3">
              <!-- 排名数字 -->
              <div class="flex-shrink-0 w-6 h-6 bg-red-500 text-white rounded flex items-center justify-center text-sm font-bold">
                {{ index + 1 }}
              </div>
              
              <!-- 热榜内容 -->
              <div class="flex-grow min-w-0">
                <h3 class="text-gray-800 font-medium mb-1 line-clamp-2 hover:text-blue-500 transition-colors">
                  {{ item.target.title }}
                </h3>
                
                <!-- 问题元信息 -->
                <div class="text-xs text-gray-500 flex items-center space-x-2 mt-1">
                  <span>{{ item.target.answer_count }}回答</span>
                  <span>·</span>
                  <span>{{ item.target.comment_count }}评论</span>
                  <span>·</span>
                  <span>{{ item.target.follower_count }}关注</span>
                  <!-- 热度趋势指标 -->
                  <span v-if="item.trend > 0" class="text-green-500 flex items-center">
                    <svg class="w-3 h-3 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    {{ item.trend }}
                  </span>
                  <span v-else-if="item.trend < 0" class="text-red-500 flex items-center">
                    <svg class="w-3 h-3 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                    {{ Math.abs(item.trend) }}
                  </span>
                </div>
              </div>
              
              <!-- 缩略图 - 在同一行显示 -->
              <div v-if="item.children && item.children.length > 0" class="flex-shrink-0 ml-2">
                <img 
                  :src="item.children[0].thumbnail" 
                  alt="缩略图" 
                  class="w-16 h-16 md:w-20 md:h-20 object-cover rounded"
                >
              </div>
            </div>
          </li>
        </ul>
      </div>
      
      <!-- 底部信息 -->
      <div class="mt-4 text-center text-xs text-gray-400">
        数据来源：知乎热榜 · 最后更新：{{ new Date().toLocaleTimeString() }}
      </div>
    </div>
  </div>
</template>