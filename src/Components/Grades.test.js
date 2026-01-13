import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Grades from './Grades';

// The getGrade function is not exported from the component, so we define it here for testing.
function getGrade(score, total) {
  if (total === 0) return "N/A"; // Handle division by zero
  return ((score / total) * 50 + 50).toFixed(2);
}

describe('getGrade function', () => {
  test('calculates the grade correctly', () => {
    expect(getGrade(80, 100)).toBe("90.00");
    expect(getGrade(50, 100)).toBe("75.00");
    expect(getGrade(100, 100)).toBe("100.00");
    expect(getGrade(0, 100)).toBe("50.00");
  });

  test('handles division by zero', () => {
    expect(getGrade(50, 0)).toBe("N/A");
  });

  test('formats the grade to two decimal places', () => {
    expect(getGrade(1, 3)).toBe("66.67");
  });
});

describe('Grades component', () => {
  test('renders the component', () => {
    render(<Grades />);
    expect(screen.getByText('Banana School')).toBeInTheDocument();
    expect(screen.getByText('Grades')).toBeInTheDocument();
    expect(screen.getByLabelText('Score:')).toBeInTheDocument();
    expect(screen.getByLabelText('Total:')).toBeInTheDocument();
    expect(screen.getByText('Explain Computation')).toBeInTheDocument();
  });

  test('displays the initial grade', () => {
    render(<Grades />);
    expect(screen.getByText('Final Grade:')).toBeInTheDocument();
    expect(screen.getByText(getGrade(0, 100))).toBeInTheDocument();
  });

  test('updates the score and grade when score input changes', () => {
    render(<Grades />);
    const scoreInput = screen.getByLabelText('Score:');
    fireEvent.change(scoreInput, { target: { value: '75' } });
    expect(scoreInput.value).toBe('75');
    expect(screen.getByText(getGrade(75, 100))).toBeInTheDocument();
  });

  test('updates the total and grade when total input changes', () => {
    render(<Grades />);
    const totalInput = screen.getByLabelText('Total:');
    fireEvent.change(totalInput, { target: { value: '150' } });
    expect(totalInput.value).toBe('150');
    expect(screen.getByText(getGrade(0, 150))).toBeInTheDocument();
  });

  test('toggles the explanation modal', () => {
    render(<Grades />);
    const explainButton = screen.getByText('Explain Computation');

    // Modal should not be visible initially
    expect(screen.queryByText('Grade Computation Explanation')).not.toBeInTheDocument();

    // Open modal
    fireEvent.click(explainButton);
    expect(screen.getByText('Grade Computation Explanation')).toBeInTheDocument();

    // Close modal by clicking the close button
    const closeButton = screen.getByText('Close');
    fireEvent.click(closeButton);
    expect(screen.queryByText('Grade Computation Explanation')).not.toBeInTheDocument();
  });

  test('closes the modal by clicking the backdrop', () => {
    render(<Grades />);
    const explainButton = screen.getByText('Explain Computation');

    // Open modal
    fireEvent.click(explainButton);
    expect(screen.getByText('Grade Computation Explanation')).toBeInTheDocument();

    // Click backdrop to close
    fireEvent.click(screen.getByRole('dialog').parentElement);
    expect(screen.queryByText('Grade Computation Explanation')).not.toBeInTheDocument();
  });
});
