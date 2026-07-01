globalThis.process ??= {}; globalThis.process.env ??= {};
import { j as jsxRuntimeExports } from './BaseLayout_Cd1bBVeq.mjs';
import { a as reactExports } from './_@astro-renderers_hVdPMFhM.mjs';
import { a as PortableText, p as portableRichText } from './portableText_Cjcxf2i9.mjs';
import { P as ProductVariantForm } from './ProductVariantForm_xMq9vAG3.mjs';
import { n as getDefaultExportFromCjs } from './astro/server_DepGXC55.mjs';

function Grid({
  items,
  products = []
}) {
  if (!items?.length) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 800:grid-cols-2 gap-0", children: items.map((item) => {
    if (item?._type === "productReference") {
      const product = item.productWithVariant?.product;
      const matched = products.find(
        (p) => p.id === product?.store?.gid
      );
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        GridProductItem,
        {
          product,
          shopifyProduct: matched,
          backgroundColor: item.productWithVariant?.backgroundColor || ""
        },
        item._key
      );
    }
    if (item?._type === "gridItem") {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "grid-item text-white p-2 py-0 px-4",
          style: { backgroundColor: "black" },
          children: [
            item.body && /* @__PURE__ */ jsxRuntimeExports.jsx(PortableText, { value: item.body, components: portableRichText }),
            item.cta?.showCta && item.cta?.text && item.cta?.url && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: item.cta.url,
                className: "inline-block px-8 py-2 uppercase rounded-[40px] bg-brand-orange text-black h-[56px] md:hover:bg-brand-orange/80",
                children: item.cta.text
              }
            ) })
          ]
        },
        item._key
      );
    }
    if (item?._type === "specialGridItem") {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-full h-full grid-item flex items-center justify-center p-2 py-0 px-4",
          style: { backgroundColor: item.backgroundColor || "black" },
          children: item.cta?.text && /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "uppercase text-white", children: item.cta.text })
        },
        item._key
      );
    }
    return null;
  }) });
}
function GridProductItem({
  product,
  backgroundColor,
  shopifyProduct
}) {
  if (!product) return null;
  const slug = product.store?.slug?.current || product.handle;
  const href = slug ? `/products/${slug}` : "#";
  const previewImage = product.store?.previewImageUrl;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative group grid-item w-full",
      style: { backgroundColor },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "grid-item relative block", href, children: previewImage && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            alt: product.store?.title || product.title || "",
            src: previewImage,
            loading: "eager",
            className: "w-full aspect-square object-cover"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 opacity-0 800:group-hover:opacity-100 transition-opacity duration-300 p-2 text-center w-full left-0 right-0 z-10", children: shopifyProduct && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProductVariantForm,
          {
            productOptions: shopifyProduct.options,
            selectedVariant: shopifyProduct.selectedOrFirstAvailableVariant,
            category: product.category?.slug?.current
          }
        ) })
      ]
    }
  );
}

const Plus = () => /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "31", height: "31", viewBox: "0 0 31 31", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.84375 15.5H26.1562", stroke: "black", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15.5 4.84375V26.1562", stroke: "black", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" })
] });
function Faqs({
  questions = [],
  subtitle,
  description
}) {
  const [openItems, setOpenItems] = reactExports.useState({});
  const toggle = (key) => setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray min-h-[800px] flex flex-col", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 800:grid-cols-3 h-full gap-4 flex-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "FAQ" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-[200px]", children: questions.map((question) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-black", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => toggle(question._key),
            className: "w-full inline-flex cursor-pointer text-left items-center justify-between py-4 md:py-[26px] px-0 focus:outline-none",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-30 block font-sans", children: question.question }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `transform duration-300 ${openItems[question._key] ? "rotate-[45deg]" : ""}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, {})
                }
              )
            ]
          }
        ),
        openItems[question._key] && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PortableText, { value: question.answer, components: portableRichText }) })
      ] }, question._key)) }),
      description && /* @__PURE__ */ jsxRuntimeExports.jsx(PortableText, { value: description, components: portableRichText })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-1 hidden 800:block grid-bg" })
  ] }) });
}

