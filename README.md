# 🛒 E-commerce

## 📖 Description
*E-commerce* is a full-featured online store built with *Next.js* and *TypeScript, styled using **Tailwind CSS* with modern UI libraries.  
Users can browse products, view product details, add items to the cart, manage their wishlist, place orders, and view all orders.  
The project also includes authentication, notifications, and animations.

---

## 🚀 Features
- 🏬 Browse products with responsive grid layout  
- 🖼 Product carousel using *Embla Carousel* and *Swiper*  
- 🛒 Add, remove, and update products in the cart  
- ❤ Add products to Wishlist  
- 📝 Place orders and view all orders  
- 👤 User authentication with *NextAuth*  
- 🔐 JWT-based session management with *jwt-decode*  
- 📝 Forms with *React Hook Form* + *Zod* validation  
- 🔔 Notifications using *Sonner*  
- ⚡ Modern UI with *Tailwind CSS, **Radix UI components, **FontAwesome, and **Lucide Icons*  
- ✨ Animations with *tw-animate-css*  
- 🔧 Utility helpers: *clsx, **class-variance-authority, **tailwind-merge*

---

## 🛠 Technologies Used
| Category | Tools & Libraries |
|-----------|------------------|
| *Framework* | Next.js + TypeScript |
| *Styling* | Tailwind CSS, tw-animate-css, tailwind-merge |
| *UI Components* | Radix UI, Lucide Icons, FontAwesome |
| *Carousels / Sliders* | Embla Carousel, Swiper |
| *Forms & Validation* | React Hook Form, Zod, @hookform/resolvers |
| *Authentication* | NextAuth, jwt-decode |
| *HTTP Requests* | Axios |
| *Notifications* | Sonner |
| *Utilities* | clsx, class-variance-authority |
| *Development Tools* | ESLint, TypeScript, npm |

---

## ▶ How to Run the Project
1. Clone the repository:
   bash
   git clone https://github.com/rabab157/e-commerce.git
   
2. Navigate to the project folder:
   bash
   cd e-commerce
   
3. Install dependencies:
   bash
   npm install
   
4. Run the project in development mode:
   bash
   npm run dev
   
5. Open your browser and visit:
   
   http://localhost:3000
   

---

## 📂 Project Structure

src/
 ┣ components/       # all UI components like ProductCard, Navbar, Footer, Wishlist, Orders
 ┣ hooks/            # custom React hooks
 ┣ context/          # React contexts
 ┣ utils/            # utility functions
 ┣ styles/           # Tailwind or CSS files
 ┗ App.tsx           # main entry point


---

## 👩‍💻 Author
*Rabab Ahmed*  
Personal project built to practice full-stack front-end development using *Next.js, **TypeScript*, and modern web tools.  
💼 GitHub: [github.com/rabab157](https://github.com/rabab157)

---

## 📖 وصف المشروع (Arabic)
*E-commerce* هو متجر إلكتروني شامل مبني بـ *Next.js* و *TypeScript* و *Tailwind CSS*.  
يمكن للمستخدمين تصفح المنتجات، عرض تفاصيل المنتجات، إضافة منتجات إلى السلة، إدارة قائمة الرغبات (*Wishlist)، عمل الطلبات (Orders*) ومتابعة كل الطلبات.  
يشمل المشروع أيضًا تسجيل دخول/تسجيل مستخدم، إشعارات، وتأثيرات ورسوم متحركة.

### 🚀 المميزات
- عرض المنتجات بطريقة شبكة متجاوبة  
- سلايدر للمنتجات باستخدام *Embla Carousel* و *Swiper*  
- إضافة، حذف، وتحديث المنتجات في السلة  
- إضافة المنتجات إلى *Wishlist*  
- عمل الطلبات ومتابعة كل الطلبات (*Orders / All Orders*)  
- تسجيل الدخول والمصادقة باستخدام *NextAuth*  
- التحقق من النماذج باستخدام *React Hook Form + Zod*  
- إشعارات باستخدام *Sonner*  
- تصميم حديث وجذاب باستخدام *Tailwind CSS* و *Radix UI* و *FontAwesome* و *Lucide Icons*