---
sidebar_label: "2015年3月実施 基礎科目 問題2 電気回路"
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
  - Electrical-Electronic.Circuits.Two-Port-Network
---

# 東北大学 工学研究科 電気・情報系 2015年3月実施 基礎科目 問題2 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

(1) $K$ 行列が以下のように与えられる 2 端子対回路の出力端を短絡および開放した場合の、回路の入力インピーダンス $Z_{\rm short}$ および $Z_{\rm open}$ を与える式を各々示せ。

$$
K=\begin{bmatrix}A&B\\C&D\end{bmatrix}
$$

(2) 特性インピーダンス $R$、伝搬定数 $j\beta$ を有する長さ $l$ の無損失ケーブルを 2 端子対回路に見立てた場合の $K$ 行列は、以下で与えられる。

$$
K=\begin{bmatrix}\cos\beta l&jR\sin\beta l\\(j/R)\sin\beta l&\cos\beta l\end{bmatrix}
$$

ある同軸ケーブルの出力端を短絡および開放し、周波数 $100\,\mathrm{MHz}$ で測定したケーブルの入力インピーダンスは各々 $j50\,\Omega,\ -j50\,\Omega$ であった。このケーブルの $100\,\mathrm{MHz}$ での特性インピーダンスの値を求めよ。

(3) 問 (2) のケーブルの単位長さあたりのインダクタンスと容量は、周波数 $100\,\mathrm{MHz}$ において各々、$0.25\,\mu\mathrm{H/m},\ 100\,\mathrm{pF/m}$ であった。このケーブルの周波数 $100\,\mathrm{MHz}$ での伝搬定数 $j\beta$ の値を求めよ。また、ケーブル内を電気信号が伝わる速度（位相速度）を求めよ。

(4) 問 (2) の場合において、ケーブルの長さを求めよ。

### 题目描述

(1) 二端口网络的传输矩阵为 $K=\begin{bmatrix}A&B\\C&D\end{bmatrix}$。分别写出输出端短路和开路时输入阻抗 $Z_{\rm short}, Z_{\rm open}$ 的表达式。

(2) 特性阻抗为 $R$、传播常数为 $j\beta$、长度为 $l$ 的无损电缆的传输矩阵为

$$
K=\begin{bmatrix}\cos\beta l&jR\sin\beta l\\(j/R)\sin\beta l&\cos\beta l\end{bmatrix}.
$$

一根同轴电缆输出端短路和开路时，在 $100\,\mathrm{MHz}$ 下测得的输入阻抗分别为 $j50\,\Omega,-j50\,\Omega$。求该频率下的特性阻抗。

(3) (2) 中的电缆在 $100\,\mathrm{MHz}$ 下的单位长度电感和电容分别为 $0.25\,\mu\mathrm{H/m},100\,\mathrm{pF/m}$。求该频率下的传播常数 $j\beta$ 及电信号的相速度。

(4) 求 (2) 中电缆的长度。

## **Kai**

### (1)

負荷を $Z_L$ とすると $Z_{\rm in}=(AZ_L+B)/(CZ_L+D)$。よって $Z_{\rm short}=B/D,\ Z_{\rm open}=A/C$。

### (2)

$Z_{\rm short}=jR\tan\beta l,\ Z_{\rm open}=-jR\cot\beta l$。両式を掛けると $R^2=50^2$ なので $R=50\,\Omega$。

### (3)

$\sqrt{LC}=5\times10^{-9}\,\mathrm{s/m}$ より

$$
j\beta=j2\pi\cdot10^8\sqrt{LC}=j\pi\,\mathrm{m}^{-1},\qquad v=\frac1{\sqrt{LC}}=2\times10^8\,\mathrm{m/s}.
$$

### (4)

$\tan\beta l=1$ より $\beta l=\pi/4+k\pi$。よって $l=(1/4+k)\,\mathrm m$（$k=0,1,\ldots$）。この測定だけでは整数 $k$ は決まらない。

## **Reference**

- [東北大学 入試問題（PDF 4 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/201503kiso.pdf#page=4)
