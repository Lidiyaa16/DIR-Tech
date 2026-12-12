import Link from 'next/link'
import { CONTACT, localePath, type Locale } from '@/lib/site-config'

export function PrivacyPageView({ locale }: { locale: Locale }) {
  const isAm = locale === 'am'

  return (
    <article className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {isAm ? 'የግላዊነት ፖሊሲ' : 'Privacy Policy'}
        </p>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-foreground md:text-4xl">
          {isAm ? 'የዲር ቴክኖሎጂስ የግላዊነት ፖሊሲ' : 'Dir Technologies PLC — Privacy Policy'}
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          {isAm ? 'መጨረሻ የተሻሻለው፡ ታኅሣሥ 2026' : 'Last updated: December 2026'}
        </p>

        <div className="mt-8 space-y-7 text-sm leading-relaxed text-foreground/90 md:text-base">
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">
              {isAm ? '1. የምንሰበስበው መረጃ' : '1. Information We Collect'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {isAm
                ? 'በድረ-ገጻችን ላይ የማሳያ፣ የነጻ ሙከራ፣ የድጋፍ ወይም የአጋርነት ጥያቄ ሲልኩ ስምዎን፣ የድርጅት ስምዎን፣ ስልክ ቁጥርዎን፣ ኢሜይልዎን (ከሰጡ) እና መልዕክትዎን እንሰበስባለን።'
                : 'When you submit a demo, free trial, support, or partnership inquiry on this website, we collect your name, optional company name, phone number, optional email address, selected service/plan, and message.'}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-foreground">
              {isAm ? '2. መረጃውን እንዴት እንጠቀምበታለን' : '2. How We Use Your Information'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {isAm
                ? 'መረጃዎን ለጥያቄዎ ምላሽ ለመስጠት ወይም በግልጽ ፈቃድ የጠየቁትን ዝማኔ ለመላክ እንጠቀምበታለን። የግል መረጃዎን በቅጹ ላይ ለማያስፈልግ አያስገቡ።'
                : 'We use your details to respond to your inquiry or send updates you explicitly requested. Do not include passwords, payment credentials, or other sensitive information in the form.'}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-foreground">
              {isAm ? '3. የመረጃ ማስተላለፍ እና የአሳሽ ማከማቻ' : '3. Service Providers & Browser Storage'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {isAm
                ? 'የገጽታ ምርጫ እና የግላዊነት ማስታወሻ ሁኔታ በአሳሽዎ localStorage ውስጥ ይቀመጣሉ። በማስተላለፊያ አገልግሎቶች የተቀበሉ መረጃዎች በእነዚያ አገልግሎቶች ይያዛሉ።'
                : 'The site stores your theme and privacy-notice preference in browser localStorage. When configured, inquiries are sent to the email, CRM/webhook, or Telegram service selected by the site operator; those services process data under their own terms. Vercel Analytics may run on production deployments.'}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-foreground">
              {isAm ? '4. ማከማቻ እና ማስወገድ' : '4. Storage & Retention'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {isAm
                ? 'የጥያቄ መረጃ በተዋቀረው የመላኪያ መንገድ ወይም በራስ-አስተናጋጅ ስርዓት ላይ ሊቀመጥ ይችላል። የማከማቻ ጊዜ በእነዚያ ስርዓቶች መቼት ይወሰናል።'
                : 'Inquiry data may be stored by the configured delivery provider or, on self-hosted deployments, in local application storage. Retention depends on the configured systems; request deletion if you no longer want your inquiry retained.'}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-foreground">
              {isAm ? '5. መረጃዎን ለማስተካከል ወይም ለማጥፋት' : '5. Data Access & Deletion Requests'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {isAm
                ? `የመረጃዎን መሰረዝ ወይም ማስተካከል ለመጠየቅ በ ${CONTACT.phone} ያግኙን።`
                : `You may request access, correction, or deletion of inquiry data by calling ${CONTACT.phone} or submitting the contact form.`}
            </p>
          </section>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-sm font-semibold text-primary">
          <Link href={localePath(locale, '/terms')} className="hover:underline">
            {isAm ? 'የአገልግሎት ውል እና SLA ያንብቡ →' : 'Read Terms of Service, Subscription & SLA →'}
          </Link>
        </div>
      </div>
    </article>
  )
}

export function TermsPageView({ locale }: { locale: Locale }) {
  const isAm = locale === 'am'

  return (
    <article className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {isAm ? 'የአገልግሎት ውል፣ ደንበኝነት እና SLA' : 'Terms of Service, Subscription & SLA'}
        </p>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-foreground md:text-4xl">
          {isAm ? 'የዲር ቴክኖሎጂስ እና የሜላ ኢአርፒ ውል' : 'Dir Technologies PLC & Mela ERP Terms'}
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          {isAm ? 'መጨረሻ የተሻሻለው፡ ታኅሣሥ 2026' : 'Last updated: December 2026'}
        </p>

        <div className="mt-8 space-y-7 text-sm leading-relaxed text-foreground/90 md:text-base">
          <section>
            <h2 className="font-display text-xl font-bold text-foreground">
              {isAm ? '1. የዋጋ ጥያቄዎች እና የሙከራ መረጃ' : '1. Quotes, Trials & Subscription Scope'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {isAm
                ? 'የዋጋ ጥያቄ ወይም የሙከራ ጥያቄ ማቅረብ የደንበኝነት መለያ በራስ-ሰር አይፈጥርም። የሙከራ መኖር፣ ጊዜ፣ ዋጋ፣ የክፍያ መንገድ እና የምርት ወሰን በጽሑፍ ይረጋገጣሉ።'
                : 'Submitting a quote or trial inquiry does not create an account or start a subscription. Availability and duration of any trial, price, payment methods, and product scope must be confirmed in a written quote or order.'}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-foreground">
              {isAm ? '2. እድሳት እና የእፎይታ ጊዜ' : '2. Renewals & Grace Period'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {isAm
                ? 'የእድሳት ማሳሰቢያ፣ የእፎይታ ጊዜ፣ የውሂብ ማስወጫ እና የመለያ እገዳ ህጎች በየደንበኝነት ውል ውስጥ ይገለጻሉ። ለምርቱ እና ለውልዎ የሚሰሩትን ውሎች ከመመዝገብዎ በፊት ያረጋግጡ።'
                : 'Renewal notices, grace periods, data exports, and account suspension rules are defined in the applicable subscription order. Confirm the terms for your product and agreement before subscribing.'}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-foreground">
              {isAm ? '3. ስረዛ እና ተመላሽ ፖሊሲ' : '3. Cancellation & Refund Policy'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {isAm
                ? 'የስረዛ፣ የተመላሽ እና የብጁ ሶፍትዌር ክፍያ ውሎች በተፈረመው የደንበኝነት ወይም የፕሮጀክት ስምምነት ውስጥ ይመዘገባሉ።'
                : 'Cancellation, refund, and custom software payment terms are set out in the signed subscription or project agreement.'}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-foreground">
              {isAm ? '4. የአገልግሎት ደረጃ ስምምነት (SLA)' : '4. Support & Service Level Commitments (SLA)'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {isAm
                ? 'የድጋፍ ሰዓት እና የምላሽ ጊዜ በተለየ የጽሑፍ ስምምነት ካልተገለጸ በስተቀር ዋስትና አይደሉም።'
                : 'Support hours and response times are not guaranteed unless explicitly stated in a written service agreement.'}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-foreground">
              {isAm ? '5. የውሂብ ባለቤትነት' : '5. Customer Data Ownership'}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {isAm
                ? 'የውሂብ ባለቤትነት፣ ማከማቻ፣ ማስወጫ እና ማጥፋት ውሎች በሚመለከተው የጽሑፍ ስምምነት ውስጥ ይገለጻሉ።'
                : 'Data ownership, storage, export, and deletion terms are defined in the applicable written agreement.'}
            </p>
          </section>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-sm font-semibold text-primary">
          <Link href={localePath(locale, '/privacy')} className="hover:underline">
            {isAm ? 'የግላዊነት ፖሊሲውን ያንብቡ →' : 'Read Privacy Policy →'}
          </Link>
        </div>
      </div>
    </article>
  )
}
