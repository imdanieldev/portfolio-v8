<template>
  <div class="min-h-svh relative">
    <div class="bg-white text-black dark:bg-black dark:text-white w-full min-h-svh vazirmatn">
      <div class="p-2 w-full h-fit fixed bottom-0 md:top-0 left-0" id="menu">
        <menu class="w-full flex flex-wrap justify-center flex-col gap-2 sm:justify-between sm:flex-row items-center py-4 md:py-6 px-4 bg-black/5 dark:bg-white/5 rounded-md relative z-30">
          <h1 class="hidden sm:inline text-xl md:text-2xl relative cursor-pointer group overflow-hidden">
            {{ $t('name') }}
            <div class="w-full absolute bottom-0 right-full bg-linear-90 from-blue-600 to-green-400 dark:from-red-600 dark:to-orange-400 h-0.5 group-hover:right-0 transition-all duration-500 ease-in"></div>
          </h1>
          <ul class="flex gap-2 md:gap-4 flex-wrap">
            <li><NuxtLink to="/" class="px-2 sm:px-4 py-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5 relative group">
              <div class="absolute z-10 h-0 w-1 bg-linear-0 to-blue-600 dark:to-red-600 left-0 top-0 rounded-l-md group-hover:h-full transition-all duration-500"></div>
              <div class="absolute z-10 h-0 w-1 bg-linear-180 to-green-400 dark:to-orange-400 right-0 bottom-0 rounded-r-md group-hover:h-full transition-all duration-500"></div>
              <div class="absolute z-10 h-1 w-0 bg-linear-90 from-blue-600 dark:from-red-600 right-0 top-0 rounded-t-md group-hover:w-full transition-all duration-500"></div>
              <div class="absolute z-10 h-1 w-0 bg-linear-270 from-green-400 dark:from-orange-400 left-0 bottom-0 rounded-b-md group-hover:w-full transition-all duration-500"></div>
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 inline md:hidden relative z-20" viewBox="0 0 24 24">
              <!-- Icon from Huge Icons by Hugeicons - undefined -->
                <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" color="currentColor">
                  <path d="m9 22l.002-4.002c0-.931 0-1.396.153-1.763a2 2 0 0 1 1.083-1.083C10.605 15 11.07 15 12 15v0c.93 0 1.396 0 1.764.152a2 2 0 0 1 1.083 1.083C15 16.603 15 17.068 15 18v4"/><path d="m7.088 4.762l-1 .781c-1.516 1.184-2.275 1.776-2.681 2.61C3 8.988 3 9.952 3 11.88v2.092c0 3.784 0 5.676 1.172 6.852S7.229 22 11 22h2c3.771 0 5.657 0 6.828-1.176S21 17.756 21 13.971v-2.09c0-1.929 0-2.893-.407-3.728c-.407-.834-1.165-1.426-2.681-2.61l-1-.78C14.552 2.92 13.372 2 12 2s-2.552.92-4.912 2.762"/>
                </g>
              </svg>
              <span class="hidden md:inline">{{ $t('home') }}</span>
            </NuxtLink></li>
            <li><NuxtLink to="/skills" class="px-2 sm:px-4 py-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5 relative group">
              <div class="absolute z-10 h-0 w-1 bg-linear-0 to-blue-600 dark:to-red-600 left-0 top-0 rounded-l-md group-hover:h-full transition-all duration-500"></div>
              <div class="absolute z-10 h-0 w-1 bg-linear-180 to-green-400 dark:to-orange-400 right-0 bottom-0 rounded-r-md group-hover:h-full transition-all duration-500"></div>
              <div class="absolute z-10 h-1 w-0 bg-linear-90 from-blue-600 dark:from-red-600 right-0 top-0 rounded-t-md group-hover:w-full transition-all duration-500"></div>
              <div class="absolute z-10 h-1 w-0 bg-linear-270 from-green-400 dark:from-orange-400 left-0 bottom-0 rounded-b-md group-hover:w-full transition-all duration-500"></div>
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 inline md:hidden relative z-20" viewBox="0 0 24 24">
                <!-- Icon from Huge Icons by Hugeicons - undefined -->
                <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" color="currentColor">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="m16 10l1.227 1.057c.515.445.773.667.773.943s-.258.498-.773.943L16 14m-8-4l-1.227 1.057C6.258 11.502 6 11.724 6 12s.258.498.773.943L8 14m5-5l-2 6"/>
                </g>
              </svg>
              <span class="hidden md:inline">{{ $t('skills') }}</span>
            </NuxtLink></li>
            <li><NuxtLink to="/contact" class="px-2 sm:px-4 py-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5 relative group">
              <div class="absolute z-10 h-0 w-1 bg-linear-0 to-blue-600 dark:to-red-600 left-0 top-0 rounded-l-md group-hover:h-full transition-all duration-500"></div>
              <div class="absolute z-10 h-0 w-1 bg-linear-180 to-green-400 dark:to-orange-400 right-0 bottom-0 rounded-r-md group-hover:h-full transition-all duration-500"></div>
              <div class="absolute z-10 h-1 w-0 bg-linear-90 from-blue-600 dark:from-red-600 right-0 top-0 rounded-t-md group-hover:w-full transition-all duration-500"></div>
              <div class="absolute z-10 h-1 w-0 bg-linear-270 from-green-400 dark:from-orange-400 left-0 bottom-0 rounded-b-md group-hover:w-full transition-all duration-500"></div>
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 inline md:hidden relative z-20" viewBox="0 0 24 24">
                <!-- Icon from Huge Icons by Hugeicons - undefined -->
                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m9.159 5.712l-.403-.906c-.263-.592-.395-.888-.592-1.115a2 2 0 0 0-.928-.603C6.949 3 6.625 3 5.976 3c-.948 0-1.422 0-1.82.182a2.12 2.12 0 0 0-1.061 1.169c-.143.413-.102.838-.02 1.689q1.31 13.575 14.886 14.885c.85.082 1.275.123 1.689-.02a2.12 2.12 0 0 0 1.168-1.06c.182-.399.182-.873.182-1.821c0-.649 0-.973-.088-1.26a2 2 0 0 0-.603-.928c-.226-.197-.523-.328-1.115-.592l-.906-.402c-.642-.285-.962-.428-1.288-.459a2 2 0 0 0-.919.128c-.305.119-.574.343-1.114.793c-.537.447-.805.67-1.133.79a2.16 2.16 0 0 1-.981.101c-.346-.05-.61-.192-1.14-.475c-1.645-.88-2.553-1.787-3.433-3.433c-.283-.53-.424-.794-.475-1.14a2.16 2.16 0 0 1 .1-.98c.12-.329.344-.597.791-1.134c.45-.54.675-.809.793-1.114c.114-.292.158-.607.128-.919c-.03-.325-.173-.646-.459-1.288" color="currentColor"/>
              </svg>
              <span class="hidden md:inline">{{ $t('contact') }}</span>
            </NuxtLink></li>
            <li><NuxtLink to="/projects" class="px-2 sm:px-4 py-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5 relative group">
              <div class="absolute z-10 h-0 w-1 bg-linear-0 to-blue-600 dark:to-red-600 left-0 top-0 rounded-l-md group-hover:h-full transition-all duration-500"></div>
              <div class="absolute z-10 h-0 w-1 bg-linear-180 to-green-400 dark:to-orange-400 right-0 bottom-0 rounded-r-md group-hover:h-full transition-all duration-500"></div>
              <div class="absolute z-10 h-1 w-0 bg-linear-90 from-blue-600 dark:from-red-600 right-0 top-0 rounded-t-md group-hover:w-full transition-all duration-500"></div>
              <div class="absolute z-10 h-1 w-0 bg-linear-270 from-green-400 dark:from-orange-400 left-0 bottom-0 rounded-b-md group-hover:w-full transition-all duration-500"></div>
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 inline md:hidden relative z-20" viewBox="0 0 24 24">
              <!-- Icon from Huge Icons by Hugeicons - undefined -->
                <path fill="currentColor" fill-rule="evenodd" d="M11.95 2.5h.1c.9 0 1.65 0 2.24.08c.63.08 1.19.27 1.65.73c.46.45.64 1.02.73 1.65c.06.43.07.95.08 1.55c.61.01 1.14.03 1.61.08c.89.09 1.63.28 2.28.71c.52.35.96.79 1.31 1.31c.43.65.62 1.39.71 2.28c.09.86.09 1.95.09 3.32v.08c0 1.37 0 2.46-.09 3.32c-.09.89-.28 1.63-.71 2.28c-.35.52-.79.96-1.31 1.31c-.65.43-1.39.62-2.28.71c-.87.09-1.95.09-3.32.09H8.96c-1.37 0-2.45 0-3.32-.09c-.89-.09-1.63-.28-2.28-.71c-.52-.35-.96-.79-1.31-1.31c-.43-.65-.62-1.39-.71-2.28c-.09-.86-.09-1.95-.09-3.32v-.08c0-1.37 0-2.46.09-3.32c.09-.89.28-1.63.71-2.28c.35-.52.79-.96 1.31-1.31c.65-.43 1.39-.62 2.28-.71c.47-.05 1-.07 1.61-.08c0-.6.02-1.12.08-1.55c.08-.63.27-1.2.73-1.65c.46-.46 1.02-.65 1.65-.73c.59-.08 1.34-.08 2.24-.08m3.23 2.66c.05.34.06.77.06 1.34h-6.5c0-.57.02-1 .06-1.34c.06-.47.17-.66.3-.79s.33-.24.79-.3C10.37 4 11.02 4 11.98 4s1.61 0 2.09.07c.46.06.66.17.79.3s.24.32.3.79zM5.79 8.08c-.77.08-1.23.23-1.6.47c-.35.23-.66.54-.9.89c-.24.37-.39.83-.47 1.6c-.08.78-.08 1.79-.08 3.21s0 2.43.08 3.21c.08.77.23 1.23.47 1.6c.24.35.54.66.9.89c.36.24.83.39 1.6.47c.78.08 1.79.08 3.21.08h6c1.42 0 2.43 0 3.21-.08c.77-.08 1.23-.23 1.6-.47c.35-.23.66-.54.9-.89c.24-.37.39-.83.47-1.6c.08-.78.08-1.79.08-3.21s0-2.43-.08-3.21c-.08-.77-.23-1.23-.47-1.6c-.24-.35-.54-.66-.9-.89c-.36-.24-.83-.39-1.6-.47C17.43 8 16.42 8 15 8H9c-1.42 0-2.43 0-3.21.08m.43 2.45a.75.75 0 0 0-.94.5c-.12.39.1.81.49.94l.65.2c1.55.48 3.18.75 4.82.82v1.26c0 .41.34.75.75.75s.75-.34.75-.75v-1.26c1.64-.07 3.27-.34 4.82-.82l.65-.2c.4-.13.62-.55.49-.94a.75.75 0 0 0-.94-.5l-.65.21a17.7 17.7 0 0 1-10.25 0l-.65-.21z" color="currentColor"/>
              </svg>
              <span class="hidden md:inline">{{ $t('projects') }}</span>
            </NuxtLink></li>
          </ul>
        </menu>
      </div>
      <main class="w-full min-h-svh">
        <NuxtPage />
      </main>
    </div>
  </div>
</template>
<script setup>
onMounted(()=>{
  const setpageheight = ()=>{
    if(window.matchMedia("(width >= 48rem)").matches){
      document.querySelector("main").style.paddingTop = document.querySelector("#menu").offsetHeight + "px";
      document.querySelector("main").style.paddingBottom = 0;
    }else{
      document.querySelector("main").style.paddingBottom = document.querySelector("#menu").offsetHeight + "px";
      document.querySelector("main").style.paddingTop = 0;
    }
    document.documentElement.style.setProperty('--menu', document.querySelector("#menu").offsetHeight + "px");
    document.documentElement.style.setProperty('--menu2', document.querySelector("menu").offsetHeight + "px");
  }
  setpageheight();
  window.addEventListener("resize", ()=>{
    setpageheight();
  });
});
</script>
<style>
.vazirmatn {
  font-family: "Vazirmatn", sans-serif;
  font-optical-sizing: auto;
  font-weight: 400;
  font-style: normal;
}
</style>
