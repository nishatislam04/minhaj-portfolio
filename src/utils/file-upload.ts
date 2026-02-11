import { put } from "@vercel/blob";

import { toClientError } from "@/utils/error";

export async function uploadPublicFile(
	prefix: string,
	file: File | undefined,
): Promise<string | undefined> {
	if (!file || file.size === 0) return undefined;

	try {
		const key = `${prefix}/${Date.now()}-${file.name}`;
		const blob = await put(key, file, {
			access: "public",
		});
		return blob.url;
	} catch (error) {
		const clientError = toClientError(error);
		throw clientError;
	}
}
