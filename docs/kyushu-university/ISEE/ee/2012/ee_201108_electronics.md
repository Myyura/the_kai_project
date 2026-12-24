---
sidebar_label: "2011年8月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Operational-Amplifier
  - Electrical-Electronic.Circuits.Thevenin-and-Norton-Equivalent
  - Electrical-Electronic.Circuits.Nodal-Analysis
---

# 九州大学 システム情報科学府 電気電子工学専攻 2011年8月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問2

図2に示す4ビットのディジタル入力 $(d_0,d_1,d_2,d_3)$ を持つ DA 変換器において，アナログ出力電圧 $V_o$ はどのようにあらわせるか。但し，$d_0,d_1,d_2,d_3$ は $0$ 又は $1$ の値をとるものとし，スイッチ $S_0,S_1,S_2,S_3$ は各桁の入力に応じ，図に示すように切り替わるものとする。但し，演算増幅器は理想的であるとする。

![図2 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2012/ee_201108_electronics_q2.png)

### 题目描述

#### 第2题

图2所示数模转换器的数字输入为4位 $(d_0,d_1,d_2,d_3)$，求模拟输出电压 $V_o$。各位取值为 $0$ 或 $1$，开关 $S_0,S_1,S_2,S_3$ 随对应输入位按图切换。运算放大器为理想器件。

## **Kai**

### 問2

各スイッチの電圧は $d_iE$。左から順にテブナンの等価回路に直すと，各段で二つの $2R$ が並列になって $R$ となり，次の直列抵抗を加えると再び $2R$ になる。開放電圧はその都度二つの電圧の平均になるので，最後は

$$
V_{\rm op}=E\left(\frac{d_0}{16}+\frac{d_1}{8}+\frac{d_2}{4}+\frac{d_3}{2}\right).
$$

反転入力は仮想接地なので，$V_{\rm op}/(2R)+V_o/R_f=0$。したがって

$$
V_o=-\frac{R_f E}{32R}(d_0+2d_1+4d_2+8d_3).
$$

## **Reference**

- 九州大学大学院 システム情報科学府 2012年度入試 電子回路（問題用紙）