function InformationHero({
  subtitle,
  header,
  content
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-brand-green min-h-[calc(100vh-40px)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 800:grid-cols-3 min-h-[calc(100vh)] md:gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-1 grid-bg", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video w-full bg-brand-green mt-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center justify-center h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-normal text-14 uppercase", children: subtitle }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-[80vw] mt-2 p-4" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 800:grid-cols-2 flex flex-col justify-between grid-bg", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-20 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-sans !mt-0 font-normal text-56 leading-none md:max-w-[80%]", children: header }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 800:grid-cols-2 mb-[40px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-1 col-start-2 bg-brand-green p-4 pb-[50px]", children: content && /* @__PURE__ */ jsxRuntimeExports.jsx(PortableText, { value: content, components: portableRichText }) }) })
    ] })
  ] }) });
}

var imageUrl_umd$1 = {exports: {}};

var imageUrl_umd = imageUrl_umd$1.exports;

var hasRequiredImageUrl_umd;

function requireImageUrl_umd () {
	if (hasRequiredImageUrl_umd) return imageUrl_umd$1.exports;
	hasRequiredImageUrl_umd = 1;
	(function (module, exports$1) {
		(function (global, factory) {
		  module.exports = factory() ;
		})(imageUrl_umd, (function () {
		  function _extends() {
		    _extends = Object.assign || function (target) {
		      for (var i = 1; i < arguments.length; i++) {
		        var source = arguments[i];
		        for (var key in source) {
		          if (Object.prototype.hasOwnProperty.call(source, key)) {
		            target[key] = source[key];
		          }
		        }
		      }
		      return target;
		    };
		    return _extends.apply(this, arguments);
		  }
		  function _unsupportedIterableToArray(o, minLen) {
		    if (!o) return;
		    if (typeof o === "string") return _arrayLikeToArray(o, minLen);
		    var n = Object.prototype.toString.call(o).slice(8, -1);
		    if (n === "Object" && o.constructor) n = o.constructor.name;
		    if (n === "Map" || n === "Set") return Array.from(o);
		    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
		  }
		  function _arrayLikeToArray(arr, len) {
		    if (len == null || len > arr.length) len = arr.length;
		    for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
		    return arr2;
		  }
		  function _createForOfIteratorHelperLoose(o, allowArrayLike) {
		    var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"];
		    if (it) return (it = it.call(o)).next.bind(it);
		    if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike) {
		      if (it) o = it;
		      var i = 0;
		      return function () {
		        if (i >= o.length) return {
		          done: true
		        };
		        return {
		          done: false,
		          value: o[i++]
		        };
		      };
		    }
		    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
		  }

		  var example = 'image-Tb9Ew8CXIwaY6R1kjMvI0uRR-2000x3000-jpg';
		  function parseAssetId(ref) {
		    var _ref$split = ref.split('-'),
		      id = _ref$split[1],
		      dimensionString = _ref$split[2],
		      format = _ref$split[3];
		    if (!id || !dimensionString || !format) {
		      throw new Error("Malformed asset _ref '" + ref + "'. Expected an id like \"" + example + "\".");
		    }
		    var _dimensionString$spli = dimensionString.split('x'),
		      imgWidthStr = _dimensionString$spli[0],
		      imgHeightStr = _dimensionString$spli[1];
		    var width = +imgWidthStr;
		    var height = +imgHeightStr;
		    var isValidAssetId = isFinite(width) && isFinite(height);
		    if (!isValidAssetId) {
		      throw new Error("Malformed asset _ref '" + ref + "'. Expected an id like \"" + example + "\".");
		    }
		    return {
		      id: id,
		      width: width,
		      height: height,
		      format: format
		    };
		  }

		  var isRef = function isRef(src) {
		    var source = src;
		    return source ? typeof source._ref === 'string' : false;
		  };
		  var isAsset = function isAsset(src) {
		    var source = src;
		    return source ? typeof source._id === 'string' : false;
		  };
		  var isAssetStub = function isAssetStub(src) {
		    var source = src;
		    return source && source.asset ? typeof source.asset.url === 'string' : false;
		  };
		  // Convert an asset-id, asset or image to an image record suitable for processing
		  // eslint-disable-next-line complexity
		  function parseSource(source) {
		    if (!source) {
		      return null;
		    }
		    var image;
		    if (typeof source === 'string' && isUrl(source)) {
		      // Someone passed an existing image url?
		      image = {
		        asset: {
		          _ref: urlToId(source)
		        }
		      };
		    } else if (typeof source === 'string') {
		      // Just an asset id
		      image = {
		        asset: {
		          _ref: source
		        }
		      };
		    } else if (isRef(source)) {
		      // We just got passed an asset directly
		      image = {
		        asset: source
		      };
		    } else if (isAsset(source)) {
		      // If we were passed an image asset document
		      image = {
		        asset: {
		          _ref: source._id || ''
		        }
		      };
		    } else if (isAssetStub(source)) {
		      // If we were passed a partial asset (`url`, but no `_id`)
		      image = {
		        asset: {
		          _ref: urlToId(source.asset.url)
		        }
		      };
		    } else if (typeof source.asset === 'object') {
		      // Probably an actual image with materialized asset
		      image = _extends({}, source);
		    } else {
		      // We got something that does not look like an image, or it is an image
		      // that currently isn't sporting an asset.
		      return null;
		    }
		    var img = source;
		    if (img.crop) {
		      image.crop = img.crop;
		    }
		    if (img.hotspot) {
		      image.hotspot = img.hotspot;
		    }
		    return applyDefaults(image);
		  }
		  function isUrl(url) {
		    return /^https?:\/\//.test("" + url);
		  }
		  function urlToId(url) {
		    var parts = url.split('/').slice(-1);
		    return ("image-" + parts[0]).replace(/\.([a-z]+)$/, '-$1');
		  }
		  // Mock crop and hotspot if image lacks it
		  function applyDefaults(image) {
		    if (image.crop && image.hotspot) {
		      return image;
		    }
		    // We need to pad in default values for crop or hotspot
		    var result = _extends({}, image);
		    if (!result.crop) {
		      result.crop = {
		        left: 0,
		        top: 0,
		        bottom: 0,
		        right: 0
		      };
		    }
		    if (!result.hotspot) {
		      result.hotspot = {
		        x: 0.5,
		        y: 0.5,
		        height: 1.0,
		        width: 1.0
		      };
		    }
		    return result;
		  }

		  var SPEC_NAME_TO_URL_NAME_MAPPINGS = [['width', 'w'], ['height', 'h'], ['format', 'fm'], ['download', 'dl'], ['blur', 'blur'], ['sharpen', 'sharp'], ['invert', 'invert'], ['orientation', 'or'], ['minHeight', 'min-h'], ['maxHeight', 'max-h'], ['minWidth', 'min-w'], ['maxWidth', 'max-w'], ['quality', 'q'], ['fit', 'fit'], ['crop', 'crop'], ['saturation', 'sat'], ['auto', 'auto'], ['dpr', 'dpr'], ['pad', 'pad'], ['frame', 'frame']];
		  function urlForImage(options) {
		    var spec = _extends({}, options || {});
		    var source = spec.source;
		    delete spec.source;
		    var image = parseSource(source);
		    if (!image) {
		      throw new Error("Unable to resolve image URL from source (" + JSON.stringify(source) + ")");
		    }
		    var id = image.asset._ref || image.asset._id || '';
		    var asset = parseAssetId(id);
		    // Compute crop rect in terms of pixel coordinates in the raw source image
		    var cropLeft = Math.round(image.crop.left * asset.width);
		    var cropTop = Math.round(image.crop.top * asset.height);
		    var crop = {
		      left: cropLeft,
		      top: cropTop,
		      width: Math.round(asset.width - image.crop.right * asset.width - cropLeft),
		      height: Math.round(asset.height - image.crop.bottom * asset.height - cropTop)
		    };
		    // Compute hot spot rect in terms of pixel coordinates
		    var hotSpotVerticalRadius = image.hotspot.height * asset.height / 2;
		    var hotSpotHorizontalRadius = image.hotspot.width * asset.width / 2;
		    var hotSpotCenterX = image.hotspot.x * asset.width;
		    var hotSpotCenterY = image.hotspot.y * asset.height;
		    var hotspot = {
		      left: hotSpotCenterX - hotSpotHorizontalRadius,
		      top: hotSpotCenterY - hotSpotVerticalRadius,
		      right: hotSpotCenterX + hotSpotHorizontalRadius,
		      bottom: hotSpotCenterY + hotSpotVerticalRadius
		    };
		    // If irrelevant, or if we are requested to: don't perform crop/fit based on
		    // the crop/hotspot.
		    if (!(spec.rect || spec.focalPoint || spec.ignoreImageParams || spec.crop)) {
		      spec = _extends({}, spec, fit({
		        crop: crop,
		        hotspot: hotspot
		      }, spec));
		    }
		    return specToImageUrl(_extends({}, spec, {
		      asset: asset
		    }));
		  }
		  // eslint-disable-next-line complexity
		  function specToImageUrl(spec) {
		    var cdnUrl = (spec.baseUrl || 'https://cdn.sanity.io').replace(/\/+$/, '');
		    var vanityStub = spec.vanityName ? "/" + spec.vanityName : '';
		    var filename = spec.asset.id + "-" + spec.asset.width + "x" + spec.asset.height + "." + spec.asset.format + vanityStub;
		    var baseUrl = cdnUrl + "/images/" + spec.projectId + "/" + spec.dataset + "/" + filename;
		    var params = [];
		    if (spec.rect) {
		      // Only bother url with a crop if it actually crops anything
		      var _spec$rect = spec.rect,
		        left = _spec$rect.left,
		        top = _spec$rect.top,
		        width = _spec$rect.width,
		        height = _spec$rect.height;
		      var isEffectiveCrop = left !== 0 || top !== 0 || height !== spec.asset.height || width !== spec.asset.width;
		      if (isEffectiveCrop) {
		        params.push("rect=" + left + "," + top + "," + width + "," + height);
		      }
		    }
		    if (spec.bg) {
		      params.push("bg=" + spec.bg);
		    }
		    if (spec.focalPoint) {
		      params.push("fp-x=" + spec.focalPoint.x);
		      params.push("fp-y=" + spec.focalPoint.y);
		    }
		    var flip = [spec.flipHorizontal && 'h', spec.flipVertical && 'v'].filter(Boolean).join('');
		    if (flip) {
		      params.push("flip=" + flip);
		    }
		    // Map from spec name to url param name, and allow using the actual param name as an alternative
		    SPEC_NAME_TO_URL_NAME_MAPPINGS.forEach(function (mapping) {
		      var specName = mapping[0],
		        param = mapping[1];
		      if (typeof spec[specName] !== 'undefined') {
		        params.push(param + "=" + encodeURIComponent(spec[specName]));
		      } else if (typeof spec[param] !== 'undefined') {
		        params.push(param + "=" + encodeURIComponent(spec[param]));
		      }
		    });
		    if (params.length === 0) {
		      return baseUrl;
		    }
		    return baseUrl + "?" + params.join('&');
		  }
		  function fit(source, spec) {
		    var cropRect;
		    var imgWidth = spec.width;
		    var imgHeight = spec.height;
		    // If we are not constraining the aspect ratio, we'll just use the whole crop
		    if (!(imgWidth && imgHeight)) {
		      return {
		        width: imgWidth,
		        height: imgHeight,
		        rect: source.crop
		      };
		    }
		    var crop = source.crop;
		    var hotspot = source.hotspot;
		    // If we are here, that means aspect ratio is locked and fitting will be a bit harder
		    var desiredAspectRatio = imgWidth / imgHeight;
		    var cropAspectRatio = crop.width / crop.height;
		    if (cropAspectRatio > desiredAspectRatio) {
		      // The crop is wider than the desired aspect ratio. That means we are cutting from the sides
		      var height = Math.round(crop.height);
		      var width = Math.round(height * desiredAspectRatio);
		      var top = Math.max(0, Math.round(crop.top));
		      // Center output horizontally over hotspot
		      var hotspotXCenter = Math.round((hotspot.right - hotspot.left) / 2 + hotspot.left);
		      var left = Math.max(0, Math.round(hotspotXCenter - width / 2));
		      // Keep output within crop
		      if (left < crop.left) {
		        left = crop.left;
		      } else if (left + width > crop.left + crop.width) {
		        left = crop.left + crop.width - width;
		      }
		      cropRect = {
		        left: left,
		        top: top,
		        width: width,
		        height: height
		      };
		    } else {
		      // The crop is taller than the desired ratio, we are cutting from top and bottom
		      var _width = crop.width;
		      var _height = Math.round(_width / desiredAspectRatio);
		      var _left = Math.max(0, Math.round(crop.left));
		      // Center output vertically over hotspot
		      var hotspotYCenter = Math.round((hotspot.bottom - hotspot.top) / 2 + hotspot.top);
		      var _top = Math.max(0, Math.round(hotspotYCenter - _height / 2));
		      // Keep output rect within crop
		      if (_top < crop.top) {
		        _top = crop.top;
		      } else if (_top + _height > crop.top + crop.height) {
		        _top = crop.top + crop.height - _height;
		      }
		      cropRect = {
		        left: _left,
		        top: _top,
		        width: _width,
		        height: _height
		      };
		    }
		    return {
		      width: imgWidth,
		      height: imgHeight,
		      rect: cropRect
		    };
		  }

		  var validFits = ['clip', 'crop', 'fill', 'fillmax', 'max', 'scale', 'min'];
		  var validCrops = ['top', 'bottom', 'left', 'right', 'center', 'focalpoint', 'entropy'];
		  var validAutoModes = ['format'];
		  function isSanityModernClientLike(client) {
		    return client && 'config' in client ? typeof client.config === 'function' : false;
		  }
		  function isSanityClientLike(client) {
		    return client && 'clientConfig' in client ? typeof client.clientConfig === 'object' : false;
		  }
		  function rewriteSpecName(key) {
		    var specs = SPEC_NAME_TO_URL_NAME_MAPPINGS;
		    for (var _iterator = _createForOfIteratorHelperLoose(specs), _step; !(_step = _iterator()).done;) {
		      var entry = _step.value;
		      var specName = entry[0],
		        param = entry[1];
		      if (key === specName || key === param) {
		        return specName;
		      }
		    }
		    return key;
		  }
		  function urlBuilder(options) {
		    // Did we get a modernish client?
		    if (isSanityModernClientLike(options)) {
		      // Inherit config from client
		      var _options$config = options.config(),
		        apiUrl = _options$config.apiHost,
		        projectId = _options$config.projectId,
		        dataset = _options$config.dataset;
		      var apiHost = apiUrl || 'https://api.sanity.io';
		      return new ImageUrlBuilder(null, {
		        baseUrl: apiHost.replace(/^https:\/\/api\./, 'https://cdn.'),
		        projectId: projectId,
		        dataset: dataset
		      });
		    }
		    // Did we get a SanityClient?
		    if (isSanityClientLike(options)) {
		      // Inherit config from client
		      var _options$clientConfig = options.clientConfig,
		        _apiUrl = _options$clientConfig.apiHost,
		        _projectId = _options$clientConfig.projectId,
		        _dataset = _options$clientConfig.dataset;
		      var _apiHost = _apiUrl || 'https://api.sanity.io';
		      return new ImageUrlBuilder(null, {
		        baseUrl: _apiHost.replace(/^https:\/\/api\./, 'https://cdn.'),
		        projectId: _projectId,
		        dataset: _dataset
		      });
		    }
		    // Or just accept the options as given
		    return new ImageUrlBuilder(null, options || {});
		  }
		  var ImageUrlBuilder = /*#__PURE__*/function () {
		    function ImageUrlBuilder(parent, options) {
		      this.options = void 0;
		      this.options = parent ? _extends({}, parent.options || {}, options || {}) // Merge parent options
		      : _extends({}, options || {}); // Copy options
		    }
		    var _proto = ImageUrlBuilder.prototype;
		    _proto.withOptions = function withOptions(options) {
		      var baseUrl = options.baseUrl || this.options.baseUrl;
		      var newOptions = {
		        baseUrl: baseUrl
		      };
		      for (var key in options) {
		        if (options.hasOwnProperty(key)) {
		          var specKey = rewriteSpecName(key);
		          newOptions[specKey] = options[key];
		        }
		      }
		      return new ImageUrlBuilder(this, _extends({
		        baseUrl: baseUrl
		      }, newOptions));
		    }
		    // The image to be represented. Accepts a Sanity 'image'-document, 'asset'-document or
		    // _id of asset. To get the benefit of automatic hot-spot/crop integration with the content
		    // studio, the 'image'-document must be provided.
		    ;
		    _proto.image = function image(source) {
		      return this.withOptions({
		        source: source
		      });
		    }
		    // Specify the dataset
		    ;
		    _proto.dataset = function dataset(_dataset2) {
		      return this.withOptions({
		        dataset: _dataset2
		      });
		    }
		    // Specify the projectId
		    ;
		    _proto.projectId = function projectId(_projectId2) {
		      return this.withOptions({
		        projectId: _projectId2
		      });
		    }
		    // Specify background color
		    ;
		    _proto.bg = function bg(_bg) {
		      return this.withOptions({
		        bg: _bg
		      });
		    }
		    // Set DPR scaling factor
		    ;
		    _proto.dpr = function dpr(_dpr) {
		      // A DPR of 1 is the default - so only include it if we have a different value
		      return this.withOptions(_dpr && _dpr !== 1 ? {
		        dpr: _dpr
		      } : {});
		    }
		    // Specify the width of the image in pixels
		    ;
		    _proto.width = function width(_width) {
		      return this.withOptions({
		        width: _width
		      });
		    }
		    // Specify the height of the image in pixels
		    ;
		    _proto.height = function height(_height) {
		      return this.withOptions({
		        height: _height
		      });
		    }
		    // Specify focal point in fraction of image dimensions. Each component 0.0-1.0
		    ;
		    _proto.focalPoint = function focalPoint(x, y) {
		      return this.withOptions({
		        focalPoint: {
		          x: x,
		          y: y
		        }
		      });
		    };
		    _proto.maxWidth = function maxWidth(_maxWidth) {
		      return this.withOptions({
		        maxWidth: _maxWidth
		      });
		    };
		    _proto.minWidth = function minWidth(_minWidth) {
		      return this.withOptions({
		        minWidth: _minWidth
		      });
		    };
		    _proto.maxHeight = function maxHeight(_maxHeight) {
		      return this.withOptions({
		        maxHeight: _maxHeight
		      });
		    };
		    _proto.minHeight = function minHeight(_minHeight) {
		      return this.withOptions({
		        minHeight: _minHeight
		      });
		    }
		    // Specify width and height in pixels
		    ;
		    _proto.size = function size(width, height) {
		      return this.withOptions({
		        width: width,
		        height: height
		      });
		    }
		    // Specify blur between 0 and 100
		    ;
		    _proto.blur = function blur(_blur) {
		      return this.withOptions({
		        blur: _blur
		      });
		    };
		    _proto.sharpen = function sharpen(_sharpen) {
		      return this.withOptions({
		        sharpen: _sharpen
		      });
		    }
		    // Specify the desired rectangle of the image
		    ;
		    _proto.rect = function rect(left, top, width, height) {
		      return this.withOptions({
		        rect: {
		          left: left,
		          top: top,
		          width: width,
		          height: height
		        }
		      });
		    }
		    // Specify the image format of the image. 'jpg', 'pjpg', 'png', 'webp'
		    ;
		    _proto.format = function format(_format) {
		      return this.withOptions({
		        format: _format
		      });
		    };
		    _proto.invert = function invert(_invert) {
		      return this.withOptions({
		        invert: _invert
		      });
		    }
		    // Rotation in degrees 0, 90, 180, 270
		    ;
		    _proto.orientation = function orientation(_orientation) {
		      return this.withOptions({
		        orientation: _orientation
		      });
		    }
		    // Compression quality 0-100
		    ;
		    _proto.quality = function quality(_quality) {
		      return this.withOptions({
		        quality: _quality
		      });
		    }
		    // Make it a download link. Parameter is default filename.
		    ;
		    _proto.forceDownload = function forceDownload(download) {
		      return this.withOptions({
		        download: download
		      });
		    }
		    // Flip image horizontally
		    ;
		    _proto.flipHorizontal = function flipHorizontal() {
		      return this.withOptions({
		        flipHorizontal: true
		      });
		    }
		    // Flip image vertically
		    ;
		    _proto.flipVertical = function flipVertical() {
		      return this.withOptions({
		        flipVertical: true
		      });
		    }
		    // Ignore crop/hotspot from image record, even when present
		    ;
		    _proto.ignoreImageParams = function ignoreImageParams() {
		      return this.withOptions({
		        ignoreImageParams: true
		      });
		    };
		    _proto.fit = function fit(value) {
		      if (validFits.indexOf(value) === -1) {
		        throw new Error("Invalid fit mode \"" + value + "\"");
		      }
		      return this.withOptions({
		        fit: value
		      });
		    };
		    _proto.crop = function crop(value) {
		      if (validCrops.indexOf(value) === -1) {
		        throw new Error("Invalid crop mode \"" + value + "\"");
		      }
		      return this.withOptions({
		        crop: value
		      });
		    }
		    // Saturation
		    ;
		    _proto.saturation = function saturation(_saturation) {
		      return this.withOptions({
		        saturation: _saturation
		      });
		    };
		    _proto.auto = function auto(value) {
		      if (validAutoModes.indexOf(value) === -1) {
		        throw new Error("Invalid auto mode \"" + value + "\"");
		      }
		      return this.withOptions({
		        auto: value
		      });
		    }
		    // Specify the number of pixels to pad the image
		    ;
		    _proto.pad = function pad(_pad) {
		      return this.withOptions({
		        pad: _pad
		      });
		    }
		    // Vanity URL for more SEO friendly URLs
		    ;
		    _proto.vanityName = function vanityName(value) {
		      return this.withOptions({
		        vanityName: value
		      });
		    };
		    _proto.frame = function frame(_frame) {
		      if (_frame !== 1) {
		        throw new Error("Invalid frame value \"" + _frame + "\"");
		      }
		      return this.withOptions({
		        frame: _frame
		      });
		    }
		    // Gets the url based on the submitted parameters
		    ;
		    _proto.url = function url() {
		      return urlForImage(this.options);
		    }
		    // Alias for url()
		    ;
		    _proto.toString = function toString() {
		      return this.url();
		    };
		    return ImageUrlBuilder;
		  }();

		  return urlBuilder;

		}));
		
	} (imageUrl_umd$1));
	return imageUrl_umd$1.exports;
}

