import type { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { CheckBox } from '../components/CheckBox';

const meta = {
  title: 'Components/CheckBox',
  component: CheckBox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
A customizable checkbox component with support for various states including disabled, error, and required states. 
The component provides full accessibility support and integrates seamlessly with forms.

## Features
- ✅ Fully accessible with proper ARIA attributes
- 🎨 Customizable styling with CSS modules
- 📝 Support for helper text and titles
- ⚠️ Error state handling
- 🔒 Disabled state support
- ✨ Keyboard navigation support
- 📋 Form integration ready
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'The label text displayed next to the checkbox',
    },
    checked: {
      control: 'boolean',
      description: 'Whether the checkbox is checked',
    },
    onChange: {
      action: 'changed',
      description: 'Callback function called when checkbox state changes',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the checkbox is disabled',
    },
    required: {
      control: 'boolean',
      description: 'Whether the checkbox is required (shows blue dot)',
    },
    error: {
      control: 'boolean',
      description: 'Whether the checkbox is in error state',
    },
    helperText: {
      control: 'text',
      description: 'Additional helper text displayed below the checkbox',
    },
    title: {
      control: 'text',
      description: 'Title text displayed above the checkbox',
    },
    id: {
      control: 'text',
      description: 'Custom ID for the checkbox input (auto-generated if not provided)',
    },
    name: {
      control: 'text',
      description: 'Name attribute for the checkbox input',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes to apply to the container',
    },
  },
  args: {
    onChange: action('checkbox-changed'),
  },
} satisfies Meta<typeof CheckBox>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Stories
export const Default: Story = {
  args: {
    label: 'Accept terms and conditions',
    checked: false,
  },
};

export const Checked: Story = {
  args: {
    label: 'Accept terms and conditions',
    checked: true,
  },
};

export const WithTitle: Story = {
  args: {
    title: 'Agreement',
    label: 'Accept terms and conditions',
    checked: false,
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Subscribe to newsletter',
    checked: false,
    helperText: 'You can unsubscribe at any time',
  },
};

export const Required: Story = {
  args: {
    title: 'Privacy Policy',
    label: 'I agree to the privacy policy',
    checked: false,
    required: true,
    helperText: 'This field is required to continue',
  },
};

// State Variations
export const Disabled: Story = {
  args: {
    label: 'Disabled checkbox',
    checked: false,
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled checked checkbox',
    checked: true,
    disabled: true,
  },
};

export const Error: Story = {
  args: {
    title: 'Terms of Service',
    label: 'I agree to the terms of service',
    checked: false,
    error: true,
    required: true,
    helperText: 'You must accept the terms to continue',
  },
};

export const ErrorChecked: Story = {
  args: {
    title: 'Terms of Service',
    label: 'I agree to the terms of service',
    checked: true,
    error: true,
    required: true,
    helperText: 'Terms accepted successfully',
  },
};

// Interactive Examples
export const Interactive: Story = {
  args: {
    title: 'Interactive Example',
    label: 'Toggle me!',
    checked: false,
    helperText: 'Click to toggle the checkbox state',
  },
  parameters: {
    docs: {
      description: {
        story: 'This story allows you to interact with all the checkbox properties using the controls panel.',
      },
    },
  },
};

// Complex Examples
export const FormExample: Story = {
  args: {
    title: 'Newsletter Subscription',
    label: 'Send me weekly updates',
    checked: false,
    helperText: 'We respect your privacy and will never spam you',
    name: 'newsletter_subscription',
    id: 'newsletter-checkbox',
  },
  parameters: {
    docs: {
      description: {
        story: 'Example of how the checkbox would be used in a form context with proper naming and IDs.',
      },
    },
  },
};

export const LongLabel: Story = {
  args: {
    title: 'Terms and Conditions',
    label: 'I have read and agree to the terms and conditions, privacy policy, and cookie policy of this website and understand that by checking this box I am agreeing to be bound by all applicable terms',
    checked: false,
    required: true,
    helperText: 'Please read all documents carefully before agreeing',
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with a very long label to test text wrapping and layout.',
      },
    },
  },
};

// Multiple Checkboxes Example
export const MultipleCheckboxes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '400px' }}>
      <CheckBox
        title="Preferences"
        label="Email notifications"
        checked={true}
        onChange={action('email-notifications-changed')}
        helperText="Receive updates via email"
      />
      <CheckBox
        label="SMS notifications"
        checked={false}
        onChange={action('sms-notifications-changed')}
        helperText="Receive updates via SMS"
      />
      <CheckBox
        label="Push notifications"
        checked={true}
        onChange={action('push-notifications-changed')}
        helperText="Receive browser push notifications"
      />
      <CheckBox
        label="Marketing emails"
        checked={false}
        onChange={action('marketing-emails-changed')}
        disabled={true}
        helperText="Currently unavailable in your region"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Example showing multiple checkboxes grouped together, demonstrating various states.',
      },
    },
  },
};

// All States Showcase
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', maxWidth: '1200px' }}>
      <div>
        <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>Basic States</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <CheckBox label="Unchecked" checked={false} onChange={action('basic-unchecked')} />
          <CheckBox label="Checked" checked={true} onChange={action('basic-checked')} />
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>Disabled States</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <CheckBox label="Disabled unchecked" checked={false} disabled={true} onChange={action('disabled-unchecked')} />
          <CheckBox label="Disabled checked" checked={true} disabled={true} onChange={action('disabled-checked')} />
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>Error States</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <CheckBox label="Error unchecked" checked={false} error={true} onChange={action('error-unchecked')} helperText="This field is required" />
          <CheckBox label="Error checked" checked={true} error={true} onChange={action('error-checked')} helperText="Please review your selection" />
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>Required States</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <CheckBox title="Required Field" label="Required checkbox" checked={false} required={true} onChange={action('required-unchecked')} />
          <CheckBox title="Required Field" label="Required checked" checked={true} required={true} onChange={action('required-checked')} />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Comprehensive showcase of all possible checkbox states and combinations.',
      },
    },
  },
};
