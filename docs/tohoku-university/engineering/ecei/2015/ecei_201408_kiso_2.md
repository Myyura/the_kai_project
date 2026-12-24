---
sidebar_label: "2014年8月実施 基礎科目 問題2 電気回路"
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Control-Theory.Bode-Plot-and-Stability-Margins
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Damping
---

# 東北大学 工学研究科 電気・情報系 2014年8月実施 基礎科目 問題2 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

(1) 2 端子対回路の入力端に、正弦波電圧 $V_1$ を印加した時の出力端開放電圧を $V_2$ とする。ただし、$V_1,V_2$ はフェーザ電圧を表す。その伝達関数の振幅 $|V_2/V_1|$ の周波数特性が Fig. 2(a) のようになる。その回路を何と呼ぶか？

(2) Fig. 2(a) のような応答を示す最も簡素な回路を作りたい。$10\,\mathrm{mH}$ のインダクタを一つ使うとして、他には、抵抗、インダクタ、そしてキャパシタのみ使用できる。回路素子の値（有効数字 3 桁）も含めてその回路を示せ。

(3) 問 (2) の回路の伝達関数の位相 $\arg(V_2/V_1)$ の周波数特性を図に示せ。縦軸と横軸の目盛も記入のこと。また、その回路が積分回路として機能する入力信号の特徴を述べよ。

(4) 2 端子対回路の伝達関数の振幅特性 $\{|V_2/V_1|\}$ および位相特性 $\{\arg(V_2/V_1)\}$ が Fig. 2(b) のようになる $10\,\mathrm{mH}$ のインダクタを用いた最も簡素な回路を示せ。ただし、使用可能な電子部品は、抵抗、インダクタ、そしてキャパシタのみとする。

![Fig. 2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2015/ecei_201408_kiso_2.png)

### 题目描述

(1) 在二端口网络输入端加正弦电压 $V_1$，输出端开路电压为 $V_2$，两者为电压相量。若幅频特性 $|V_2/V_1|$ 如图 2(a)，这种电路叫什么？

(2) 用一个 $10\,\mathrm{mH}$ 的电感，其他元件限于电阻、电感和电容，画出实现图 2(a) 响应的最简单电路，标出元件值（三位有效数字）。

(3) 画出 (2) 的相频特性 $\arg(V_2/V_1)$，标明两轴刻度。说明什么样的输入信号能使该电路起积分作用。

(4) 用 $10\,\mathrm{mH}$ 的电感实现图 2(b) 所示幅频与相频特性，画出最简单的电路。元件限于电阻、电感、电容。

## **Kai**

### (1)

一次の低域通過フィルタである。

### (2)

$L$ と $R$ を直列にして、$R$ の両端を出力とする。$H=R/(R+j\omega L)$ なので、図の $-3\,\mathrm{dB}$ 点 $f_c=10^3\,\mathrm{Hz}$ から

$$
R=2\pi f_cL=2\pi\cdot10^3\cdot10^{-2}=62.8\,\Omega.
$$

![左は (2) の RL 回路、右は (4) の RLC 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2015/ecei_201408_filters.svg)

### (3)

$\arg H=-\tan^{-1}(f/f_c)$ である。入力の主な周波数成分がすべて $f_c$ より十分高ければ、$H\simeq(R/L)/(j\omega)$ となり、積分回路として働く。

![phase](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2015/ecei_201408_phase.svg)

### (4)

高周波で $-40\,\mathrm{dB/decade}$、$\omega_0=10^4\,\mathrm{rad/s}$ で約 $-6\,\mathrm{dB}$、位相は $-90^\circ$ である。図の右のように直列 RLC 回路でコンデンサの電圧を取り出す。

$$
H(s)=\frac1{LCs^2+RCs+1}=\frac1{(1+s/\omega_0)^2}.
$$

係数を比べて $C=1/(L\omega_0^2)=1\,\mu\mathrm F,\ R=2L\omega_0=200\,\Omega$。

## **Reference**

- [東北大学 入試問題（PDF 4–5 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/201408kiso.pdf#page=4)
