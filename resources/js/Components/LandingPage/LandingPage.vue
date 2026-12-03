<template>
  <div class="min-h-screen overflow-hidden bg-[#f7f8f3] text-[#17231d]">
    <header class="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
      <a href="/" class="flex items-center gap-3" aria-label="RoadReady home">
        <span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#193c2d] text-[#d9f36a]">
          <svg viewBox="0 0 24 24" fill="none" class="h-6 w-6" aria-hidden="true">
            <path d="m5 11 1.5-4A2 2 0 0 1 8.4 5.5h7.2a2 2 0 0 1 1.9 1.4l1.5 4M4 11h16a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 20 18h-1.5v1.5h-2V18h-9v1.5h-2V18H4a1.5 1.5 0 0 1-1.5-1.5v-4A1.5 1.5 0 0 1 4 11Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M6 14h.01M18 14h.01" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
          </svg>
        </span>
        <span class="text-xl font-bold tracking-tight">road<span class="text-[#66883e]">ready</span></span>
      </a>

      <nav class="hidden items-center gap-8 text-sm font-medium text-[#536159] md:flex" aria-label="Main navigation">
        <a href="#how-it-works" class="transition hover:text-[#193c2d]">How it works</a>
        <a href="#class-plans" class="transition hover:text-[#193c2d]">Class plans</a>
        <a href="#your-car" class="transition hover:text-[#193c2d]">Your car, your choice</a>
      </nav>

      <details v-if="customerUser" class="relative">
        <summary
          class="flex max-w-[190px] list-none cursor-pointer items-center gap-2 rounded-full border border-[#d9dfd6] bg-white/80 px-4 py-2.5 text-sm font-semibold text-[#193c2d] transition hover:border-[#193c2d] [&::-webkit-details-marker]:hidden"
          aria-label="Open account menu"
        >
          <span class="truncate">Hi, {{ customerUser.name || "there" }}</span>
          <svg viewBox="0 0 20 20" fill="none" class="h-4 w-4 shrink-0" aria-hidden="true">
            <path d="m5 7.5 5 5 5-5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </summary>
        <div class="absolute right-0 top-[calc(100%+0.5rem)] z-20 w-56 rounded-2xl border border-[#e6e9e1] bg-white p-2 shadow-xl shadow-[#193c2d]/10">
          <div class="border-b border-[#edf0e9] px-3 py-2">
            <p class="truncate text-sm font-semibold text-[#193c2d]">{{ customerUser.name }}</p>
            <p class="truncate text-xs text-[#718078]">{{ customerUser.email }}</p>
          </div>
          <button
            type="button"
            class="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#536159] transition hover:bg-[#f7f8f3] hover:text-[#193c2d]"
            @click="$emit('logout')"
          >
            <i class="fas fa-arrow-right-from-bracket" aria-hidden="true"></i>
            Log out
          </button>
        </div>
      </details>
      <a
        v-else
        href="#login"
        class="rounded-full bg-[#193c2d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#244d39]"
        @click.prevent="showCustomerLogin = true"
      >
        Login
      </a>
    </header>

    <div
      v-if="showCustomerLogin"
      class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 sm:p-6"
      @click.self="showCustomerLogin = false"
    >
      <div class="relative w-full max-w-md" role="dialog" aria-modal="true" aria-label="Login">
        <button
          type="button"
          class="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
          aria-label="Close login"
          @click="showCustomerLogin = false"
        >
          <i class="fas fa-xmark" aria-hidden="true"></i>
        </button>
        <Login compact portal="customer" @authenticated="handleCustomerAuthentication" />
      </div>
    </div>

    <main>
      <section class="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-8 sm:px-8 sm:pb-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-10 lg:pb-24 lg:pt-12">
        <div class="relative z-[1]">
          <span class="inline-flex items-center gap-2 rounded-full border border-[#dce4d2] bg-white/80 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#567640]">
            <span class="h-2 w-2 rounded-full bg-[#9abd4c]"></span>
            For licensed drivers ready to feel at home on the road
          </span>
          <h1 class="mt-7 max-w-2xl text-[2.8rem] font-semibold leading-[1.06] tracking-[-0.055em] text-[#17231d] sm:text-6xl lg:text-[4.35rem]">
            You passed the test.
            <span class="mt-1 block text-[#66883e]">Now enjoy the drive.</span>
          </h1>
          <p class="mt-6 max-w-xl text-base leading-7 text-[#647168] sm:text-lg sm:leading-8">
            Build real-world confidence with a licensed driving coach by your side—in your own car, on your schedule, around your neighborhood.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a href="#class-plans" class="inline-flex items-center gap-2 rounded-full bg-[#193c2d] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#193c2d]/10 transition hover:-translate-y-0.5 hover:bg-[#244d39]">
              Explore class plans
              <svg viewBox="0 0 20 20" fill="none" class="h-4 w-4" aria-hidden="true">
                <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
            <a href="#how-it-works" class="rounded-full px-5 py-3.5 text-sm font-semibold text-[#536159] transition hover:bg-white">See how it works</a>
          </div>

          <div class="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#536159]">
            <span class="inline-flex items-center gap-2">
              <svg viewBox="0 0 20 20" fill="none" class="h-5 w-5 text-[#66883e]" aria-hidden="true">
                <path d="m5 10 3.2 3.2L15.5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.4" />
              </svg>
              Your own car
            </span>
            <span class="inline-flex items-center gap-2">
              <svg viewBox="0 0 20 20" fill="none" class="h-5 w-5 text-[#66883e]" aria-hidden="true">
                <path d="M16.5 8.3c0 4.2-6.5 9.2-6.5 9.2S3.5 12.5 3.5 8.3a6.5 6.5 0 1 1 13 0Z" stroke="currentColor" stroke-width="1.5" />
                <circle cx="10" cy="8" r="2" stroke="currentColor" stroke-width="1.5" />
              </svg>
              A nearby coach
            </span>
          </div>
        </div>

        <div class="relative mx-auto w-full max-w-[550px] lg:ml-auto">
          <div class="absolute -right-10 -top-12 h-48 w-48 rounded-full bg-[#e5efc7] blur-2xl sm:h-64 sm:w-64"></div>
          <div class="absolute -bottom-8 -left-10 h-40 w-40 rounded-full bg-[#dce9dd] blur-2xl"></div>
          <div class="relative overflow-hidden rounded-[2rem] border border-white/80 bg-[#e9efdf] p-5 shadow-[0_28px_90px_-40px_rgba(25,60,45,0.38)] sm:rounded-[2.5rem] sm:p-7">
            <div class="absolute inset-0 opacity-50" aria-hidden="true">
              <svg viewBox="0 0 560 520" fill="none" class="h-full w-full" preserveAspectRatio="xMidYMid slice">
                <path d="M-30 370c96-93 158-61 224-8 66 54 116 66 181-9 64-74 107-78 220 0" stroke="#bfd0aa" stroke-width="35" stroke-linecap="round" stroke-dasharray="2 13" />
                <path d="M-30 370c96-93 158-61 224-8 66 54 116 66 181-9 64-74 107-78 220 0" stroke="#f7f8f3" stroke-width="23" stroke-linecap="round" />
                <path d="M-30 370c96-93 158-61 224-8 66 54 116 66 181-9 64-74 107-78 220 0" stroke="#d4dfca" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="8 12" />
              </svg>
            </div>

            <div class="relative flex items-center justify-between">
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.14em] text-[#708164]">Confidence, on your terms</p>
                <p class="mt-1 text-lg font-semibold tracking-tight text-[#193c2d]">A better way to practice</p>
              </div>
              <span class="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#66883e] shadow-sm">
                <svg viewBox="0 0 24 24" fill="none" class="h-5 w-5" aria-hidden="true">
                  <path d="M12 3.5 14.6 9l5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.9L12 3.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                </svg>
              </span>
            </div>

            <div class="relative my-5 flex h-[235px] items-center justify-center overflow-hidden rounded-[1.7rem] bg-gradient-to-br from-[#d8e6c6] via-[#dce8d1] to-[#c3d6bc] sm:my-7 sm:h-[285px]">
              <div class="absolute left-7 top-8 h-20 w-20 rounded-full bg-white/35"></div>
              <div class="absolute bottom-0 h-20 w-full bg-[#b4c9a9]/50"></div>
              <svg viewBox="0 0 520 230" fill="none" class="relative z-[1] w-[96%] drop-shadow-[0_15px_12px_rgba(40,61,44,0.16)]" role="img" aria-label="Illustration of a green car ready for a driving lesson">
                <path d="M94 144h332c10 0 18 8 18 18v19c0 11-9 20-20 20h-26a31 31 0 0 0-61 0H190a31 31 0 0 0-61 0h-24c-12 0-21-9-21-21v-18c0-10 5-18 10-18Z" fill="#284c38" />
                <path d="m132 142 30-45c6-9 15-14 26-14h133c12 0 23 6 30 16l30 43H132Z" fill="#284c38" />
                <path d="m153 136 22-33c4-6 10-9 17-9h49v42H153Zm99-42h69c8 0 14 4 18 10l23 32H252V94Z" fill="#d9e8d1" />
                <path d="M91 150H69m353-1h27" stroke="#284c38" stroke-width="8" stroke-linecap="round" />
                <path d="M87 161h15m336 0h-17" stroke="#d9f36a" stroke-width="8" stroke-linecap="round" />
                <circle cx="160" cy="195" r="23" fill="#192c21" />
                <circle cx="160" cy="195" r="10" fill="#e2eadb" />
                <circle cx="367" cy="195" r="23" fill="#192c21" />
                <circle cx="367" cy="195" r="10" fill="#e2eadb" />
                <path d="M115 153h25m235 0h25" stroke="#40654b" stroke-width="5" stroke-linecap="round" />
              </svg>
              <span class="absolute bottom-4 right-4 z-[2] rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#35553c] shadow-sm">
                Your car, every lesson
              </span>
            </div>

            <div class="relative grid grid-cols-[1fr_auto] items-center gap-3 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm sm:p-5">
              <div>
                <p class="text-xs font-medium text-[#718078]">Your next step</p>
                <p class="mt-1 text-sm font-semibold text-[#193c2d]">Find a coach close to you</p>
                <p class="mt-1 text-xs text-[#718078]">Choose the instructor who feels right</p>
              </div>
              <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eff4e5] text-[#66883e]">
                <svg viewBox="0 0 24 24" fill="none" class="h-6 w-6" aria-hidden="true">
                  <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" stroke="currentColor" stroke-width="1.6" />
                  <circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.6" />
                </svg>
              </span>
            </div>
          </div>
          <div class="absolute -left-4 top-[45%] hidden -translate-x-1/4 rounded-2xl border border-white bg-white px-4 py-3 shadow-lg shadow-[#193c2d]/10 sm:block lg:-left-12">
            <div class="flex items-center gap-2.5">
              <span class="flex h-9 w-9 items-center justify-center rounded-full bg-[#f2e9d8] text-sm font-semibold text-[#8e6b43]">+</span>
              <span>
                <span class="block text-xs font-semibold text-[#193c2d]">Your choice matters</span>
                <span class="mt-0.5 block text-[11px] text-[#718078]">Pick a coach by gender</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="your-car" class="border-y border-[#e7eae2] bg-white/75">
        <div class="mx-auto grid max-w-7xl gap-5 px-5 py-7 sm:grid-cols-3 sm:px-8 lg:px-10">
          <div class="flex items-center gap-3 sm:justify-center sm:border-r sm:border-[#e7eae2]">
            <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff4e5] text-[#66883e]">
              <i class="fas fa-car-side" aria-hidden="true"></i>
            </span>
            <span class="text-sm font-semibold text-[#35463a]">Practice in your own car</span>
          </div>
          <div class="flex items-center gap-3 sm:justify-center sm:border-r sm:border-[#e7eae2]">
            <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff4e5] text-[#66883e]">
              <i class="fas fa-location-dot" aria-hidden="true"></i>
            </span>
            <span class="text-sm font-semibold text-[#35463a]">Find a coach near you</span>
          </div>
          <div class="flex items-center gap-3 sm:justify-center">
            <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff4e5] text-[#66883e]">
              <i class="fas fa-calendar-check" aria-hidden="true"></i>
            </span>
            <span class="text-sm font-semibold text-[#35463a]">Choose a schedule that fits</span>
          </div>
        </div>
      </section>

      <section id="how-it-works" class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div class="mx-auto max-w-2xl text-center">
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#66883e]">Simple from the start</p>
          <h2 class="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#17231d] sm:text-4xl">Practice should feel like real life.</h2>
          <p class="mt-4 text-base leading-7 text-[#647168]">No learner's permit. No unfamiliar training car. Just helpful coaching for the journeys you actually want to make.</p>
        </div>

        <div class="mt-12 grid gap-5 md:grid-cols-3">
          <article class="rounded-3xl border border-[#e6e9e1] bg-white p-6 sm:p-7">
            <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eff4e5] text-[#66883e]">
              <i class="fas fa-calendar-days text-lg" aria-hidden="true"></i>
            </span>
            <p class="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-[#8b978d]">01 · Make it yours</p>
            <h3 class="mt-2 text-xl font-semibold tracking-tight text-[#193c2d]">Pick your pace</h3>
            <p class="mt-3 text-sm leading-6 text-[#68766c]">Choose a single day, a focused week, or a monthly routine that works around your life.</p>
          </article>
          <article class="rounded-3xl border border-[#e6e9e1] bg-white p-6 sm:p-7">
            <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eff4e5] text-[#66883e]">
              <i class="fas fa-user-check text-lg" aria-hidden="true"></i>
            </span>
            <p class="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-[#8b978d]">02 · Find your fit</p>
            <h3 class="mt-2 text-xl font-semibold tracking-tight text-[#193c2d]">Choose your coach</h3>
            <p class="mt-3 text-sm leading-6 text-[#68766c]">Look for a nearby instructor and choose a male or female coach—or leave it open to any.</p>
          </article>
          <article class="rounded-3xl border border-[#e6e9e1] bg-white p-6 sm:p-7">
            <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eff4e5] text-[#66883e]">
              <i class="fas fa-road text-lg" aria-hidden="true"></i>
            </span>
            <p class="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-[#8b978d]">03 · Get comfortable</p>
            <h3 class="mt-2 text-xl font-semibold tracking-tight text-[#193c2d]">Drive your own car</h3>
            <p class="mt-3 text-sm leading-6 text-[#68766c]">Practice in the vehicle you already know, with a licensed coach alongside you.</p>
          </article>
        </div>
      </section>

      <section id="class-plans" class="bg-[#193c2d] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-10">
        <div class="mx-auto max-w-7xl">
          <div class="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#cce88d]">A plan for your pace</p>
              <h2 class="mt-3 max-w-xl text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Small steps. Smoother drives.</h2>
            </div>
            <p class="max-w-md text-sm leading-6 text-[#c4d2c8]">Pick a rhythm that suits your goals. Every class is focused on helping you feel more at ease behind the wheel.</p>
          </div>

          <div class="mt-10 grid gap-4 md:grid-cols-3">
            <article class="rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-7">
              <span class="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#dce9d5]">ONE DAY AT A TIME</span>
              <h3 class="mt-5 text-2xl font-semibold">Daily class</h3>
              <p class="mt-3 min-h-12 text-sm leading-6 text-[#c4d2c8]">A flexible session to get help with the drive you have in mind.</p>
              <div class="mt-6 border-t border-white/15 pt-5 text-sm text-[#dce9d5]">
                <p class="flex items-center gap-2"><i class="fas fa-check text-xs text-[#cce88d]" aria-hidden="true"></i> Book at your own pace</p>
                <p class="mt-3 flex items-center gap-2"><i class="fas fa-check text-xs text-[#cce88d]" aria-hidden="true"></i> Focus on one skill or route</p>
              </div>
            </article>
            <article class="rounded-3xl border border-[#cce88d]/60 bg-[#f3f6eb] p-6 text-[#193c2d] shadow-[0_20px_55px_-30px_rgba(0,0,0,0.5)] sm:p-7">
              <span class="inline-flex rounded-full bg-[#e3edcc] px-3 py-1.5 text-xs font-semibold text-[#55713d]">BUILD A ROUTINE</span>
              <h3 class="mt-5 text-2xl font-semibold">Weekly plan</h3>
              <p class="mt-3 min-h-12 text-sm leading-6 text-[#667365]">Regular practice to turn new skills into everyday habits.</p>
              <div class="mt-6 border-t border-[#dfe6d6] pt-5 text-sm text-[#536555]">
                <p class="flex items-center gap-2"><i class="fas fa-check text-xs text-[#66883e]" aria-hidden="true"></i> Make progress week by week</p>
                <p class="mt-3 flex items-center gap-2"><i class="fas fa-check text-xs text-[#66883e]" aria-hidden="true"></i> Get familiar with local roads</p>
              </div>
            </article>
            <article class="rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-7">
              <span class="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#dce9d5]">STEADY CONFIDENCE</span>
              <h3 class="mt-5 text-2xl font-semibold">Monthly plan</h3>
              <p class="mt-3 min-h-12 text-sm leading-6 text-[#c4d2c8]">A longer runway to grow your confidence one drive at a time.</p>
              <div class="mt-6 border-t border-white/15 pt-5 text-sm text-[#dce9d5]">
                <p class="flex items-center gap-2"><i class="fas fa-check text-xs text-[#cce88d]" aria-hidden="true"></i> Keep a comfortable schedule</p>
                <p class="mt-3 flex items-center gap-2"><i class="fas fa-check text-xs text-[#cce88d]" aria-hidden="true"></i> Practice a wider range of drives</p>
              </div>
            </article>
          </div>
          <p class="mt-5 text-center text-xs leading-5 text-[#aebfb2]">Scheduling and availability can vary by area.</p>
        </div>
      </section>

      <section class="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div class="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#66883e]">Coming next</p>
            <h2 class="mt-3 text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#193c2d] sm:text-4xl">Find the right coach, then book a time that works.</h2>
            <p class="mt-4 max-w-xl text-sm leading-6 text-[#647168]">We're preparing a simple way to browse licensed drivers, compare reviews, and choose a date and time for your next class.</p>
          </div>

          <div class="grid gap-3 sm:grid-cols-2">
            <article class="rounded-2xl border border-[#e6e9e1] bg-white p-5">
              <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff4e5] text-[#66883e]">
                <i class="fas fa-location-dot" aria-hidden="true"></i>
              </span>
              <h3 class="mt-4 text-sm font-semibold text-[#193c2d]">Search nearby</h3>
              <p class="mt-1 text-xs leading-5 text-[#718078]">Filter drivers within 5, 10, 15, 20, or 25 km.</p>
            </article>
            <article class="rounded-2xl border border-[#e6e9e1] bg-white p-5">
              <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff4e5] text-[#66883e]">
                <i class="fas fa-star" aria-hidden="true"></i>
              </span>
              <h3 class="mt-4 text-sm font-semibold text-[#193c2d]">Read driver reviews</h3>
              <p class="mt-1 text-xs leading-5 text-[#718078]">See feedback from other drivers before you choose.</p>
            </article>
            <article class="rounded-2xl border border-[#e6e9e1] bg-white p-5">
              <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff4e5] text-[#66883e]">
                <i class="fas fa-calendar-check" aria-hidden="true"></i>
              </span>
              <h3 class="mt-4 text-sm font-semibold text-[#193c2d]">Choose a time</h3>
              <p class="mt-1 text-xs leading-5 text-[#718078]">Pick an available date and time slot for your lesson.</p>
            </article>
            <article class="rounded-2xl border border-[#e6e9e1] bg-white p-5">
              <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff4e5] text-[#66883e]">
                <i class="fas fa-user-check" aria-hidden="true"></i>
              </span>
              <h3 class="mt-4 text-sm font-semibold text-[#193c2d]">Choose your coach</h3>
              <p class="mt-1 text-xs leading-5 text-[#718078]">Choose male, female, or any instructor preference.</p>
            </article>
          </div>
        </div>
      </section>

      <section class="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div class="grid items-center gap-8 rounded-[2rem] bg-[#e8eedc] px-6 py-9 sm:px-10 md:grid-cols-[1fr_auto] md:py-11">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.18em] text-[#66883e]">The road is yours</p>
            <h2 class="mt-3 max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.04em] text-[#193c2d] sm:text-3xl">Get comfortable in the car you already call yours.</h2>
            <p class="mt-3 max-w-2xl text-sm leading-6 text-[#647168]">Choose daily, weekly, or monthly practice. Find a nearby licensed coach, pick your instructor preference, and take it one drive at a time.</p>
          </div>
          <a href="#class-plans" class="inline-flex w-fit items-center gap-2 rounded-full bg-[#193c2d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#244d39]">
            Find your pace
            <svg viewBox="0 0 20 20" fill="none" class="h-4 w-4" aria-hidden="true">
              <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </section>
    </main>

    <footer class="border-t border-[#e7eae2] bg-white/70">
      <div class="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <a href="/" class="font-bold tracking-tight text-[#193c2d]">road<span class="text-[#66883e]">ready</span></a>
        <p class="text-xs text-[#718078]">Driving confidence, one familiar road at a time.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Login from "../Login/Login.vue";

defineProps({
  customerUser: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(["logout", "authenticated"]);
const showCustomerLogin = ref(false);

const handleCustomerAuthentication = (token, userType, user) => {
  showCustomerLogin.value = false;
  emit("authenticated", token, userType, user);
};
</script>
