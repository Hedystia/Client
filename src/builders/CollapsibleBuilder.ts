import type { APICollapsibleComponent, APICollapsibleItem } from "discord-api-types/v10";

/**
 * Builds a Discord collapsible component.
 *
 * @see https://docs.discord.com/developers/components/reference#collapsible
 */
class CollapsibleBuilder {
  private readonly data: Partial<APICollapsibleComponent> = {
    type: 24,
    items: [],
  };

  /**
   * Adds one collapsible item.
   * @param item - An official Discord collapsible item.
   * @returns This builder for chaining.
   */
  public addItem(item: APICollapsibleItem): this {
    this.data.items?.push(item);
    return this;
  }

  /**
   * Adds multiple collapsible items.
   * @param items - Official Discord collapsible items.
   * @returns This builder for chaining.
   */
  public addItems(...items: APICollapsibleItem[]): this {
    this.data.items?.push(...items);
    return this;
  }

  /**
   * Replaces all collapsible items.
   * @param items - Official Discord collapsible items.
   * @returns This builder for chaining.
   */
  public setItems(items: APICollapsibleItem[]): this {
    this.data.items = [...items];
    return this;
  }

  /**
   * Serializes the collapsible into the official Discord API shape.
   * @returns The collapsible component payload.
   */
  public toJSON(): APICollapsibleComponent {
    return this.data as APICollapsibleComponent;
  }
}

export default CollapsibleBuilder;
