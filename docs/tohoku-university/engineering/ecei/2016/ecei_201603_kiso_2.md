---
sidebar_label: "2016年3月実施 基礎科目 問題2 電気回路"
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
---

# 東北大学 工学研究科 電気・情報系 2016年3月実施 基礎科目 問題2 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

(1) Fig. 2(a) の T 形回路と Fig. 2(b) の $\pi$ 形回路の縦続行列を求めよ。次に、Fig. 2(a) の T 形回路を Fig. 2(b) の $\pi$ 形回路に変換した場合、インピーダンス $P_1,P_2,P_3$ をインピーダンス $T_1,T_2,T_3$ で示せ。ここで、$T_1,T_2,T_3,P_1,P_2,P_3$ は $0$ でも $\infty$ でもない。

(2) Fig. 2(c) の回路において、インピーダンス $Z$ のフェーザー（ベクトル）軌跡を描け。

(3) Fig. 2(d) に示すように、特性インピーダンス $Z_0$ の無損失線路の受電端が短絡されている。送電端から見た入力インピーダンス $Z_{\rm in}$ が次の値の時、それぞれの場合の線路長 $\ell$ を求めよ。線路上の波長は $\lambda$ とする。

(i) $|Z_{\rm in}|=Z_0$　(ii) $Z_{\rm in}=0$　(iii) $Z_{\rm in}\to\pm\infty$

![Fig. 2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2016/ecei_201603_kiso_2.png)

### 题目描述

(1) 求图 2(a) 的 T 形电路和图 2(b) 的 $\pi$ 形电路的传输矩阵。再将前者转换成后者，用 $T_1,T_2,T_3$ 表示 $P_1,P_2,P_3$。上述六个阻抗都不为零或无穷大。

(2) 画出图 2(c) 的阻抗 $Z$ 的相量轨迹。

(3) 如图 2(d)，特性阻抗为 $Z_0$ 的无损线末端短路，线上波长为 $\lambda$。分别求从送电端看入的阻抗满足以下条件时的线长 $\ell$。

(i) $|Z_{\rm in}|=Z_0$　(ii) $Z_{\rm in}=0$　(iii) $Z_{\rm in}\to\pm\infty$

## **Kai**

### (1)

電流はともに右向きにとり、出力から入力を表す。直列、並列の行列を順に掛ける。$D=T_1T_2+T_2T_3+T_3T_1$ とおくと

$$
K_T=\begin{pmatrix}1+T_1/T_2&D/T_2\\1/T_2&1+T_3/T_2\end{pmatrix},
$$

$$
K_\pi=\begin{pmatrix}1+P_2/P_3&P_2\\1/P_1+1/P_3+P_2/(P_1P_3)&1+P_2/P_1\end{pmatrix}.
$$

右上の成分を比べて $P_2=D/T_2$。対角成分から $P_1=D/T_3,\ P_3=D/T_1$ となる。

### (2)

$u=\omega RC$ とおけば $Z=R/2+R/(1+ju)$ だから

$$
(\operatorname{Re}Z-R)^2+(\operatorname{Im}Z)^2=(R/2)^2.
$$

$\omega$ を $0$ から増やすと、$3R/2$ から $R/2$ へ下半円を描く。

![impedance](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2016/ecei_201603_impedance.svg)

### (3)

短絡端なので $Z_{\rm in}=jZ_0\tan(2\pi\ell/\lambda)$。したがって $k=0,1,\ldots$ として

(i) $|\tan(2\pi\ell/\lambda)|=1$ より $\ell=(2k+1)\lambda/8$。

(ii) $\ell=k\lambda/2$（正の長さなら $k\ge1$）。

(iii) リアクタンスが発散するのは $\ell=(2k+1)\lambda/4$ のときである。

## **Reference**

- [東北大学 入試問題（PDF 3 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/201603kiso.pdf#page=3)
