import type { APIColorPickerComponent } from "discord-api-types/v10";

/**
 * Builds a Discord color-picker component for modals.
 *
 * @see https://docs.discord.com/developers/components/reference#color-picker
 */
class ColorPickerBuilder {
  private readonly data: Partial<APIColorPickerComponent> = {
    type: 28,
  };

  /**
   * Sets the component custom ID.
   * @param customId - A developer-defined identifier, up to 100 characters.
   * @returns This builder for chaining.
   */
  public setCustomId(customId: string): this {
    this.data.custom_id = customId;
    return this;
  }

  /**
   * Sets whether a color is required before submitting the modal.
   * @param required - Whether the component must be completed.
   * @returns This builder for chaining.
   */
  public setRequired(required: boolean): this {
    this.data.required = required;
    return this;
  }

  /**
   * Sets the default color as a 24-bit RGB integer.
   * @param color - The default color between 0 and 16777215.
   * @returns This builder for chaining.
   */
  public setDefault(color: number): this {
    this.data.default = color;
    return this;
  }

  /**
   * Serializes the color picker into the official Discord API shape.
   * @returns The color-picker component payload.
   */
  public toJSON(): APIColorPickerComponent {
    return this.data as APIColorPickerComponent;
  }
}

export default ColorPickerBuilder;
