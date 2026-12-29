<template>
    <section id="product" class="bg-whiteSmoke py-16 md:py-20">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <header class="mx-auto mb-10 max-w-3xl text-center md:mb-12">
                <p
                    class="mb-3 inline-flex rounded-full bg-[#e8f5f2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#117a65]">
                    What I do
                </p>
                <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">My Products</h2>
                <p class="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
                    I offer professional data entry services, front-end development using Vue.js, and back-end
                    development using Laravel to help build efficient and reliable web applications.
                </p>
            </header>

            <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <article v-for="product in Products" :key="product.title"
                    class="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#a7ded3] hover:shadow-xl sm:p-7">
                    <div
                        class="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f5f2] text-[#117a65] transition duration-300 group-hover:bg-[#117a65] group-hover:text-white">
                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            stroke-width="1.5" stroke="currentColor" class="size-6">
                            <path stroke-linecap="round" stroke-linejoin="round" :d="product.path">
                            </path>
                        </svg>
                    </div>

                    <h3
                        class="mt-5 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-[#117a65]">
                        {{ product.title }}
                    </h3>
                    <p class="mt-3 text-base leading-7 text-gray-600">{{ product.desc }}</p>
                </article>
            </div>
        </div>
    </section>
</template>

<script setup>
const Products = [
    {
        title: "Data Entry",
        desc: "I provide accurate and well-organized data entry services, ensuring your data is clean, structured, and ready to be used efficiently.",
        path: "M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6"
    },
    {
        title: "Front-End Development",
        desc: "I build modern, responsive, and user-friendly interfaces using Vue.js to deliver clean and intuitive user experiences.",
        path: "M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
    },
    {
        title: "Back-End Development",
        desc: "I develop secure and reliable back-end systems using Laravel to support scalable applications and seamless data processing.",
        path: "M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0a3 3 0 0 1-3 3m0 3h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Zm-3 6h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Z"
    },
]


</script>