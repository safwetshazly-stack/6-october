export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">لولاهم</h3>
            <p className="text-gray-300">منصة توثيق أبطال حرب أكتوبر المجيدة</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">الروابط</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="/" className="hover:text-primary">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="/heroes" className="hover:text-primary">
                  الأبطال
                </a>
              </li>
              <li>
                <a href="/book" className="hover:text-primary">
                  الكتاب
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">المساعدة</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-primary">
                  الأسئلة الشائعة
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary">
                  التواصل
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary">
                  الخصوصية
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">تابعنا</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-primary">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-300">
          <p>&copy; 2025 لولاهم - جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  )
}
