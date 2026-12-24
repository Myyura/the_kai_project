---
sidebar_label: "2008年度入試 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Kirchhoff-Laws
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
---

# 九州大学 システム情報科学府 電気電子システム工学専攻・電子デバイス工学専攻 2008年度入試 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1に示すトランジスタ増幅器について，次の問に答えよ。但し，式の導出の過程において，$R_L\gg R_e$ など，妥当な近似を想定して式を簡単化してよい。

(1) 負荷 $R_L$ に最大対称交流振幅を与えるバイアス点 $(I_{CQ},V_{CEQ})$ を求めよ。

(2) トランジスタの簡略化モデル（$h_{ie},h_{fe}$（又は $g_m$）以外は無視する）を用いて，増幅器全体の交流小信号等価回路を求めよ。

(3) 上記の交流等価回路を用いて，電流利得 $A_i=I_L/I_i$ を導出せよ。

(4) 増幅器の入力抵抗 $Z_i$ および出力抵抗 $Z_o$ を求めよ。

(5) 電力増幅器の観点から見て，電力効率の最大値を求めよ。

![図1 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2008/ee_2008_electronics_q1.png)

### 题目描述

#### 第1题

考虑图1所示的晶体管放大器。推导时可以采用$R_L\gg R_e$ 等合理近似来简化公式。

(1) 求使负载 $R_L$ 上的对称交流振幅最大的偏置点 $(I_{CQ},V_{CEQ})$。

(2) 用仅保留 $h_{ie},h_{fe}$（或 $g_m$）的晶体管简化模型，求整个放大器的交流小信号等效电路。

(3) 利用上述等效电路推导电流增益 $A_i=I_L/I_i$。

(4) 求放大器的输入电阻 $Z_i$ 和输出电阻 $Z_o$。

(5) 从功率放大器的角度求最大功率效率。

## **Kai**

### 問1

(1) $I_E\simeq I_C$ とし，飽和電圧を無視する。直流ではコイルは短絡，交流では開放なので，$V_{CEQ}=V_{CC}-I_{CQ}R_e$。最大対称振幅の条件は $V_{CEQ}=I_{CQ}R_L$ だから，

$$
I_{CQ}=\frac{V_{CC}}{R_e+R_L},\qquad V_{CEQ}=\frac{R_LV_{CC}}{R_e+R_L}.
$$

(2) 交流では電源を接地し，コンデンサを短絡する。エミッタは交流接地となる。入力側では電流源 $I_i$ に $r_i,R_1,R_2,h_{ie}$ が並列に入り，出力側ではコレクタから接地へ向かう電流源 $g_mv_{be}$ に $R_L$ が並列に入る。

(3) $R_b=r_i\parallel R_1\parallel R_2\parallel h_{ie}$ とすれば $v_{be}=I_iR_b$。コレクタ電流はすべて負荷を通るので $A_i=-g_mR_b$。ここで $g_m=h_{fe}/h_{ie}$。

(4) 信号源の内部抵抗と負荷を除くと，$Z_i=R_1\parallel R_2\parallel h_{ie}$，$Z_o\to\infty$。

(5) バイアス回路の消費電力を無視すると，最大出力は $I_{CQ}^2R_L/2$，直流入力は $V_{CC}I_{CQ}$。よって

$$
\eta_{\max}=\frac{R_L}{2(R_L+R_e)}\simeq\frac12\quad(R_L\gg R_e).
$$

## **Reference**

- 九州大学大学院 システム情報科学府 2008年度入試 電子回路（問題用紙）
