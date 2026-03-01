"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./lib/account.zod"), exports);
__exportStar(require("./lib/appointment.zod"), exports);
__exportStar(require("./lib/chat.zod"), exports);
__exportStar(require("./lib/code.zod"), exports);
__exportStar(require("./lib/document.zod"), exports);
__exportStar(require("./lib/enum.zod"), exports);
__exportStar(require("./lib/invoice.zod"), exports);
__exportStar(require("./lib/notification.zod"), exports);
__exportStar(require("./lib/req_res"), exports);
__exportStar(require("./lib/session.zod"), exports);
__exportStar(require("./lib/status.zod"), exports);
