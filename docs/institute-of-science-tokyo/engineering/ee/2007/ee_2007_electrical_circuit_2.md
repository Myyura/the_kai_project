---
sidebar_label: "平成19年 電気回路2"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
---
# 東京工業大学 電気電子系 平成19年 電気回路2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 2.1 の回路について以下の問に答えよ。ただし，電圧源の振幅 $V$ は一定とし，角周波数 $\omega$ は変化するものとする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2007/ee_2007_electrical_circuit_2_fig2_1.png" width="204" alt="図2.1 二つの分圧回路の電圧差" />

1) $\omega=0$ の場合の $V_O$ を求めよ。

2) $\omega=\infty$ の場合の $V_O$ を求めよ。

3) 電圧源の角周波数 $\omega$ に関わらず，電圧 $V_O$ の振幅が一定となる条件を示せ。

### 题目描述

对于图 2.1 的电路，回答下列问题。设电压源振幅 $V$ 恒定，角频率 $\omega$ 可变。

1) 求 $\omega=0$ 时的 $V_O$。

2) 求 $\omega=\infty$ 时的 $V_O$。

3) 给出电压 $V_O$ 的振幅与电源角频率 $\omega$ 无关的条件。

## **Kai**

### 1)

$L$ は短絡，$C$ は開放となるから $V_O=V-0=V$。

### 2)

$L$ は開放，$C$ は短絡となるから $V_O=0-V=-V$。

### 3)

$a=L/R_1,\ b=CR_2$ とおく。左右の分圧の差より

$$
\frac{V_O}{V}=\frac1{1+j\omega a}-\frac{j\omega b}{1+j\omega b}=\frac{1+ab\omega^2}{(1+j\omega a)(1+j\omega b)}.
$$

振幅が一定なら 1) より $|V_O|=V$。したがって

$$
(1+a^2\omega^2)(1+b^2\omega^2)-(1+ab\omega^2)^2=(a-b)^2\omega^2=0.
$$

任意の $\omega$ で成り立つ条件は $a=b$，すなわち $R_1R_2=L/C$ である。

## **Reference**

- 東京工業大学 電気回路2（問題用紙）
