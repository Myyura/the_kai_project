---
sidebar_label: "平成19年 電気回路1"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Mutual-Inductance
  - Electrical-Electronic.Circuits.Transformer-Equivalent-Circuit
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
  - Electrical-Electronic.Circuits.Maximum-Power-Transfer
---
# 東京工業大学 電気電子系 平成19年 電気回路1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 1.1 は，一次インダクタンス $L_1$，二次インダクタンス $L_2$，相互インダクタンス $M$ の変圧器である。磁気飽和と巻線抵抗は無視できるものとして，以下の問に答えよ。ただし，$L_1L_2\ne M^2$ である。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2007/ee_2007_electrical_circuit_1_fig1_1.png" width="194" alt="図1.1 二次開放" />

1) 二次巻線を開放し，一次巻線に交流電圧 $V_1$ を印加した。二次巻線の電圧 $V_2$ を導出せよ。

2) 図 1.2 のように，二次巻線にコンデンサ $C$ を接続した。一次側から見た共振周波数をすべて求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2007/ee_2007_electrical_circuit_1_fig1_2.png" width="200" alt="図1.2 二次側にコンデンサを接続した回路" />

3) 図 1.3 のように，振幅 $V$，角周波数 $\omega$ の電圧源と抵抗 $R$ を接続した。平均消費電力と力率を求めよ。また，平均消費電力が最大となる $R$ はいくらか。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2007/ee_2007_electrical_circuit_1_fig1_3.png" width="201" alt="図1.3 二つの巻線の直列接続" />

### 题目描述

图 1.1 为一次电感 $L_1$、二次电感 $L_2$、互感 $M$ 的变压器。忽略磁饱和与绕组电阻，回答下列问题。设 $L_1L_2\ne M^2$。

1) 二次绕组开路，在一次绕组上施加交流电压 $V_1$。导出二次绕组电压 $V_2$。

2) 如图 1.2，在二次绕组接电容 $C$。求从一次侧看入的全部谐振频率。

3) 如图 1.3，接入振幅 $V$、角频率 $\omega$ 的电压源和电阻 $R$。求平均消耗功率、功率因数以及使平均消耗功率最大的 $R$。

## **Kai**

### 1)

両方の電流を黒点に流れ込む向きにとる。$I_2=0$ より $V_1=j\omega L_1I_1,\ V_2=j\omega MI_1$。よって $V_2=(M/L_1)V_1$。

### 2)

二次側では $j\omega MI_1+(j\omega L_2+1/(j\omega C))I_2=0$。これを一次側の電圧式に代入すると

$$
Z_{\rm in}=j\omega L_1+\frac{\omega^2M^2}{j\omega L_2+1/(j\omega C)}=j\omega\frac{L_1-\omega^2 C(L_1L_2-M^2)}{1-\omega^2L_2C}.
$$

$M\ne0$ のとき，分子が 0 になる直列共振と，分母が 0 になる並列共振がある。各周波数は

$$
f_s=\frac1{2\pi}\sqrt{\frac{L_1}{C(L_1L_2-M^2)}},\qquad f_p=\frac1{2\pi\sqrt{L_2C}}.
$$

### 3)

一次側は黒点に電流が入り，二次側は黒点から出るので，合成インダクタンスは $L'=L_1+L_2-2M$。電源の実効値は $V/\sqrt2$ だから

$$
P=\frac{V^2R}{2(R^2+\omega^2 L'^2)},\qquad \cos\varphi=\frac{R}{\sqrt{R^2+\omega^2 L'^2}}.
$$

$R+\omega^2 L'^2/R\ge 2\omega L'$ より，$R=\omega(L_1+L_2-2M)$ のとき $P$ が最大となる。

## **Reference**

- 東京工業大学 電気回路1（問題用紙）
