import { useEffect, useState } from "react";
import {
  getAssets,
  createAsset,
} from "../api/assetApi";

export default function AssetList() {
  const [assets, setAssets] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    assetTag: "",
  });

  const fetchAssets = async () => {
    const res = await getAssets();
    setAssets(res.data);
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createAsset(formData);

    setFormData({
      name: "",
      assetTag: "",
    });

    fetchAssets();
  };

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Assets
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700"
      >

        <div className="grid md:grid-cols-2 gap-4">

          <input
            placeholder="Asset Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            className="p-3 rounded-xl bg-slate-900 border border-slate-700"
          />

          <input
            placeholder="Asset Tag"
            value={formData.assetTag}
            onChange={(e) =>
              setFormData({
                ...formData,
                assetTag: e.target.value,
              })
            }
            className="p-3 rounded-xl bg-slate-900 border border-slate-700"
          />

        </div>

        <button className="mt-4 px-6 py-3 bg-indigo-600 rounded-xl">
          Add Asset
        </button>

      </form>

      <div className="bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden">

        <table className="w-full">

          <thead>
            <tr className="bg-slate-900">
              <th className="p-4 text-left">
                Tag
              </th>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Status
              </th>
            </tr>
          </thead>

          <tbody>

            {assets.map((asset) => (
              <tr
                key={asset._id}
                className="border-t border-slate-700"
              >
                <td className="p-4">
                  {asset.assetTag}
                </td>

                <td className="p-4">
                  {asset.name}
                </td>

                <td className="p-4">

                  <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400">
                    {asset.status}
                  </span>

                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}