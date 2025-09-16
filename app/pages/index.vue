<template>
  <div class="min-h-[calc(100svh_-_var(--menu))]">
    <div class="flex flex-col justify-between items-center min-h-[calc(100svh_-_var(--menu))]">
      <div class="px-3 py-3 flex flex-wrap items-center w-full gap-1 justify-between md:py-0" dir="ltr">
        <div class="bg-black/5 dark:bg-white/5 px-4 py-2 rounded-md flex gap-2 overflow-hidden relative" v-show="show.theme">
          <div class="absolute bottom-0 bg-linear-90 from-blue-600 to-green-400 dark:from-red-600 dark:to-orange-400 w-10 h-0.5 mx-4 rounded-full transition-all duration-500" id="themeac"></div>
          <div id="light" class="p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer relative overflow-hidden group" @click="changetheme('light')">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24">
              <!-- Icon from Huge Icons by Hugeicons - undefined -->
              <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 12a5 5 0 1 1-10 0a5 5 0 0 1 10 0M12 2c-.377.333-.905 1.2 0 2m0 16c.377.333.906 1.2 0 2m7.5-17.497c-.532-.033-1.575.22-1.496 1.495M5.496 17.5c.033.532-.22 1.575-1.496 1.496M5.003 4.5c-.033.532.22 1.576 1.497 1.497M18 17.503c.532-.032 1.575.208 1.496 1.414M22 12c-.333-.377-1.2-.905-2 0m-16-.5c-.333.377-1.2.906-2 0" color="currentColor"/>
            </svg>
          </div>
          <div id="system" class="p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer" @click="changetheme('system')">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24">
              <!-- Icon from Huge Icons by Hugeicons - undefined -->
              <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.58 9.71a6 6 0 0 0-7.16 3.58m7.16-3.58A6 6 0 1 1 12 19.972M17.58 9.71a6 6 0 1 0-11.16 0m4 3.58A6 6 0 0 0 10 15.5c0 1.777.773 3.374 2 4.472m-1.58-6.682a6.01 6.01 0 0 1-4-3.58m0 0A6 6 0 1 0 12 19.972" color="currentColor"/>
            </svg>
          </div>
          <div id="dark" class="p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer" @click="changetheme('dark')">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24">
              <!-- Icon from Huge Icons by Hugeicons - undefined -->
              <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21.5 14.078A8.557 8.557 0 0 1 9.922 2.5C5.668 3.497 2.5 7.315 2.5 11.873a9.627 9.627 0 0 0 9.627 9.627c4.558 0 8.376-3.168 9.373-7.422" color="currentColor"/>
            </svg>
          </div>
        </div>
        <div class="relative overflow-hidden group rounded-md">
          <div class="absolute top-0 left-0 w-full h-full p-3 z-10 transition-all duration-700 group-hover:p-1">
            <div class="w-full h-full bg-linear-90 from-blue-600 to-green-400 dark:from-red-600 dark:to-orange-400 blur-sm rounded-md opacity-50 group-hover:opacity-100 transition-all duration-700"></div>
          </div>
          <div class="absolute top-0 left-0 w-full h-full p-3 z-20 transition-all duration-700 group-hover:p-1">
            <div class="w-full h-full bg-white dark:bg-black rounded-md"></div>
          </div>
          <div class="bg-black/5 dark:bg-white/5 p-2 rounded-md relative z-30" v-show="show.langbtn">
            <div class="p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer" @click="changeshow('lang')">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24">
                <!-- Icon from Huge Icons by Hugeicons - undefined -->
                <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" color="currentColor">
                  <path d="M5 5.828h2.7m3.3 0H9.5m-1.8 0h1.8m-1.8 0V5m1.8.828c-.316 1.131-.98 2.201-1.736 3.141M5.836 11a19 19 0 0 0 1.928-2.03m0 0c-.385-.453-.925-1.184-1.08-1.515m1.08 1.514l1.157 1.203M13.5 19l.833-2m4.167 2l-.833-2m-3.334 0L16 13l1.667 4m-3.334 0h3.334"/><path d="M14 10V8c0-2.828 0-4.243-.879-5.121C12.243 2 10.828 2 8 2s-4.243 0-5.121.879C2 3.757 2 5.172 2 8s0 4.243.879 5.121C3.757 14 5.172 14 8 14h2"/><path d="M10 16c0-2.828 0-4.243.879-5.121C11.757 10 13.172 10 16 10s4.243 0 5.121.879C22 11.757 22 13.172 22 16s0 4.243-.879 5.121C20.243 22 18.828 22 16 22s-4.243 0-5.121-.879C10 20.243 10 18.828 10 16m-6 .5c0 1.404 0 2.107.337 2.611a2 2 0 0 0 .552.552C5.393 20 6.096 20 7.5 20M20 7.5c0-1.404 0-2.107-.337-2.611a2 2 0 0 0-.552-.552C18.607 4 17.904 4 16.5 4"/>
                </g>
              </svg>
            </div>
          </div>
        </div>
        <div class="relative overflow-hidden group rounded-md">
          <div class="absolute top-0 left-0 w-full h-full p-2.5 z-10 transition-all duration-700 group-hover:p-1">
            <div class="w-full h-full bg-linear-90 from-blue-600 to-green-400 dark:from-red-600 dark:to-orange-400 blur-sm rounded-md opacity-50 group-hover:opacity-100 transition-all duration-700"></div>
          </div>
          <div class="absolute top-0 left-0 w-full h-full p-2.5 z-20 transition-all duration-700 group-hover:p-1">
            <div class="w-full h-full bg-white dark:bg-black rounded-md"></div>
          </div>
          <div class="bg-black/5 dark:bg-white/5 p-2 rounded-md relative z-30" v-show="show.themebtn">
            <div class="p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer" @click="changeshow('theme')">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24">
                <!-- Icon from Huge Icons by Hugeicons - undefined -->
                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m13.435 7l-6.276 6.276m0 0l-2.332 2.332c-.901.901-1.352 1.352-1.59 1.925C3 18.107 3 18.744 3 20.02V21h.98c1.276 0 1.913 0 2.487-.237c.573-.238 1.024-.689 1.925-1.59l5.897-5.897m-7.13 0h7.13m0 0L17 10.565m2.209-2.176L20.82 10m-1.611-1.611l.861-.862c.293-.293.44-.439.541-.582a2.1 2.1 0 0 0 0-2.434c-.102-.143-.248-.289-.54-.582c-.293-.292-.44-.438-.582-.54a2.1 2.1 0 0 0-2.434 0c-.143.102-.29.248-.582.54l-.862.862M19.21 8.39l-3.6-3.6M14 3.18l1.611 1.611" color="currentColor"/>
              </svg>
            </div>
          </div>
        </div>
        <div class="bg-black/5 dark:bg-white/5 px-4 py-2 rounded-md flex gap-2 relative overflow-hidden" v-show="show.lang">
          <div class="absolute bottom-0 bg-linear-90 from-blue-600 to-green-400 dark:from-red-600 dark:to-orange-400 w-18 h-0.5 mx-4 rounded-full transition-all duration-500" id="langac"></div>
          <div id="fa" class="px-2 sm:px-4 py-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer" @click="changelang('fa')">
            {{ $t('fa') }}
          </div>
          <div id="en" class="px-2 sm:px-4 py-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer" @click="changelang('en')">
            {{ $t('en')  }}
          </div>
        </div>
      </div>
      <div class="text-center p-3">
        <h1 class="text-4xl sm:text-6xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-l from-blue-600 dark:from-red-600 uppercase to-green-400 dark:to-orange-400">{{ $t('name') }}</h1>
        <h5 class="text-2xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-black mt-2 dark:from-white">{{ $t('t1') }}</h5>
      </div>
      <div class="flex justify-between p-3 text-center text-sm md:text-base">{{ $t('footer') }}</div>
    </div>
  </div>
