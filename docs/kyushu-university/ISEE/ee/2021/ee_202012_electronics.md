---
sidebar_label: "2020年12月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Operational-Amplifier
  - Electrical-Electronic.Circuits.Active-Filter
  - Electrical-Electronic.Control-Theory.Transfer-Function
  - Electrical-Electronic.Control-Theory.Feedback-Control
---

# 九州大学 システム情報科学府 電気電子工学専攻 2020年12月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

次の問いに答えよ。ただし，演算増幅器は理想的であるとする。

(1) 図1(a)に示す回路の伝達関数 $G(s)=V_o(s)/V_i(s)$ を求めよ。

(2) 図1(b)に示す回路の伝達関数 $G(s)=V_o(s)/V_i(s)$ を導き，$G(j\omega)$ について電圧利得および位相のボーデ図の概形を描け。

![図1 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2021/ee_202012_electronics_q1.png)

### 問2

図2(a)に示す特性を持つツェナーダイオード Z を用い，図2(b)に示すように抵抗 $R$ と組み合わせてリミッタ回路を作った。次の問に答えよ。

(1) このリミッタ回路の入出力電圧特性を図2(c)に示した座標系に図示せよ。

(2) 入力電圧 $V_i$ として図2(d)に示すような正弦波を与えたときの出力電圧 $V_o$ の波形を図示せよ。

![図2 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2021/ee_202012_electronics_q2.png)

### 問3

図3に示すRC正弦波発振器について，次の問いに答えよ。ただし，演算増幅器は理想的であるとする。

(1) Aの非反転増幅器の部分の電圧利得 $G_A$ を求めよ。

(2) BのRC回路の部分の電圧利得（減衰率）$G_B$ を求めよ。

(3) RC正弦波発振器のループ利得 $T$ を求めよ。但し，$T=G_AG_B$ である。

(4) 発振が定常状態にある時の発振角周波数と振幅条件を求めよ。

![図3 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2021/ee_202012_electronics_q3.png)

### 题目描述

#### 第1题

设运算放大器为理想器件。

(1) 求图1(a)的传递函数 $G(s)=V_o(s)/V_i(s)$。

(2) 推导图1(b)的传递函数 $G(s)=V_o(s)/V_i(s)$，画出 $G(j\omega)$ 的电压增益和相位波特图的大致形状。

#### 第2题

用具有图2(a)所示特性的稳压二极管 Z 与电阻 $R$ 组成图2(b)的限幅电路。

(1) 在图2(c)的坐标系中画出输入输出电压特性。

(2) 输入电压 $V_i$ 为图2(d)所示正弦波时，画出输出电压 $V_o$ 的波形。

#### 第3题

考虑图3的 RC 正弦波振荡器。设运算放大器为理想器件。

(1) 求 A 部分同相放大电路的电压增益 $G_A$。

(2) 求 B 部分 RC 电路的电压增益（衰减率）$G_B$。

(3) 求该振荡器的环路增益 $T$。其中 $T=G_AG_B$。

(4) 求稳态振荡的角频率和振幅条件。

## **Kai**

### 問1

(1) 仮想接地より $V_i/Z_1+V_o/Z_2=0$。よって $G(s)=-Z_2/Z_1$。

(2) $Z_1=R_1,\ Z_2=R_2+1/(sC)$ を代入すると

$$
G(s)=-\frac{1+sR_2C}{sR_1C}.
$$

$x=\omega R_2C$ として，$|G|=(R_2/R_1)\sqrt{1+x^{-2}}$，$\angle G=90^\circ+\tan^{-1}x$。原点に極があり，折点 $x=1$ で傾きが $-20\ \mathrm{dB/dec}$ から $0$ になる。

![電圧利得と位相の周波数特性](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2021/ee_202012_electronics_a1.png)

### 問2

(1) 図(a)と(b)でダイオードの向きが逆なので，$V_D=-V_o$。$-V_Z\le V_D\le V_F$ より

$$
V_o=\begin{cases}-V_F& V_i<-V_F,\\V_i&-V_F\le V_i\le V_Z,\\V_Z&V_i>V_Z.\end{cases}
$$

(2) 正弦波の上側を $V_Z$，下側を $-V_F$ で切る。

![入出力特性と出力波形](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2021/ee_202012_electronics_a2.png)

### 問3

(1) 非反転増幅器の利得は $G_A=1+R_2/R_1$。

(2) 出力側から見て，並列部分のインピーダンスを $Z_p=(sC+1/(R+1/(sC)))^{-1}$ とする。分圧を2回使うと

$$
G_B=\frac{Z_p}{R+Z_p}\frac R{R+1/(sC)}=\frac1{3+j(\omega RC-1/(\omega RC))}.
$$

(3) $T=G_AG_B=(1+R_2/R_1)G_B$。

(4) 位相条件から $\omega_0=1/(RC)$。このとき $G_B=1/3$ なので，定常発振の条件 $T=1$ より $R_2=2R_1$。

## **Reference**

- 九州大学大学院 システム情報科学府 2021年度入試 電子回路（問題用紙）
