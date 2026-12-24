---
sidebar_label: "2024年8月実施 電気回路1"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
---
# 東京工業大学 工学院 電気電子系 2024年8月実施 電気回路1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

交流回路のインピーダンス整合について以下の問に答えよ。 $V$ は複素電圧， $I$ は複素電流， $Z$ はインピーダンスを示すものとする。また， $\omega$ は角周波数， $j$ は虚数単位とし，問題文に明示されていなくても解答には適宜用いよ。なお、問2)～6)については導出過程も記述せよ。(100 点)

1) 図1.1 に示す複素電圧 $E$ の交流電源が接続された回路において， $Z_L$ に流れる複素電流 $I_L$ を $E$， $Z_S$， $Z_L$ を用いて答えよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2025/ee_202408_electrical_circuit_1_fig1_1.png" width="300" alt="図1.1 交流電源と負荷" />

2) 図1.1 に示す回路において， $Z_S=R_S+jX_S$， $Z_L=R_L+jX_L$ であるとする。また，複素電圧 $E$ の実効値を $E_r$ とする。このとき， $Z_L$ で消費される電力を $E_r$， $R_S$， $R_L$， $X_S$， $X_L$ を用いて答えよ。

3) 問2)の $Z_L$ で消費される電力が最大となるための整合条件について考える。 $R_S$ と $X_S$ が定数として与えられた場合， $R_L$， $X_L$ が満たすべき条件を示せ。ただし， $R_S\ne 0$ である。

4) 問3)の整合条件が満たされないとき，図1.1 に示す回路において，信号源と負荷の間に図1.2 に示すような行列要素 $A$， $B$， $C$， $D$ を持つ伝送行列を有する回路を挿入した。このとき，信号源側から見た負荷側のインピーダンス $Z_{in}$ を $A$， $B$， $C$， $D$， $Z_L$ を用いて答えよ。なお，伝送行列と挿入回路の入出力端における電圧および電流の関係は図1.2 中に示すとおりである。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2025/ee_202408_electrical_circuit_1_fig1_2.png" width="537" alt="図1.2 伝送行列と電圧・電流の向き" />

5) 問4)で挿入した回路が図1.3 の破線内に示すようなキャパシタンス $C_1$ とインダクタンス $L_2$ で構成されるとき，行列要素 $A$， $B$， $C$， $D$ を $C_1$， $L_2$ を用いて答えよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2025/ee_202408_electrical_circuit_1_fig1_3.png" width="408" alt="図1.3 並列容量と直列インダクタンス" />

6) 問5)の状況で，かつ， $X_S=0$ のとき，整合条件を満たす $\omega C_1$，および， $\omega L_2$ の値を $R_S$， $R_L$， $X_L$ を用いて答えよ。ただし， $R_S>R_L>0$， $X_L<0$ とする。

### 题目描述

回答下列关于交流电路阻抗匹配的问题。$V,I,Z$ 分别表示复电压、复电流、阻抗。$\omega$ 为角频率，$j$ 为虚数单位，即使题中没有明确指出也可酌情使用。2)～6) 还须写出推导过程。（100 分）

1) 在图 1.1 所示接有复电压为 $E$ 的交流电源的电路中，用 $E,Z_S,Z_L$ 表示流过 $Z_L$ 的复电流 $I_L$。

2) 在图 1.1 的电路中，设 $Z_S=R_S+jX_S$，$Z_L=R_L+jX_L$，复电压 $E$ 的有效值为 $E_r$。用 $E_r,R_S,R_L,X_S,X_L$ 表示 $Z_L$ 消耗的功率。

3) 考虑使 2) 中 $Z_L$ 消耗功率最大的匹配条件。给定常数 $R_S,X_S$，写出 $R_L,X_L$ 须满足的条件。其中 $R_S\ne0$。

4) 若不满足 3) 的匹配条件，在图 1.1 的信号源和负载间插入如图 1.2 所示、传输矩阵元素为 $A,B,C,D$ 的电路。用 $A,B,C,D,Z_L$ 表示从信号源侧看向负载侧的阻抗 $Z_{\mathrm{in}}$。传输矩阵与所插入电路的输入、输出端电压和电流的关系如图 1.2 所示。

5) 若 4) 中插入的电路由图 1.3 虚线框中的电容 $C_1$ 和电感 $L_2$ 构成，用 $C_1,L_2$ 表示矩阵元素 $A,B,C,D$。

6) 在 5) 的情况下，令 $X_S=0$。用 $R_S,R_L,X_L$ 表示满足匹配条件的 $\omega C_1$ 和 $\omega L_2$。其中 $R_S>R_L>0$，$X_L<0$。

## **Kai**

### 1)

$$
I_L=\frac{E}{Z_S+Z_L}.
$$

### 2)

電流の実効値は $E_r/|Z_S+Z_L|$ なので，

$$
P=\frac{E_r^2R_L}{(R_S+R_L)^2+(X_S+X_L)^2}.
$$

### 3)

まず $X_L=-X_S$ とすれば分母が最小になる。通常の正抵抗 $R_S,R_L>0$ を考えると，

$$
P=\frac{E_r^2}{R_L+R_S^2/R_L+2R_S}\le\frac{E_r^2}{4R_S}.
$$

相加平均と相乗平均が等しくなるのは $R_L=R_S$ のとき。よって $Z_L=Z_S^*$ である。

### 4)

$V_2=Z_LI_2$ を伝送行列の式に代入すると，

$$
Z_{\mathrm{in}}=\frac{V_1}{I_1}=\frac{AV_2+BI_2}{CV_2+DI_2}=\frac{AZ_L+B}{CZ_L+D}.
$$

### 5)

入力側から並列，直列の順に伝送行列を掛ければよい。

$$
\begin{aligned}\begin{pmatrix}A&B\\C&D\end{pmatrix}&=\begin{pmatrix}1&0\\j\omega C_1&1\end{pmatrix}\begin{pmatrix}1&j\omega L_2\\0&1\end{pmatrix}\\&=\begin{pmatrix}1&j\omega L_2\\j\omega C_1&1-\omega^2C_1L_2\end{pmatrix}.\end{aligned}
$$

また，$V_1=V_2+j\omega L_2I_2$，$I_1=j\omega C_1V_1+I_2$ と書いても同じ結果になる。

### 6)

$p=\omega C_1$，$q=\omega L_2+X_L$ とおく。4)，5) より

$$
R_S=Z_{\mathrm{in}}=\frac{R_L+jq}{1-pq+jpR_L}.
$$

実部と虚部を比べると $R_S(1-pq)=R_L$，$q=pR_SR_L$。$p>0$ より $q>0$ なので，

$$
\begin{aligned}\omega C_1&=\frac1{R_S}\sqrt{\frac{R_S-R_L}{R_L}},\\\omega L_2&=\sqrt{R_L(R_S-R_L)}-X_L.\end{aligned}
$$

並列回路から直接 $1/R_S=jp+1/(R_L+jq)$ としても同じ式を得る。

## **Reference**

- [東京工業大学 電気電子系 2024年実施問題（PDF 9 ページ）](https://admissions.isct.ac.jp/plugins/cms/component_download_file.php?contentsDataId=&contentsId=&fileName=exam_ee_20248&key=7d4ffaea867353b8da9f3d54be53f080.pdf&pageId=3186&prevId=&type=1#page=9)
