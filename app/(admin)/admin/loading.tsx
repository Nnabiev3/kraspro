import { ru } from "@/lib/cms/strings.ru";

export default function AdminLoading() {
  return <main className="cms" lang="ru" aria-busy="true">
    <div className="cms-main">
      <p role="status">{ru.loading}</p>
      {[0, 1, 2].map(key => <div key={key} className="cms-skeleton" aria-hidden="true" />)}
    </div>
  </main>;
}
