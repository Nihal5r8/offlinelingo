import { PageContainer, PageHeader, TranslationWorkspace } from "@/components/shared";

/**
 * Translate page.
 * Contains the complete translation workspace.
 */
export default function TranslatePage() {
  return (
    <PageContainer maxWidth="xl" className="pb-24">
      <PageHeader 
        title="Translate Workspace" 
        description="Translate speech completely offline using our optimized AI models."
        className="mt-6 mb-8"
      />
      <TranslationWorkspace />
    </PageContainer>
  );
}
