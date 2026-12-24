---
sidebar_label: "2018年3月実施 基礎科目 問題2 電気回路"
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Damping
  - Electrical-Electronic.Circuits.Transformer-Equivalent-Circuit
---

# 東北大学 工学研究科 電気・情報系 2018年3月実施 基礎科目 問題2 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

Fig. 2(a) に示す二端子対網 $\mathrm N_1,\mathrm N_2$ について以下の問に答えよ。

(1) Fig. 2(b) に示すように、$\mathrm N_1$ の端子対 $1_b$–$1_b'$ を短絡し、端子対 $1_a$–$1_a'$ に交流電圧 $e(t)=A\sin\omega t$ を印加した。電流 $i_1(t)$ の位相 $\theta_1$ を求めよ。

(2) Fig. 2(c) に示すように、$\mathrm N_1$ と $\mathrm N_2$ を接続し、端子対 $2_b$–$2_b'$ にインダクタンス $L_2$ を接続した。端子対 $1_a$–$1_a'$ に交流電圧 $e(t)=A\sin\omega t$ を印加した時、電流 $i_2(t)$ の実効値が最大となる角周波数 $\omega_m$ を求めよ。

(3) $\mathrm N_1$ と $\mathrm N_2$ の縦続行列（K 行列）$K_1,K_2$ をそれぞれ求めよ。また、Fig. 2(d) に示すように $\mathrm N_1$ と $\mathrm N_2$ を接続した回路の縦続行列 $K_3$ を求めよ。

(4) Fig. 2(e) に示す回路において、時刻 $t=0$ にスイッチ S を閉じる。スイッチ S を閉じた後の電流 $i(t)$ を求めよ。ただし $L_1=4C_1R_1^2$ と仮定せよ。

![Fig. 2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2018/ecei_201803_kiso_2.png)

### 题目描述

对图 2(a) 中的两个二端口网络 $\mathrm N_1,\mathrm N_2$ 回答以下问题。

(1) 如图 2(b)，将 $\mathrm N_1$ 的 $1_b$–$1_b'$ 短路，在 $1_a$–$1_a'$ 加交流电压 $e(t)=A\sin\omega t$。求电流 $i_1(t)$ 的相位 $\theta_1$。

(2) 如图 2(c)，连接两网络，在 $2_b$–$2_b'$ 接电感 $L_2$。在 $1_a$–$1_a'$ 加交流电压 $e(t)=A\sin\omega t$ 时，求使电流 $i_2(t)$ 有效值最大的角频率 $\omega_m$。

(3) 分别求两网络的传输矩阵（K 矩阵）$K_1,K_2$，以及按图 2(d) 级联后的传输矩阵 $K_3$。

(4) 图 2(e) 中，在 $t=0$ 闭合开关 S。设 $L_1=4C_1R_1^2$，求闭合后的电流 $i(t)$。

## **Kai**

### (1)

出力を短絡すると $R_1$ と $C_1$ が並列になる。$Z_L=j\omega L_1,\ Z_C=1/(j\omega C_1)$ とおけば

$$
\theta_1=-\arg\left(Z_L+\frac{R_1Z_C}{R_1+Z_C}\right).
$$

また、(3) の行列を使えば $\theta_1=\arg(d/b)$ としてもよい。

### (2)

二次側を一次側に換算し、$H=n^2L_2$ とおく。分流則より $|I_2|=nA/(\sqrt2|F|)$、ただし

$$
F=\frac{L_1}{R_1}(1/C_1-H\omega^2)+j\left((L_1+H)\omega-\frac1{C_1\omega}\right).
$$

$x=\omega^2,\ p=L_1^2/R_1^2$ とおいて $|F|^2$ を $x$ で微分する。

$$
\frac{d|F|^2}{dx}=2pH(Hx-1/C_1)+(L_1+H)^2-\frac1{C_1^2x^2}.
$$

これは $x>0$ で単調に増加し、$-\infty$ から $+\infty$ まで変わる。よって次式の唯一の正根を $x_*$ とすれば $\omega_m=\sqrt{x_*}$ である。

$$
2pH^2x^3+\left((L_1+H)^2-\frac{2pH}{C_1}\right)x^2-\frac1{C_1^2}=0.
$$

### (3)

電流は左右とも右向きを正とし、出力から入力を求める行列を $K$ とする。直列、並列、直列の順に掛けると

$$
\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}1+Z_L/R_1&Z_L+Z_C+Z_LZ_C/R_1\\1/R_1&1+Z_C/R_1\end{pmatrix}.
$$

これを $K_1$ とおく。変圧器では $V_1=nV_2,\ I_1=I_2/n$ より

$$
K_2=\begin{pmatrix}n&0\\0&1/n\end{pmatrix},\qquad K_3=K_1K_2=\begin{pmatrix}na&b/n\\nc&d/n\end{pmatrix}.
$$

逆に入力から出力を表すときは行列式が $1$ なので

$$
K_1^{-1}=\begin{pmatrix}d&-b\\-c&a\end{pmatrix},\quad K_2^{-1}=\begin{pmatrix}1/n&0\\0&n\end{pmatrix},\quad K_3^{-1}=K_2^{-1}K_1^{-1}=\begin{pmatrix}d/n&-b/n\\-nc&na\end{pmatrix}.
$$

となる。

### (4)

初期電流と初期電荷を $0$ とする。電流を分けると

$$
I(s)=\frac{E/L_1}{s^2+s/(R_1C_1)+1/(L_1C_1)}.
$$

$L_1=4C_1R_1^2$ なので分母は $(s+1/(2R_1C_1))^2$。したがって $i(t)=(E/L_1)te^{-t/(2R_1C_1)}$。

## **Reference**

- [東北大学 入試問題（PDF 4–6 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/201803kiso.pdf#page=4)
