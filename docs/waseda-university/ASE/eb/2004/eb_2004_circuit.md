---
sidebar_label: "2004年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
---

# 早稲田大学 理工学研究科 電気・情報生命専攻 2004年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

図に示した回路において交流電源の振幅を $E$，角周波数を $\omega$，内部抵抗を $r$ とする。この時以下の問いに答えよ。

(1) 抵抗 $R$ の両端に加わる電圧の振幅を求めよ。

(2) この回路の入力インピーダンス $Z_i$ を表す式を求めよ。

(3) $r,R,L,C$ がそれぞれ固定された値である時，$Z_i$ が純抵抗と見なせる時の角周波数 $\omega$ を求めよ。また，この時の入力インピーダンス $Z_i$ を $R,L,C$ を用いて表せ。

(4) $r,R,L,\omega$ がそれぞれ固定された値で $C$ が可変コンデンサであるとした時，回路に流れる電流が最大となる $C$ の値を $\omega,L,R$ で表せ。

![図1 内部抵抗とコンデンサを直列に接続した並列負荷回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2004/eb_2004_circuit_q1.png)

### 题目描述

#### 第 1 题

图 1 中交流电源的振幅为 $E$，角频率为 $\omega$，内阻为 $r$。

(1) 求电阻 $R$ 两端的电压振幅。

(2) 求电路的输入阻抗 $Z_i$。

(3) 固定 $r,R,L,C$ 时，求 $Z_i$ 为纯电阻时的角频率 $\omega$，并用 $R,L,C$ 表示此时的 $Z_i$。

(4) 固定 $r,R,L,\omega$，调节可变电容 $C$。用 $\omega,L,R$ 表示使回路电流最大的 $C$。

## **Kai**

### 問題番号 1

(1) $L$ と $R$ の並列部分を $Z_p=j\omega LR/(R+j\omega L)$ とする。分圧より，求める振幅は

$$
E\left|\frac{Z_p}{r+1/(j\omega C)+Z_p}\right|=\frac{E\omega^2LCR}{\sqrt{\{R-\omega^2LC(r+R)\}^2+\omega^2(L+CrR)^2}}.
$$

(2) 入力端子から見たインピーダンスは

$$
Z_i=\frac1{j\omega C}+Z_p=\frac{\omega^2L^2R}{R^2+\omega^2L^2}+j\left(\frac{\omega LR^2}{R^2+\omega^2L^2}-\frac1{\omega C}\right).
$$

(3) $\operatorname{Im} Z_i=0$ より $\omega^2 L(CR^2-L)=R^2$。したがって $CR^2>L$ のとき

$$
\omega=\frac{R}{\sqrt{L(CR^2-L)}},\qquad Z_i=\frac{L}{CR}.
$$

$CR^2\le L$ なら，このような有限の角周波数はない。

(4) 電流の振幅は $E/|r+Z_i|$ である。実部は $C$ によらないので，虚部を $0$ とすればよい。よって

$$
C=\frac{R^2+\omega^2L^2}{\omega^2LR^2}.
$$

## **Reference**

- 早稲田大学大学院 理工学研究科 電気・情報生命専攻 2004年度 修士課程入学試験問題，回路理論（原冊 2 頁）
