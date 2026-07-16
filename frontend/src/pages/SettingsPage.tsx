import { ArrowLeft, RefreshCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import { useSettings } from "@/providers";
import { ROUTES } from "@/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageContainer, PageHeader, GlassCard } from "@/components/shared";

export default function SettingsPage() {
  const { settings, updateSetting, resetSettings } = useSettings();

  const handleReset = () => {
    resetSettings();
    toast.success("Settings restored to default");
  };

  return (
    <PageContainer maxWidth="md">
      <div className="py-6 mb-8 flex items-center justify-between">
        <Button variant="ghost" size="sm" asChild className="-ml-4 text-text-muted hover:text-text-base">
          <Link to={ROUTES.HOME}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Translator
          </Link>
        </Button>
      </div>

      <PageHeader 
        title="Settings" 
        description="Configure application preferences, backend connections, and UI behavior."
      />

      <div className="mt-8 space-y-8">
        
        {/* Connection */}
        <section>
          <h3 className="text-sm font-medium text-text-base mb-4 uppercase tracking-wider">Connection</h3>
          <GlassCard className="p-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-text-muted">FastAPI Backend URL</label>
              <Input 
                type="text" 
                value={settings.backendUrl}
                onChange={(e) => updateSetting("backendUrl", e.target.value)}
                className="font-mono"
              />
              <p className="text-xs text-text-muted opacity-60">The address where the Python AI pipeline is running.</p>
            </div>
          </GlassCard>
        </section>

        {/* Workflow */}
        <section>
          <h3 className="text-sm font-medium text-text-base mb-4 uppercase tracking-wider">Workflow Preferences</h3>
          <GlassCard className="divide-y divide-border-subtle">
            
            <div className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm font-medium text-text-base">Auto-copy translation</p>
                <p className="text-xs text-text-muted mt-1">Automatically copy the translated text to clipboard.</p>
              </div>
              <Toggle 
                checked={settings.autoCopyTranslation} 
                onChange={(v) => updateSetting("autoCopyTranslation", v)} 
              />
            </div>

            <div className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm font-medium text-text-base">Auto-play audio</p>
                <p className="text-xs text-text-muted mt-1">Automatically play generated speech when translation finishes.</p>
              </div>
              <Toggle 
                checked={settings.autoPlayAudio} 
                onChange={(v) => updateSetting("autoPlayAudio", v)} 
              />
            </div>

            <div className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm font-medium text-text-base">Remember language pairs</p>
                <p className="text-xs text-text-muted mt-1">Restore your last used source and target languages on startup.</p>
              </div>
              <Toggle 
                checked={settings.rememberLastLanguages} 
                onChange={(v) => updateSetting("rememberLastLanguages", v)} 
              />
            </div>

          </GlassCard>
        </section>

        {/* Appearance */}
        <section>
          <h3 className="text-sm font-medium text-text-base mb-4 uppercase tracking-wider">Appearance</h3>
          <GlassCard className="divide-y divide-border-subtle">
            
            <div className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm font-medium text-text-base">Enable UI Animations</p>
                <p className="text-xs text-text-muted mt-1">Disable for better performance on older devices.</p>
              </div>
              <Toggle 
                checked={settings.animationsEnabled} 
                onChange={(v) => updateSetting("animationsEnabled", v)} 
              />
            </div>

          </GlassCard>
        </section>

        <div className="flex justify-end pt-4">
          <Button variant="ghost" onClick={handleReset} className="text-text-muted hover:text-text-base">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Reset to defaults
          </Button>
        </div>

      </div>
    </PageContainer>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button 
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-transparent focus:outline-none transition-colors duration-200 ${checked ? 'bg-accent-base' : 'bg-bg-primary border-border-subtle'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-200 ease-in-out ${checked ? 'translate-x-2' : '-translate-x-2'}`} />
    </button>
  );
}
