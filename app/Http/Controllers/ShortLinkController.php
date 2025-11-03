<?php

namespace App\Http\Controllers;

use App\Models\ShortLink;
use Illuminate\Http\Request;
use Inertia\Inertia;

final class ShortLinkController
{
    public function index(): \Inertia\Response
    {
        return Inertia::render('ShortLinks/Index');
    }

    public function store(Request $request): \Inertia\Response
    {
        $validated = $request->validate([
            'original_url' => ['required', 'url', 'max:2048'],
        ]);

        $code  = substr(md5(uniqid((string)mt_rand(), true)), 0, 6);

        ShortLink::query()->create([
            'original_url' => $validated['original_url'],
            'short_code' => $code,
        ]);

        return Inertia::render('ShortLinks/Index', [
            'shortUrl' => url("/{$code}"),
        ]);
    }

    public function redirect(string $code): \Illuminate\Http\RedirectResponse
    {
        $shortLink = ShortLink::query()
            ->where('short_code', $code)
            ->firstOrFail();

        return redirect()
            ->to($shortLink->original_url);
    }
}
