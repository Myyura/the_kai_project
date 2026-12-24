---
sidebar_label: "2016年8月実施 基礎科目 問題2 電気回路"
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Mutual-Inductance
  - Electrical-Electronic.Circuits.Transformer-Equivalent-Circuit
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 東北大学 工学研究科 電気・情報系 2016年8月実施 基礎科目 問題2 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

以下の問に答えよ。答案には解答の過程も記述せよ。

(1) Fig. 2(a) に示すように、一次回路と二次回路が相互インダクタンス $M$ の密結合変成器で結合されている。一次コイルと二次コイルの自己インダクタンスをそれぞれ $L_1,L_2$、内部抵抗をそれぞれ $r_1,r_2$ とする。一次回路側に角周波数 $\omega$ の交流電圧源 $E_0$ を接続する。

(i) 一次回路と二次回路における電圧 $V_1,V_2$ を電流 $I_1,I_2$ を用いて示せ。

(ii) Fig. 2(a) と等価な T 型回路を示せ。

(iii) Fig. 2(a) の二次回路側に抵抗 $R_1$ を接続する。$L_1=L_2=L,\ r_1=r_2=r,\ r\ll R_1$ と仮定する場合、$V_1$ に対する $I_2$ の位相差を求めよ。

(2) Fig. 2(b) に示す回路について以下の問に答えよ。

(i) スイッチ S を開いて十分に時間が経過した。インダクタンス $L_3$ を流れる電流 $i$ を求めよ。

(ii) 時刻 $t=0$ においてスイッチ S を閉じた。インダクタンス $L_3$ を流れる電流 $i$ を $t$ の関数（$t>0$）として求めよ。

![Fig. 2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2017/ecei_201608_kiso_2.png)

### 题目描述

回答以下问题并写出过程。

(1) 图 2(a) 中一次与二次电路通过互感为 $M$ 的紧耦合变压器相连。两线圈的自感分别为 $L_1,L_2$，内阻分别为 $r_1,r_2$。一次侧接角频率为 $\omega$ 的交流电源 $E_0$。

(i) 用 $I_1,I_2$ 表示两侧电压 $V_1,V_2$。

(ii) 给出图 2(a) 的 T 形等效电路。

(iii) 二次侧接电阻 $R_1$。设 $L_1=L_2=L,\ r_1=r_2=r,\ r\ll R_1$，求 $I_2$ 相对于 $V_1$ 的相位差。

(2) 对图 2(b) 作答。

(i) 开关 S 断开足够久后，求流过电感 $L_3$ 的电流 $i$。

(ii) 在 $t=0$ 闭合 S，求 $t>0$ 时流过 $L_3$ 的电流 $i(t)$。

## **Kai**

### (1)

(i) 両電流はともに同名端子に流れ込むので

$$
\begin{aligned}V_1&=(r_1+j\omega L_1)I_1+j\omega MI_2,\\V_2&=j\omega MI_1+(r_2+j\omega L_2)I_2.\end{aligned}
$$

(ii) 共通枝の電流を $I_1+I_2$ とすればよい。

![T 型等価回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2017/ecei_201608_t.svg)

(iii) $V_2=-R_1I_2$ とし、密結合で $M=L$ とすると

$$
\frac{I_2}{V_1}=\frac{-j\omega L}{r(r+R_1)+j\omega L(2r+R_1)}.
$$

したがって位相差は $-\pi/2-\tan^{-1}\{\omega L(2r+R_1)/[r(r+R_1)]\}$。$r\ll R_1$ では約 $-\pi/2-\tan^{-1}(\omega L/r)$ で、さらに $r\ll\omega L$ ならほぼ逆相になる。

### (2)

(i) 定常状態では $L_3$ は短絡なので $i(0^-)=E/(2R_3)$。

(ii) 閉じた後にコイルから見た等価電圧は $ER_2/(R_2+R_3)$、等価抵抗は $R'=R_2R_3/(R_2+R_3)$。電流は連続で最終値は $E/R_3$ だから

$$
i(t)=\frac E{R_3}-\frac E{2R_3}e^{-R't/L_3}.
$$

## **Reference**

- [東北大学 入試問題（PDF 4–5 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/201608kiso.pdf#page=4)
