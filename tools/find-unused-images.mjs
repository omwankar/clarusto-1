// tools/find-unused-images.mjs
import fs from "fs"
import path from "path"

const projectRoot = process.cwd()

// where your images are
const imagesDir = path.join(projectRoot, "public")

// where your code lives (add/remove folders if needed)
const codeDirs = [
  path.join(projectRoot, "app"),
  path.join(projectRoot, "components"),
  path.join(projectRoot, "pages"),
  path.join(projectRoot, "src"),
]

// which file types to scan for usages
const codeExtensions = [".js", ".jsx", ".ts", ".tsx", ".css", ".scss", ".mdx", ".html"]

const imageExtensions = [".png", ".jpg", ".jpeg", ".webp", ".svg"]

function getAllFiles(dir, exts) {
  const result = []

  function walk(current) {
    if (!fs.existsSync(current)) return
    const stat = fs.statSync(current)
    if (stat.isDirectory()) {
      for (const entry of fs.readdirSync(current)) {
        walk(path.join(current, entry))
      }
    } else {
      if (!exts || exts.includes(path.extname(current).toLowerCase())) {
        result.push(current)
      }
    }
  }

  walk(dir)
  return result
}

function fileContains(filePath, text) {
  const content = fs.readFileSync(filePath, "utf8")
  return content.includes(text)
}

// 1) collect all images in public/
const imageFiles = getAllFiles(imagesDir, imageExtensions)

// 2) collect all code files
let codeFiles = []
for (const dir of codeDirs) {
  if (fs.existsSync(dir)) {
    codeFiles = codeFiles.concat(getAllFiles(dir, codeExtensions))
  }
}

// 3) check which images are never mentioned in any code file
const unusedImages = []

for (const img of imageFiles) {
  const relPathFromPublic = path.relative(imagesDir, img).replace(/\\/g, "/")
  const fileNameOnly = path.basename(img)

  let used = false

  for (const codeFile of codeFiles) {
    if (fileContains(codeFile, relPathFromPublic) || fileContains(codeFile, fileNameOnly)) {
      used = true
      break
    }
  }

  if (!used) {
    unusedImages.push({
      fullPath: img,
      fromPublic: relPathFromPublic,
    })
  }
}

if (unusedImages.length === 0) {
  console.log("✅ No unused images found in public/")
} else {
  console.log("⚠️ Unused images (relative to public/):")
  for (const img of unusedImages) {
    console.log(" -", img.fromPublic)
  }
  console.log("\nYou can delete them manually from public/ if you're sure they're not used by CMS / external links.")
}
