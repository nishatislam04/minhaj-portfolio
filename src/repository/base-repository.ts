import { mapPrismaError } from "@/utils/error";

interface RepositoryContext<TInput, TResult> {
	input: TInput;
	result?: TResult;
}

export abstract class BaseRepository {
	protected constructor(private readonly contextLabel: string) {}

	protected async runOperation<TInput, TResult>(
		opName: string,
		input: TInput,
		executor: (input: TInput) => Promise<TResult>,
	): Promise<TResult> {
		const context: RepositoryContext<TInput, TResult> = { input };
		this.log(`operation:${opName}:start`, context);
		try {
			const result = await executor(input);
			context.result = result;
			this.log(`operation:${opName}:success`, context);
			return result;
		} catch (error) {
			this.handleError(error, opName, context);
		}
	}

	protected log(activity: string, details?: unknown) {
		console.log(`[Repository][${this.contextLabel}] ${activity}`, details);
	}

	protected logError(activity: string, details?: unknown) {
		console.error(`[Repository][${this.contextLabel}] ${activity}`, details);
	}

	protected handleError<TInput, TResult>(
		error: unknown,
		opName: string,
		context: RepositoryContext<TInput, TResult>,
	): never {
		const mapped = mapPrismaError(error);
		if (mapped) {
			this.logError(`operation:${opName}:db-error`, {
				context,
				error: mapped,
			});
			throw mapped;
		}
		this.logError(`operation:${opName}:unknown-error`, { context, error });
		throw error as Error;
	}

	/**
	 * Create a new record for a given Prisma delegate.
	 *
	 * @param opName Human-readable operation name for logging, e.g. "createProfile".
	 * @param delegate Prisma model delegate, e.g. prisma.profile.
	 * @param args Arguments passed directly to delegate.create().
	 */
	protected create<TDelegate extends { create: (args: any) => Promise<any> }>(
		opName: string,
		delegate: TDelegate,
		args: Parameters<TDelegate["create"]>[0],
	): Promise<Awaited<ReturnType<TDelegate["create"]>>> {
		return this.runOperation(opName, args, (input) => delegate.create(input));
	}

	/**
	 * Update an existing record for a given Prisma delegate.
	 *
	 * @param opName Human-readable operation name for logging, e.g. "updateProfile".
	 * @param delegate Prisma model delegate, e.g. prisma.profile.
	 * @param args Arguments passed directly to delegate.update().
	 */
	protected update<TDelegate extends { update: (args: any) => Promise<any> }>(
		opName: string,
		delegate: TDelegate,
		args: Parameters<TDelegate["update"]>[0],
	): Promise<Awaited<ReturnType<TDelegate["update"]>>> {
		return this.runOperation(opName, args, (input) => delegate.update(input));
	}

	/**
	 * Delete a record for a given Prisma delegate.
	 *
	 * @param opName Human-readable operation name for logging, e.g. "deleteProfile".
	 * @param delegate Prisma model delegate, e.g. prisma.profile.
	 * @param args Arguments passed directly to delegate.delete().
	 */
	protected delete<TDelegate extends { delete: (args: any) => Promise<any> }>(
		opName: string,
		delegate: TDelegate,
		args: Parameters<TDelegate["delete"]>[0],
	): Promise<Awaited<ReturnType<TDelegate["delete"]>>> {
		return this.runOperation(opName, args, (input) => delegate.delete(input));
	}

	/**
	 * Find the first matching record for a given Prisma delegate.
	 *
	 * @param opName Human-readable operation name for logging, e.g. "findFirstProfile".
	 * @param delegate Prisma model delegate, e.g. prisma.profile.
	 * @param args Optional arguments passed directly to delegate.findFirst().
	 */
	protected findFirst<
		TDelegate extends { findFirst: (args?: any) => Promise<any> },
	>(
		opName: string,
		delegate: TDelegate,
		args?: Parameters<TDelegate["findFirst"]>[0],
	): Promise<Awaited<ReturnType<TDelegate["findFirst"]>>> {
		return this.runOperation(opName, args ?? ({} as typeof args), (input) =>
			delegate.findFirst(input),
		);
	}

	/**
	 * Find many records for a given Prisma delegate.
	 *
	 * @param opName Human-readable operation name for logging, e.g. "findManyProfiles".
	 * @param delegate Prisma model delegate, e.g. prisma.profile.
	 * @param args Optional arguments passed directly to delegate.findMany().
	 */
	protected findMany<
		TDelegate extends { findMany: (args?: any) => Promise<any> },
	>(
		opName: string,
		delegate: TDelegate,
		args?: Parameters<TDelegate["findMany"]>[0],
	): Promise<Awaited<ReturnType<TDelegate["findMany"]>>> {
		return this.runOperation(opName, args ?? ({} as typeof args), (input) =>
			delegate.findMany(input),
		);
	}

	/**
	 * Find a unique record for a given Prisma delegate.
	 *
	 * @param opName Human-readable operation name for logging, e.g. "findUniqueProfile".
	 * @param delegate Prisma model delegate, e.g. prisma.profile.
	 * @param args Arguments passed directly to delegate.findUnique().
	 */
	protected findUnique<
		TDelegate extends { findUnique: (args: any) => Promise<any> },
	>(
		opName: string,
		delegate: TDelegate,
		args: Parameters<TDelegate["findUnique"]>[0],
	): Promise<Awaited<ReturnType<TDelegate["findUnique"]>>> {
		return this.runOperation(opName, args, (input) =>
			delegate.findUnique(input),
		);
	}

	/**
	 * Upsert a record for a given Prisma delegate.
	 *
	 * @param opName Human-readable operation name for logging, e.g. "upsertProfile".
	 * @param delegate Prisma model delegate, e.g. prisma.profile.
	 * @param args Arguments passed directly to delegate.upsert().
	 */
	protected upsert<TDelegate extends { upsert: (args: any) => Promise<any> }>(
		opName: string,
		delegate: TDelegate,
		args: Parameters<TDelegate["upsert"]>[0],
	): Promise<Awaited<ReturnType<TDelegate["upsert"]>>> {
		return this.runOperation(opName, args, (input) => delegate.upsert(input));
	}

	/**
	 * Count records for a given Prisma delegate.
	 *
	 * @param opName Human-readable operation name for logging, e.g. "countProfiles".
	 * @param delegate Prisma model delegate, e.g. prisma.profile.
	 * @param args Optional arguments passed directly to delegate.count().
	 */
	protected count<TDelegate extends { count: (args?: any) => Promise<any> }>(
		opName: string,
		delegate: TDelegate,
		args?: Parameters<TDelegate["count"]>[0],
	): Promise<Awaited<ReturnType<TDelegate["count"]>>> {
		return this.runOperation(opName, args ?? ({} as typeof args), (input) =>
			delegate.count(input),
		);
	}
}
