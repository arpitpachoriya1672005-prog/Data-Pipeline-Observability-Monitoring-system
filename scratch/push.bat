cd /d "c:\Users\arpit\OneDrive\Desktop\tax strategizer\Tax-Strategizer"
rmdir /s /q .git
git init -b main
git remote add origin https://github.com/arpitpachoriya1672005-prog/Data-Pipeline-Observability-Monitoring-system.git

git add src/main.jsx src/App.jsx src/styles.css index.html package.json
git commit -m "Initialize TaxCanvas frontend foundation and global styles"

git add src/lib/
git commit -m "feat(lib): add pure calculators, formatters, and mock API data services"

git add src/app/
git commit -m "feat(context): implement core tax simulation state engine"

git add src/components/layout/ src/components/data-display/
git commit -m "feat(components): build layout wrappers and base UI primitives"

git add src/components/charts/
git commit -m "feat(charts): integrate Recharts for optimization visualization"

git add src/views/
git commit -m "feat(views): assemble main simulation dashboard view"

git add .
git commit -m "chore: add remaining project configuration files"

git push -u origin main -f