var imageUrl_umdExports = /*@__PURE__*/ requireImageUrl_umd();
const imageUrlBuilder = /*@__PURE__*/getDefaultExportFromCjs(imageUrl_umdExports);

const PROJECT_ID = "l3u4li5b";
const DATASET = "production";
const builder = imageUrlBuilder({ projectId: PROJECT_ID, dataset: DATASET });
function urlForImage(source) {
  return builder.image(source);
}

function SanityImage({
  image,
  alt = "",
  width = 800,
  height,
  className = "w-full h-auto",
  containerClasses = "",
  loading = "lazy"
}) {
  if (!image) return null;
  let src;
  try {
    let b = urlForImage(image).width(width).auto("format");
    if (height) b = b.height(height);
    src = b.url();
  } catch {
    src = void 0;
  }
  if (!src) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: containerClasses, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt, loading, className }) });
}

function TechInformation({
  description,
  infoBlocks = [],
  subtitle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col justify-between p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h5", { className: "text-14 uppercase", children: subtitle }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-[180px]", children: description && /* @__PURE__ */ jsxRuntimeExports.jsx(PortableText, { value: description, components: portableRichText }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 800:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 800:grid-cols-2 800:grid gap-4 grid-bg", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-1 col-start-2 p-4 flex flex-col gap-4", children: infoBlocks.map((block) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gray min-h-[140px] p-4 pb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[30px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SanityImage, { image: block.image, alt: block.image?.alt, width: 100 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-[60px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PortableText, { value: block.content, components: portableRichText }) })
      ] }, block._key)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-1 hidden 800:block grid-bg" })
    ] })
  ] });
}

