---
sidebar_label: "平成23年 電気回路1"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
  - Electrical-Electronic.Circuits.Two-Port-Network
  - Electrical-Electronic.Circuits.Mutual-Inductance
---
# 東京工業大学 電気電子系 平成23年 電気回路1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

回路の整合と供給電力に関する以下の問に答えよ。

1) 図 1.1 の回路において，開放電圧 $E$，電源インピーダンス $R$（$R$ は正の実数）の交流電源回路を固定し，負荷インピーダンス $Z_L=R_L+jX_L$ を $R_L>0,-\infty<X_L<\infty$ の範囲で変えるものとする。負荷インピーダンス $Z_L$ で消費される電力が最大になるのは，$R_L=R,\ X_L=0$ の時であり，その最大値は $|E|^2/(4R)$，その時流れる電流は $I=E/(2R)$ となることを示せ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2011/ee_2011_electrical_circuit_1_fig1_1.png" width="160" alt="図1.1 電源と負荷" />

2) 図 1.2 (a) に示すようにリアクタンス対称 2 ポート回路 $[Z]$ を介して，固定した負荷抵抗 $R$ に供給される電力を考える。図 1.2 (b) (c) の対称 2 ポート回路は各々図 1.2 (d) (e) の 1 ポート回路に帰着される。それらの入力インピーダンス $Z_e\ (=jX_e),Z_o\ (=jX_o)$ を求めよ。ただし，対称 2 ポート回路のインピーダンス行列を

$$
[Z]=j\begin{pmatrix}X_{11}&X_{12}\\X_{12}&X_{11}\end{pmatrix}.
$$

とする。なお，(b) の励振を対称励振，(c) の励振を反対称励振と呼ぶ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2011/ee_2011_electrical_circuit_1_fig1_2.png" width="556" alt="図1.2 対称励振と反対称励振" />

3) 図 1.3 に示すように $R$ を固定し，$X$ を変数とすると $1/(R+jX)$ は複素平面上の円周（中心 $1/(2R)+j0$，半径 $1/(2R)$）上に存在する。

そこで $X_{11},X_{12}$ を変えた場合，図 1.2 (a) の負荷抵抗 $R$ に供給される電力が最大，つまり $|I_2|$ が最大になる時には $I_1=E/(2R)$ となることを示し，その時 $Z_e Z_o=-X_e X_o=R^2$ が成立することを示せ。

［ヒント］重ね合わせの原理より $I_1=I_e+I_o,\ I_2=I_e-I_o$。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2011/ee_2011_electrical_circuit_1_fig1_3.png" width="413" alt="図1.3 アドミタンスの軌跡" />

4) 図 1.4 の静電容量 $C$ と磁気結合コイルからなる対称 2 ポート回路の対称励振と反対称励振に対するインピーダンス $Z_e,Z_o$ を求めよ。ただし，電源角周波数を $\omega$ とし，$L_1=L_2,\ M=\sqrt{L_1L_2}$ とする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2011/ee_2011_electrical_circuit_1_fig1_4.png" width="288" alt="図1.4 磁気結合コイルを用いた回路" />

5) 図 1.4 において，静電容量 $C$ を変えた場合，負荷抵抗 $R$ への供給電力が最大になるのは $C=1/(\omega^2 M)$ の時であることを示せ。ただし，$R=\omega M$ とする。

### 题目描述

回答下列关于电路匹配与供电功率的问题。

1) 图 1.1 中固定开路电压为 $E$、电源阻抗为正实数 $R$ 的交流电源，在 $R_L>0,-\infty<X_L<\infty$ 范围内改变负载阻抗 $Z_L=R_L+jX_L$。证明 $R_L=R,\ X_L=0$ 时负载消耗的功率最大，最大值为 $|E|^2/(4R)$，此时电流为 $I=E/(2R)$。

2) 如图 1.2(a)，考虑通过对称电抗二端口 $[Z]$ 向固定负载电阻 $R$ 供电。图 1.2(b)、(c) 的对称二端口可分别化为图 1.2(d)、(e) 的一端口。求其输入阻抗 $Z_e=jX_e,Z_o=jX_o$。设二端口阻抗矩阵为

$$
[Z]=j\begin{pmatrix}X_{11}&X_{12}\\X_{12}&X_{11}\end{pmatrix}.
$$

其中 (b) 称为对称激励，(c) 称为反对称激励。

3) 如图 1.3，固定 $R$，改变 $X$，则 $1/(R+jX)$ 位于复平面上以 $1/(2R)+j0$ 为圆心、以 $1/(2R)$ 为半径的圆周上。

改变 $X_{11},X_{12}$，证明图 1.2(a) 中负载电阻 $R$ 获得的功率最大、即 $|I_2|$ 最大时 $I_1=E/(2R)$，且 $Z_e Z_o=-X_e X_o=R^2$。

提示：由叠加原理 $I_1=I_e+I_o,\ I_2=I_e-I_o$。

4) 求图 1.4 由电容 $C$ 和磁耦合线圈构成的对称二端口在对称、反对称激励下的阻抗 $Z_e,Z_o$。电源角频率为 $\omega$，$L_1=L_2,\ M=\sqrt{L_1L_2}$。

5) 图 1.4 中取 $R=\omega M$，改变电容 $C$，证明当 $C=1/(\omega^2 M)$ 时负载电阻 $R$ 获得的功率最大。

## **Kai**

### 1)

$$
P=\frac{|E|^2R_L}{(R+R_L)^2+X_L^2}\le\frac{|E|^2}{2R+R_L+R^2/R_L}\le\frac{|E|^2}{4R}.
$$

等号が成り立つのは $X_L=0,\ R_L=R$ のとき。電流は $I=E/(2R)$。

### 2)

二つのポートの電流が等しい場合と逆向きの場合で，行列の第 1 行を使うと

$$
Z_e=j(X_{11}+X_{12}),\qquad Z_o=j(X_{11}-X_{12}).
$$

### 3)

$Y_k=1/(R+Z_k)$ とおくと，重ね合わせより

$$
I_1=\frac E2(Y_e+Y_o),\qquad I_2=\frac E2(Y_e-Y_o).
$$

$|I_2|$ が最大になるのは，円周上の 2 点が直径の両端にあるとき。このとき中点は円の中心だから $Y_e+Y_o=1/R$。したがって $I_1=E/(2R)$。さらに

$$
R(2R+Z_e+Z_o)=(R+Z_e)(R+Z_o)
$$

を整理すると $Z_eZ_o=-X_eX_o=R^2$ となる。

### 4)

$L_1=L_2=M$ なので，$X_{11}=\omega M-1/(\omega C)$，$X_{12}=\omega M$。よって

$$
Z_e=j\left(2\omega M-\frac1{\omega C}\right),\qquad Z_o=-\frac j{\omega C}.
$$

### 5)

$Z_eZ_o=R^2$ に $R=\omega M$ を代入すると

$$
\left(\omega M-\frac1{\omega C}\right)^2=0.
$$

よって $C=1/(\omega^2M)$。このとき $Z_e=jR,Z_o=-jR$ で実際に直径の両端となる。

## **Reference**

- 東京工業大学 電気回路1（問題用紙）
