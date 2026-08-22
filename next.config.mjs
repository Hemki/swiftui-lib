import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */

const config = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,

  basePath: process.env.NODE_ENV === "production" ? "/swiftui-lib" : "",
};

export default withMDX(config);