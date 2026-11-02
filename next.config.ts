import type { NextConfig } from "next";

// Классическая модель рендеринга, как в методичке: страница с fetch(..., { cache: "no-store" })
// формируется на сервере при каждом запросе. Режим cacheComponents, включаемый шаблоном по умолчанию, отключён.
const nextConfig: NextConfig = {};

export default nextConfig;
