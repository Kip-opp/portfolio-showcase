import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import { GOOGLE_PROJECTS } from './GOOGLE_PROJECTS_DATA';

// Mock scrollIntoView since it's not supported in jsdom
window.HTMLElement.prototype.scrollIntoView = vi.fn();

describe('Portfolio App Integration Test', () => {
  
  // 1. DATA INTEGRITY CHECK
  it('loads valid project data from source', () => {
    expect(GOOGLE_PROJECTS.length).toBeGreaterThan(0);
    expect(GOOGLE_PROJECTS[0]).toHaveProperty('title');
    expect(GOOGLE_PROJECTS[0]).toHaveProperty('client');
  });

  // 2. MAIN APP RENDERING & SEARCH
  it('renders the main dashboard and filters projects', async () => {
    render(<App />);

    // Check Header
    expect(screen.getByText(/Google/i)).toBeInTheDocument();
    expect(screen.getByText(/Open Source/i)).toBeInTheDocument();

    // Check Initial Projects (e.g., AlphaFold should be visible)
    expect(screen.getByText(/AlphaFold/i)).toBeInTheDocument();

    // --- TEST SEARCH FUNCTIONALITY ---
    const searchInput = screen.getByPlaceholderText(/Search by project name/i);
    
    // Search for a specific project (e.g., "TensorFlow")
    fireEvent.change(searchInput, { target: { value: 'TensorFlow' } });

    // "AlphaFold" should disappear, "TensorFlow" should stay
    expect(screen.queryByText(/AlphaFold/i)).not.toBeInTheDocument();
    expect(screen.getByText(/TensorFlow/i)).toBeInTheDocument();
  });

  // 3. USER INTERACTION: ADDING A PROJECT
  it('allows a user to open the form and add a new project', async () => {
    render(<App />);

    // Click "Submit Project" button
    const addButton = screen.getByText(/\+ Submit Project/i);
    fireEvent.click(addButton);

    // Check if Form appeared
    expect(screen.getByText(/Add New Project/i)).toBeInTheDocument();

    // Fill out the form
    fireEvent.change(screen.getByPlaceholderText(/e.g. New AI Model/i), { 
      target: { value: 'Super Cool AI' } 
    });
    fireEvent.change(screen.getByLabelText(/Client \/ Org/i), { 
      target: { value: 'My Startup' } 
    });
    fireEvent.change(screen.getByLabelText(/Description/i), { 
      target: { value: 'This is an integration test project.' } 
    });

    // Submit the form
    const submitBtn = screen.getByText(/Add Project/i); // The submit button inside form
    fireEvent.click(submitBtn);

    // Verify the new project appears in the list
    // (We clear search first just in case)
    const searchInput = screen.getByPlaceholderText(/Search by project name/i);
    fireEvent.change(searchInput, { target: { value: '' } });

    expect(await screen.findByText('Super Cool AI')).toBeInTheDocument();
    expect(screen.getByText('My Startup')).toBeInTheDocument();
  });

  // 4. USER INTERACTION: DELETING A PROJECT
  it('allows a user to delete a project', async () => {
    // Mock the window.confirm dialog to always say "OK" (true)
    vi.spyOn(window, 'confirm').mockImplementation(() => true);

    render(<App />);

    // Find the delete button for the first project and click it
    // We use getAllByText because there are multiple "Delete" buttons
    const deleteButtons = screen.getAllByText(/Delete/i);
    const initialCount = deleteButtons.length;
    
    // Click the first one
    fireEvent.click(deleteButtons[0]);

    // Verify one project was removed
    // We wait for the DOM to update
    await waitFor(() => {
      const newDeleteButtons = screen.getAllByText(/Delete/i);
      expect(newDeleteButtons.length).toBe(initialCount - 1);
    });
  });
});
