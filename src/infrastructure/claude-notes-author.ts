import type Anthropic from '@anthropic-ai/sdk';

import type { NotesAuthor, ReleaseDemand, Reporter } from '../application/ports.ts';
import type { ProjectConfiguration } from '../domain/project-configuration.ts';
import type { WrittenNotes } from '../domain/release-notes.ts';
import type { ReleaseSource } from '../domain/release-source.ts';

import { RejectedNotesError } from '../domain/errors.ts';
import { outputSchema, systemPrompt, userMessage } from './notes-prompt.ts';

const MAXIMUM_OUTPUT_TOKENS = 64_000;

export class ClaudeNotesAuthor implements NotesAuthor {
  private readonly client: Anthropic;
  private readonly reporter: Reporter;

  constructor(client: Anthropic, reporter: Reporter) {
    this.client = client;
    this.reporter = reporter;
  }

  async write(
    source: ReleaseSource,
    configuration: ProjectConfiguration,
    demand: ReleaseDemand,
  ): Promise<WrittenNotes> {
    const response = await this.client.messages
      .stream({
        max_tokens: MAXIMUM_OUTPUT_TOKENS,
        messages: [
          {
            content: userMessage(source, configuration),
            role: 'user',
          },
        ],
        model: configuration.model,
        output_config: {
          effort: configuration.effort,
          format: {
            schema: outputSchema(configuration),
            type: 'json_schema',
          },
        },
        system: systemPrompt(configuration, demand),
      })
      .finalMessage();
    const { input_tokens: inputTokens, output_tokens: outputTokens } = response.usage;
    this.reporter.info(
      `The model read ${inputTokens} tokens and wrote ${outputTokens}, and stopped with ${String(response.stop_reason)}`,
    );
    const text = response.content.find((block) => block.type === 'text');
    if (text) {
      this.reporter.info(`The model answered: ${text.text}`);
    }
    if (response.stop_reason !== 'end_turn') {
      throw new RejectedNotesError(`the model stopped with ${String(response.stop_reason)}`);
    }
    if (!text) {
      throw new RejectedNotesError('the model returned no text');
    }

    // Composing the notes settles what is off the schema: ignored, asked for again or fatal.
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return JSON.parse(text.text) as WrittenNotes;
  }
}
