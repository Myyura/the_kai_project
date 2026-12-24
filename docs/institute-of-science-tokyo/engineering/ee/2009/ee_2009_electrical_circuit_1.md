---
sidebar_label: "平成21年 電気回路1"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Two-Port-Network
---
# 東京工業大学 電気電子系 平成21年 電気回路1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

交流電源および負荷からなる回路が与えられたとき，負荷での消費電力を最大にする問題を考える。導出過程を明記して，以下の問 1) から問 5) に対する答えを答案用紙の所定欄に記入せよ。

1) 図 1.1 の電流源 $I_S$ および内部コンダクタンス $G_S$ からなる電源回路を図 1.2 に示すテブナンの等価回路に変形する。このとき $R_S$ と $V_S$ の値を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2009/ee_2009_electrical_circuit_1_fig1_1_1_2.png" width="518" alt="図1.1-1.2 電源回路とテブナン等価回路" />

2) 図 1.2 の回路において負荷インピーダンス $Z_L$ での消費電力 $P$ を最大にする負荷 $Z_L$ およびそのときの消費電力 $P_{\max}$ を求めよ。

次に負荷インピーダンスを $Z_L=R_L$ 固定とし（ただし $R_S$ と $R_L$ は純抵抗とする），図 1.3 に示す $Z_1$ と $Z_2$ からなる整合回路を用いて負荷 $R_L$ での消費電力を最大にする問題を考える。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2009/ee_2009_electrical_circuit_1_fig1_3_1_4.png" width="514" alt="図1.3-1.4 整合回路とF行列の定義" />

3) 図 1.3 において $Z_1$ と $Z_2$ からなる整合回路の F 行列を求めよ。ただし F 行列とは図 1.4 の二端子対回路のパラメータを表す以下の行列である。

$$
\begin{pmatrix}V_1\\I_1\end{pmatrix}=\begin{pmatrix}A&B\\C&D\end{pmatrix}\begin{pmatrix}V_2\\I_2\end{pmatrix}.
$$

4) 整合回路の F 行列が $\begin{pmatrix}A&B\\C&D\end{pmatrix}$ で与えられるとき，図 1.3 において電源側から見た入力インピーダンス $Z_{\rm in}$ および負荷側から見た出力インピーダンス $Z_{\rm out}$ を $A,B,C,D$ および $R_S,R_L$ を用いて求めよ。

5) 問 2) で求めた $P_{\max}$ を電源の最大供給電力としたとき，負荷 $R_L$ での消費電力 $P_{\rm out}$ との比 $P_{\rm out}/P_{\max}$ を最大化する条件，およびそのときの $Z_1$ と $Z_2$ を $R_S$ と $R_L$ を用いて表せ。ただし $R_S>R_L$ とする。

### 题目描述

考虑由交流电源和负载构成的电路中使负载消耗功率最大的问题。在答题纸指定栏内回答 1)～5)，写出推导过程。

1) 将图 1.1 中由电流源 $I_S$ 和内部电导 $G_S$ 构成的电源电路变换为图 1.2 的戴维南等效电路。求 $R_S,V_S$。

2) 在图 1.2 中，求使负载阻抗 $Z_L$ 消耗的功率 $P$ 最大的 $Z_L$ 和相应的 $P_{\max}$。

下面将负载阻抗固定为 $Z_L=R_L$（$R_S$ 和 $R_L$ 均为纯电阻），考虑利用图 1.3 由 $Z_1,Z_2$ 构成的匹配电路使 $R_L$ 消耗功率最大。

3) 求图 1.3 中由 $Z_1,Z_2$ 组成的匹配电路的 F 矩阵。F 矩阵指表示图 1.4 二端口参数的下述矩阵。

$$
\begin{pmatrix}V_1\\I_1\end{pmatrix}=\begin{pmatrix}A&B\\C&D\end{pmatrix}\begin{pmatrix}V_2\\I_2\end{pmatrix}.
$$

4) 已知匹配电路的 F 矩阵为 $\begin{pmatrix}A&B\\C&D\end{pmatrix}$。用 $A,B,C,D,R_S,R_L$ 表示图 1.3 中从电源侧看入的输入阻抗 $Z_{\rm in}$ 和从负载侧看入的输出阻抗 $Z_{\rm out}$。

5) 以 2) 所得 $P_{\max}$ 为电源最大供电功率。用 $R_S,R_L$ 表示使负载消耗的功率 $P_{\rm out}$ 与之比值 $P_{\rm out}/P_{\max}$ 最大的条件及相应的 $Z_1,Z_2$。设 $R_S>R_L$。

## **Kai**

### 1)

電流源を開放したときの抵抗と，端子の開放電圧から $R_S=1/G_S,\ V_S=I_S/G_S$。

### 2)

$1/Z_L=G_L+jB_L$ とおき，実効値で計算すると，

$$
P=\frac{|I_S|^2G_L}{(G_S+G_L)^2+B_L^2}\le\frac{|I_S|^2}{4G_S}.
$$

等号は $B_L=0,\ G_L=G_S$ のとき。よって $Z_L=1/G_S,\ P_{\max}=|I_S|^2/(4G_S)$。

### 3)

並列，直列の順に掛けて

$$
F=\begin{pmatrix}1&0\\1/Z_1&1\end{pmatrix}\begin{pmatrix}1&Z_2\\0&1\end{pmatrix}=\begin{pmatrix}1&Z_2\\1/Z_1&1+Z_2/Z_1\end{pmatrix}.
$$

### 4)

入力側は $V_2=R_LI_2$，出力側は電源を短絡して $V_1=-R_SI_1$ とする。したがって

$$
Z_{\rm in}=\frac{AR_L+B}{CR_L+D},\qquad Z_{\rm out}=\frac{V_2}{-I_2}=\frac{DR_S+B}{CR_S+A}.
$$

### 5)

受動回路では無損失かつ入力整合のとき最大比 1 を達成する。$Z_1=jX_1,\ Z_2=jX_2$ として

$$
\frac1{R_S}=\frac1{jX_1}+\frac1{R_L+jX_2}.
$$

実部と虚部から $X_2^2=R_L(R_S-R_L)$，$X_1X_2=-R_SR_L$。よって複号同順で

$$
Z_1=\pm jR_S\sqrt{\frac{R_L}{R_S-R_L}},\qquad Z_2=\mp j\sqrt{R_L(R_S-R_L)}.
$$

## **Reference**

- 東京工業大学 電気回路1（問題用紙）