</template>
<script setup>
const { locale, setLocale } = useI18n();
const show = ref({
  theme: false,
  lang: false,
  themebtn: true,
  langbtn: true
})
const theme = ref("");
const changeshow = (key) => {
  if(key == 'theme'){
    show.value['theme'] = !show.value['theme'];
    show.value['langbtn'] = !show.value['langbtn'];
  }
  if(key == 'lang'){
    show.value['lang'] = !show.value['lang'];
    show.value['themebtn'] = !show.value['themebtn'];
  }
}
const changelang = async (lang) => {
	try {
		await setLocale(lang);
	} catch (e) {
		console.error('Error:', e)
	}
	currentlang.value = locale.value;
}
const i18nHead = useLocaleHead({ addSeoAttributes: true, addDirAttribute: true });
const activelang = () => {
  if(locale.value == 'fa'){
    document.querySelector("#fa").classList.add("bg-black/5");
    document.querySelector("#fa").classList.add("dark:bg-white/5");
    document.querySelector("#langac").classList.add("left-0");
  }else{
    document.querySelector("#fa").classList.remove("bg-black/5");
    document.querySelector("#fa").classList.remove("dark:bg-white/5");
    document.querySelector("#langac").classList.remove("left-0");
  }
  if(locale.value == 'en'){
    document.querySelector("#en").classList.add("bg-black/5");
    document.querySelector("#en").classList.add("dark:bg-white/5");
    document.querySelector("#langac").classList.add("left-custom2");
    document.querySelector("#langac").classList.remove("w-18");
    document.querySelector("#langac").classList.add("w-20");
  }else{
    document.querySelector("#en").classList.remove("bg-black/5");
    document.querySelector("#en").classList.remove("dark:bg-white/5");
    document.querySelector("#langac").classList.remove("left-custom2");
    document.querySelector("#langac").classList.add("w-18");
    document.querySelector("#langac").classList.remove("w-20");
  }
}
const loadTheme = () => {
	document.documentElement.classList.toggle(
		"dark",
		localStorage.theme === "dark" ||
		(!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches),
	);
	theme.value = localStorage.theme;
  activeTheme();
}
const activeTheme = () => {
  if(theme.value == 'light'){
    document.querySelector("#light").classList.add("bg-black/5");
    document.querySelector("#light").classList.add("dark:bg-white/5");
    document.querySelector("#themeac").classList.add("left-0");
  }else{
    document.querySelector("#light").classList.remove("bg-black/5");
    document.querySelector("#light").classList.remove("dark:bg-white/5");
    document.querySelector("#themeac").classList.remove("left-0");
  }
  if(!theme.value){
    document.querySelector("#system").classList.add("bg-black/5");
    document.querySelector("#system").classList.add("dark:bg-white/5");
    document.querySelector("#themeac").classList.add("left-1/2");
    document.querySelector("#themeac").classList.add("-translate-x-1/2");
    document.querySelector("#themeac").classList.remove("mx-4");
  }else{
    document.querySelector("#system").classList.remove("bg-black/5");
    document.querySelector("#system").classList.remove("dark:bg-white/5");
    document.querySelector("#themeac").classList.remove("left-1/2");
    document.querySelector("#themeac").classList.remove("-translate-x-1/2");
    document.querySelector("#themeac").classList.add("mx-4");
  }
  if(theme.value == 'dark'){
    document.querySelector("#dark").classList.add("bg-black/5");
    document.querySelector("#dark").classList.add("dark:bg-white/5");
    document.querySelector("#themeac").classList.add("left-custom");
  }else{
    document.querySelector("#dark").classList.remove("bg-black/5");
    document.querySelector("#dark").classList.remove("dark:bg-white/5");
    document.querySelector("#themeac").classList.remove("left-custom");
  }
}
const changetheme = (key) => {
  if(key == 'system'){
    localStorage.removeItem("theme");
  }else{
	  localStorage.theme = key;
  }
	loadTheme();
}
useHead({
		htmlAttrs: {
		  lang: i18nHead.value.htmlAttrs.lang,
		  dir: i18nHead.value.htmlAttrs.dir,
	  }
});
watch(locale, () => {
	useHead({
		htmlAttrs: {
			lang: i18nHead.value.htmlAttrs.lang,
			dir: i18nHead.value.htmlAttrs.dir,
		},
	});
  activelang();
});
onMounted(()=>{
  activelang();
  loadTheme();
});
</script>
<style scoped>
.left-custom{
  left: calc(100% - (0.25rem * 18));
}
.left-custom2{
  left: calc(100% - (0.25rem * 28));
}
</style>
