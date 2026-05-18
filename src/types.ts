/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Item {
  id: string;
  name: string;
  category: string;
  location: string;
  reportedAt: string;
  image: string;
  lockerHub?: string;
  description: string;
  verified: boolean;
}

export interface Reward {
  id: string;
  name: string;
  category: string;
  points: number;
  image: string;
  description: string;
}

export type ViewState = 'home' | 'detail' | 'rewards';
