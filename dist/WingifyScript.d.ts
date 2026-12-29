/**
 * Copyright 2025 Wingify Software Pvt. Ltd.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import React from 'react';
export interface SmartCodeOptions {
    accountId: string;
    settingsTimeout?: number;
    hideElement?: string;
    hideElementStyle?: string;
}
interface WingifyScriptProps extends SmartCodeOptions {
    type?: 'ASYNC' | 'SYNC';
    scriptAttributes?: React.ScriptHTMLAttributes<HTMLScriptElement>;
    linkAttributes?: React.LinkHTMLAttributes<HTMLLinkElement>;
}
/** Returns the ASYNC SmartCode as a string, for apps that render the script tag themselves. */
export declare const getSmartCode: ({ accountId, settingsTimeout, hideElement, hideElementStyle, }: SmartCodeOptions) => string;
export declare const WingifyScript: React.FC<WingifyScriptProps>;
export {};
