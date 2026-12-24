---
sidebar_label: "2015年8月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Operational-Amplifier
  - Electrical-Electronic.Control-Theory.Feedback-Control
---

# 九州大学 システム情報科学府 電気電子工学専攻 2015年8月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問3

図3に示すRC正弦波発振器について，次の問いに答えよ。ただし，演算増幅器は理想的であるとする。

(1) Aの非反転増幅器の部分の利得 $G_A$ を求めよ。

(2) BのRC回路の部分の利得（減衰率）$G_B$ を求めよ。

(3) RC正弦波発振器のループ利得 $T$ を求めよ。但し，$T=G_AG_B$ である。

(4) 発振が定常状態にある時の発振角周波数と振幅条件を求めよ。

![図3 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2016/ee_201508_electronics_q3.png)

### 题目描述

#### 第3题

考虑图3的 RC 正弦波振荡器。设运算放大器为理想器件。

(1) 求 A 部分同相放大电路的电压增益 $G_A$。

(2) 求 B 部分 RC 电路的电压增益（衰减率）$G_B$。

(3) 求该振荡器的环路增益 $T$。其中 $T=G_AG_B$。

(4) 求稳态振荡的角频率和振幅条件。

## **Kai**

### 問3

(1) 非反転増幅器の利得は $G_A=1+R_2/R_1$。

(2) 直列部分を $Z_s=R+1/(j\omega C)$，並列部分を $Z_p=(1/R+j\omega C)^{-1}$ とすると

$$
G_B=\frac{Z_p}{Z_s+Z_p}=\frac1{3+j(\omega RC-1/(\omega RC))}.
$$

(3) $T=G_AG_B=(1+R_2/R_1)G_B$。

(4) 位相条件から $\omega_0=1/(RC)$。このとき $G_B=1/3$ なので，定常発振の条件 $T=1$ より $R_2=2R_1$。

## **Reference**

- 九州大学大学院 システム情報科学府 2016年度入試 電子回路（問題用紙）
