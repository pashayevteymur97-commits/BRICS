import { MailPanel } from "@/components/admin/MailPanel";

// The proxy only lets signed-in visitors reach this page.
export default function AdminPage() {
  return <MailPanel />;
}
