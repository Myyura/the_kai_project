---
sidebar_label: "2016年8月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Operational-Amplifier
  - Electrical-Electronic.Circuits.Active-Filter
  - Electrical-Electronic.Control-Theory.Transfer-Function
  - Electrical-Electronic.Control-Theory.Feedback-Control
---

# 九州大学 システム情報科学府 電気電子工学専攻 2016年8月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問1

図1(a)に示す回路の伝達関数 $G(s)=V_o(s)/V_i(s)$ を求めよ。また，同図(b)の場合について，$G(s)$ を導き，電圧利得および位相の周波数特性の概形を描け。但し，演算増幅器は理想的であるとする。

![図1 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2017/ee_201608_electronics_q1.png)

### 問2

図2に示す差動増幅回路の出力電圧 $V_o$ を求めよ。但し，すべての演算増幅器は理想的であるとする。

![図2 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2017/ee_201608_electronics_q2.png)

### 問3

図3に示すRC発振回路において，発振周波数と振幅条件を導出せよ。但し，演算増幅器は理想的であるとする。

![図3 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2017/ee_201608_electronics_q3.png)

### 题目描述

#### 第1题

求图1(a)的传递函数 $G(s)=V_o(s)/V_i(s)$。再推导图1(b)的传递函数，画出电压增益和相位的频率特性曲线的大致形状。设运算放大器为理想器件。

#### 第2题

求图2所示差分放大电路的输出电压 $V_o$。所有运算放大器均为理想器件。

#### 第3题

推导图3中 RC 振荡电路的振荡频率和振幅条件。设运算放大器为理想器件。

## **Kai**

### 問1

(a) 分圧より $V_i=V_oZ_1/(Z_1+Z_2)$。よって $G(s)=1+Z_2/Z_1$。

(b) $Z_1=R_1+1/(sC),\ Z_2=R_2$ より

$$
G(s)=\frac{1+s(R_1+R_2)C}{1+sR_1C}.
$$

$\omega_z=1/[(R_1+R_2)C]<\omega_p=1/(R_1C)$ なので，利得は二つの折点の間で $20\ \mathrm{dB/dec}$ の傾きで上がり，$20\log_{10}(1+R_2/R_1)$ に近づく。位相は $\tan^{-1}(\omega/\omega_z)-\tan^{-1}(\omega/\omega_p)$ で，一度正になって $0$ に戻る。図は $1+R_2/R_1=10$ の例。

![電圧利得と位相の周波数特性](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2017/ee_201608_electronics_a1.png)

### 問2

左の二つの出力を上から $V_u,V_d$ とおく。$k=V_2/V_1$ とすると，ミラーの定理から $R_1$ は上側で $R_1/(1-k)$，下側で $kR_1/(k-1)$ の接地抵抗に置き換えられる。各段は非反転増幅なので，次式を得る。端子電圧がゼロ，または等しいときも，$R_1$ を流れる電流 $(V_1-V_2)/R_1$ を使えば同じ式になる。

$$
\begin{aligned}V_u&=(1+R_2/R_1)V_1-(R_2/R_1)V_2,\\V_d&=(1+R_2/R_1)V_2-(R_2/R_1)V_1.\end{aligned}
$$

右は差動増幅回路なので

$$
V_o=\frac{R_4}{R_3}(V_d-V_u)=\frac{R_4}{R_3}\left(1+\frac{2R_2}{R_1}\right)(V_2-V_1).
$$

### 問3

非反転増幅器の利得は $G_A=1+R_2/R_1$。出力側から見て，並列部分のインピーダンスを $Z_p=(sC+1/(R+1/(sC)))^{-1}$ とする。分圧を2回使うと

$$
G_B=\frac{Z_p}{R+Z_p}\frac R{R+1/(sC)}=\frac1{3+j(\omega RC-1/(\omega RC))}.
$$

ループ利得は $T=G_AG_B$。位相条件から $\omega_0=1/(RC)$。このとき $G_B=1/3$ なので，定常発振の条件 $T=1$ より $R_2=2R_1$。発振周波数は $f_0=1/(2\pi RC)$ である。

## **Reference**

- 九州大学大学院 システム情報科学府 2017年度入試 電子回路（問題用紙）
