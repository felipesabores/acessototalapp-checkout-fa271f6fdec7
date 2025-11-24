import moment from "moment";
import React from "react";

const Footer = () => {
  return (
    <div className="c-jCGRnX">
      <div className="c-klBAsC">
        <span>
       
          <div className="c-erJWba">
            <img
              alt="Logo"
              loading="lazy"
              width={10}
              style={{
                width: "13px",
              }}
              height={14}
              decoding="async"
              className="c-bQUiPH"
              src="https://icones.pro/wp-content/uploads/2022/08/icone-de-cadenas-de-securite-jaune.png"
            />
            <div>
              <div className="Hidden_hidden__6eSGU Hidden_xs__PVQYq">
                Tecnologia Acesso Total © {/* */}
                {moment().format("YYYY")}
                <div className="c-EpHk">-</div>Todos os direitos reservados
              </div>
              <div className="Visible_visible__yc1hi Visible_xs__Fw6xo">
                Tecnologia Acesso Total © {/* */}
                {moment().format("YYYY")}
                <br className="copyright" />
                Todos os direitos reservados
              </div>
            </div>
          </div>
        </span>
      </div>
      <div className="c-klBAsC">
        <div className="c-iJiqCO">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 14"
            width={14}
            height={14}
          >
            <path
              stroke="#23CC67"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m8.44 2.625-.713-.607a1.12 1.12 0 0 0-1.454 0l-.712.607a1.12 1.12 0 0 1-.638.264l-.932.074c-.548.044-.984.48-1.028 1.028l-.075.932a1.12 1.12 0 0 1-.263.638l-.607.712a1.12 1.12 0 0 0 0 1.453l.606.713c.153.18.246.402.265.637l.074.933a1.12 1.12 0 0 0 1.027 1.028l.934.074c.235.019.458.111.637.264l.712.607a1.121 1.121 0 0 0 1.454 0l.712-.607a1.12 1.12 0 0 1 .637-.264l.933-.074a1.12 1.12 0 0 0 1.028-1.028l.074-.933c.019-.235.112-.458.264-.637l.607-.713a1.12 1.12 0 0 0 0-1.453l-.606-.712a1.121 1.121 0 0 1-.265-.638l-.074-.932a1.12 1.12 0 0 0-1.028-1.028l-.933-.074a1.12 1.12 0 0 1-.637-.264Z"
            />
            <path
              stroke="#62C972"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M8.75 5.833 6.417 8.167 5.25 7"
            />
          </svg>
          <div>Compra 100% segura</div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
