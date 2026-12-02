
"use client";

import { useEffect, useState, type FormEvent } from "react";

type Status = "Published" | "Draft";

type Campaign = {
  id: number;
  title: string;
  category: string;
  description: string;
  status: Status;
  date: string;
};

type Product = {
  id: number;
  name: string;
  brand: string;
  price: string;
  description: string;
  purchaseLink: string;
  status: Status;
};

type Brand = {
  id: number;
  name: string;
  category: string;
  description: string;
  website: string;
  instagram: string;
  status: Status;
};

type Settings = {
  websiteName: string;
  tagline: string;
  owner: string;
  email: string;
  instagram: string;
  website: string;
};

const initialCampaigns: Campaign[] = [
  {
    id: 1,
    title: "Discover Something Beautiful",
    category: "FEATURED CAMPAIGN",
    description: "Explore products, stories, and meaningful brand collaborations.",
    status: "Published",
    date: "01 Dec 2026",
  },
  {
    id: 2,
    title: "Stories Behind Every Brand",
    category: "BRAND COLLABORATION",
    description: "A space to discover brands and products worth sharing.",
    status: "Published",
    date: "01 Dec 2026",
  },
];

const initialSettings: Settings = {
  websiteName: "WOMEN IN TECHNOLOGY",
  tagline: "Empower. Collaborate. Grow.",
  owner: "Ahsaniyahsm",
  email: "hello@ahsaniyahsm.com",
  instagram: "",
  website: "",
};

const menus = [
  { name: "Dashboard", icon: "⌂" },
  { name: "Campaigns", icon: "✦" },
  { name: "Products", icon: "◇" },
  { name: "Brands", icon: "✧" },
  { name: "Analytics", icon: "↗" },
  { name: "Settings", icon: "⚙" },
];

const emptyCampaign = {
  title: "",
  category: "",
  description: "",
  status: "Draft" as Status,
};

const emptyProduct = {
  name: "",
  brand: "",
  price: "",
  description: "",
  purchaseLink: "",
  status: "Draft" as Status,
};

const emptyBrand = {
  name: "",
  category: "",
  description: "",
  website: "",
  instagram: "",
  status: "Draft" as Status,
};

function today() {
  return new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function saveToStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.error("Unable to save data.");
  }
}

