import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function SignUpSuccessPage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="text-6xl mb-6">✓</div>
        <h1 className="text-3xl font-bold text-primary mb-4">تم إنشاء الحساب بنجاح</h1>
        <p className="text-foreground mb-6">
          تم إرسال رسالة تأكيد إلى بريدك الإلكتروني. يرجى التحقق من بريدك الإلكتروني لتأكيد حسابك.
        </p>
        <Link href="/">
          <Button className="w-full bg-primary text-secondary hover:bg-primary-dark">العودة للرئيسية</Button>
        </Link>
      </Card>
    </main>
  )
}
