import { APIError, betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";
import { hashPassword, verifyPassword } from "./argon2";
import { createAuthMiddleware, customSession } from "better-auth/plugins";
import { Role } from "@prisma/client";
import { sendEmail } from "./email";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  baseURL: process.env.BASE_URL,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    password: {
      hash: hashPassword,
      verify: verifyPassword,
    },
    autoSignIn: true,
    sendResetPassword: async ({ user, url }) => {
      try {
        const template = `
            <!DOCTYPE html>
            <html>
              <head>
                <meta charset="utf-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <style>
                  @media (max-width: 600px) {
                    .container { padding: 20px !important; }
                    .button { width: 100% !important; }
                  }
                </style>
              </head>
              <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                <div style="max-width: 600px; margin: 40px auto; padding: 30px; background: white; border-radius: 16px; box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
                  
                  <!-- En-tête -->
                  <div style="text-align: center; margin-bottom: 30px;">
                    <h1 style="color: #0070f3; font-size: 36px; margin: 0; font-weight: 700; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">MarketAI</h1>
                    <p style="color: #666; font-size: 14px; margin-top: 5px;">Plateforme de mise en relation freelance & entreprise</p>
                  </div>
                  
                  <!-- Séparateur -->
                  <div style="height: 2px; background: linear-gradient(90deg, transparent, #0070f3, transparent); margin: 20px 0;"></div>
                  
                  <!-- Contenu -->
                  <div style="padding: 20px 0;">
                    <h2 style="color: #333; font-size: 24px; margin-bottom: 20px; font-weight: 600;">
                      Bonjour ${user.name || user.email} ! 👋
                    </h2>
                    
                    <p style="font-size: 16px; margin-bottom: 20px; color: #555;">
                      Nous avons reçu une demande de réinitialisation de mot de passe pour votre compte MarketAI.
                    </p>
                    
                    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 12px; padding: 30px; margin: 30px 0; text-align: center;">
                      <p style="color: white; font-size: 18px; margin-bottom: 25px; font-weight: 500;">
                        Cliquez sur le bouton ci-dessous pour créer un nouveau mot de passe sécurisé :
                      </p>
                      
                      <a href="${url}" 
                         style="display: inline-block; background: white; color: #667eea; 
                                padding: 16px 40px; text-decoration: none; border-radius: 50px; 
                                font-weight: 700; font-size: 18px; transition: all 0.3s;
                                box-shadow: 0 10px 20px rgba(0,0,0,0.2);
                                border: none; cursor: pointer;">
                        🚀 Réinitialiser mon mot de passe
                      </a>
                    </div>
                    
                    <div style="background: #f8f9fa; border-radius: 8px; padding: 20px; margin: 20px 0;">
                      <p style="font-size: 14px; color: #555; margin-bottom: 10px;">
                        <strong>🔗 Lien direct (si le bouton ne fonctionne pas) :</strong>
                      </p>
                      <div style="background: white; padding: 15px; border-radius: 6px; font-size: 14px; word-break: break-all; border: 1px solid #eaeaea;">
                        <a href="${url}" style="color: #667eea; text-decoration: none;">${url}</a>
                      </div>
                    </div>
                    
                    <div style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 25px 0; border-radius: 4px;">
                      <p style="margin: 0; color: #856404; font-size: 14px;">
                        ⏰ <strong>Ce lien expirera dans 1 heure</strong> pour des raisons de sécurité.
                      </p>
                    </div>
                  </div>
                  
                  <!-- Footer -->
                  <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eaeaea; text-align: center;">
                    <p style="color: #999; font-size: 13px; margin-bottom: 10px;">
                      Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer cet email en toute sécurité.
                      Aucune modification n'a été apportée à votre compte.
                    </p>
                    <p style="color: #999; font-size: 12px; margin: 5px 0;">
                      © ${new Date().getFullYear()} MarketAI. Tous droits réservés.
                    </p>
                    <p style="color: #999; font-size: 12px;">
                      Cet email a été envoyé à ${user.email}
                    </p>
                  </div>
                </div>
              </body>
            </html>
          `;
        const text = `
            RÉINITIALISATION DE MOT DE PASSE - MARKETAI
            
            Bonjour ${user.name || user.email},
            
            Vous avez demandé la réinitialisation de votre mot de passe sur MarketAI.
            
            Pour créer un nouveau mot de passe, cliquez sur ce lien :
            ${url}
            
            Ou copiez et collez ce lien dans votre navigateur :
            ${url}
            
            ⚠️ Ce lien expirera dans 1 heure pour des raisons de sécurité.
            
            Si vous n'êtes pas à l'origine de cette demande, ignorez simplement cet email.
            Votre compte reste sécurisé et aucune modification n'a été effectuée.
            
            ---
            MarketAI - Plateforme de mise en relation freelance & entreprise
            © ${new Date().getFullYear()} MarketAI
          `;
        sendEmail(
          user.email,
          "🔐 Réinitialisation de votre mot de passe - " +
            process.env.PLATFORMNAME,
          template,
          text,
        );
      } catch (error) {
        console.error(
          "Erreur lors de l'envoi de l'email de réinitialisation :",
          error,
        );
        throw new APIError("INTERNAL_SERVER_ERROR", {
          message:
            "Une erreur est survenue lors de l'envoi de l'email de réinitialisation. Veuillez réessayer plus tard.",
        });
      }
    },
    resetPasswordTokenExpiresIn: 60 * 60, // 1 heure
  },
  socialProviders: {
    facebook: {
      clientId: process.env.FACEBOOK_CLIENT_ID as string,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET as string,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 jours
    storeSessionInDatabase: true,
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes (seconds)
    },
  },
  advanced: {
    database: {
      generateId: false,
    },
  },
  user: {
    additionalFields: {
      role: {
        type: Object.values(Role) as [string, ...string[]],
        input: false,
        defaultValue: Role.NONE,
      },
      active: {
        type: "boolean",
        input: false,
        required: false,
      },
      banned: {
        type: "boolean",
        input: false,
        required: false,
      },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-in/email") {
        const { email } = ctx.body || {};

        if (email) {
          const user = await prisma.user.findUnique({
            where: { email },
            select: { active: true, id: true, banned: true },
          });

          if (user && user.banned) {
            throw new APIError("FORBIDDEN", {
              message:
                "Ce compte est banni. Veuillez contacter l'administrateur.",
            });
          }

          if (user && !user.active) {
            throw new APIError("FORBIDDEN", {
              message:
                "Ce compte est désactivé. Veuillez contacter l'administrateur.",
            });
          }
        }
      }
    }),
  },
  plugins: [
    customSession(async ({ user, session }) => {
      const userWithProfile = await prisma.user.findUnique({
        where: { id: user.id },
        include: { 
          profile: {
            include: {
              socialMedia: true,
            }
          }
        },
      });

      return {
        session,
        user: {
          ...user,
          role: userWithProfile?.role ?? Role.NONE,
          profile: userWithProfile?.profile ?? null,
        },
      };
    }),
    nextCookies(),
  ],
});