import { useState } from 'react';
import { backupFileName, daysSinceBackup, parseBackup } from '@/state/backup';
import { snapshot, useProgress } from '@/state/progress';
import { Button } from '@/ui/primitives/Button';
import { Panel } from '@/ui/primitives/Panel';

/** Exportar e importar el avance: sin base de datos, el respaldo es la única copia fuera del navegador. */
export function BackupPage() {
  const state = useProgress();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const days = daysSinceBackup(state.lastBackupAt);

  function exportFile() {
    state.markBackup();
    const data = snapshot({ ...useProgress.getState() });
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: backupFileName() });
    a.click();
    URL.revokeObjectURL(url);
  }

  async function importFile(file: File | undefined) {
    if (!file) return;
    try {
      const data = parseBackup(await file.text());
      if (!window.confirm('Esto reemplaza todo tu avance actual con el del respaldo. ¿Seguir?')) return;
      state.replaceAll(data);
      setMsg({ ok: true, text: `Respaldo cargado: ${data.lessonsRead.length} lecciones y ${Object.keys(data.practice).length} ejercicios.` });
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    }
  }

  return (
    <main className="lesson">
      <h1 className="display">Respaldo</h1>
      <p className="muted">
        Tu avance vive solo en este navegador. Si borras los datos del navegador o cambias de computadora, lo pierdes,
        salvo que tengas un respaldo. Descárgalo cada semana.
      </p>
      <Panel>
        <strong>Exportar</strong>
        <p className="muted small">
          {days === null ? 'Aún no has hecho ningún respaldo.' : `Último respaldo: hace ${days} día${days === 1 ? '' : 's'}.`}
        </p>
        <Button onClick={exportFile}>Descargar respaldo (.json)</Button>
      </Panel>
      <Panel>
        <strong>Importar</strong>
        <p className="muted small">Carga un respaldo descargado antes. Reemplaza el avance actual.</p>
        <input type="file" accept="application/json,.json" aria-label="Archivo de respaldo"
          onChange={(e) => void importFile(e.target.files?.[0])} />
        {msg && <p role="status" className={msg.ok ? "ok" : "warn"}>{msg.text}</p>}
      </Panel>
    </main>
  );
}
