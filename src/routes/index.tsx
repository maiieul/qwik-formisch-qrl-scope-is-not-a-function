import { component$ } from "@qwik.dev/core";
import { routeLoader$, type DocumentHead } from "@qwik.dev/router";
import { Form, Field, useForm$ } from "@formisch/qwik";
import * as v from "valibot";

const EditPatientProfileSchema = v.object({
  firstName: v.pipe(v.string(), v.minLength(1, "First name is required")),
  lastName: v.pipe(v.string(), v.minLength(1, "Last name is required")),
  email: v.pipe(v.string(), v.email("Invalid email")),
});

export const usePatientLoader = routeLoader$(() => {
  return {
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
  };
});

export default component$(() => {
  const loader = usePatientLoader();

  // This triggers: Qrl($) scope is not a function, but it's capturing local identifiers: loader
  const editPatientProfileForm = useForm$({
    schema: EditPatientProfileSchema,
    initialInput: loader.value,
  });

  return (
    <>
      <h1>Edit Patient Profile</h1>
      <Form of={editPatientProfileForm} onSubmit$={(output) => console.log(output)}>
        <Field
          of={editPatientProfileForm}
          path={["firstName"]}
          render$={(field) => (
            <div>
              <label>First Name</label>
              <input {...field.props} value={field.input.value} type="text" />
              {field.errors.value && <div>{field.errors.value[0]}</div>}
            </div>
          )}
        />
        <Field
          of={editPatientProfileForm}
          path={["lastName"]}
          render$={(field) => (
            <div>
              <label>Last Name</label>
              <input {...field.props} value={field.input.value} type="text" />
              {field.errors.value && <div>{field.errors.value[0]}</div>}
            </div>
          )}
        />
        <Field
          of={editPatientProfileForm}
          path={["email"]}
          render$={(field) => (
            <div>
              <label>Email</label>
              <input {...field.props} value={field.input.value} type="email" />
              {field.errors.value && <div>{field.errors.value[0]}</div>}
            </div>
          )}
        />
        <button type="submit">Save</button>
      </Form>
    </>
  );
});

export const head: DocumentHead = {
  title: "Edit Patient Profile - Repro",
};
