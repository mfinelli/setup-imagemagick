/**
 * Copyright 2026 Mario Finelli
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { extractVersionFromUrl } from "./util.js";

describe("extractVersionFromUrl", () => {
  test("returns the expected version", () => {
    let url =
      "https://github.com/ImageMagick/ImageMagick/releases/tag/7.1.2-26";
    expect(extractVersionFromUrl(url)).toBe("7.1.2-26");
  });
});
