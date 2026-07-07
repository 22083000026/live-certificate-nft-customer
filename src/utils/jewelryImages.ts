/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import yellowGoldRing from "../assets/images/yellow_gold_ring_1783385100515.jpg";
import whiteGoldRing from "../assets/images/white_gold_ring_1783385114852.jpg";
import roseGoldRing from "../assets/images/rose_gold_ring_1783385128314.jpg";
import emasMudaCincin from "../assets/images/emas_muda_cincin_1783385789350.jpg";

import emasTuaKalung from "../assets/images/emas_tua_kalung_1783385802786.jpg";
import goldNecklace from "../assets/images/gold_necklace_1783385138381.jpg";
import whiteGoldKalung from "../assets/images/white_gold_kalung_1783385814496.jpg";
import roseGoldKalung from "../assets/images/rose_gold_kalung_1783385826041.jpg";

import emasTuaAnting from "../assets/images/emas_tua_anting_1783385837037.jpg";
import goldEarrings from "../assets/images/gold_earrings_1783385150047.jpg";
import whiteGoldAnting from "../assets/images/white_gold_anting_1783385846374.jpg";
import roseGoldAnting from "../assets/images/rose_gold_anting_1783385856161.jpg";

import emasTuaGelang from "../assets/images/emas_tua_gelang_1783385867965.jpg";
import goldBracelet from "../assets/images/gold_bracelet_1783385161046.jpg";
import whiteGoldGelang from "../assets/images/white_gold_gelang_1783385878468.jpg";
import roseGoldGelang from "../assets/images/rose_gold_gelang_1783385891262.jpg";

/**
 * Returns a high-quality local image of the jewelry item,
 * perfectly stylized with realistic lights, reflections, shadows, and correct color gradients.
 */
export const getJewelrySvg = (category: string, product: string): string => {
  const cat = String(category || "Emas Muda").toLowerCase();
  const prod = String(product || "Cincin").toLowerCase();

  // Determine metal base type
  const isWhiteGold = cat.includes("white") || cat.includes("platina") || cat.includes("silver") || cat.includes("putih");
  const isRoseGold = cat.includes("rose") || cat.includes("pink") || cat.includes("merah");
  const isEmasTua = cat.includes("tua") || cat.includes("24k") || cat.includes("murni") || cat.includes("heavy");

  if (prod.includes("cincin") || prod.includes("ring")) {
    if (isWhiteGold) {
      return whiteGoldRing;
    } else if (isRoseGold) {
      return roseGoldRing;
    } else if (isEmasTua) {
      return yellowGoldRing;
    } else {
      return emasMudaCincin;
    }
  } else if (prod.includes("anting") || prod.includes("earring") || prod.includes("giwang")) {
    if (isWhiteGold) {
      return whiteGoldAnting;
    } else if (isRoseGold) {
      return roseGoldAnting;
    } else if (isEmasTua) {
      return emasTuaAnting;
    } else {
      return goldEarrings;
    }
  } else if (prod.includes("kalung") || prod.includes("necklace") || prod.includes("liontin")) {
    if (isWhiteGold) {
      return whiteGoldKalung;
    } else if (isRoseGold) {
      return roseGoldKalung;
    } else if (isEmasTua) {
      return emasTuaKalung;
    } else {
      return goldNecklace;
    }
  } else if (prod.includes("gelang") || prod.includes("bracelet") || prod.includes("bangle")) {
    if (isWhiteGold) {
      return whiteGoldGelang;
    } else if (isRoseGold) {
      return roseGoldGelang;
    } else if (isEmasTua) {
      return emasTuaGelang;
    } else {
      return goldBracelet;
    }
  }

  // Fallback for general gold items
  return yellowGoldRing;
};

/**
 * Robustly maps image/IPFS URLs or titles directly to gorgeous,
 * responsive SVG vectors so empty/broken placeholder files are never rendered.
 */
export const getCleanJewelryImage = (ipfsUrl: string | null, titleStr: string): string => {
  const t = String(titleStr || "").toLowerCase();
  
  // Categorize standard metals
  let category = "Emas Muda";
  if (t.includes("tua") || t.includes("murni") || t.includes("24k") || t.includes("heavy")) {
    category = "Emas Tua";
  } else if (t.includes("white") || t.includes("platina") || t.includes("silver") || t.includes("putih")) {
    category = "White Gold";
  } else if (t.includes("rose") || t.includes("pink") || t.includes("merah")) {
    category = "Rose Gold";
  }

  // Categorize standard jewelry products
  let product = "Cincin";
  if (t.includes("anting") || t.includes("earring") || t.includes("giwang")) {
    product = "Anting";
  } else if (t.includes("kalung") || t.includes("necklace") || t.includes("liontin")) {
    product = "Kalung";
  } else if (t.includes("gelang") || t.includes("bracelet") || t.includes("bangle")) {
    product = "Gelang";
  }

  // Return vector-drawn premium jewel graphics
  return getJewelrySvg(category, product);
};
