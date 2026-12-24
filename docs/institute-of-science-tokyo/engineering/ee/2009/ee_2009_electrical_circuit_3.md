---
sidebar_label: "平成21年 電気回路3"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
---
# 東京工業大学 電気電子系 平成21年 電気回路3

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

$RL$ の受動回路に関する以下の問に答えよ。導出過程を示すこと。

1) 図 3.1 の回路の合成インピーダンスを求めよ。

2) この回路に振幅 100 (V)，周波数 50 (Hz) の正弦波交流電圧 $(V=100\sin(\omega t))$ を加えた。このとき，図 3.2 に示す正弦波電流が流れた。（ア）には値を，（イ）は a，b を選択して，文章を完成させよ。

「電圧に対して電流は，（ア）(rad) 位相が（イ）｛a. 進んでいる。b. 遅れている。｝」

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2009/ee_2009_electrical_circuit_3_fig3_1_3_2.png" width="405" alt="図3.1-3.2 RL並列回路と電流波形" />

3) $R$ の値を求めよ。

4) 回路における実効電力と無効電力の絶対値を求めよ。

### 题目描述

回答下列 $RL$ 无源电路问题，写出推导过程。

1) 求图 3.1 电路的总阻抗。

2) 对电路施加振幅 100 V、频率 50 Hz 的正弦交流电压 $V=100\sin(\omega t)$，电路中流过图 3.2 的正弦电流。在（ア）填数值，在（イ）从 a、b 中选择，补全句子。

“电流相对于电压，相位（イ）（a. 超前，b. 滞后）（ア）rad。”

3) 求 $R$。

4) 求电路的有功功率和无功功率的绝对值。

## **Kai**

### 1)

$$
Z=\left(\frac1R+\frac1{j\omega L}\right)^{-1}=\frac{j\omega LR}{R+j\omega L}.
$$

### 2)

電流の立ち上がりの零点は $1/600$ s 遅れている。よって（ア）は $2\pi\cdot50/600=\pi/6$，（イ）は b。

### 3)

電圧と同相の電流の振幅は $10\cos(\pi/6)$ A。これは抵抗を流れる電流だから

$$
R=\frac{100}{10\cos(\pi/6)}=\frac{20}{\sqrt3}\ \Omega.
$$

### 4)

皮相電力は $100\cdot10/2=500$ VA なので，

$$
|P|=500\cos\frac\pi6=250\sqrt3\ \mathrm W,\qquad |Q|=500\sin\frac\pi6=250\ \mathrm{var}.
$$

## **Reference**

- 東京工業大学 電気回路3（問題用紙）
