# Contributing to Movie Streaming Platform

Thank you for considering contributing to this project! 🎉

## How to Contribute

### Reporting Bugs
1. Check if the bug has already been reported in Issues
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Browser and OS information

### Suggesting Features
1. Check existing issues for similar suggestions
2. Create a new issue with:
   - Clear description of the feature
   - Why it would be useful
   - Possible implementation approach

### Code Contributions

#### Prerequisites
- Basic knowledge of HTML, CSS, and JavaScript
- A text editor (VS Code recommended)
- Git installed on your machine

#### Steps to Contribute

1. **Fork the Repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone Your Fork**
   ```bash
   git clone https://github.com/YOUR-USERNAME/movie-streaming-site.git
   cd movie-streaming-site
   ```

3. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

4. **Make Your Changes**
   - Write clean, readable code
   - Follow existing code style
   - Comment complex logic
   - Test your changes thoroughly

5. **Test Your Changes**
   - Open `index.html` in multiple browsers
   - Test on different screen sizes
   - Verify all features still work
   - Check console for errors

6. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "Add: Brief description of your changes"
   ```

7. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

8. **Create Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill in the PR template
   - Submit!

## Code Style Guidelines

### HTML
- Use semantic HTML5 elements
- Proper indentation (2 or 4 spaces)
- Add comments for complex sections
- Use meaningful class names

### CSS
- Follow existing naming conventions
- Group related styles together
- Add comments for sections
- Use CSS variables for colors
- Mobile-first responsive design

### JavaScript
- Use ES6+ features
- Meaningful variable and function names
- Add JSDoc comments for functions
- Keep functions small and focused
- Handle errors appropriately

### Example Function Comment
```javascript
/**
 * Books a movie ticket with the provided details
 * @param {number} movieId - The ID of the movie to book
 * @returns {Object} The booking confirmation object
 */
function bookMovie(movieId) {
  // Implementation
}
```

## Commit Message Guidelines

Use clear, descriptive commit messages:

- `Add: New feature description`
- `Fix: Bug fix description`
- `Update: Changes to existing feature`
- `Refactor: Code improvement without changing functionality`
- `Style: CSS/styling changes`
- `Docs: Documentation updates`
- `Test: Adding or updating tests`

Examples:
```bash
git commit -m "Add: Interactive seat selection for bookings"
git commit -m "Fix: Theme toggle not persisting on refresh"
git commit -m "Update: Improve mobile responsiveness for modals"
```

## Testing Checklist

Before submitting a PR, ensure:

- [ ] Code runs without errors
- [ ] All existing features still work
- [ ] New feature works as expected
- [ ] Responsive on mobile, tablet, desktop
- [ ] Works in Chrome, Firefox, Safari, Edge
- [ ] No console errors
- [ ] Code is properly formatted
- [ ] Comments added where needed
- [ ] Follows project code style

## Feature Categories

### Easy (Good First Issues)
- UI improvements
- Adding new movies to the catalog
- CSS styling enhancements
- Documentation updates

### Medium
- New filter options
- Form validation improvements
- Animation enhancements
- New notification types

### Advanced
- Seat selection system
- User authentication
- Payment integration
- Email service integration

## Questions?

Feel free to:
- Open an issue for discussion
- Join our community discussions
- Reach out to maintainers

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Give constructive feedback
- Focus on what's best for the project
- Show empathy towards others

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing!** 🚀

