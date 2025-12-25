import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  const email = 'admin@har-bor.org'
  const password = 'ChangeMe123!'

  console.log('🔐 Creating/updating admin user...')
  console.log('Email:', email)

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10)
  console.log('✅ Password hashed (length:', hashedPassword.length, ')')

  // Upsert admin user (always update password to ensure it's correct)
  const admin = await prisma.adminUser.upsert({
    where: { email },
    update: {
      password: hashedPassword,
      active: true,
      name: 'Admin User',
    },
    create: {
      email,
      password: hashedPassword,
      name: 'Admin User',
      active: true,
    },
  })

  console.log('✅ Admin user created/updated:')
  console.log('  - ID:', admin.id)
  console.log('  - Email:', admin.email)
  console.log('  - Name:', admin.name)
  console.log('  - Active:', admin.active)
  console.log('  - Password hash length:', admin.password.length)

  // Verify the password works
  console.log('\n🔍 Verifying password hash...')
  const testResult = await bcrypt.compare(password, admin.password)
  console.log('  - Password verification:', testResult ? '✅ PASS' : '❌ FAIL')

  if (!testResult) {
    console.error('❌ ERROR: Password verification failed!')
    process.exit(1)
  }

  console.log('\n🎉 Admin user is ready!')
  console.log('Credentials:')
  console.log('  Email: admin@har-bor.org')
  console.log('  Password: ChangeMe123!')
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

