---
sidebar_label: "平成24年 電気回路1"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
---
# 東京工業大学 電気電子系 平成24年 電気回路1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

二端子対回路について，以下の問に答えよ。

1) 図 1.1(a) に示す直列インピーダンスおよび図 1.1(b) に示す並列アドミタンスに対して以下の式で定義される $F$ パラメータを表せ。

$$
\begin{pmatrix}V_1\\I_1\end{pmatrix}=\begin{pmatrix}A&B\\C&D\end{pmatrix}\begin{pmatrix}V_2\\I_2\end{pmatrix}=[F]\begin{pmatrix}V_2\\I_2\end{pmatrix}.
$$

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2012/ee_2012_electrical_circuit_1_fig1_1.png" width="365" alt="図1.1 直列枝と並列枝" />

2) 図 1.2 に示す回路の $F$ パラメータを表せ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2012/ee_2012_electrical_circuit_1_fig1_2.png" width="178" alt="図1.2 直並列回路" />

3) 図 1.3 に示すように，回路の $1$–$1'$ 端子を抵抗 $R_S$ で，$2$–$2'$ 端子を抵抗 $R_L$ で終端する。このとき，$1$–$1'$ 端子から右側を見込むインピーダンスを $Z_i$，$2$–$2'$ 端子から左側を見込むインピーダンスを $Z_o$ とする。回路の整合条件を記せ。つぎに回路の $F$ パラメータの各要素 $A,B,C,D$ を用いて入力整合インピーダンス $R_S$ および出力整合インピーダンス $R_L$ を表せ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2012/ee_2012_electrical_circuit_1_fig1_3.png" width="232" alt="図1.3 整合インピーダンス" />

4) 図 1.3 に示す回路の $1$–$1'$ 端子と $2$–$2'$ 端子間に図 1.2 に示す直並列回路が入れられているとき，入力整合インピーダンス $R_S$ および出力整合インピーダンス $R_L$ を求めよ。つぎに，これらの積 $R_SR_L$ を求めよ。解答欄には計算過程も記入すること。

5) 図 1.4 に示す二端子対回路の $2$–$2'$ 端子間に負荷 $Z_L$ を接続したとき，入力インピーダンスが $Z_L$ に見えるような場合，$Z_L$ は反復インピーダンスとよばれる。図 1.4 の回路における反復インピーダンス $Z_L$ を $F$ パラメータの各要素 $A,B,C,D$ を用いて表せ。解答欄には計算過程も記入すること。

6) 図 1.5 に示すように，直列枝に $Z_1$，並列枝に $Z_2$ が接続された二端子対回路が無限に続くような回路において，入力インピーダンス $Z_i$ を以下の二つの場合について求めよ。ただし，方程式の解を単に記すのではなく，不適切な解は吟味して除くこと。解答欄には計算過程も記入すること。

a) $Z_1$ および $Z_2$ がどちらも抵抗 $(Z_1=R_1,Z_2=R_2)$ の場合

b) 直列枝に誘導性リアクタンス $(Z_1=j\omega L_1)$，並列枝に容量性リアクタンス $(1/Z_2=j\omega C_2)$ が接続された場合

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2012/ee_2012_electrical_circuit_1_fig1_4_1_5.png" width="528" alt="図1.4-1.5 反復インピーダンスと無限はしご回路" />

### 题目描述

回答下列二端口电路的问题。

1) 对图 1.1(a) 的串联阻抗和图 1.1(b) 的并联导纳，求由下式定义的 $F$ 参数。

$$
\begin{pmatrix}V_1\\I_1\end{pmatrix}=\begin{pmatrix}A&B\\C&D\end{pmatrix}\begin{pmatrix}V_2\\I_2\end{pmatrix}=[F]\begin{pmatrix}V_2\\I_2\end{pmatrix}.
$$

2) 求图 1.2 电路的 $F$ 参数。

3) 如图 1.3，分别用电阻 $R_S,R_L$ 终接 $1$–$1'$ 和 $2$–$2'$ 端口。记从 $1$–$1'$ 向右看入的阻抗为 $Z_i$，从 $2$–$2'$ 向左看入的阻抗为 $Z_o$。写出匹配条件，再用 $F$ 参数 $A,B,C,D$ 表示输入、输出匹配阻抗 $R_S,R_L$。

