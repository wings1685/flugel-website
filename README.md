# flugel.biz

稼働している自分自身の屋号サイトのリポジトリです。
なお、本サイトは Solid 2 へ移行しました。リポジトリは下記にリンクがあります。

**Note:** 本リポジトリは、自分自身の屋号サイトであるため Issues 及び Pull Requests は受け付けておりません。

## Tech Stack

- SolidStart 1.3.2 (SSG)
- TypeScript
- Sass
- ky
- Valibot
- Shiki

## Features

- Liquid Glass デザインを模した透明感
- 再帰的に Readonly を付与する DeepGuard による型安全性
- SSR 安全なグローバルストア機構（piquo）
- ルーティングファイルは極限まで薄く、本体は components/ に配置
- Meta を起点から現在ページまで生成
- Performance タブで、トップアクセス・リンク遷移・戻る進む遷移の LCP を計測

## Replaced Festival Repositories

この屋号サイトを題材として、各フレームワークへのリプレイス祭を開催しました。

- [Solid 2 版](https://github.com/wings1685/flugel-website-solid2)
- [SvelteKit 版](https://github.com/wings1685/flugel-website-sveltekit)
- [Qwik 版](https://github.com/wings1685/flugel-website-qwik)
- [Next.js 版](https://github.com/wings1685/flugel-website-next)
- [Nuxt 版](https://github.com/wings1685/flugel-website-nuxt)
- [Astro + Solid / Svelte / Vue 版](https://github.com/wings1685/flugel-website-astro)
- [Astro + React 版](https://github.com/wings1685/flugel-website-astro-react)

## Related Articles

- [同一サイトの 9 フレームワークパターンでのリプレイス祭](https://wings.hatenablog.com/entry/replaceFestival)
- [Astro 上の Solid / Svelte / Vue にグローバルストアを持たせたい](https://wings.hatenablog.com/entry/AstroGlobalStores)
- [JS フレームワークにおいてフォルダ構成の思想](https://wings.hatenablog.com/entry/FolderIdea)
- [Meta 生成機構祭](https://wings.hatenablog.com/entry/metaFestival)
- [SolidStart を Solid 2 へ移行探訪記](https://wings.hatenablog.com/entry/journeyToSolid2)
- [Astro の MPA / SPA で Performance タブでの数値に差は出るだろうか](https://wings.hatenablog.com/entry/AstroMPAvSPA)

## Folder Map

```
src/
├─ _global/
│ ├─ lib/
│ ├─ piquo/
│ ├─ styles/
│ ├─ types/
├─ _test/
├─ components/
│ ├─ routes/
│ │ ├─ _data/
│ │ ├─ _models/
│ │ ├─ _parts/
│ │ ├─ archives/
│ │ │ ├─ _data/
│ │ │ ├─ _models/
│ │ │ ├─ _parts/
│ │ ├─ error/
│ │ ├─ types/
│ │ │ ├─ _data/
│ │ │ ├─ _models/
│ │ │ ├─ _parts/
│ ├─ shared/
│ │ ├─ Sections/
│ │ ├─ Typography/
│ │ ├─ Utils/
├─ routes/
```