export default function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [settings, setSettings] = useState<Settings>(initialSettings);

  const [loaded, setLoaded] = useState(false);

  const [showCampaignForm, setShowCampaignForm] = useState(false);
  const [editingCampaignId, setEditingCampaignId] = useState<number | null>(null);
  const [campaignForm, setCampaignForm] = useState(emptyCampaign);

  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [productForm, setProductForm] = useState(emptyProduct);

  const [showBrandForm, setShowBrandForm] = useState(false);
  const [editingBrandId, setEditingBrandId] = useState<number | null>(null);
  const [brandForm, setBrandForm] = useState(emptyBrand);

  const [settingsMessage, setSettingsMessage] = useState("");

  // LOAD ALL DATA
  useEffect(() => {
    try {
      const savedCampaigns = localStorage.getItem("wit-campaigns");
      const savedProducts = localStorage.getItem("wit-products");
      const savedBrands = localStorage.getItem("wit-brands");
      const savedSettings = localStorage.getItem("wit-settings");

      if (savedCampaigns) setCampaigns(JSON.parse(savedCampaigns));
      if (savedProducts) setProducts(JSON.parse(savedProducts));
      if (savedBrands) setBrands(JSON.parse(savedBrands));
      if (savedSettings) setSettings({
        ...initialSettings,
        ...JSON.parse(savedSettings),
      });
    } catch {
      console.error("Unable to load saved data.");
    }

    setLoaded(true);
  }, []);

  // SAVE ALL DATA
  useEffect(() => {
    if (!loaded) return;

    saveToStorage("wit-campaigns", campaigns);
    saveToStorage("wit-products", products);
    saveToStorage("wit-brands", brands);
    saveToStorage("wit-settings", settings);
  }, [campaigns, products, brands, settings, loaded]);

  // CAMPAIGN ACTIONS
  function editCampaign(item: Campaign) {
    setEditingCampaignId(item.id);
    setCampaignForm({
      title: item.title,
      category: item.category,
      description: item.description,
      status: item.status,
    });
    setShowCampaignForm(true);
  }

  function submitCampaign(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!campaignForm.title.trim() || !campaignForm.category.trim()) return;

    if (editingCampaignId !== null) {
      setCampaigns((old) =>
        old.map((item) =>
          item.id === editingCampaignId ? { ...item, ...campaignForm } : item
        )
      );
    } else {
      setCampaigns((old) => [
        ...old,
        { id: Date.now(), ...campaignForm, date: today() },
      ]);
    }

    setShowCampaignForm(false);
    setEditingCampaignId(null);
    setCampaignForm(emptyCampaign);
  }

  function removeCampaign(id: number) {
    if (!window.confirm("Delete this campaign?")) return;
    setCampaigns((old) => old.filter((item) => item.id !== id));
  }

  function toggleCampaign(id: number) {
    setCampaigns((old) =>
      old.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "Published" ? "Draft" : "Published" }
          : item
      )
    );
  }

  // PRODUCT ACTIONS
  function editProduct(item: Product) {
    setEditingProductId(item.id);
    setProductForm({
      name: item.name,
      brand: item.brand,
      price: item.price,
      description: item.description,
      purchaseLink: item.purchaseLink,
      status: item.status,
    });
    setShowProductForm(true);
  }

  function submitProduct(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!productForm.name.trim() || !productForm.brand.trim()) return;

    if (editingProductId !== null) {
      setProducts((old) =>
        old.map((item) =>
          item.id === editingProductId ? { ...item, ...productForm } : item
        )
      );
    } else {
      setProducts((old) => [
        ...old,
        { id: Date.now(), ...productForm },
      ]);
    }

    setShowProductForm(false);
    setEditingProductId(null);
    setProductForm(emptyProduct);
  }

  function removeProduct(id: number) {
    if (!window.confirm("Delete this product?")) return;
    setProducts((old) => old.filter((item) => item.id !== id));
  }

  function toggleProduct(id: number) {
    setProducts((old) =>
      old.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "Published" ? "Draft" : "Published" }
          : item
      )
    );
  }

  // BRAND ACTIONS
  function editBrand(item: Brand) {
    setEditingBrandId(item.id);
    setBrandForm({
      name: item.name,
      category: item.category,
      description: item.description,
      website: item.website,
      instagram: item.instagram,
      status: item.status,
    });
    setShowBrandForm(true);
  }

  function submitBrand(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!brandForm.name.trim()) return;

    if (editingBrandId !== null) {
      setBrands((old) =>
        old.map((item) =>
          item.id === editingBrandId ? { ...item, ...brandForm } : item
        )
      );
    } else {
      setBrands((old) => [
        ...old,
        { id: Date.now(), ...brandForm },
      ]);
    }

    setShowBrandForm(false);
    setEditingBrandId(null);
    setBrandForm(emptyBrand);
  }

  function removeBrand(id: number) {
    if (!window.confirm("Delete this brand?")) return;
    setBrands((old) => old.filter((item) => item.id !== id));
  }

  function toggleBrand(id: number) {
    setBrands((old) =>
      old.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "Published" ? "Draft" : "Published" }
          : item
      )
    );
  }

  // SETTINGS
  function submitSettings(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSettingsMessage("Settings saved successfully.");
    window.setTimeout(() => setSettingsMessage(""), 3000);
  }

  const publishedCampaigns = campaigns.filter(
    (item) => item.status === "Published"
  ).length;

  const publishedProducts = products.filter(
    (item) => item.status === "Published"
  ).length;

  const publishedBrands = brands.filter(
    (item) => item.status === "Published"
  ).length;

  const brandCount = new Set(
    products.map((item) => item.brand.trim().toLowerCase()).filter(Boolean)
  ).size;

  const fieldClass =
    "mt-2 w-full border border-[#C8AE83]/60 bg-[#EDEDE3] px-4 py-3 text-sm outline-none focus:border-[#35483D]";

  const labelClass = "block text-[10px] tracking-wider";

  const buttonClass =
    "bg-[#35483D] px-7 py-3 text-[9px] tracking-[0.2em] text-white transition hover:bg-[#526A59]";

  const cancelClass =
    "border border-[#C8AE83] px-7 py-3 text-[9px] tracking-[0.2em] transition hover:bg-[#DDE1D5]";

  function cancelForms() {
    setShowCampaignForm(false);
    setShowProductForm(false);
    setShowBrandForm(false);
    setEditingCampaignId(null);
    setEditingProductId(null);
    setEditingBrandId(null);
    setCampaignForm(emptyCampaign);
    setProductForm(emptyProduct);
    setBrandForm(emptyBrand);
  }

  return (
    <main className="min-h-screen bg-[#EDEDE3] text-[#35483D] md:flex">

      {/* SIDEBAR */}
      <aside className="flex w-full flex-col bg-[#35483D] px-6 py-8 text-[#EDEDE3] md:min-h-screen md:w-64 md:shrink-0">
        <div className="mb-10">
          <h1 className="font-serif text-3xl tracking-widest">WIT.</h1>
          <p className="mt-2 text-[9px] tracking-[0.3em] text-[#D8C6A6]">
            ADMINISTRATION
          </p>
        </div>

        <p className="mb-4 text-[9px] tracking-[0.3em] text-[#82917D]">
          MAIN MENU
        </p>

        <nav className="grid grid-cols-2 gap-2 md:flex md:flex-col">
          {menus.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                cancelForms();
                setActiveMenu(item.name);
              }}
              className={`flex items-center gap-4 px-4 py-3 text-left text-xs tracking-wider transition ${
                activeMenu === item.name
                  ? "border border-[#C8AE83]/50 bg-[#526A59] text-[#EDEDE3]"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="text-lg text-[#C8AE83]">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="mt-10 border-t border-white/15 pt-6 md:mt-auto">
          <p className="text-[9px] tracking-[0.25em] text-[#D8C6A6]">
            EMPOWER. COLLABORATE. GROW.
          </p>
          <p className="mt-3 text-[10px] text-white/40">
            © 2026 AHSANIYAHSM
          </p>
        </div>
      </aside>

      {/* MAIN */}
      <section className="min-w-0 flex-1 px-6 py-8 sm:px-10 lg:px-14">

        {/* HEADER */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C8AE83]/50 pb-7">
          <div>
            <p className="text-[9px] tracking-[0.35em] text-[#9A805B]">
              WOMEN IN TECHNOLOGY
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
              {activeMenu}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8AE83] bg-[#DDE1D5] font-serif">
              A
            </div>
            <div>
              <p className="text-xs font-medium">Administrator</p>
              <p className="mt-1 text-[9px] tracking-wider text-[#82917D]">
                WEBSITE OWNER
              </p>
            </div>
          </div>
        </header>

        {/* DASHBOARD */}
        {activeMenu === "Dashboard" && (
          <>
            <div className="py-9">
              <p className="text-[10px] tracking-[0.25em] text-[#9A805B]">
                YOUR CREATIVE SPACE
              </p>
              <h3 className="mt-3 font-serif text-2xl sm:text-3xl">
                Welcome back, {settings.owner}.
              </h3>
              <p className="mt-3 max-w-xl text-xs leading-7 text-[#657265]">
                Manage your campaigns, products, brand collaborations,
                and website activities from one place.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                {
                  label: "TOTAL CAMPAIGNS",
                  value: String(campaigns.length).padStart(2, "0"),
                  note: `${publishedCampaigns} published`,
                },
                {
                  label: "TOTAL PRODUCTS",
                  value: String(products.length).padStart(2, "0"),
                  note: `${publishedProducts} published`,
                },
                {
                  label: "BRAND PARTNERS",
                  value: String(brands.length).padStart(2, "0"),
                  note: `${publishedBrands} published`,
                },
                {
                  label: "TOTAL VISITORS",
                  value: "—",
                  note: "Analytics not connected",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border border-[#C8AE83]/50 bg-white/40 p-5 sm:p-6"
                >
                  <p className="text-[9px] tracking-[0.18em] text-[#82917D]">
                    {stat.label}
                  </p>
                  <p className="mt-5 font-serif text-4xl">{stat.value}</p>
                  <p className="mt-3 text-[10px] text-[#657265]">{stat.note}</p>
                </div>
              ))}
            </div>

            <section className="mt-12">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[9px] tracking-[0.3em] text-[#9A805B]">
                    CONTENT MANAGEMENT
                  </p>
                  <h3 className="mt-2 font-serif text-2xl">Recent Campaigns</h3>
                </div>
                <button
                  onClick={() => setActiveMenu("Campaigns")}
                  className={buttonClass}
                >
                  MANAGE CAMPAIGNS →
                </button>
              </div>

              <div className="overflow-x-auto border border-[#C8AE83]/50">
                <table className="w-full min-w-[600px] text-left">
                  <thead className="bg-[#DDE1D5]">
                    <tr className="text-[9px] tracking-wider text-[#657265]">
                      <th className="px-5 py-4 font-normal">NO.</th>
                      <th className="px-5 py-4 font-normal">CAMPAIGN</th>
                      <th className="px-5 py-4 font-normal">CATEGORY</th>
                      <th className="px-5 py-4 font-normal">STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaigns.map((item, index) => (
                      <tr key={item.id} className="border-t border-[#C8AE83]/30">
                        <td className="px-5 py-5 font-serif text-lg">
                          {String(index + 1).padStart(2, "0")}
                        </td>
                        <td className="px-5 py-5 text-xs">{item.title}</td>
                        <td className="px-5 py-5 text-[9px] tracking-wider text-[#82917D]">
                          {item.category}
                        </td>
                        <td className="px-5 py-5 text-xs">{item.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {/* CAMPAIGNS */}
        {activeMenu === "Campaigns" && (
          <section className="py-9">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.3em] text-[#9A805B]">
                  CONTENT MANAGEMENT
                </p>
                <h3 className="mt-3 font-serif text-3xl">Manage Campaigns</h3>
                <p className="mt-3 text-xs text-[#657265]">
                  Create and organize your brand campaigns.
                </p>
              </div>

              {!showCampaignForm && (
                <button
                  onClick={() => {
                    setEditingCampaignId(null);
                    setCampaignForm(emptyCampaign);
                    setShowCampaignForm(true);
                  }}
                  className={buttonClass}
                >
                  + ADD CAMPAIGN
                </button>
              )}
            </div>

            {showCampaignForm && (
              <form onSubmit={submitCampaign} className="mb-10 border border-[#C8AE83]/60 bg-white/50 p-6 sm:p-8">
                <p className="text-[9px] tracking-[0.3em] text-[#9A805B]">
                  CAMPAIGN INFORMATION
                </p>
                <h4 className="mt-3 font-serif text-2xl">
                  {editingCampaignId !== null ? "Edit Campaign" : "Create New Campaign"}
                </h4>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <label className={labelClass}>
                    CAMPAIGN TITLE *
                    <input required value={campaignForm.title} onChange={(e) => setCampaignForm({ ...campaignForm, title: e.target.value })} className={fieldClass} placeholder="Enter campaign title" />
                  </label>
                  <label className={labelClass}>
                    CATEGORY *
                    <input required value={campaignForm.category} onChange={(e) => setCampaignForm({ ...campaignForm, category: e.target.value })} className={fieldClass} placeholder="e.g. FEATURED CAMPAIGN" />
                  </label>
                  <label className={`${labelClass} sm:col-span-2`}>
                    DESCRIPTION
                    <textarea rows={4} value={campaignForm.description} onChange={(e) => setCampaignForm({ ...campaignForm, description: e.target.value })} className={fieldClass} />
                  </label>
                  <label className={labelClass}>
                    STATUS
                    <select value={campaignForm.status} onChange={(e) => setCampaignForm({ ...campaignForm, status: e.target.value as Status })} className={fieldClass}>
                      <option value="Draft">Draft</option>
                      <option value="Published">Published</option>
                    </select>
                  </label>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button className={buttonClass} type="submit">SAVE CAMPAIGN</button>
                  <button className={cancelClass} type="button" onClick={cancelForms}>CANCEL</button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto border border-[#C8AE83]/50">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#DDE1D5]">
                  <tr className="text-[9px] tracking-wider text-[#657265]">
                    <th className="px-5 py-4 font-normal">NO.</th>
                    <th className="px-5 py-4 font-normal">CAMPAIGN</th>
                    <th className="px-5 py-4 font-normal">CATEGORY</th>
                    <th className="px-5 py-4 font-normal">STATUS</th>
                    <th className="px-5 py-4 font-normal">DATE</th>
                    <th className="px-5 py-4 font-normal">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map((item, index) => (
                    <tr key={item.id} className="border-t border-[#C8AE83]/30">
                      <td className="px-5 py-5 font-serif text-lg">{String(index + 1).padStart(2, "0")}</td>
                      <td className="px-5 py-5 text-xs">{item.title}</td>
                      <td className="px-5 py-5 text-[9px] tracking-wider text-[#82917D]">{item.category}</td>
                      <td className="px-5 py-5 text-xs">{item.status}</td>
                      <td className="px-5 py-5 text-[10px] text-[#657265]">{item.date}</td>
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <button onClick={() => editCampaign(item)} className="text-[9px] underline">EDIT</button>
                          <button onClick={() => toggleCampaign(item.id)} className="text-[9px] text-[#9A805B] underline">{item.status === "Published" ? "DRAFT" : "PUBLISH"}</button>
                          <button onClick={() => removeCampaign(item.id)} className="text-[9px] text-red-700 underline">DELETE</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {campaigns.length === 0 && (
                    <tr><td colSpan={6} className="px-5 py-12 text-center text-xs text-[#82917D]">No campaigns yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-[10px] text-[#82917D]">{campaigns.length} campaign(s) in your collection.</p>
          </section>
        )}

        {/* PRODUCTS */}
        {activeMenu === "Products" && (
          <section className="py-9">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.3em] text-[#9A805B]">PRODUCT MANAGEMENT</p>
                <h3 className="mt-3 font-serif text-3xl">Manage Products</h3>
                <p className="mt-3 text-xs text-[#657265]">Organize products featured in your campaigns.</p>
              </div>
              {!showProductForm && (
                <button onClick={() => { setEditingProductId(null); setProductForm(emptyProduct); setShowProductForm(true); }} className={buttonClass}>+ ADD PRODUCT</button>
              )}
            </div>

            {showProductForm && (
              <form onSubmit={submitProduct} className="mb-10 border border-[#C8AE83]/60 bg-white/50 p-6 sm:p-8">
                <p className="text-[9px] tracking-[0.3em] text-[#9A805B]">PRODUCT INFORMATION</p>
                <h4 className="mt-3 font-serif text-2xl">{editingProductId !== null ? "Edit Product" : "Add New Product"}</h4>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <label className={labelClass}>PRODUCT NAME *
                    <input required value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} className={fieldClass} placeholder="Enter product name" />
                  </label>
                  <label className={labelClass}>BRAND NAME *
                    <input required value={productForm.brand} onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })} className={fieldClass} placeholder="Enter brand name" />
                  </label>
                  <label className={labelClass}>PRICE
                    <input value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} className={fieldClass} placeholder="e.g. Rp150.000" />
                  </label>
                  <label className={labelClass}>PURCHASE LINK
                    <input type="url" value={productForm.purchaseLink} onChange={(e) => setProductForm({ ...productForm, purchaseLink: e.target.value })} className={fieldClass} placeholder="https://..." />
                  </label>
                  <label className={`${labelClass} sm:col-span-2`}>DESCRIPTION
                    <textarea rows={4} value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} className={fieldClass} placeholder="Write product description..." />
                  </label>
                  <label className={labelClass}>STATUS
                    <select value={productForm.status} onChange={(e) => setProductForm({ ...productForm, status: e.target.value as Status })} className={fieldClass}>
                      <option value="Draft">Draft</option>
                      <option value="Published">Published</option>
                    </select>
                  </label>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button type="submit" className={buttonClass}>SAVE PRODUCT</button>
                  <button type="button" onClick={cancelForms} className={cancelClass}>CANCEL</button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto border border-[#C8AE83]/50">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#DDE1D5]">
                  <tr className="text-[9px] tracking-wider text-[#657265]">
                    <th className="px-5 py-4 font-normal">NO.</th>
                    <th className="px-5 py-4 font-normal">PRODUCT</th>
                    <th className="px-5 py-4 font-normal">BRAND</th>
                    <th className="px-5 py-4 font-normal">PRICE</th>
                    <th className="px-5 py-4 font-normal">STATUS</th>
                    <th className="px-5 py-4 font-normal">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((item, index) => (
                    <tr key={item.id} className="border-t border-[#C8AE83]/30">
                      <td className="px-5 py-5 font-serif text-lg">{String(index + 1).padStart(2, "0")}</td>
                      <td className="px-5 py-5 text-xs">{item.name}</td>
                      <td className="px-5 py-5 text-xs">{item.brand}</td>
                      <td className="px-5 py-5 text-xs">{item.price || "—"}</td>
                      <td className="px-5 py-5 text-xs">{item.status}</td>
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <button onClick={() => editProduct(item)} className="text-[9px] underline">EDIT</button>
                          <button onClick={() => toggleProduct(item.id)} className="text-[9px] text-[#9A805B] underline">{item.status === "Published" ? "DRAFT" : "PUBLISH"}</button>
                          <button onClick={() => removeProduct(item.id)} className="text-[9px] text-red-700 underline">DELETE</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr><td colSpan={6} className="px-5 py-16 text-center"><p className="font-serif text-2xl">No products yet</p><p className="mt-3 text-xs text-[#82917D]">Click ADD PRODUCT to add your first product.</p></td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-[10px] text-[#82917D]">{products.length} product(s) in your collection.</p>
          </section>
        )}

        {/* BRANDS */}
        {activeMenu === "Brands" && (
          <section className="py-9">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.3em] text-[#9A805B]">PARTNERSHIP MANAGEMENT</p>
                <h3 className="mt-3 font-serif text-3xl">Manage Brands</h3>
                <p className="mt-3 text-xs text-[#657265]">Manage brand profiles and collaboration information.</p>
              </div>
              {!showBrandForm && (
                <button onClick={() => { setEditingBrandId(null); setBrandForm(emptyBrand); setShowBrandForm(true); }} className={buttonClass}>+ ADD BRAND</button>
              )}
            </div>

            {showBrandForm && (
              <form onSubmit={submitBrand} className="mb-10 border border-[#C8AE83]/60 bg-white/50 p-6 sm:p-8">
                <p className="text-[9px] tracking-[0.3em] text-[#9A805B]">BRAND INFORMATION</p>
                <h4 className="mt-3 font-serif text-2xl">{editingBrandId !== null ? "Edit Brand" : "Add New Brand"}</h4>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <label className={labelClass}>BRAND NAME *
                    <input required value={brandForm.name} onChange={(e) => setBrandForm({ ...brandForm, name: e.target.value })} className={fieldClass} placeholder="Enter brand name" />
                  </label>
                  <label className={labelClass}>CATEGORY
                    <input value={brandForm.category} onChange={(e) => setBrandForm({ ...brandForm, category: e.target.value })} className={fieldClass} placeholder="e.g. Beauty, Technology" />
                  </label>
                  <label className={labelClass}>OFFICIAL WEBSITE
                    <input type="url" value={brandForm.website} onChange={(e) => setBrandForm({ ...brandForm, website: e.target.value })} className={fieldClass} placeholder="https://..." />
                  </label>
                  <label className={labelClass}>INSTAGRAM
                    <input value={brandForm.instagram} onChange={(e) => setBrandForm({ ...brandForm, instagram: e.target.value })} className={fieldClass} placeholder="@brandname or profile link" />
                  </label>
                  <label className={`${labelClass} sm:col-span-2`}>BRAND DESCRIPTION
                    <textarea rows={4} value={brandForm.description} onChange={(e) => setBrandForm({ ...brandForm, description: e.target.value })} className={fieldClass} placeholder="Write a short brand profile..." />
                  </label>
                  <label className={labelClass}>STATUS
                    <select value={brandForm.status} onChange={(e) => setBrandForm({ ...brandForm, status: e.target.value as Status })} className={fieldClass}>
                      <option value="Draft">Draft</option>
                      <option value="Published">Published</option>
                    </select>
                  </label>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button type="submit" className={buttonClass}>SAVE BRAND</button>
                  <button type="button" onClick={cancelForms} className={cancelClass}>CANCEL</button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto border border-[#C8AE83]/50">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#DDE1D5]">
                  <tr className="text-[9px] tracking-wider text-[#657265]">
                    <th className="px-5 py-4 font-normal">NO.</th>
                    <th className="px-5 py-4 font-normal">BRAND</th>
                    <th className="px-5 py-4 font-normal">CATEGORY</th>
                    <th className="px-5 py-4 font-normal">STATUS</th>
                    <th className="px-5 py-4 font-normal">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {brands.map((item, index) => (
                    <tr key={item.id} className="border-t border-[#C8AE83]/30">
                      <td className="px-5 py-5 font-serif text-lg">{String(index + 1).padStart(2, "0")}</td>
                      <td className="px-5 py-5 text-xs">{item.name}</td>
                      <td className="px-5 py-5 text-xs text-[#82917D]">{item.category || "—"}</td>
                      <td className="px-5 py-5 text-xs">{item.status}</td>
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <button onClick={() => editBrand(item)} className="text-[9px] underline">EDIT</button>
                          <button onClick={() => toggleBrand(item.id)} className="text-[9px] text-[#9A805B] underline">{item.status === "Published" ? "DRAFT" : "PUBLISH"}</button>
                          <button onClick={() => removeBrand(item.id)} className="text-[9px] text-red-700 underline">DELETE</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {brands.length === 0 && (
                    <tr><td colSpan={5} className="px-5 py-16 text-center"><p className="font-serif text-2xl">No brands yet</p><p className="mt-3 text-xs text-[#82917D]">Click ADD BRAND to add your first brand.</p></td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-[10px] text-[#82917D]">{brands.length} brand(s) in your collection.</p>
          </section>
        )}

        {/* ANALYTICS */}
        {activeMenu === "Analytics" && (
          <section className="py-9">
            <p className="text-[10px] tracking-[0.3em] text-[#9A805B]">WEBSITE PERFORMANCE</p>
            <h3 className="mt-3 font-serif text-3xl">Analytics Overview</h3>
            <p className="mt-3 max-w-xl text-xs leading-7 text-[#657265]">
              A summary of your current content. Visitor and traffic tracking will be available after analytics integration.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: "TOTAL CAMPAIGNS", value: campaigns.length, note: `${publishedCampaigns} published` },
                { label: "TOTAL PRODUCTS", value: products.length, note: `${publishedProducts} published` },
                { label: "TOTAL BRANDS", value: brands.length, note: `${publishedBrands} published` },
                { label: "DRAFT CAMPAIGNS", value: campaigns.length - publishedCampaigns, note: "Not publicly published" },
                { label: "DRAFT PRODUCTS", value: products.length - publishedProducts, note: "Not publicly published" },
                { label: "DRAFT BRANDS", value: brands.length - publishedBrands, note: "Not publicly published" },
              ].map((stat) => (
                <div key={stat.label} className="border border-[#C8AE83]/50 bg-white/40 p-6">
                  <p className="text-[9px] tracking-[0.18em] text-[#82917D]">{stat.label}</p>
                  <p className="mt-5 font-serif text-4xl">{stat.value}</p>
                  <p className="mt-3 text-[10px] text-[#657265]">{stat.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 border border-[#C8AE83]/50 bg-white/40 p-6 sm:p-8">
              <p className="text-[9px] tracking-[0.25em] text-[#9A805B]">TRAFFIC ANALYTICS</p>
              <h4 className="mt-3 font-serif text-2xl">Visitor Tracking</h4>
              <p className="mt-4 text-xs leading-7 text-[#657265]">
                Visitor numbers, page views, campaign visits, and product link clicks are not being collected yet.
                Connect an analytics service and add tracking to the public website before using these metrics.
              </p>
              <p className="mt-5 border-l-2 border-[#C8AE83] pl-4 text-xs text-[#82917D]">
                Visitor data: Not connected. No estimated or fabricated numbers are shown.
              </p>
            </div>
          </section>
        )}

        {/* SETTINGS */}
        {activeMenu === "Settings" && (
          <section className="py-9">
            <p className="text-[10px] tracking-[0.3em] text-[#9A805B]">WEBSITE CONFIGURATION</p>
            <h3 className="mt-3 font-serif text-3xl">Website Settings</h3>
            <p className="mt-3 text-xs text-[#657265]">
              Manage your website identity and contact information.
            </p>

            <form onSubmit={submitSettings} className="mt-8 border border-[#C8AE83]/60 bg-white/50 p-6 sm:p-8">
              <p className="text-[9px] tracking-[0.3em] text-[#9A805B]">GENERAL INFORMATION</p>
              <h4 className="mt-3 font-serif text-2xl">Website Identity</h4>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <label className={labelClass}>WEBSITE NAME
                  <input value={settings.websiteName} onChange={(e) => setSettings({ ...settings, websiteName: e.target.value })} className={fieldClass} />
                </label>
                <label className={labelClass}>TAGLINE
                  <input value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} className={fieldClass} />
                </label>
                <label className={labelClass}>WEBSITE OWNER
                  <input value={settings.owner} onChange={(e) => setSettings({ ...settings, owner: e.target.value })} className={fieldClass} />
                </label>
                <label className={labelClass}>CONTACT EMAIL
                  <input type="email" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} className={fieldClass} />
                </label>
                <label className={labelClass}>INSTAGRAM URL
                  <input value={settings.instagram} onChange={(e) => setSettings({ ...settings, instagram: e.target.value })} className={fieldClass} placeholder="https://instagram.com/..." />
                </label>
                <label className={labelClass}>WEBSITE URL
                  <input value={settings.website} onChange={(e) => setSettings({ ...settings, website: e.target.value })} className={fieldClass} placeholder="https://..." />
                </label>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button type="submit" className={buttonClass}>SAVE SETTINGS</button>
                {settingsMessage && (
                  <p className="text-xs text-[#526A59]">{settingsMessage}</p>
                )}
              </div>
            </form>

            <div className="mt-8 border border-[#C8AE83]/50 p-6">
              <p className="text-[9px] tracking-[0.25em] text-[#9A805B]">STORAGE INFORMATION</p>
              <h4 className="mt-3 font-serif text-xl">Local Browser Storage</h4>
              <p className="mt-3 text-xs leading-7 text-[#657265]">
                Your current dashboard data is saved in this browser. It is not yet stored in a shared online database.
                Clearing browser data or using another device may make these records unavailable.
              </p>
            </div>
          </section>
        )}

        {/* FOOTER */}
        <footer className="mt-16 border-t border-[#C8AE83]/50 py-7 text-center">
          <p className="text-[9px] tracking-[0.25em] text-[#82917D]">
            WOMEN IN TECHNOLOGY — BY AHSANIYAHSM
          </p>
          <p className="mt-3 text-[9px] text-[#9A805B]">
            EMPOWER. COLLABORATE. GROW.
          </p>
        </footer>
      </section>
    </main>
  );
}
