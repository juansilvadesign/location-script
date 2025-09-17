# 🤝 Contributing to Next.js Location App

Thank you for your interest in contributing to the Next.js Location App! We welcome contributions from the community and are pleased to have you join us.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)
- [Questions and Support](#questions-and-support)

## 📜 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please be respectful and constructive in all interactions.

## 🚀 Getting Started

Before you begin contributing, please:

1. **Fork the repository** on GitHub
2. **Clone your fork** locally
3. **Set up the development environment** (see below)
4. **Create a new branch** for your contribution

## 🛠️ Development Setup

### Prerequisites

- **Node.js** 18.0 or higher
- **npm** or **yarn** package manager
- **Git** for version control

### Local Setup

1. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR-USERNAME/location-script.git
   cd location-script/nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 🔄 How to Contribute

### Types of Contributions

- 🐛 **Bug fixes**
- ✨ **New features**
- 📝 **Documentation improvements**
- 🎨 **UI/UX enhancements**
- ⚡ **Performance optimizations**
- 🧪 **Tests and testing improvements**

### Contribution Workflow

1. **Check existing issues** to see if your contribution is already being worked on
2. **Create an issue** for new features or major changes to discuss the approach
3. **Fork and clone** the repository
4. **Create a feature branch** from `main`
5. **Make your changes** following our coding standards
6. **Test your changes** thoroughly
7. **Commit your changes** with clear, descriptive messages
8. **Push to your fork** and submit a pull request

## 🔀 Pull Request Process

### Before Submitting

- [ ] Ensure your code follows the project's coding standards
- [ ] Test your changes locally
- [ ] Update documentation if necessary
- [ ] Ensure your branch is up to date with the main branch

### PR Guidelines

1. **Use a clear and descriptive title**
   - ✅ Good: "Add country flag display to location data"
   - ❌ Bad: "Update stuff"

2. **Provide a detailed description** including:
   - What changes were made
   - Why the changes were necessary
   - How to test the changes
   - Screenshots (if applicable)

3. **Link related issues** using keywords like "Fixes #123" or "Closes #456"

4. **Keep PRs focused** - one feature or fix per PR

### PR Template

```markdown
## Description
Brief description of changes made.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Other (please describe)

## Testing
- [ ] Tested locally
- [ ] All existing tests pass
- [ ] Added new tests (if applicable)

## Screenshots (if applicable)
Add screenshots here

## Related Issues
Fixes #(issue number)
```

## 📏 Coding Standards

### JavaScript/React Guidelines

- Use **ES6+** features where appropriate
- Follow **React Hooks** patterns
- Use **functional components** over class components
- Keep components **small and focused**
- Use **meaningful variable and function names**

### Code Style

- **Indentation**: 2 spaces
- **Quotes**: Single quotes for strings
- **Semicolons**: Required
- **Line endings**: LF (Unix style)

### File Naming

- **Components**: PascalCase (e.g., `LocationData.js`)
- **Utilities**: camelCase (e.g., `helpers.js`)
- **Pages**: lowercase (e.g., `page.js`)

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <description>

Examples:
feat(components): add country flag display
fix(api): handle network timeout errors
docs(readme): update installation instructions
style(css): improve responsive design
```

## 🐛 Reporting Bugs

### Before Reporting

1. **Check existing issues** to avoid duplicates
2. **Test with the latest version**
3. **Gather relevant information**

### Bug Report Template

```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g. Windows 10, macOS Big Sur]
- Browser: [e.g. Chrome 91, Firefox 89]
- Node.js version: [e.g. 18.17.0]
- Project version: [e.g. 1.0.0]

**Additional context**
Any other context about the problem.
```

## 💡 Suggesting Features

### Feature Request Template

```markdown
**Is your feature request related to a problem?**
A clear description of what the problem is.

**Describe the solution you'd like**
A clear description of what you want to happen.

**Describe alternatives you've considered**
Alternative solutions or features you've considered.

**Additional context**
Any other context, mockups, or screenshots.
```

## ❓ Questions and Support

- 📧 **Email**: [Your email for project questions]
- 💬 **GitHub Discussions**: Use for general questions and discussions
- 🐛 **GitHub Issues**: Use for bug reports and feature requests

## 🏷️ Labels and Tags

We use the following labels to categorize issues and PRs:

- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Improvements or additions to documentation
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention is needed
- `question` - Further information is requested

## 🎉 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- GitHub contributors page

---

## 📝 License

By contributing to this project, you agree that your contributions will be licensed under the same [MIT License](LICENSE) that covers the project.

---

<div align="center">

**Thank you for contributing to Next.js Location App!** 🙏

Made with 💜 by the community

</div>