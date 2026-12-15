import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import PageHeader from "@/components/PageHeader";
import { ArrowUpRight, ChevronDown, Mail, Phone } from "lucide-react";
import emailjs from "@emailjs/browser";

const fieldClass =
  "h-auto rounded-none border-x-0 border-t-0 border-b border-hairline bg-transparent px-0 py-3 text-[14px] text-ink placeholder:text-stone/50 focus-visible:border-bronze focus-visible:ring-0 focus-visible:ring-offset-0";

const labelClass =
  "mb-1 block text-[10px] font-medium uppercase tracking-[0.24em] text-stone";

const testimonials = [
  {
    quote:
      "처음부터 끝까지 모든 과정이 투명하고 만족스러웠습니다. 특히 나경화 대표님이 직접 현장을 관리해주셔서 안심하고 맡길 수 있었어요.",
    from: "송파구 S아파트 고객",
  },
  {
    quote:
      "저희 가족의 생활 패턴을 고려한 맞춤형 디자인을 제안해주셔서 정말 실용적이면서도 예쁜 집이 되었습니다. 매일 집에 오는 것이 기대돼요.",
    from: "강남구 J아파트 고객",
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    message: "",
    preferredContact: "전화",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const templateParams = {
        from_name: formData.name,
        phone_number: formData.phone,
        email: formData.email,
        address: formData.address,
        message: formData.message,
        preferred_contact: formData.preferredContact,
      };

      await emailjs.send(
        "service_4te1xpl", // EmailJS 서비스 ID
        "template_2srrhac", // EmailJS 템플릿 ID
        templateParams,
        "zxNI4f5oQR9733JQN", // EmailJS 공개 키
      );

      toast({
        title: "상담 신청 완료",
        description: "상담 신청이 성공적으로 접수되었습니다. 곧 연락드리겠습니다.",
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        address: "",
        message: "",
        preferredContact: "전화",
      });
    } catch (error) {
      toast({
        title: "오류 발생",
        description: "상담 신청 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
        variant: "destructive",
      });
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            상담은 언제나
            <br className="hidden sm:block" /> 대표가 직접 받습니다
          </>
        }
        description="집의 조건과 가족의 하루를 들려주시면, 가장 잘 어울리는 방향을 함께 그려보겠습니다."
      />

      <section className="section-padding bg-paper">
        <div className="container-custom">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-6">
              <p className="eyebrow">Consultation request</p>
              <h2 className="section-subtitle mt-5">무료 상담 신청</h2>
              <p className="mt-4 break-keep text-[13px] leading-[1.95] text-stone">
                아래 내용을 남겨주시면 확인 후 순차적으로 연락드립니다.
              </p>

              <form onSubmit={handleSubmit} className="mt-9 space-y-7">
                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      이름 <span className="text-bronze">*</span>
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="이름"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      연락처 <span className="text-bronze">*</span>
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="010-0000-0000"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      이메일
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="preferredContact" className={labelClass}>
                      선호 연락 방법
                    </label>
                    <div className="relative">
                      <select
                        id="preferredContact"
                        name="preferredContact"
                        value={formData.preferredContact}
                        onChange={handleChange}
                        className="h-auto w-full appearance-none rounded-none border-x-0 border-t-0 border-b border-hairline bg-transparent py-3 pr-6 text-[14px] text-ink focus:border-bronze focus:outline-none"
                      >
                        <option value="전화">전화</option>
                        <option value="문자">문자</option>
                        <option value="이메일">이메일</option>
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className={labelClass}>
                    인테리어 희망 주소
                  </label>
                  <Input
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="동/단지명 정도만 적어주셔도 됩니다"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>
                    문의사항
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="평형, 공사 범위, 예산, 원하는 분위기 등을 적어주세요"
                    rows={4}
                    className={`${fieldClass} resize-none`}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="pill-solid w-full py-4 text-[13px] disabled:opacity-60"
                >
                  {loading ? "제출 중..." : "상담 신청하기"}
                </Button>

                <p className="text-[11px] leading-relaxed text-stone/80 break-keep">
                  남겨주신 정보는 상담 안내 목적으로만 사용되며, 상담이 끝난 뒤에는 보관하지
                  않습니다.
                </p>
              </form>
            </div>

            {/* Info */}
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="border-t border-hairline pt-8">
                <p className="eyebrow">Direct</p>
                <ul className="mt-6 divide-y divide-hairline border-b border-hairline">
                  <li>
                    <a
                      href="tel:+821062765219"
                      className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-bronze"
                    >
                      <span className="flex items-center gap-3 text-[13px] text-ink">
                        <Phone className="h-3.5 w-3.5 text-bronze" strokeWidth={1.5} />
                        전화 상담
                      </span>
                      <span className="text-[13px] tracking-[0.06em] text-stone">
                        010-6276-5219
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:laillic@naver.com"
                      className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-bronze"
                    >
                      <span className="flex items-center gap-3 text-[13px] text-ink">
                        <Mail className="h-3.5 w-3.5 text-bronze" strokeWidth={1.5} />
                        이메일
                      </span>
                      <span className="text-[13px] tracking-[0.06em] text-stone">
                        laillic@naver.com
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://blog.naver.com/laillic"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-bronze"
                    >
                      <span className="text-[13px] text-ink">네이버 블로그</span>
                      <span className="flex items-center gap-1 text-[13px] tracking-[0.06em] text-stone">
                        시공 기록 보기
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mt-10">
                <p className="eyebrow">Visit</p>
                <p className="mt-5 break-keep text-[13px] leading-[1.95] text-stone">
                  노원구·도봉구를 중심으로 서울 전역과 수도권까지 시공해 왔습니다. 그 밖의
                  지역도 상담 후 방문 가능 여부를 안내드립니다.
                </p>
              </div>

              <div className="mt-12">
                <p className="eyebrow">Voices</p>
                <div className="mt-6 space-y-7">
                  {testimonials.map((item) => (
                    <figure key={item.from} className="border-l border-bronze/40 pl-5">
                      <blockquote className="font-serif text-[14px] leading-[1.9] text-ink-soft break-keep">
                        “{item.quote}”
                      </blockquote>
                      <figcaption className="mt-3 text-[10px] uppercase tracking-[0.22em] text-stone">
                        {item.from}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
