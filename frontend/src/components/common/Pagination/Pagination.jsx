import {FaArrowLeft} from "react-icons/fa";

function Pagination({currentPage, totalPages, onPageChange}){
    if(totalPages<=1){
        return null;
    }

    return(
        <div className="mt-8 flex items-center justify-center gap-2">

            <button type="button" disabled={currentPage===1} onClick={()=>onPageChange(currentPage-1)} className="rounded-md border border-gray-200 px-3 py-2 text-[10px] text-gray-600 disabled:cursor-not-allowed disabled:opacity-40">
                <FaArrowLeft />
            </button>

            {Array.from({length: totalPages},(_, index)=>index+1).map((page)=>[
                <button key={page} type="button" onClick={()=>onPageChange(page)} className={`rounded-md px-3 py-2 text-[10px] ${page===currentPage?"bg-primary text-white":"border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
                    {page}
                </button>
            ])}

            <button
        type="button"
        disabled={
          currentPage === totalPages
        }
        onClick={() =>
          onPageChange(currentPage + 1)
        }
        className="rounded-md border border-gray-200 px-3 py-2 text-[10px] text-gray-600 disabled:cursor-not-allowed disabled:opacity-40"
      >
        →
      </button>
        </div>
    )
}

export default Pagination;