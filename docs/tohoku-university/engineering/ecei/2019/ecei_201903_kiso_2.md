---
sidebar_label: "2019年3月実施 基礎科目 問題2 電気回路"
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
  - Electrical-Electronic.Circuits.Quarter-Wave-Transformer
---

# 東北大学 工学研究科 電気・情報系 2019年3月実施 基礎科目 問題2 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

(1) Fig. 2(a) に示す回路において、電圧源の角周波数は $\omega$ であり、可変抵抗 $R$ で消費される電力が最大になるように可変抵抗 $R$ と可変キャパシタ $C$ が調整されている。以下の問に答えよ。

(a) $R$ および $C$ を $\omega,R_0,L_0$ を用いて表せ。

(b) 可変抵抗 $R$ で消費される電力を求めよ。

(2) Fig. 2(b) に示す回路について以下の問に答えよ。電圧源の角周波数は $\omega$ である。また、分布定数線路は無損失であるとし、その分布定数線路の長さ、特性インピーダンス、位相定数、波長をそれぞれ $l,Z_0,\beta,\lambda$ とする。

(a) 端子対 (1-1′) から見たインピーダンス $Z_{\rm in}$ を求めよ。

(b) $l=\lambda/4$ のとき、端子対 (1-1′) から見たインピーダンス $Z_{\rm in}$ を求めよ。

(c) $l=\lambda,\ Z_0=50\,\Omega$ とする。$Z=50\,\Omega$ のとき、および $Z=25\,\Omega$ のときの $V(x)/V_0$ をそれぞれ求めよ。また $0\le x\le l$ の範囲において、$Z=50\,\Omega$ および $Z=25\,\Omega$ のときの $|V(x)/V_0|$ の概形をそれぞれ描け。

![Fig. 2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2019/ecei_201903_kiso_2.png)

### 题目描述

(1) 图 2(a) 中电源角频率为 $\omega$。调节可变电阻 $R$ 和可变电容 $C$，使 $R$ 上消耗的功率最大。

(a) 用 $\omega,R_0,L_0$ 表示 $R,C$。

(b) 求此时 $R$ 消耗的功率。

(2) 图 2(b) 中电源角频率为 $\omega$，无损传输线的长度、特性阻抗、相位常数与波长分别为 $l,Z_0,\beta,\lambda$。

(a) 求从端口 (1-1′) 看入的阻抗 $Z_{\rm in}$。

(b) 当 $l=\lambda/4$ 时，求同一端口的 $Z_{\rm in}$。

(c) 令 $l=\lambda,\ Z_0=50\,\Omega$。分别求 $Z=50\,\Omega$ 和 $25\,\Omega$ 时的 $V(x)/V_0$，并画出 $0\le x\le l$ 上两种情况下 $|V(x)/V_0|$ 的概形。

## **Kai**

### (1)

(a) 負荷を外すと開放電圧は $E/2$、内部インピーダンスは $R_0/2+j\omega L_0$。負荷をその共役にすればよいから

$$
R=\frac{R_0}2,\qquad C=\frac1{\omega^2L_0}.
$$

(b) 電流は $E/(2R_0)$。$E$ を実効値で表すと $P=|E|^2/(8R_0)$、波高値で表すと $P=|E|^2/(16R_0)$。

### (2)

(a) 負荷端から電源側に $x$ をとる。$I(0)=V_0/Z$ なので、無損失線路の式から

$$
Z_{\rm in}=Z_0\frac{Z\cos\beta l+jZ_0\sin\beta l}{Z_0\cos\beta l+jZ\sin\beta l}.
$$

(b) $\beta l=\pi/2$ より $Z_{\rm in}=Z_0^2/Z$。

(c) 進行波と反射波の振幅はそれぞれ $(1\pm Z_0/Z)V_0/2$。したがって

$$
\frac{V(x)}{V_0}=\begin{cases}e^{j\beta x}&(Z=50\,\Omega),\\\cos\beta x+2j\sin\beta x&(Z=25\,\Omega).\end{cases}
$$

前者の絶対値は $1$、後者は $\sqrt{1+3\sin^2\beta x}$ で、$x=\lambda/4,3\lambda/4$ で最大値 $2$ をとる。

![standing-wave](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2019/ecei_201903_standing-wave.svg)

## **Reference**

- [東北大学 入試問題（PDF 3–4 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/201903kiso.pdf#page=3)
