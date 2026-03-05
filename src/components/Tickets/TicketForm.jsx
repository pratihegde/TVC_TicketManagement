import { useEffect, useState } from "react";
import { CATEGORIES, PRIORITIES, STATUSES } from "../../utils/ticketHelpers";
import Button from "../UI/Button";
import Input from "../UI/Input";
import { useUserContext } from "../../context/UserContext";

const TicketForm = ({ onSubmit, initialValues, submitLabel = "Create Ticket" }) => {
  const { members } = useUserContext();
  const [formState, setFormState] = useState(
    initialValues || {
      title: "",
      description: "",
      assigneeId: members[0]?.id || "",
      priority: "Medium",
      category: "Tech",
      status: "Open",
      dueDate: ""
    }
  );

  useEffect(() => {
    if (!formState.assigneeId && members[0]) {
      setFormState((prev) => ({ ...prev, assigneeId: members[0].id }));
    }
  }, [members, formState.assigneeId]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formState);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <Input
        name="title"
        label="Title"
        value={formState.title}
        onChange={handleChange}
        placeholder="Ticket title"
        required
      />
      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-forest">Description</span>
        <textarea
          name="description"
          value={formState.description}
          onChange={handleChange}
          className="min-h-28 w-full rounded-xl border border-forest/15 bg-white px-3 py-2 outline-none focus:border-forest focus:ring-2 focus:ring-forest/15"
          placeholder="Describe the task or issue"
          required
        />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium text-forest">Assignee</span>
          <select
            name="assigneeId"
            value={formState.assigneeId}
            onChange={handleChange}
            className="w-full rounded-xl border border-forest/15 bg-white px-3 py-2"
          >
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-forest">Priority</span>
          <select
            name="priority"
            value={formState.priority}
            onChange={handleChange}
            className="w-full rounded-xl border border-forest/15 bg-white px-3 py-2"
          >
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-forest">Category</span>
          <select
            name="category"
            value={formState.category}
            onChange={handleChange}
            className="w-full rounded-xl border border-forest/15 bg-white px-3 py-2"
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-forest">Status</span>
          <select
            name="status"
            value={formState.status}
            onChange={handleChange}
            className="w-full rounded-xl border border-forest/15 bg-white px-3 py-2"
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>
      <Input name="dueDate" label="Due date" type="date" value={formState.dueDate} onChange={handleChange} />
      <div className="flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
};

export default TicketForm;
