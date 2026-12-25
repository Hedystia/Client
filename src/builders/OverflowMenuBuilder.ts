import type { APIOverflowMenuComponent, APIOverflowMenuGroup } from "discord-api-types/v10";

/**
 * Builds a Discord overflow menu component.
 *
 * @see https://docs.discord.com/developers/components/reference#overflow-menu
 */
class OverflowMenuBuilder {
  private readonly data: Partial<APIOverflowMenuComponent> = {
    type: 25,
    groups: [],
  };

  /**
   * Adds one group of menu action items.
   * @param group - An official Discord overflow-menu group.
   * @returns This builder for chaining.
   */
  public addGroup(group: APIOverflowMenuGroup): this {
    this.data.groups?.push(group);
    return this;
  }

  /**
   * Adds multiple groups of menu action items.
   * @param groups - Official Discord overflow-menu groups.
   * @returns This builder for chaining.
   */
  public addGroups(...groups: APIOverflowMenuGroup[]): this {
    this.data.groups?.push(...groups);
    return this;
  }

  /**
   * Replaces all overflow-menu groups.
   * @param groups - Official Discord overflow-menu groups.
   * @returns This builder for chaining.
   */
  public setGroups(groups: APIOverflowMenuGroup[]): this {
    this.data.groups = [...groups];
    return this;
  }

  /**
   * Serializes the overflow menu into the official Discord API shape.
   * @returns The overflow-menu component payload.
   */
  public toJSON(): APIOverflowMenuComponent {
    return this.data as APIOverflowMenuComponent;
  }
}

export default OverflowMenuBuilder;
