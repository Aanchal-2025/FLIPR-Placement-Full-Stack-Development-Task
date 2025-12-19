import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProjectsManager } from "@/components/admin/projects-manager"
import { ClientsManager } from "@/components/admin/clients-manager"
import { ContactFormsViewer } from "@/components/admin/contact-forms-viewer"
import { NewsletterViewer } from "@/components/admin/newsletter-viewer"

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-[#2563EB] text-white py-6 px-6">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <p className="text-blue-100 mt-1">Manage your website content</p>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="projects" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="contacts">Contact Forms</TabsTrigger>
            <TabsTrigger value="newsletter">Newsletter</TabsTrigger>
          </TabsList>

          <TabsContent value="projects">
            <ProjectsManager />
          </TabsContent>

          <TabsContent value="clients">
            <ClientsManager />
          </TabsContent>

          <TabsContent value="contacts">
            <ContactFormsViewer />
          </TabsContent>

          <TabsContent value="newsletter">
            <NewsletterViewer />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
