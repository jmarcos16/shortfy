import ShortLinkController from "@/actions/App/Http/Controllers/ShortLinkController";
import { Form, Head } from "@inertiajs/react";
import { LoaderCircle, Check, Copy } from 'lucide-react';
import {  useState } from 'react';
import { PageProps } from '@inertiajs/core';
import { toast } from "sonner"

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

type ShortLinkPageProps = PageProps & {
    shortUrl?: string;
};

export default function ShortLinkCreate() {
    const [copied, setCopied] = useState(false);
    const [ shortUrl, setShortUrl ] = useState<string | null>(null);

    const handleCopy = async () => {
        if (shortUrl) {
            await navigator.clipboard.writeText(shortUrl);
            setCopied(true);
            toast.success('Short link copied to clipboard!');
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <AuthLayout
            title="Short Link"
            description="Enter your details below to create your short link"
        >
            <Head title="Register" />
            <Form
                {...ShortLinkController.store.form()}
                resetOnSuccess={['original_url']}
                disableWhileProcessing
                className="flex flex-col gap-6"
                onSuccess={(page: { props: ShortLinkPageProps }) => {
                    setShortUrl(page.props.shortUrl ?? null);
                }}
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="original_url">
                                   Your link
                                </Label>
                                <Input
                                    id="original_url"
                                    type="text"
                                    required
                                    name="original_url"
                                    placeholder="Enter your link"
                                />
                                <InputError
                                    message={errors.original_url}
                                />
                            </div>

                            {shortUrl && (
                                <div className="rounded-lg border bg-muted p-4">
                                    <Label className="text-sm font-medium mb-2 block">
                                        Your short link
                                    </Label>
                                    <div className="flex gap-2">
                                        <Input
                                            value={shortUrl}
                                            readOnly
                                            className="font-mono"
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="icon"
                                            onClick={handleCopy}
                                        >
                                            {copied ? (
                                                <Check className="h-4 w-4" />
                                            ) : (
                                                <Copy className="h-4 w-4" />
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            )}

                            <Button
                                type="submit"
                                className="mt-2 w-full"
                                tabIndex={5}
                                data-test="register-user-button"
                            >
                                {processing && (
                                    <LoaderCircle className="h-4 w-4 animate-spin" />
                                )}
                                Create short link
                            </Button>
                        </div>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
