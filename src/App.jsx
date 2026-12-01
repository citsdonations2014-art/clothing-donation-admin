import { useState } from "react";
import {
  FiEye,
  FiEyeOff,
  FiMail,
  FiPause,
  FiRefreshCw,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";
import {
  FormError,
  FormField,
  FormHelperText,
  FormLabel,
} from "@/components/forms";
import { Badge, DataTable } from "@/components/table";
import {
  DatePicker,
  Dropdown,
  Button,
  Input,
  Loader,
  SummaryCard,
  TransparentButton,
  TransparentGreenButton,
} from "@/components/ui";
import { dataTableStyles } from "@/utils/styles.js";

const initialValues = {
  name: "Asha Sharma",
  email: "",
  password: "donation123",
  mobile: "9876543210",
  amount: "500",
  percentage: "25",
  age: "30",
  query: "winter kits",
  availability: "weekends",
  consent: true,
  updates: false,
  notes: "Please contact me in the evening.",
  website: "https://example.org",
  category: "",
  brand: "",
  deliveryDate: "2026-12-03",
  campaignRange: { startDate: "2026-11-03", endDate: "2026-11-06" },
  pickupAt: "2026-11-27T17:44",
};

const categoryOptions = [
  { label: "Electronics", value: "electronics" },
  { label: "Electronics > Mobiles", value: "mobiles" },
  { label: "Electronics > Mobiles > Android Phones", value: "android" },
  { label: "Electronics > Mobiles > iPhones", value: "iphones" },
  { label: "Electronics > Mobiles > Feature Phones", value: "feature-phones" },
  { label: "Electronics > Mobiles > 5G Phones", value: "5g-phones" },
  { label: "Electronics > Mobiles > Gaming Phones", value: "gaming-phones" },
  { label: "Electronics > Mobiles > Camera Phones", value: "camera-phones" },
];

const brandOptions = [
  { label: "Acer", value: "acer" },
  { label: "Apple", value: "apple" },
  { label: "Google", value: "google" },
  { label: "Motorola", value: "motorola" },
  { label: "Samsung", value: "samsung" },
  { label: "Xiaomi", value: "xiaomi" },
];

const initialCampaignRows = [
  {
    id: "CMP-1001",
    name: "Warmth for Every Family",
    category: "Winter relief",
    raised: 782500,
    goal: 950000,
    donors: 318,
    active: true,
    updatedAt: "2026-11-30",
  },
  {
    id: "CMP-1002",
    name: "Classrooms of Tomorrow",
    category: "Education",
    raised: 364200,
    goal: 500000,
    donors: 204,
    active: true,
    updatedAt: "2026-11-29",
  },
  {
    id: "CMP-1003",
    name: "Meals Close to Home",
    category: "Food security",
    raised: 219800,
    goal: 300000,
    donors: 176,
    active: true,
    updatedAt: "2026-11-28",
  },
  {
    id: "CMP-1004",
    name: "Care When It Matters",
    category: "Medical support",
    raised: 590000,
    goal: 750000,
    donors: 142,
    active: false,
    updatedAt: "2026-11-27",
  },
  {
    id: "CMP-1005",
    name: "Clean Water, Brighter Days",
    category: "Community health",
    raised: 428500,
    goal: 600000,
    donors: 289,
    active: true,
    updatedAt: "2026-11-26",
  },
  {
    id: "CMP-1006",
    name: "A Safe Place to Begin",
    category: "Emergency housing",
    raised: 198000,
    goal: 400000,
    donors: 98,
    active: true,
    updatedAt: "2026-11-25",
  },
  {
    id: "CMP-1007",
    name: "Books for the Next Chapter",
    category: "Education",
    raised: 152750,
    goal: 250000,
    donors: 127,
    active: false,
    updatedAt: "2026-11-24",
  },
  {
    id: "CMP-1008",
    name: "Growing Local Livelihoods",
    category: "Livelihoods",
    raised: 687000,
    goal: 900000,
    donors: 251,
    active: true,
    updatedAt: "2026-11-23",
  },
  {
    id: "CMP-1009",
    name: "Support for Young Carers",
    category: "Family support",
    raised: 241300,
    goal: 350000,
    donors: 116,
    active: true,
    updatedAt: "2026-11-22",
  },
  {
    id: "CMP-1010",
    name: "Stronger After the Storm",
    category: "Disaster response",
    raised: 915400,
    goal: 1200000,
    donors: 463,
    active: true,
    updatedAt: "2026-11-21",
  },
  {
    id: "CMP-1011",
    name: "A Healthier Start",
    category: "Maternal care",
    raised: 318600,
    goal: 450000,
    donors: 191,
    active: false,
    updatedAt: "2026-11-20",
  },
  {
    id: "CMP-1012",
    name: "Skills for a New Future",
    category: "Job training",
    raised: 475000,
    goal: 700000,
    donors: 220,
    active: true,
    updatedAt: "2026-11-19",
  },
  {
    id: "CMP-1013",
    name: "A Brighter Path to School",
    category: "Education",
    raised: 127900,
    goal: 200000,
    donors: 104,
    active: true,
    updatedAt: "2026-11-18",
  },
  {
    id: "CMP-1014",
    name: "Neighbors Helping Neighbors",
    category: "Community care",
    raised: 356250,
    goal: 500000,
    donors: 238,
    active: true,
    updatedAt: "2026-11-17",
  },
  {
    id: "CMP-1015",
    name: "Rebuilding with Dignity",
    category: "Emergency relief",
    raised: 809300,
    goal: 1000000,
    donors: 387,
    active: false,
    updatedAt: "2026-11-16",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatDate = (date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));

const campaignColumns = [
  {
    key: "name",
    label: "Campaign",
    width: "34%",
    searchValue: (campaign) => `${campaign.name} ${campaign.category}`,
    render: (_, campaign) => (
      <span className={dataTableStyles.campaignDetails}>
        <span className={dataTableStyles.campaignName}>{campaign.name}</span>
        <span className={dataTableStyles.campaignCategory}>
          {campaign.category}
        </span>
      </span>
    ),
  },
  {
    key: "raised",
    label: "Raised",
    align: "right",
    render: (amount, campaign) => (
      <span className={dataTableStyles.raised}>
        <span className={dataTableStyles.raisedAmount}>
          {formatCurrency(amount)}
        </span>
        <span className={dataTableStyles.campaignCategory}>
          of {formatCurrency(campaign.goal)} goal
        </span>
      </span>
    ),
  },
  {
    key: "donors",
    label: "Donors",
    align: "right",
    render: (count) => count.toLocaleString("en-IN"),
  },
  {
    key: "active",
    label: "Status",
    searchValue: (campaign) => (campaign.active ? "Active" : "Paused"),
    render: (active) => (
      <Badge
        color={active ? "success" : "neutral"}
        label={active ? "Active" : "Paused"}
      />
    ),
  },
  {
    key: "updatedAt",
    label: "Last updated",
    render: (date) => formatDate(date),
  },
];

function App() {
  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [isCampaignActive, setIsCampaignActive] = useState(false);
  const [campaignRows, setCampaignRows] = useState(initialCampaignRows);
  const [selectedCampaignKeys, setSelectedCampaignKeys] = useState([]);
  const [isTableLoading, setIsTableLoading] = useState(false);

  const handleCampaignRefresh = () => {
    setIsTableLoading(true);
    window.setTimeout(() => setIsTableLoading(false), 650);
  };

  const setSelectedCampaignsActive = (rows, isActive) => {
    const selectedIds = new Set(rows.map((row) => row.id));
    setCampaignRows((currentRows) =>
      currentRows.map((row) =>
        selectedIds.has(row.id) ? { ...row, active: isActive } : row,
      ),
    );
    setSelectedCampaignKeys([]);
  };

  const updateValue = (key) => (event) => {
    const target = event?.target;
    const value =
      target?.type === "checkbox" ? target.checked : (target?.value ?? event);
    setValues((current) => ({ ...current, [key]: value }));
    setSubmitted(false);
  };

  const updateDropdownValue = (key) => (option) => {
    setValues((current) => ({ ...current, [key]: option?.value ?? "" }));
    setSubmitted(false);
  };

  const updateDateValue = (key) => (value) => {
    setValues((current) => ({ ...current, [key]: value }));
    setSubmitted(false);
  };

  const emailError =
    values.email && !values.email.includes("@")
      ? "Enter an email address that includes @."
      : undefined;

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[var(--color-background)] px-4 py-8 text-[var(--color-text)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="space-y-2">
          <p className="font-poppins text-small font-semibold uppercase tracking-wide text-[var(--focus)]">
            Donation administration
          </p>
          <h1 className="font-poppins text-heading-1 font-semibold">
            Campaign management
          </h1>
          <p className="max-w-3xl font-poppins text-small text-[var(--color-text-secondary)]">
            Review campaign performance, search and sort records, and manage
            campaign availability from one reusable table.
          </p>
        </header>

        <section
          aria-label="Donation summary"
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          <SummaryCard
            color="#14532d"
            icon={<FiPause aria-hidden="true" />}
            title="On Holdsssss"
            number="₹273.98sss"
            description="1 Earningss"
          />
        </section>

        <DataTable
          columns={campaignColumns}
          data={campaignRows}
          rowKey="id"
          showSerialNumber
          pageSize={5}
          pageSizeOptions={[5, 10, 15]}
          selectedKeys={selectedCampaignKeys}
          onSelectionChange={setSelectedCampaignKeys}
          loading={isTableLoading}
          onRefresh={handleCampaignRefresh}
          onActivate={(rows) => setSelectedCampaignsActive(rows, true)}
          onDeactivate={(rows) => setSelectedCampaignsActive(rows, false)}
        />

        <form onSubmit={handleSubmit} className="space-y-8">
          <section className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
            <div>
              <h2 className="font-poppins text-lg font-semibold">
                Text and numeric inputs
              </h2>
              <p className="mt-1 font-poppins text-sm text-gray-500">
                Controlled and uncontrolled values, required and optional
                labels, sizes, prefix/suffix, icons, clear action, and character
                count.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Input
                id="donor-name"
                name="name"
                label="Donor name"
                value={values.name}
                onChange={updateValue("name")}
                required
                placeholder="Enter a name"
                size="sm"
                maxLength={40}
                helperText="Controlled text input with a required indicator."
              />

              <FormField
                id="donor-email"
                label="Email address"
                required
                helperText="This field is composed with FormField outside Input."
                error={emailError}
              >
                <Input
                  id="donor-email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={updateValue("email")}
                  placeholder="name@example.org"
                  leftIcon={<FiMail aria-hidden="true" />}
                  autoComplete="email"
                />
              </FormField>

              <Input
                label="Password"
                name="password"
                type="password"
                value={values.password}
                onChange={updateValue("password")}
                showPasswordToggle
                clearable
                autoComplete="new-password"
                helperText="Use the eye button to show or hide the password."
              />

              <Input
                label="Mobile number"
                name="mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={values.mobile}
                onChange={updateValue("mobile")}
                size="sm"
                rounded="sm"
                placeholder="Enter mobile number"
              />

              <Input
                label="Contribution amount"
                name="amount"
                type="price"
                value={values.amount}
                onChange={updateValue("amount")}
                prefix="₹"
                min={0}
                step="0.01"
                success
                helperText="Price alias maps to a native number input."
              />

              <Input
                label="Completion percentage"
                name="percentage"
                type="percentage"
                value={values.percentage}
                onChange={updateValue("percentage")}
                suffix="%"
                warning="Review this percentage"
                helperText="Warning state example."
                min={0}
                max={100}
              />

              <Input
                label="Donor age"
                name="age"
                type="number"
                value={values.age}
                onChange={updateValue("age")}
                min={18}
                max={100}
                step={1}
                placeholder="18"
                rounded="lg"
              />

              <Input
                label="Search donations"
                name="query"
                type="search"
                value={values.query}
                onChange={updateValue("query")}
                leftIcon={<FiSearch aria-hidden="true" />}
                clearable
                placeholder="Search by donor or campaign"
              />

              <Input
                label="Website"
                name="website"
                type="url"
                value={values.website}
                onChange={updateValue("website")}
                placeholder="https://example.org"
                suffix="HTTPS"
              />

              <Input
                label="Reference code"
                name="reference"
                defaultValue="REF-2026"
                variant="default"
                rounded="full"
                fullWidth={false}
                rightIcon={<FiMail aria-hidden="true" />}
              />

              <Input
                label="Read-only account ID"
                name="accountId"
                value="DONOR-1042"
                readOnly
                helperText="Read-only fields remain focusable and selectable."
              />
            </div>
          </section>

          <section className="space-y-5 rounded-xl border border-[var(--border)] bg-[var(--color-surface)] p-5 shadow-sm sm:p-7">
            <div>
              <h2 className="font-poppins text-heading-3 font-semibold">
                Solid buttons
              </h2>
              <p className="mt-1 font-poppins text-small text-[var(--color-text-secondary)]">
                Use an optional icon, omit it, or show a loading state.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm" icon={<FiRefreshCw aria-hidden="true" />}>
                Refresh
              </Button>
              <Button size="sm">Continue</Button>
              <Button size="sm" isLoading loadingText="Refreshing">
                Refresh
              </Button>
            </div>
          </section>

          <section className="space-y-5 rounded-xl border border-[var(--border)] bg-[var(--color-surface)] p-5 shadow-sm sm:p-7">
            <div>
              <h2 className="font-poppins text-heading-3 font-semibold">
                Transparent buttons
              </h2>
              <p className="mt-1 font-poppins text-small text-[var(--color-text-secondary)]">
                Reusable transparent buttons with optional leading icons.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <TransparentButton
                icon={<FiEye aria-hidden="true" />}
                onClick={() => setIsCampaignActive(true)}
              >
                Activate
              </TransparentButton>
              <TransparentButton
                icon={<FiEyeOff aria-hidden="true" />}
                onClick={() => setIsCampaignActive(false)}
              >
                Deactivate
              </TransparentButton>
              <TransparentButton
                size="sm"
                className="text-sm"
                onClick={() => setIsCampaignActive((active) => !active)}
              >
                Toggle status
              </TransparentButton>
            </div>

            <p
              role="status"
              className="font-poppins text-small text-[var(--color-text-secondary)]"
            >
              Campaign is {isCampaignActive ? "active" : "inactive"}.
            </p>
          </section>

          <section className="space-y-5 rounded-xl border border-[var(--border)] bg-[var(--color-surface)] p-5 shadow-sm sm:p-7">
            <div>
              <h2 className="font-poppins text-heading-3 font-semibold">
                Green action buttons
              </h2>
              <p className="mt-1 font-poppins text-small text-[var(--color-text-secondary)]">
                Use an optional icon on either side, omit the icon, or show a
                loading state.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <TransparentGreenButton icon={<FiEye aria-hidden="true" />}>
                Activate
              </TransparentGreenButton>
              <TransparentGreenButton
                icon={<FiEyeOff aria-hidden="true" />}
                iconPosition="right"
              >
                Deactivate
              </TransparentGreenButton>
              <TransparentGreenButton>Continue</TransparentGreenButton>
              <TransparentGreenButton icon={<FiTrash2 aria-hidden="true" />}>
                Delete
              </TransparentGreenButton>
              <TransparentGreenButton isLoading loadingText="Deleting">
                Delete
              </TransparentGreenButton>
            </div>
          </section>

          <section className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
            <div>
              <h2 className="font-poppins text-lg font-semibold">
                Date and time fields
              </h2>
              <p className="mt-1 font-poppins text-sm text-gray-500">
                Use a single date, a date range, or a date with a time using the
                same themed calendar modal.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              <DatePicker
                id="expected-delivery-date"
                name="deliveryDate"
                label="Expected delivery date"
                type="date"
                value={values.deliveryDate}
                onChange={updateDateValue("deliveryDate")}
                required
                helperText="Single date selection."
              />
              <DatePicker
                id="campaign-date-range"
                name="campaignRange"
                label="Campaign date range"
                type="date"
                selectionMode="range"
                value={values.campaignRange}
                onChange={updateDateValue("campaignRange")}
                isClearable
                helperText="Choose a start date, then an end date."
              />
              <DatePicker
                id="pickup-date-time"
                name="pickupAt"
                label="Pickup date and time"
                type="datetime-local"
                value={values.pickupAt}
                onChange={updateDateValue("pickupAt")}
                helperText="Choose a date and local time."
              />
            </div>
          </section>

          <section className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
            <div>
              <h2 className="font-poppins text-lg font-semibold">
                Select and searchable select
              </h2>
              <p className="mt-1 font-poppins text-sm text-gray-500">
                Both dropdown modes share the same option list styling, keyboard
                controls, and FormField accessibility descriptions.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Dropdown
                id="category"
                name="category"
                label="Category"
                value={values.category}
                onChange={updateDropdownValue("category")}
                options={categoryOptions}
                placeholder="Select Category"
                required
                helperText="Select mode with a scrollable option list."
              />
              <Dropdown
                id="brand"
                name="brand"
                label="Brand"
                type="search"
                value={values.brand}
                onChange={updateDropdownValue("brand")}
                options={brandOptions}
                placeholder="Search or select a brand"
                isClearable
                helperText="Search mode filters options as you type."
              />
            </div>
          </section>

          <section className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
            <div>
              <h2 className="font-poppins text-lg font-semibold">
                Choice controls
              </h2>
              <p className="mt-1 font-poppins text-sm text-gray-500">
                Checkbox, switch, radio, plus loading and disabled states.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Preferred pickup time"
                name="availability"
                type="radio"
                value={values.availability}
                onChange={updateValue("availability")}
                options={[
                  { label: "Weekdays", value: "weekdays" },
                  { label: "Weekends", value: "weekends" },
                  { label: "Flexible", value: "flexible" },
                ]}
                required
              />

              <Input
                label="Consent"
                name="consent"
                type="checkbox"
                value={values.consent}
                onChange={updateValue("consent")}
                required
                children="I agree to the donation terms"
              />

              <Input
                label="Campaign updates"
                name="updates"
                type="switch"
                value={values.updates}
                onChange={updateValue("updates")}
                children="Send me campaign updates"
              />

              <Input
                label="Disabled field"
                name="locked"
                value="Managed by the program team"
                disabled
                helperText="Disabled state is passed to the native control."
              />
            </div>
          </section>

          <section className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
            <div>
              <h2 className="font-poppins text-lg font-semibold">
                Long-form input
              </h2>
              <p className="mt-1 font-poppins text-sm text-gray-500">
                Textarea with controlled value and character count.
              </p>
            </div>

            <Input
              label="Additional notes"
              name="notes"
              type="textarea"
              value={values.notes}
              onChange={updateValue("notes")}
              rows={4}
              maxLength={180}
              helperText="The character count is linked to the control description."
            />
          </section>

          <section className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
            <div>
              <h2 className="font-poppins text-lg font-semibold">
                Centered loader
              </h2>
              <p className="mt-1 font-poppins text-sm text-gray-500">
                The loader centers itself in its parent and can show an
                accessible loading label.
              </p>
            </div>
            <div className="rounded-md border border-[var(--border)] bg-[var(--color-surface)]">
              <Loader label="Loading campaign data" showLabel />
            </div>
          </section>

          <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
            <div>
              <h2 className="font-poppins text-lg font-semibold">
                Standalone form helpers
              </h2>
              <p className="mt-1 font-poppins text-sm text-gray-500">
                FormLabel, FormHelperText, and FormError can also be used on
                their own.
              </p>
            </div>
            <FormLabel htmlFor="standalone-code" size="sm" optional>
              Campaign code
            </FormLabel>
            <Input
              id="standalone-code"
              name="standaloneCode"
              aria-describedby="standalone-code-help standalone-code-error"
              placeholder="WINTER-2026"
            />
            <FormHelperText id="standalone-code-help">
              This text can be associated with a control using aria-describedby.
            </FormHelperText>
            <FormError id="standalone-code-error">
              Example validation message.
            </FormError>
          </section>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="rounded-md bg-[var(--focus)] px-5 py-2.5 font-poppins text-sm font-semibold text-white hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
            >
              Submit demo form
            </button>
            {submitted && (
              <p
                role="status"
                className="font-poppins text-sm text-[var(--success)]"
              >
                Form submitted. Current values are shown below.
              </p>
            )}
          </div>
        </form>

        <section className="space-y-3 rounded-xl border border-gray-200 bg-gray-900 p-5 text-gray-100 shadow-sm">
          <h2 className="font-poppins text-sm font-semibold">
            Live controlled values
          </h2>
          <pre className="overflow-auto text-xs leading-5">
            {JSON.stringify(values, null, 2)}
          </pre>
        </section>
      </div>
    </main>
  );
}

export default App;