4) 将图 1.2 的串并联电路放在图 1.3 的两端口之间，求 $R_S,R_L$，再求乘积 $R_SR_L$。写出计算过程。

5) 若图 1.4 的 $2$–$2'$ 端子间接负载 $Z_L$ 时输入阻抗也等于 $Z_L$，则称 $Z_L$ 为迭代阻抗。用 $F$ 参数 $A,B,C,D$ 表示图 1.4 的迭代阻抗 $Z_L$，写出计算过程。

6) 如图 1.5，把串联支路为 $Z_1$、并联支路为 $Z_2$ 的二端口无限级联。对以下两种情况求输入阻抗 $Z_i$。不能只写出方程的解，还要分析并排除不合适的解，写出计算过程。

a) $Z_1,Z_2$ 都是电阻 $(Z_1=R_1,Z_2=R_2)$。

b) 串联支路接感抗 $Z_1=j\omega L_1$，并联支路接容抗 $1/Z_2=j\omega C_2$。

## **Kai**

### 1)

(a) $V_1=V_2+ZI_2,\ I_1=I_2$ なので $F_a=\begin{pmatrix}1&Z\\0&1\end{pmatrix}$。

(b) $V_1=V_2,\ I_1=YV_2+I_2$ なので $F_b=\begin{pmatrix}1&0\\Y&1\end{pmatrix}$。

### 2)

左から順に掛けると

$$
F=\begin{pmatrix}1&Z_1\\0&1\end{pmatrix}\begin{pmatrix}1&0\\1/Z_2&1\end{pmatrix}=\begin{pmatrix}1+Z_1/Z_2&Z_1\\1/Z_2&1\end{pmatrix}.
$$

また，$I_1=V_2/Z_2+I_2$ を $V_1=Z_1I_1+V_2$ に代入しても同じ結果となる。

### 3)

両側の整合条件は

$$
R_S=Z_i=\frac{AR_L+B}{CR_L+D},\qquad R_L=Z_o=\frac{DR_S+B}{CR_S+A}.
$$

分母を払って加減すると $DR_S=AR_L$，$CR_SR_L=B$。各係数がゼロでなく正の整合抵抗が存在するとき，

$$
R_S=\sqrt{\frac{AB}{CD}},\qquad R_L=\sqrt{\frac{BD}{AC}}.
$$

### 4)

2) を代入すると，$R_S/R_L=1+Z_1/Z_2$，$R_SR_L=Z_1Z_2$ なので，

$$
R_S=\sqrt{Z_1(Z_1+Z_2)},\qquad R_L=\frac{Z_1Z_2}{R_S}.
$$

### 5)

$Z_L=(AZ_L+B)/(CZ_L+D)$ より $CZ_L^2+(D-A)Z_L-B=0$。よって

$$
Z_L=\frac{A-D\pm\sqrt{(A-D)^2+4BC}}{2C}\quad(C\ne0).
$$

$C=0$ なら $(D-A)Z_L=B$ を解く。いずれも元の分母がゼロになるものを除く。

### 6)

一段除いても同じ回路だから $Z_i=Z_1+Z_2Z_i/(Z_2+Z_i)$。したがって $Z_i^2-Z_1Z_i-Z_1Z_2=0$。

a) 負の抵抗は除くので，$\displaystyle Z_i=\frac{R_1+\sqrt{R_1^2+4R_1R_2}}2$。

開放端から段を増やす場合も，初項 $R_1+R_2$ から単調に減少し，下限 $R_1$ があるのでこの正の解に収束する。

b) $\omega>0$，$\omega_c=2/\sqrt{L_1C_2}$ とする。無限遠からの入射がない場合を考え，微小な損失をゼロに近づける。通過域では電力を奥に送るため実部が正の根を選ぶ。阻止域では高周波で $Z_i\sim j\omega L_1$ となる根を選ぶ。

$$
Z_i=\begin{cases}\dfrac{j\omega L_1+\sqrt{4L_1/C_2-\omega^2L_1^2}}2&(\omega\le\omega_c),\\[6pt]\dfrac{j}{2}\left(\omega L_1+\sqrt{\omega^2L_1^2-4L_1/C_2}\right)&(\omega>\omega_c).\end{cases}
$$

有限の無損失回路を開放したまま段数を増やすだけでは，通過域で一般に収束しない。

## **Reference**

- 東京工業大学 電気回路1（問題用紙）
