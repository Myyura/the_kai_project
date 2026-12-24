---
sidebar_label: "2019年8月実施 基礎科目 問題2 電気回路"
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 東北大学 工学研究科 電気・情報系 2019年8月実施 基礎科目 問題2 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

(1) Fig. 2(a) に示す回路についてテブナンの等価電源を求めよ。

(2) Fig. 2(b) に示す回路について以下の問に答えよ。

(a) Fig. 2(b) に示す二端子対網 N の縦続行列（K 行列）が

$$
\begin{bmatrix}1&0\\jX&1\end{bmatrix}
$$

と表されるとき、電流 $I_1$ を求めよ。ここで $X$ は実数とする。

(b) Fig. 2(b) に示す二端子対網 N の縦続行列（K 行列）が

$$
\begin{bmatrix}\cos A&jB\sin A\\(j/B)\sin A&\cos A\end{bmatrix}
$$

と表されるとき、$V_1/I_1=R$ となるような $A$ および $B$ の値を求めよ。ここで、$A$ および $B$ は実数とする。

(3) Fig. 2(c) に示す回路において、時刻 $t=0$ においてスイッチ S を閉じる。時刻 $t=0$ におけるキャパシタ $C_1$ の電荷をゼロとする。

(a) $\lim_{t\to+0}i_0(t)$ および $\lim_{t\to\infty}i_0(t)$ を求めよ。

(b) $t>0$ における $i_0(t)$ を求めよ。

![Fig. 2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2020/ecei_201908_kiso_2.png)

### 题目描述

(1) 求图 2(a) 电路的戴维南等效电源。

(2) 对图 2(b) 中的二端口网络 N，回答以下问题。

(a) 若传输矩阵（K 矩阵）为 $\begin{bmatrix}1&0\\jX&1\end{bmatrix}$，其中 $X$ 为实数，求电流 $I_1$。

(b) 若传输矩阵为 $\begin{bmatrix}\cos A&jB\sin A\\(j/B)\sin A&\cos A\end{bmatrix}$，求使 $V_1/I_1=R$ 的实数 $A,B$。

(3) 图 2(c) 中，$t=0$ 时闭合开关 S，此时电容 $C_1$ 的电荷为零。

(a) 求 $\lim_{t\to+0}i_0(t)$ 和 $\lim_{t\to\infty}i_0(t)$。

(b) 求 $t>0$ 时的 $i_0(t)$。

## **Kai**

### (1)

電圧源を短絡し、電流源を開放すれば $Z_{\rm th}=Z_aZ_b/(Z_a+Z_b)$。短絡電流は $E_a/Z_a+I_a$ なので、等価電源の電圧は

$$
E_{\rm th}=Z_{\rm th}\left(\frac{E_a}{Z_a}+I_a\right).
$$

開放時の節点方程式 $E_{\rm th}/Z_b=(E_a-E_{\rm th})/Z_a+I_a$ からも、重ね合わせで両電源の寄与を足しても同じ結果になる。

### (2)

出力電流 $I_2$ は負荷へ流れる向きとし、$(V_1,I_1)^{\mathsf T}=K(V_2,I_2)^{\mathsf T}$ とする。

(a) $V_2=V_1=E-ZI_1,\ I_1=jXV_2+I_2$。$V_2=RI_2$ を使うと

$$
I_1=\frac{(1+jXR)E}{R+Z(1+jXR)}.
$$

逆に出力側を入力側で表す定義の K 行列なら、上式の $X$ を $-X$ に替える。

(b) $V_2=RI_2$ を代入し、$V_1-RI_1=0$ とおくと $(B^2-R^2)\sin A=0$。よって $B=\pm R$ なら $A$ は任意、$A=k\pi$（$k$ は整数）なら $B$ は $0$ 以外の任意の実数である。

### (3)

(a) 直後のコンデンサは短絡、定常状態では開放とみなせる。よって $i_0(0^+)=E_0/R_0,\ i_0(\infty)=E_0/(R_0+R_1)$。

(b) $\tau=C_1R_0R_1/(R_0+R_1)$ とおく。ラプラス変換すると

$$
I_0(s)=\frac{E_0(1+sR_1C_1)}{s(R_0+R_1+sR_0R_1C_1)}.
$$

部分分数に分けて逆変換すると

$$
i_0(t)=\frac{E_0}{R_0+R_1}\left(1+\frac{R_1}{R_0}e^{-t/\tau}\right).
$$

両端の値は (a) と一致する。

## **Reference**

- [東北大学 入試問題（PDF 3–5 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/201908kiso.pdf#page=3)
