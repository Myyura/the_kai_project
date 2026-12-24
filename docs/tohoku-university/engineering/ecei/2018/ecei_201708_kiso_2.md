---
sidebar_label: "2017年8月実施 基礎科目 問題2 電気回路"
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
---

# 東北大学 工学研究科 電気・情報系 2017年8月実施 基礎科目 問題2 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

(1) Fig. 2(a)–(c) に示す回路について以下の問に答えよ。角周波数を $\omega_1$ とする。

(a) Fig. 2(a) に示す 2 つの回路のインピーダンスが等しくなるときに $C_2$ および $R_2$ のそれぞれを $C_1$ と $R_1$ を用いて表せ。

(b) Fig. 2(b) に示す 2 つの回路のインピーダンスが等しくなるときに $L_4$ および $R_4$ のそれぞれを $L_3$ と $R_3$ を用いて表せ。

(c) Fig. 2(c) の回路のインピーダンスが角周波数によらず一定となる条件を求めよ。

(2) Fig. 2(d) に示す伝送線路の端子対 1-1′ に角周波数 $\omega_2$ の交流電圧源 $E$ を接続し、端子対 2-2′ に $L_6,C_6$ および $R_6$ からなる直列回路を接続する。以下の問に答えよ。ただし、線路は無損失で特性インピーダンスを $Z_0$ とする。

(a) 端子対 2-2′ において無反射である条件を $L_6,C_6$ および $R_6$ を用いて表せ。

(b) 問 (2)(a) における無反射の条件から角周波数 $\omega_2$ を大きくしたところ、2-2′ に接続されている直列回路のインピーダンスの絶対値が $\sqrt2$ 倍になった。このときの反射係数を $\Gamma=|\Gamma|e^{j\theta}$ の形式で表せ。

![Fig. 2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2018/ecei_201708_kiso_2.png)

### 题目描述

(1) 对图 2(a)–(c) 的电路作答，角频率为 $\omega_1$。

(a) 当图 2(a) 的两电路阻抗相等时，用 $C_1,R_1$ 分别表示 $C_2,R_2$。

(b) 当图 2(b) 的两电路阻抗相等时，用 $L_3,R_3$ 分别表示 $L_4,R_4$。

(c) 求图 2(c) 的阻抗与角频率无关的条件。

(2) 图 2(d) 的无损传输线特性阻抗为 $Z_0$，端口 1-1′ 接角频率为 $\omega_2$ 的交流电源 $E$，端口 2-2′ 接由 $L_6,C_6,R_6$ 组成的串联电路。

(a) 用 $L_6,C_6,R_6$ 表示端口 2-2′ 无反射的条件。

(b) 从 (a) 的无反射状态提高 $\omega_2$，使该串联电路的阻抗模变为原来的 $\sqrt2$ 倍。用 $\Gamma=|\Gamma|e^{j\theta}$ 表示此时的反射系数。

## **Kai**

### (1)

(a) $R_2+1/(j\omega_1C_2)=R_1/(1+j\omega_1R_1C_1)$ の実部と虚部を比べると

$$
C_2=C_1+\frac1{\omega_1^2 R_1^2 C_1},\quad R_2=\frac{R_1}{1+\omega_1^2R_1^2C_1^2}.
$$

(b) 今度はアドミタンスを比べる。$1/R_4+1/(j\omega_1L_4)=1/(R_3+j\omega_1L_3)$ より

$$
L_4=L_3+\frac{R_3^2}{\omega_1^2L_3},\quad R_4=R_3+\frac{\omega_1^2L_3^2}{R_3}.
$$

(c) 直流での値は $R_5$。$s=j\omega_1$ とし、二つの並列部分の和をとると

$$
Z-R_5=\frac{sR_5(L_5-R_5^2C_5)}{(1+sR_5C_5)(R_5+sL_5)}.
$$

したがって $L_5=R_5^2 C_5$。

### (2)

(a) 負荷が実数 $Z_0$ に等しければよい。よって $R_6=Z_0,\ \omega_2=1/\sqrt{L_6C_6}$。

(b) リアクタンス $X$ は正で $R_6^2+X^2=2R_6^2$。よって $X=R_6$ であり、

$$
\Gamma=\frac{j}{2+j}=\frac{1+2j}{5}=\frac1{\sqrt5}e^{j\tan^{-1}2}.
$$

## **Reference**

- [東北大学 入試問題（PDF 3–5 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/201708kiso.pdf#page=3)
