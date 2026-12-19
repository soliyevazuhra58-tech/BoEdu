import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, Printer, Search, XCircle } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useApp } from '../context/AppContext';
import { verifyCertificateById } from '../lib/firebase/services';
import type { CertificateRecord } from '../types/boedu';
import { BoEduLogo } from '../components/ui/BoEduLogo';

export function VerifyCertificatePage({ initialId = '' }: { initialId?: string }) {
  const { t } = useApp();
  const [inputId, setInputId] = useState(initialId);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [cert, setCert] = useState<CertificateRecord | null>(null);

  const runVerify = async (targetId: string) => {
    const clean = targetId.trim();
    if (!clean) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await verifyCertificateById(clean);
      setCert(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialId) {
      setInputId(initialId);
      runVerify(initialId);
    }
  }, [initialId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runVerify(inputId);
  };

  const formatDate = (val: any) => {
    if (!val) return '—';
    const d = typeof val?.toDate === 'function' ? val.toDate() : new Date(val);
    return isNaN(d.getTime()) ? '—' : d.toLocaleDateString('uz-UZ');
  };

  const verifyUrl = cert ? `${window.location.origin}/#/verify-certificate/${cert.id}` : '';

  return (
    <div className="bg-[#F5F7FA] min-h-[78vh] py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 no-print">
          <p className="text-xs font-semibold text-[#0F766E] mb-2">BoEdu Registry</p>
          <h1 className="text-3xl font-bold text-[#172B4D] mb-2">{t('verifyCertificateTitle')}</h1>
          <p className="text-sm text-[#526071]">{t('verifyCertificateSub')}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#E2E8F0] rounded-xl p-2 flex flex-col sm:flex-row sm:items-center gap-2 mb-8 no-print"
        >
          <div className="flex items-center gap-2 flex-1 min-w-0 px-2">
            <Search className="w-4 h-4 text-[#64748B] shrink-0" />
            <input
              type="text"
              value={inputId}
              onChange={(e) => setInputId(e.target.value)}
              placeholder="Masalan: BOEDU-ALGEBRA-XXXXXX"
              className="flex-1 min-h-[42px] px-1 text-sm font-mono focus:outline-none min-w-0"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-5 min-h-[44px] bg-[#172B4D] text-white text-sm font-semibold rounded-lg hover:bg-[#1E3A68] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer disabled:opacity-60"
          >
            {loading ? t('loading') : t('verifyBtn')}
          </button>
        </form>

        {searched && !loading && !cert && (
          <div className="bg-white border border-red-200 rounded-xl p-8 text-center">
            <XCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
            <h2 className="text-lg font-semibold text-[#172B4D] mb-1">Sertifikat topilmadi</h2>
            <p className="text-sm text-[#526071]">
              Kiritilgan ID bo‘yicha ma’lumot bazasida tasdiqlangan sertifikat mavjud emas.
            </p>
          </div>
        )}

        {cert && (
          <div className="boedu-page-enter space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F0FDFA] border border-[#99F6E4] rounded-xl px-4 sm:px-5 py-3 text-sm text-[#0F766E] no-print">
              <span className="inline-flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Haqiqiy BoEdu sertifikati tasdiqlandi
              </span>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 font-semibold hover:underline cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                {t('printPdf')}
              </button>
            </div>

            <div className="print-only-cert bg-white border-2 border-[#172B4D] rounded-2xl p-5 sm:p-8 lg:p-12">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E2E8F0] pb-6 mb-8">
                <BoEduLogo variant="light" size="lg" />
                <div className="sm:text-right">
                  <p className="text-xs font-semibold text-[#0F766E]">
                    {cert.certificateType === 'course_completion'
                      ? 'Course Completion Certificate'
                      : 'Verified Achievement Certificate'}
                  </p>
                  <p className="text-xs font-mono text-[#64748B] mt-1 break-all">{cert.id}</p>
                </div>
              </div>

              <div className="py-4">
                <p className="text-xs text-[#64748B] mb-2">Ushbu sertifikat quyidagi o‘quvchiga berildi</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#172B4D] mb-4">{cert.studentName}</h2>
                <p className="text-sm text-[#526071] mb-2">quyidagi yo‘nalishni muvaffaqiyatli yakunlagani uchun:</p>
                <p className="text-lg sm:text-xl font-semibold text-[#0F766E]">{cert.title}</p>
              </div>

              <div className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
                <div className="space-y-1 text-xs text-[#526071]">
                  <p className="flex items-center gap-1.5 font-semibold text-[#172B4D]">
                    <Award className="w-4 h-4 text-[#0F766E]" />
                    {cert.issuer}
                  </p>
                  <p className="tabular-nums">Berilgan sana: {formatDate(cert.issuedAt)}</p>
                  <p className="text-[11px] text-[#64748B] max-w-sm">
                    Bu sertifikat BoEdu platformasidagi haqiqiy o‘quv faoliyati natijasida shakllantirilgan. Rasmiy davlat akkreditatsiyasi da’vo qilinmaydi.
                  </p>
                </div>
                <div className="p-2 bg-white border border-[#E2E8F0] rounded-lg shrink-0">
                  <QRCodeSVG value={verifyUrl} size={84} fgColor="#172B4D" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
