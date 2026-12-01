"use client";

import { DeleteButton } from "./ui";
import { deleteBooking, deleteFaq, deletePackage, deleteProject, deleteSubscriber, deleteTeamMember, deleteTestimonial } from "@/app/admin/actions/content";

const actions = { package: deletePackage, booking: deleteBooking, project: deleteProject, testimonial: deleteTestimonial, team: deleteTeamMember, faq: deleteFaq, subscriber: deleteSubscriber };

export function RowDelete({ kind, id }: { kind: keyof typeof actions; id: string }) {
  return <DeleteButton onDelete={() => actions[kind](id)} />;
}
