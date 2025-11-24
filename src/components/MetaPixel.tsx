"use client";
import { useEffect } from "react";

export const MetaPixelCheckout = () => {
  useEffect(() => {
    // Evita adicionar o script mais de uma vez
    if ((window as any).fbq) return;
    // @ts-ignore
    // Criação da função fbq
    !(function (
      f: any,
      b: Document,
      e: string,
      v: string,
      n?: any,
      t?: any,
      s?: any
    ) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod
          ? n.callMethod.apply(n, arguments)
          : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode!.insertBefore(t, s);
    })(
      window,
      document,
      "script",
      "https://connect.facebook.net/en_US/fbevents.js"
    );

    // Inicializa o pixel
    // @ts-ignore
    (window as any).fbq("init", "826342903376826");
    (window as any).fbq("track", "InitiateCheckout");
  }, []);

  return (
    <noscript>
      <img
        height="1"
        width="1"
        style={{ display: "none" }}
        src="https://www.facebook.com/tr?id=826342903376826&ev=PageView&noscript=1"
        alt=""
      />
    </noscript>
  );
};

export const MetaPixelLead = () => {
  useEffect(() => {
    // Evita injetar o script mais de uma vez
    if ((window as any).fbq) {
      (window as any).fbq("track", "Lead");
      return;
    }

    // Criação e configuração do Meta Pixel
    // @ts-ignore
    !(function (
      f: any,
      b: Document,
      e: string,
      v: string,
      n?: any,
      t?: any,
      s?: any
    ) {
      if (f.fbq) return;
      // @ts-ignore
      n = f.fbq = function () {
        n.callMethod
          ? n.callMethod.apply(n, arguments)
          : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode!.insertBefore(t, s);
    })(
      window,
      document,
      "script",
      "https://connect.facebook.net/en_US/fbevents.js"
    );

    // Inicializa e rastreia o evento de compra
    // @ts-ignore
    (window as any).fbq("init", "826342903376826");
    // @ts-ignore
    window.fbq("track", "Lead");
  }, []);

  return (
    <noscript>
      <img
        height="1"
        width="1"
        style={{ display: "none" }}
        src="https://www.facebook.com/tr?id=826342903376826&ev=PageView&noscript=1"
        alt=""
      />
    </noscript>
  );
}

export const MetaPixelSuccessPayment = () => {
  useEffect(() => {
    // Evita injetar o script mais de uma vez
    if ((window as any).fbq) {
      (window as any).fbq("track", "Purchase");
      return;
    }

    // Criação e configuração do Meta Pixel
    // @ts-ignore
    !(function (
      f: any,
      b: Document,
      e: string,
      v: string,
      n?: any,
      t?: any,
      s?: any
    ) {
      if (f.fbq) return;
      // @ts-ignore
      n = f.fbq = function () {
        n.callMethod
          ? n.callMethod.apply(n, arguments)
          : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode!.insertBefore(t, s);
    })(
      window,
      document,
      "script",
      "https://connect.facebook.net/en_US/fbevents.js"
    );

    // Inicializa e rastreia o evento de compra
    // @ts-ignore
    (window as any).fbq("init", "826342903376826");
    // @ts-ignore
    window.fbq("track", "Purchase");
  }, []);

  return (
    <noscript>
      <img
        height="1"
        width="1"
        style={{ display: "none" }}
        src="https://www.facebook.com/tr?id=826342903376826&ev=PageView&noscript=1"
        alt=""
      />
    </noscript>
  );
};
