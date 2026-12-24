---
sidebar_label: "2015年8月実施 基礎科目 問題2 電気回路"
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
---

# 東北大学 工学研究科 電気・情報系 2015年8月実施 基礎科目 問題2 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

(1) Fig. 2(a) の回路において、端子 A-B 間のインピーダンス $Z$ を $R+jX$ の形で表せ。

(2) 長さ $\ell$ の伝送線路の特性インピーダンスと伝搬定数がそれぞれ $Z_0$ と $\gamma$ である。Fig. 2(b) の T 形回路が伝送線路と等価になるように、$Z_1$ と $Z_2$ を $Z_0,\gamma,\ell$ を用いて表せ。

(3) 無損失線路の単位長あたりのインダクタンスと容量は、それぞれ $L_0$ と $C_0$ である。この無損失伝送線路は Fig. 2(a) の回路で終端されている。反射波を生じないための Fig. 2(a) の回路定数 $R_1,L_1,C_1$ を求めよ。

![Fig. 2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2016/ecei_201508_kiso_2.png)

### 题目描述

(1) 将图 2(a) 中 A-B 间阻抗 $Z$ 写成 $R+jX$ 的形式。

(2) 长度为 $\ell$ 的传输线的特性阻抗和传播常数分别为 $Z_0,\gamma$。用 $Z_0,\gamma,\ell$ 表示使图 2(b) 的 T 形电路与传输线等效的 $Z_1,Z_2$。

(3) 无损传输线单位长度的电感和电容分别为 $L_0,C_0$，末端接图 2(a) 电路。求不产生反射波的电路常数 $R_1,L_1,C_1$。

## **Kai**

### (1)

$u=\omega L_1/R_1,\ v=\omega C_1R_1$ とおく。二つの並列部分を足すと

$$
Z=R_1\left(\frac{ju}{1+ju}+\frac1{1+jv}\right).
$$

実部と虚部に分ければ

$$
\begin{aligned}R&=R_1\left(\frac{u^2}{1+u^2}+\frac1{1+v^2}\right),\\X&=R_1\left(\frac{u}{1+u^2}-\frac v{1+v^2}\right).\end{aligned}
$$

### (2)

$h=\gamma\ell$ とする。両端の電流を内向きにとり、進行波と反射波の式から振幅を消すと、線路と T 形回路のインピーダンス行列はそれぞれ

$$
\frac{Z_0}{\sinh h}\begin{pmatrix}\cosh h&1\\1&\cosh h\end{pmatrix},\qquad\begin{pmatrix}Z_1+Z_2&Z_2\\Z_2&Z_1+Z_2\end{pmatrix}.
$$

したがって $Z_2=Z_0/\sinh h,\ Z_1=Z_0(\cosh h-1)/\sinh h=Z_0\tanh(h/2)$。

### (3)

全周波数で無反射にする。$\omega\to0$ で $Z\to R_1$ なので $R_1=\sqrt{L_0/C_0}$。(1) で $Z=R_1$ とおくと $u=v$。よって $C_1>0$ は任意で、$L_1=R_1^2 C_1$ とすればよい。

## **Reference**

- [東北大学 入試問題（PDF 3 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/201508kiso.pdf#page=3)
