// Notification Service
// Handles email and notification sending

// Mock email service (in production would use SendGrid, Mailgun, etc.)
export const sendEmail = async (email, subject, htmlContent) => {
  try {
    const emailLog = {
      to: email,
      subject,
      sentAt: new Date().toISOString(),
      status: 'sent',
    }

    console.log(`📧 Email sent to ${email}:`, emailLog)
    console.log(`Subject: ${subject}`)
    console.log(`Content preview: ${htmlContent.substring(0, 100)}...`)

    return emailLog
  } catch (error) {
    console.error('Failed to send email:', error)
    throw new Error('Failed to send email')
  }
}

// Order confirmation email
export const sendOrderConfirmationEmail = async (user, order) => {
  try {
    const subject = `Order Confirmed - ${order.id}`

    const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #007BFF;">Order Confirmed! 🎉</h2>

      <p>Hi ${user.displayName},</p>

      <p>Thank you for your order! Your order has been placed successfully.</p>

      <h3>Order Details:</h3>
      <ul>
        <li><strong>Order ID:</strong> ${order.id}</li>
        <li><strong>Total:</strong> ${order.total.toLocaleString()} DZD</li>
        <li><strong>Payment Method:</strong> ${order.paymentMethod.toUpperCase()}</li>
        <li><strong>Status:</strong> ${order.status}</li>
      </ul>

      <h3>Items:</h3>
      <ul>
        ${order.items
          .map(
            item =>
              `<li>${item.title} (${item.edition}) - ${(item.unitPrice * item.quantity).toLocaleString()} DZD</li>`
          )
          .join('')}
      </ul>

      <p style="background: #f0f7ff; padding: 15px; border-radius: 5px; border-left: 4px solid #007BFF;">
        <strong>🚀 Instant Delivery:</strong> Your game keys will be delivered to this email immediately after successful payment.
      </p>

      <p>View your order: <a href="https://keyzaar.app/dashboard">Dashboard</a></p>

      <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">

      <p style="color: #666; font-size: 12px;">
        Need help? Contact us at support@keyzaar.com or use the chat support.
      </p>
    </div>
    `

    return await sendEmail(user.email, subject, htmlContent)
  } catch (error) {
    console.error('Failed to send order confirmation:', error)
    throw new Error('Failed to send order confirmation')
  }
}

// Payment confirmation email with keys
export const sendKeyDeliveryEmail = async (user, order, keys) => {
  try {
    const subject = `Your Game Keys - ${order.id}`

    const keysHTML = keys
      .map(
        key =>
          `
      <div style="background: #f9f9f9; padding: 15px; margin: 10px 0; border-radius: 5px; border: 1px solid #ddd;">
        <h4>${key.title} (${key.edition})</h4>
        <p><strong>Region:</strong> ${key.region}</p>
        <p><strong>Key:</strong> <code style="background: #e8e8e8; padding: 5px; font-family: monospace; font-weight: bold;">${key.key}</code></p>
        <p style="color: #666; font-size: 12px;">
          ${key.activationUrl}
        </p>
      </div>
      `
      )
      .join('')

    const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #00E0C6;">Your Keys Are Ready! 🔑</h2>

      <p>Hi ${user.displayName},</p>

      <p>Payment confirmed! Your game keys have been delivered.</p>

      <h3>Your Keys:</h3>
      ${keysHTML}

      <p style="background: #e8f5e9; padding: 15px; border-radius: 5px; border-left: 4px solid #10b981;">
        <strong>✓ Keys Delivered:</strong> All your keys are ready to activate. Copy the key and activate it on your gaming platform.
      </p>

      <h3>What's Next?</h3>
      <ol>
        <li>Copy your game key</li>
        <li>Go to your gaming platform store (Steam, Epic, PlayStation, etc.)</li>
        <li>Find "Activate a Product" or "Redeem Code"</li>
        <li>Paste your key and complete activation</li>
        <li>Start playing!</li>
      </ol>

      <p>View your keys: <a href="https://keyzaar.app/dashboard/keys">My Keys</a></p>

      <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">

      <p style="color: #666; font-size: 12px;">
        Having trouble? Contact us at support@keyzaar.com or use the chat support in-app.
      </p>
    </div>
    `

    return await sendEmail(user.email, subject, htmlContent)
  } catch (error) {
    console.error('Failed to send key delivery email:', error)
    throw new Error('Failed to send key delivery email')
  }
}

// Refund confirmation email
export const sendRefundConfirmationEmail = async (user, order) => {
  try {
    const subject = `Refund Approved - ${order.id}`

    const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #10b981;">Refund Approved! ✓</h2>

      <p>Hi ${user.displayName},</p>

      <p>Your refund request has been approved and processed.</p>

      <h3>Refund Details:</h3>
      <ul>
        <li><strong>Order ID:</strong> ${order.id}</li>
        <li><strong>Refund Amount:</strong> ${order.total.toLocaleString()} DZD</li>
        <li><strong>Status:</strong> Completed</li>
      </ul>

      <p style="background: #f0f7ff; padding: 15px; border-radius: 5px;">
        <strong>💳 Timeline:</strong> Refunds typically appear in your account within 3-5 business days depending on your bank.
      </p>

      <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">

      <p style="color: #666; font-size: 12px;">
        Thank you for using Keyzaar. For support, contact us at support@keyzaar.com
      </p>
    </div>
    `

    return await sendEmail(user.email, subject, htmlContent)
  } catch (error) {
    console.error('Failed to send refund confirmation:', error)
    throw new Error('Failed to send refund confirmation')
  }
}

// Welcome email for new users
export const sendWelcomeEmail = async (user) => {
  try {
    const subject = `Welcome to Keyzaar! 🎮`

    const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #007BFF;">Welcome to Keyzaar! 🎮</h2>

      <p>Hi ${user.displayName},</p>

      <p>Welcome to Algeria's premier game key marketplace! Your account is now active.</p>

      <h3>Get Started:</h3>
      <ol>
        <li><a href="https://keyzaar.app/products">Browse Games</a> - Find your favorite games</li>
        <li>Add items to your cart</li>
        <li>Proceed to checkout with your preferred payment method</li>
        <li>Receive your keys instantly!</li>
      </ol>

      <h3>Quick Tips:</h3>
      <ul>
        <li>Use coupon code <strong>WELCOME10</strong> for 10% off your first order</li>
        <li>Filter by platform: PC, PlayStation, Xbox, Nintendo</li>
        <li>Chat support available 24/7</li>
        <li>30-day refund guarantee on all purchases</li>
      </ul>

      <p style="background: #e8f5e9; padding: 15px; border-radius: 5px;">
        Browse our selection of games across all platforms. Your key will be delivered instantly after payment!
      </p>

      <p><a href="https://keyzaar.app/products" style="background: #007BFF; color: white; padding: 10px 20px; border-radius: 5px; text-decoration: none; display: inline-block;">Start Shopping</a></p>

      <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">

      <p style="color: #666; font-size: 12px;">
        Need help? Check our FAQ or contact support@keyzaar.com
      </p>
    </div>
    `

    return await sendEmail(user.email, subject, htmlContent)
  } catch (error) {
    console.error('Failed to send welcome email:', error)
    throw new Error('Failed to send welcome email')
  }
}
