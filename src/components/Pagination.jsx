import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";


const Pagination = ({ page, setPage }) => {

    const base = "size-9 items-center justify-center font-helvetica text-xs transition-colors hover:cursor-pointer";

    return (
      <Reveal as="nav" variant="fade" aria-label="Pagination" className="flex items-center gap-1">
        <button
          onClick={() => page > 1 && setPage(page - 1)}
          className={`${base} inline-flex text-neutral-500 hover:bg-neutral-100`}
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>

        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <button
            onClick={() => setPage(n)}
            key={n}
            className={`${base} ${page == n && "bg-orange-600 hover:bg-orange-700 text-white shadow-xs"} hidden sm:inline-flex text-neutral-600 hover:bg-neutral-100`}
          >
            {n}
          </button>
        ))}

        {/* Mobile */}
        <button className={`${base} border border-neutral-800 bg-neutral-200 text-neutral-900 inline-flex sm:hidden`}
          >
            {page}
        </button>

        <button
          onClick={() => page < 10 && setPage(page + 1)}
          className={`${base} inline-flex text-neutral-500 hover:bg-neutral-100`}
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </Reveal>
    );
}


export default Pagination