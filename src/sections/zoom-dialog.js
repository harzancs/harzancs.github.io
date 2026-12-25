// Full-size image viewer, opened by main.js
export const zoomDialog = () => `
  <dialog id="zoom" class="m-auto max-h-[92vh] max-w-[92vw] overflow-visible bg-transparent backdrop:bg-slate-950/85">
      <form method="dialog" class="text-right">
        <button class="mb-2 cursor-pointer rounded-full bg-white px-4 py-1.5 text-sm font-medium text-slate-900">
          ปิด ✕
        </button>
      </form>
      <img src="data:," alt="" class="max-h-[80vh] max-w-[92vw] rounded-xl" >
    </dialog>`;
