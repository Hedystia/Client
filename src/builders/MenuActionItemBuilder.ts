import type { APIMenuActionItemComponent, APIMessageComponentEmoji } from "discord-api-types/v10";

/**
 * Builds a menu action item used by an overflow menu.
 *
 * @see https://docs.discord.com/developers/components/reference#overflow-menu
 */
class MenuActionItemBuilder {
  private readonly data: Record<string, unknown> = {
    type: 26,
  };

  /**
   * Sets the label shown on the menu action item.
   * @param label - The visible label text.
   * @returns This builder for chaining.
   */
  public setLabel(label: string): this {
    this.data.label = label;
    return this;
  }

  /**
   * Sets the optional description shown below the label.
   * @param description - The descriptive text.
   * @returns This builder for chaining.
   */
  public setDescription(description: string): this {
    this.data.description = description;
    return this;
  }

  /**
   * Sets the emoji shown next to the label.
   * @param emoji - A unicode emoji or official Discord emoji object.
   * @returns This builder for chaining.
   */
  public setEmoji(emoji: string | APIMessageComponentEmoji): this {
    this.data.emoji = typeof emoji === "string" ? { name: emoji } : emoji;
    return this;
  }

  /**
   * Sets whether the menu action item is disabled.
   * @param disabled - Whether the item should be disabled.
   * @returns This builder for chaining.
   */
  public setDisabled(disabled: boolean): this {
    this.data.disabled = disabled;
    return this;
  }

  /**
   * Makes the menu action item send an interaction with a custom ID.
   * @param customId - The custom ID returned in interaction payloads.
   * @returns This builder for chaining.
   */
  public setCustomId(customId: string): this {
    delete this.data.url;
    this.data.custom_id = customId;
    if (this.data.style !== 2) {
      this.data.style = 1;
    }
    return this;
  }

  /**
   * Sets whether the custom-ID menu action item has a destructive style.
   * @param danger - Whether the item should use the danger style.
   * @returns This builder for chaining.
   */
  public setDanger(danger: boolean): this {
    if (this.data.url === undefined) {
      this.data.style = danger ? 2 : 1;
    }
    return this;
  }

  /**
   * Makes the menu action item open a URL.
   * @param url - The URL to open.
   * @returns This builder for chaining.
   */
  public setUrl(url: string): this {
    delete this.data.custom_id;
    this.data.url = url;
    this.data.style = 3;
    return this;
  }

  /**
   * Serializes the menu action item into the official Discord API shape.
   * @returns The menu action item payload.
   */
  public toJSON(): APIMenuActionItemComponent {
    return this.data as unknown as APIMenuActionItemComponent;
  }
}

export default MenuActionItemBuilder;
