---
sidebar_label: "2014年8月実施 電子回路"
tags:
  - Kyushu-University
  - Electrical-Electronic.Circuits.Resistor-Capacitor-Charging-and-Discharging
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 九州大学 システム情報科学府 電気電子工学専攻 2014年8月実施 電子回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問3

図4に示すクランパに対し，図5に示す入力電圧 $V_i$ を与えたときの出力電圧 $V_o$ の波形を図示し，回路の動作を説明せよ。但し，ダイオード D の等価直列抵抗を $r$ で表し，それ以外の性質は理想的であるとする。また，条件 $r\ll(T/C)\ll R$ が成り立つとする。

![図3 電子回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2015/ee_201408_electronics_q3.png)

### 题目描述

#### 第3题

对图4的钳位电路施加图5的输入电压 $V_i$，画出输出电压 $V_o$ 的波形并说明电路的工作过程。二极管 D 的等效串联电阻为 $r$，其他特性均为理想状态。设 $r\ll T/C\ll R$。

## **Kai**

### 問3

$rC\ll T\ll RC$ なので，オンのときはすぐに充電され，オフのときは電荷がほぼ保たれる。初めにコンデンサの電荷がゼロなら，$0<t<T$ では $V_o=0$。

$t=T$ で入力が $V_1$ まで上がると D がオンになり，出力は短時間で $V_r$ に落ち着く。コンデンサの電圧は $V_1-V_r$ になる。次に入力が $-V_2$ まで下がると D はオフになり，$V_o\simeq V_r-V_1-V_2$。以後，この二つの値を繰り返す。

![短い充電時間を無視した出力波形](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/kyushu-university/ISEE/ee/2015/ee_201408_electronics_a3.png)

## **Reference**

- 九州大学大学院 システム情報科学府 2015年度入試 電子回路（問題用紙）
