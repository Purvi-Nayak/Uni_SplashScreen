// // // ✅ Why Version 1 shows NO animation
// // // Version 1 structure:
// // // <Navigation />
// // // <AnimatedBootSplash />

// // // ❗ Problem:

// // // In Version 1, Navigation is rendered first, and it takes full screen priority.
// // // Your splash animation is underneath the navigation stack → so you cannot see it.

// // // 📌 Navigation covers the splash → Animation is running but hidden behind UI.

// // // ✅ Why Version 2 shows animation
// // // Version 2 structure:
// // // <AnimatedBootSplash />
// // // <Navigation />

// // // ✔ Working:

// // // Here the splash screen is placed above the Navigation (because it renders later).
// // // So the animated splash screen covers the UI, plays correctly, then closes.

// // BUT… There is a best practice:
// // Best practice:
// // ✔ Navigation FIRST
// // ✔ Splash animation LAST (so it sits on top)
// // Correct Version:
// // <Navigation />
// // {visible && (
// //   <AnimatedBootSplash
// //     onAnimationEnd={() => setVisible(false)}
// //   />
// // )}

// // This ensures:

// // Navigation loads in the background

// // Splash animation overlays it

// // After animation, splash disappears

// // Navigation continues normally

// // 🎯 Why I said Version 1 is correct (structure-wise)

// // I referred to the concept:

// // navigation should load

// // splash animation should overlay it, not replace it

// // But in your Version 1, you mistakenly rendered splash above Navigation but didn't add BootSplash.hide or useHideAnimation correctly, so the animation never ran.

// // Your older Version 1 looked like this:

// // <Navigation />
// // {visible && (
// //   <AnimatedBootSplash />
// // )}

// THis is solutions

// **********************************************
// ✅ You are seeing BOTH:
// 1️⃣ Native BootSplash logo (static, shown by the OS)
// 2️⃣ Your AnimatedBootSplash logo (JS animation)

// That is why:

// First you see static small logo → Native bootsplash

// Then you see your animated big logo → Your AnimatedBootSplash

// Then you navigate → Login screen

// So you are seeing 2 logos one after another.

// ❗ Why does this happen?

// Because native BootSplash is still visible when your JS animation starts.

// This means:

// BootSplash.hide({ fade: true })
// 👉 is not executed early enough
// 👉 so the default native screen stays visible longer
// 👉 after that your animated splash appears

// After Adding Solutions
// export const AnimatedBootSplash = ({ onAnimationEnd }: Props) => {
//   useEffect(() => {
//     // Hide native splash immediately
//     BootSplash.hide({ fade: true });
//   }, []);

// **************************************

// This ensures given below and tried solutions:
// OPTION 1 — Keep BootSplash but use a fully transparent native splash

// 👉 This is the recommended solution
// 👉 Native splash stays but becomes invisible
// 👉 The user sees ONLY your animated splash view

// Steps:
// 1. Replace the bootsplash logo with a transparent PNG

// Create a transparent PNG:

// transparent.png (1x1 or fully blank)

// Place it inside:
// /assets/bootsplash/logo.png
// (or whatever your path is)

// 2. Re-run bootsplash generate
// npx react-native-bootsplash generate --platform=all --assets-path=./assets/bootsplash --flavor=main

// 3. Your animated splash becomes the only visible screen

// Native splash = invisible
// JS splash = your animated logo ❤️

// ✅ OPTION 2 — Remove BootSplash static view completely & show only JS animation

// 👉 BootSplash still initializes to avoid white flicker
// 👉 But it does NOT show any image
