import { DelegationType } from "@/app/lib/definitions";
import { BaseServerAction } from "@/app/lib/core/base-action";
import { DelegationState } from "@/app/lib/config/stateConfigs";
import { CreateDelegation, UpdateDelegation } from "@/app/lib/schemas/delegation";

export class CreateDelegationAction extends BaseServerAction<
  DelegationType,
  DelegationState
> {
  constructor() {
    super({
      endpoint: "/api/delegations/create",
      method: "POST",
      adminOnly: true,
      revalidatePathAfter: ["/dashboard/delegations"],
    });
    this.setSchema(CreateDelegation);
  }

  async execute(
    prevState: DelegationState,
    formData: FormData,
  ): Promise<DelegationState> {
    try {
      const data = this.validate({
        state: formData.get("state"),
        municipality: formData.get("municipality"),
        identifier: formData.get("identifier"),
      });

      const stateValues = data.state.split("-");
      const municipalityValues = data.municipality.split("-");
      const newDelegation = {
        stateId: Number(stateValues[0]),
        stateName: stateValues[1],
        municipalityId: Number(municipalityValues[0]),
        municipalityName: municipalityValues[1],
        identifier: data.identifier,
      };

      await this.fetchAPI(newDelegation);
      await this.revalidate();

      return {
        ...prevState,
        message: "Delegación creada exitosamente.",
      };
    } catch (error) {
      return this.handleError(error, formData);
    }
  }
}

export class UpdateDelegationAction extends BaseServerAction<
  DelegationType,
  DelegationState
> {
  constructor(id: string) {
    super({
      endpoint: `/api/delegations/edit/${id}`,
      method: "PUT",
      adminOnly: true,
      revalidatePathAfter: [
        "/dashboard/delegations",
        `/dashboard/delegations/${id}/edit`,
      ],
    });
    this.setSchema(UpdateDelegation);
  }

  async execute(
    prevState: DelegationState,
    formData: FormData,
  ): Promise<DelegationState> {
    try {
      const data = this.validate({
        name: formData.get("name"),
        state: formData.get("state"),
        municipality: formData.get("municipality"),
        identifier: formData.get("identifier"),
      });

      const stateValues = data.state.split("-");
      const municipalityValues = data.municipality.split("-");
      const updatedDelegation = {
        name: data.name,
        stateId: Number(stateValues[0]),
        municipalityId: Number(municipalityValues[0]),
        identifier: data.identifier,
      };
      await this.fetchAPI(updatedDelegation);
      await this.revalidate();

      return {
        ...prevState,
        message: "Delegación actualizada exitosamente.",
      };
    } catch (error) {
      return this.handleError(error, formData);
    }
  }
}

export class DeleteDelegationAction extends BaseServerAction<
  DelegationType,
  DelegationState
> {
  constructor(id: string) {
    super({
      endpoint: `/api/delegations/delete/${id}`,
      method: "DELETE",
      adminOnly: true,
      revalidatePathAfter: ["/dashboard/delegations"],
    });
  }

  async execute(): Promise<DelegationState> {
    try {
      await this.fetchAPI();
      await this.revalidate();

      return { message: "Delegación eliminada exitosamente." };
    } catch (error) {
      return this.handleError(error);
    }
  }
}
