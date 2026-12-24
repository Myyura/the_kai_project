---
sidebar_label: "平成20年 電気回路1"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Three-Phase-Circuit
  - Electrical-Electronic.Circuits.Superposition-Theorem
---
# 東京工業大学 電気電子系 平成20年 電気回路1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

以下の問に答えよ。

1) 図 1.1 において，抵抗 $R_1$ に流れる瞬時電流 $i_1$ と抵抗 $R_1$ の平均消費電力 $P_a$ を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2008/ee_2008_electrical_circuit_1_fig1_1.png" width="413" alt="図1.1 直流と交流が重畳した回路" />

2) 図 1.2 において，$O$ 点に対する $N$ 点の電圧 $v_{NO}$ と各線電流 $i_a,i_b,i_c$ を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2008/ee_2008_electrical_circuit_1_fig1_2.png" width="369" alt="図1.2 三相不平衡負荷" />

### 题目描述

回答下列问题。

1) 对于图 1.1，求流过电阻 $R_1$ 的瞬时电流 $i_1$ 及 $R_1$ 的平均消耗功率 $P_a$。

2) 对于图 1.2，求 $N$ 点相对于 $O$ 点的电压 $v_{NO}$ 和各线电流 $i_a,i_b,i_c$。

## **Kai**

### 1)

直流分と交流分に分けて考える。直流では $C$ が開放になるので $I_0=E/(R_1+R_2)$。交流では $E$ を短絡し，正弦波を基準にすると

$$
\dot I_1=\frac{V}{R'+1/(j\omega C)}\frac{R_2}{R_1+R_2},\qquad R'=\frac{R_1R_2}{R_1+R_2}.
$$

よって

$$
\begin{aligned}i_1(t)&=I_0+\sqrt2 I\sin\left(\omega t+\tan^{-1}\frac1{\omega CR'}\right),\\ I&=\frac{VR_2}{\sqrt{R_1^2R_2^2+(R_1+R_2)^2/(\omega C)^2}}.\end{aligned}
$$

直流分と正弦波の積の平均は 0 だから $P_a=R_1(I_0^2+I^2)$。

### 2)

図の下側の交差点では線がつながっていない。$b$ 相は $2R$，$c$ 相は $3R$ につながる。点 $N$ で電流の和は 0 だから

$$
\frac{v_a-v_{NO}}R+\frac{v_b-v_{NO}}{2R}+\frac{v_c-v_{NO}}{3R}=0.
$$

したがって

$$
\begin{aligned}v_{NO}&=\frac{6v_a+3v_b+2v_c}{11},\\ i_a&=\frac{5v_a-3v_b-2v_c}{11R},\\ i_b&=\frac{-3v_a+4v_b-v_c}{11R},\\ i_c&=\frac{-2v_a-v_b+3v_c}{11R}.\end{aligned}
$$

## **Reference**

- 東京工業大学 電気回路1（問題用紙）
