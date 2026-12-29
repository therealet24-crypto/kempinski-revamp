import { Link } from 'react-router-dom';
import { GROUP_BENCHMARK_NOTE, PORTFOLIO_DISCLAIMER } from '../data/esgData';

/**
 * Official Kempinski stellarBlue (#02102A) footer with darkStone (#B5A191) hairline accents
 * and left-to-right underline links matching kempinski.com/en/the-capitol-singapore/overview.
 */
export function Footer() {
  return (
    <footer className="no-print relative z-10 border-t border-[#B5A191]/30 bg-[#02102A] text-[#F8F8F8]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-10 border-b border-[#999FAA]/25 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#B5A191] uppercase">
              Purposefully Served · Est. 1897
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-wide text-white">
              The Capitol Kempinski Hotel Singapore
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C7CCD4]">
              A harmonious blend of timeless heritage (Capitol Building 1933 &amp; Stamford House
              1904) and audited five-star sustainability at 15 Stamford Road, Singapore 178906.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#B5A191] uppercase">
              Campaign Journeys
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#E5E7EB]">
              <li>
                <Link to="/" className="kempinski-link pb-0.5 hover:text-white">
                  Overview — Purposefully Served
                </Link>
              </li>
              <li>
                <Link to="/weddings" className="kempinski-link pb-0.5 hover:text-white">
                  Sustainable Weddings
                </Link>
              </li>
              <li>
                <Link to="/corporate" className="kempinski-link pb-0.5 hover:text-white">
                  Corporate Events &amp; MICE
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#B5A191] uppercase">
              Audited Attribution
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#C7CCD4]">{GROUP_BENCHMARK_NOTE}</p>
            <p className="mt-3 text-xs text-[#999FAA]">
              Primary sources: Kempinski Hotels S.A. ESG Report 2021 (incl. Capitol Singapore
              p.109) &amp; ESG Report 2024; EarthCheck / VenueCheck ISO 20121.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-4xl text-xs leading-relaxed text-[#999FAA]">
            <span className="font-medium text-[#E5E7EB]">Portfolio Notice: </span>
            {PORTFOLIO_DISCLAIMER}
          </p>
          <p className="shrink-0 text-[11px] tracking-[0.2em] text-[#B5A191] uppercase">
            Educational Concept
          </p>
        </div>
      </div>
    </footer>
  );
}
