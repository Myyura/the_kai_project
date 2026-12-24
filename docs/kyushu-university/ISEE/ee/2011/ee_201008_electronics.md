---
sidebar_label: "2010年8月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Kirchhoff-Laws
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
---

# 九州大学 システム情報科学府 電気電子工学専攻 2010年8月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1に示すトランジスタ増幅器について，次の問に答えよ。但し，式の導出の過程において，一般的に成り立つ近似を想定して式を簡単化してよい。

(1) 負荷 $R_L$ に最大対称交流振幅を与えるバイアス点 $(I_{CQ},V_{CEQ})$ を求めよ。

(2) トランジスタの簡略化モデル（$h_{ie},h_{fe}$（又は $g_m$）以外は無視する）を用いて，増幅器全体の交流小信号等価回路を求めよ。

(3) 上記の交流等価回路を用いて，電流利得 $A_i=I_L/I_i$ を導出せよ。

(4) 増幅器の入力抵抗 $Z_i$ および出力抵抗 $Z_o$ を求めよ。

![図1 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2011/ee_201008_electronics_q1.png)

### 题目描述

#### 第1题

考虑图1所示的晶体管放大器。推导时可以采用合理近似来简化公式。

(1) 求使负载 $R_L$ 上的对称交流振幅最大的偏置点 $(I_{CQ},V_{CEQ})$。

(2) 用仅保留 $h_{ie},h_{fe}$（或 $g_m$）的晶体管简化模型，求整个放大器的交流小信号等效电路。

(3) 利用上述等效电路推导电流增益 $A_i=I_L/I_i$。

(4) 求放大器的输入电阻 $Z_i$ 和输出电阻 $Z_o$。

## **Kai**

### 問1

(1) $I_E\simeq I_C$ とし，飽和電圧を無視する。直流ではコンデンサを開放して $V_{CEQ}=V_{CC}-I_{CQ}(R_c+R_e)$。交流負荷は $R_p=R_c\parallel R_L$。遮断側と飽和側の振幅を等しくすると $I_{CQ}R_p=V_{CEQ}$ だから

$$
I_{CQ}=\frac{V_{CC}}{R_c+R_e+R_p},\qquad V_{CEQ}=I_{CQ}R_p.
$$

(2) 交流では電源を接地し，コンデンサを短絡する。エミッタは交流接地となる。入力側では電流源 $I_i$ に $r_i,R_1,R_2,h_{ie}$ が並列に入り，出力側ではコレクタから接地へ向かう電流源 $g_mv_{be}$ に $R_c,R_L$ が並列に入る。

(3) $R_b=r_i\parallel R_1\parallel R_2\parallel h_{ie}$ とすれば $v_{be}=I_iR_b$。分流より $A_i=-g_mR_bR_c/(R_c+R_L)$。ここで $g_m=h_{fe}/h_{ie}$。

(4) 信号源の内部抵抗と負荷を除くと，$Z_i=R_1\parallel R_2\parallel h_{ie}$，$Z_o=R_c$。

## **Reference**

- 九州大学大学院 システム情報科学府 2011年度入試 電子回路（問題用紙）
