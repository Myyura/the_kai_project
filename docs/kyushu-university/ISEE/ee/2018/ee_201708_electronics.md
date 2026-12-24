---
sidebar_label: "2017年8月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Operational-Amplifier
  - Electrical-Electronic.Circuits.Active-Filter
  - Electrical-Electronic.Control-Theory.Transfer-Function
  - Electrical-Electronic.Control-Theory.Feedback-Control
---

# 九州大学 システム情報科学府 電気電子工学専攻 2017年8月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1(a)に示す回路の伝達関数 $G(s)=V_o(s)/V_i(s)$ を求めよ。また，同図(b)の場合について，$G(s)=V_o(s)/V_i(s)$ を導き，$G(j\omega)$ について電圧利得および位相のボーデ図の概形を描け。但し，演算増幅器は理想的であるとする。

![図1 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2018/ee_201708_electronics_q1.png)

### 問2

図2(a)に示す特性を持つツェナーダイオード Z を用い，同図(b)に示すように抵抗 $R$ と組み合わせてリミッタを作った。この回路の入出力電圧特性を同図(c)に示した座標系に図示せよ。次に，入力電圧 $V_i$ として同図(d)に示すような正弦波を与えたときの出力電圧 $V_o$ の波形を図示せよ。

![図2 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2018/ee_201708_electronics_q2.png)

### 問3

図3に示すRC発振回路において，発振周波数と振幅条件を導出せよ。但し，演算増幅器は理想的であるとする。

![図3 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2018/ee_201708_electronics_q3.png)

### 题目描述

#### 第1题

求图1(a)的传递函数 $G(s)=V_o(s)/V_i(s)$。再推导图1(b)的传递函数，画出电压增益和相位的波特图的大致形状。设运算放大器为理想器件。

#### 第2题

用特性如图2(a)的稳压二极管 Z 和电阻 $R$ 组成图2(b)的限幅器。在图2(c)的坐标系中画出电路的输入输出电压特性。再画出输入电压 $V_i$ 为图2(d)所示正弦波时的输出电压 $V_o$ 波形。

#### 第3题

推导图3中 RC 振荡电路的振荡频率和振幅条件。设运算放大器为理想器件。

## **Kai**

### 問1

(a) 分圧より $V_i=V_oZ_1/(Z_1+Z_2)$。よって $G(s)=1+Z_2/Z_1$。

(b) $Z_1=R_1,\ Z_2=R_2/(1+sR_2C)$ より

$$
G(s)=K\frac{1+s/\omega_z}{1+s/\omega_p},\quad K=1+\frac{R_2}{R_1},\quad \omega_p=\frac1{R_2C},\quad\omega_z=K\omega_p.
$$

極の方が先に来る。利得は $20\log_{10}K$ から二つの折点の間で $-20\ \mathrm{dB/dec}$ で下がり，$0\ \mathrm{dB}$ に近づく。位相は $\tan^{-1}(\omega/\omega_z)-\tan^{-1}(\omega/\omega_p)$ で，一度負になって $0$ に戻る。図は $K=10$ の例。

![電圧利得と位相の周波数特性](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2018/ee_201708_electronics_a1.png)

### 問2

$V_o=V_D$ なので，$-V_Z<V_i<V_F$ では電流が流れず，$V_o=V_i$。順方向では $V_F$，逆方向では $-V_Z$ に制限される。したがって

$$
V_o=\min\{V_F,\max(-V_Z,V_i)\}.
$$

正弦波の上側を $V_F$，下側を $-V_Z$ で切ればよい。

![入出力特性と出力波形](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2018/ee_201708_electronics_a2.png)

### 問3

非反転増幅器の利得は $G_A=1+R_2/R_1$。直列部分を $Z_s=R+1/(j\omega C)$，並列部分を $Z_p=(1/R+j\omega C)^{-1}$ とすると

$$
G_B=\frac{Z_p}{Z_s+Z_p}=\frac1{3+j(\omega RC-1/(\omega RC))}.
$$

ループ利得は $T=G_AG_B$。位相条件から $\omega_0=1/(RC)$。このとき $G_B=1/3$ なので，定常発振の条件 $T=1$ より $R_2=2R_1$。発振周波数は $f_0=1/(2\pi RC)$ である。

## **Reference**

- 九州大学大学院 システム情報科学府 2018年度入試 電子回路（問題用紙）