function LogoGrid({ title, items = [] }) {
  const isOddCount = items.length % 2 !== 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-black", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col justify-between p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-14 uppercase text-white text-center p-10", children: title }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 800:grid-cols-3 gap-4 p-4 grid-bg", children: items.map((item, index) => {
      const isLastItem = index === items.length - 1;
      const shouldHideOnMobile = isOddCount && isLastItem;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `col-span-1 bg-black aspect-[1.4] flex items-center justify-center ${shouldHideOnMobile ? "hidden 800:flex" : ""}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-[70%] h-auto mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SanityImage,
            {
              image: item.image,
              containerClasses: "flex w-full items-center justify-center",
              className: "w-full h-auto max-w-[140px] object-contain mx-auto",
              alt: item.title,
              width: 140
            }
          ) })
        },
        item._key
      );
    }) })
  ] });
}

function Collaborators({ items = [] }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-black pb-[100px]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 text-white", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-14 uppercase", children: "Collaborations" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[1100px] mx-auto grid grid-cols-1 800:grid-cols-2 gap-[100px] p-6 800:p-[100px]", children: items.map((collaboration) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-black p-4 w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SanityImage,
        {
          image: collaboration.image,
          alt: collaboration.name,
          className: "w-full h-auto",
          width: 300
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 my-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-14 uppercase", children: collaboration.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PortableText,
          {
            value: collaboration.description,
            components: portableRichText
          }
        )
      ] })
    ] }, collaboration._key)) })
  ] }) });
}

function Careers({
  subtitle,
  body,
  cta
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-brand-orange flex flex-col", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 800:grid-cols-3 h-full gap-4 flex-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-1 p-4 flex flex-col min-h-[300px] md:aspect-square justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "uppercase", children: subtitle }),
        body && /* @__PURE__ */ jsxRuntimeExports.jsx(PortableText, { value: body, components: portableRichText })
      ] }),
      cta && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          className: "border inline-block rounded-[30px] md:hover:bg-black md:hover:text-white border-black p-2 px-4 uppercase",
          href: cta.url,
          children: cta.label
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-1 grid-bg" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-1 grid-bg" })
  ] }) });
}

function ModuleList({ modules = [], products = [] }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Fragment, { children: modules.map((module) => {
    switch (module._type) {
      case "grid":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Grid, { items: module.items, products }, module._key);
      case "faqs":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          Faqs,
          {
            questions: module.questions,
            subtitle: module.subtitle,
            description: module.description
          },
          module._key
        );
      case "informationHero":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          InformationHero,
          {
            subtitle: module.subtitle,
            header: module.header,
            content: module.content
          },
          module._key
        );
      case "techInformation":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          TechInformation,
          {
            subtitle: module.subtitle,
            description: module.description,
            infoBlocks: module.infoBlocks
          },
          module._key
        );
      case "logoGrid":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(LogoGrid, { title: module.title, items: module.items }, module._key);
      case "collaborators":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(Collaborators, { items: module.items }, module._key);
      case "careers":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          Careers,
          {
            subtitle: module.subtitle,
            body: module.body,
            cta: module.cta
          },
          module._key
        );
      default:
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "p-4 border border-dashed text-center opacity-60",
            children: [
              "missing module: ",
              module._type
            ]
          },
          module._key
        );
    }
  }) });
}

export { ModuleList as M };
