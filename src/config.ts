import "dotenv/config"

const config = {
    NODE_ENV: process.env.NODE_ENV || 'development',
    REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
    PORT: process.env.PORT ? Number(process.env.PORT) : 3000,
    EXCHANGE_KEY: process.env.EXCHANGERATE_KEY || '',
    COINLAYER_KEY: process.env.COINLAYER_KEY || '',
    DATABASE_URL: process.env.DATABASE_URL || '',
    TELEGRAM_TOKEN: process.env.TG_TOKEN || '',
    TELEGRAM_ADMIN: process.env.TG_ADMIN || '',
    EMAIL_COMPLAINTS: process.env.COMPLAINTS_EMAIL || 'complaints@mail.com',
    BASE_URL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || 'http://localhost:6000',
    FROM_EMAIL: process.env.FROM_EMAIL || "Empower Bonds <delivery@resend.dev>",
    TRUSTED_ORIGINS: process.env.TRUSTED_ORIGINS ? process.env.TRUSTED_ORIGINS?.split(",") : ["http://localhost:3000", "http://127.0.0.1:3000", "https://empowerbonds.online", "https://empowerbonds.site"],
    RESEND_API_KEY: process.env.RESEND_API_KEY || "re_TAchGk8E_HUYcMQkUjJt1sZMpiTgfLvwj",
    TITLE: process.env.TITLE || "Empower Bonds",
    CLOUDINARY_NAME: process.env.NEXT_PUBLIC_CLOUDINARY_NAME || "",
    CLOUDINARY_API: process.env.NEXT_PUBLIC_CLOUDINARY_API || "",
    CLOUDINARY_SECRET: process.env.NEXT_PUBLIC_CLOUDINARY_SECRET || "",
};

export default config;