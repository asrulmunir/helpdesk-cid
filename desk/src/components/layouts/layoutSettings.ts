import LucideBookOpen from "~icons/lucide/book-open";
import LucideCloudLightning from "~icons/lucide/cloud-lightning";
import LucideContact2 from "~icons/lucide/contact-2";
import LucideTicket from "~icons/lucide/ticket";
import { OrganizationsIcon } from "../icons";
import PhoneIcon from "../icons/PhoneIcon.vue";
import { __ } from "@/translation";

export const agentPortalSidebarOptions = [
  {
    label: __("Requests"),
    icon: LucideTicket,
    to: "TicketsAgent",
  },
  {
    label: __("Resource Library"),
    icon: LucideBookOpen,
    to: "AgentKnowledgeBase",
  },
  {
    label: __("Canned Responses"),
    icon: LucideCloudLightning,
    to: "CannedResponses",
  },
  {
    label: __("Faculties"),
    icon: OrganizationsIcon,
    to: "CustomerList",
  },
  {
    label: __("Faculty Members"),
    icon: LucideContact2,
    to: "ContactList",
  },
  {
    label: __("Call Logs"),
    icon: PhoneIcon,
    to: "CallLogs",
  },
];

export const customerPortalSidebarOptions = [
  {
    label: __("Requests"),
    icon: LucideTicket,
    to: "TicketsCustomer",
  },
  {
    label: __("Resource Library"),
    icon: LucideBookOpen,
    to: "CustomerKnowledgeBase",
  },
];
