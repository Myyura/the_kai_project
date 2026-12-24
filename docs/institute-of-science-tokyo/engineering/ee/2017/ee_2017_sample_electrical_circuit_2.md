---
sidebar_label: "2017年度 想定問題 電気回路2"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
  - Electrical-Electronic.Circuits.Kirchhoff-Laws
---
# 東京工業大学 工学院 電気電子系 2017年度 想定問題 電気回路2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 2.1 の回路について以下の問に答えよ。$R$ を抵抗値，$L$ をインダクタンス，$t$ を時刻とする。電流 $i(t)$ と電圧 $v(t)$ の正方向を図 2.1 に示すように定義する。$E_0$ を直流電圧源の電圧値とし，$I_0$ を直流電流源の電流値とする。時刻 $t=0$ でスイッチ S を閉じた。ただし，$t<0$ では直流定常状態にあるものとする。また，$E_0>RI_0>0$ とする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2017/ee_2017_sample_electrical_circuit_2_fig2_1.png" width="378" alt="図2.1 直流電源とRL枝" />

1) スイッチ S を閉じる直前の電流 $i(-0)$ および電圧 $v(-0)$ を求めよ。

2) スイッチ S を閉じた直後の電流 $i(+0)$ および電圧 $v(+0)$ を求めよ。

3) スイッチ S を閉じて充分に時間が経過し，直流定常状態に達した時の電流 $i(+\infty)$ および電圧 $v(+\infty)$ を求めよ。

4) $t>0$ において電圧 $v(t)$ を求めよ。$E_0,I_0,R,L,t$ を用いて表せ。

5) 電圧 $v(t)$ の概略波形を描け。ただし，問 1)，2)，3) で求めたスイッチ S を閉じる前後の電圧値の変化や直流定常状態の値がわかるように記載すること。

### 题目描述

对图 2.1 的电路回答下列问题。$R$ 为电阻，$L$ 为电感，$t$ 为时间。电流 $i(t)$ 和电压 $v(t)$ 的正方向如图。直流电压源的电压为 $E_0$，直流电流源的电流为 $I_0$。在 $t=0$ 闭合开关 S。设 $t<0$ 时电路处于直流稳态，且 $E_0>RI_0>0$。

1) 求开关 S 闭合前一瞬间的电流 $i(-0)$ 和电压 $v(-0)$。

2) 求开关 S 闭合后一瞬间的电流 $i(+0)$ 和电压 $v(+0)$。

3) 求开关 S 闭合足够长时间后达到直流稳态时的电流 $i(+\infty)$ 和电压 $v(+\infty)$。

4) 求 $t>0$ 时的电压 $v(t)$，用 $E_0,I_0,R,L,t$ 表示。

5) 画出电压 $v(t)$ 的波形示意图，标明 1)、2)、3) 所得开关 S 闭合前后的电压变化和稳态值。

## **Kai**

### 1)

定常状態でコイルは短絡とみなせるので $i(-0)=I_0,\ v(-0)=RI_0$。

### 2)

コイルの電流は急に変わらないから $i(+0)=I_0$。左の抵抗には電流が流れず，$v(+0)=E_0$。

### 3)

左の電圧源と抵抗を電流源に変換する。電流 $E_0/R+I_0$ が二つの等しい抵抗に分かれるから，

$$
i(+\infty)=\frac{E_0+RI_0}{2R},\qquad v(+\infty)=\frac{E_0+RI_0}{2}.
$$

### 4)

$v=E_0-R(i-I_0)=Ri+L\,di/dt$ より $L\,di/dt+2Ri=E_0+RI_0$。初期値 $I_0$ を使うと，

$$
\begin{aligned}i(t)&=\frac{E_0+RI_0}{2R}-\frac{E_0-RI_0}{2R}e^{-2Rt/L},\\v(t)&=\frac{E_0+RI_0}{2}+\frac{E_0-RI_0}{2}e^{-2Rt/L}.\end{aligned}
$$

### 5)

$E_0>RI_0$ なので，$t=0$ で $RI_0$ から $E_0$ に跳び，その後は時定数 $L/(2R)$ で単調に減少する。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2017/ee_2017_sample_electrical_circuit_2_answer.svg" width="540" alt="スイッチを閉じる前後の端子電圧" />

## **Reference**

- [東京工業大学 平成29年4月入学及び平成28年9月入学 工学院 電気電子系 筆答専門試験科目 想定問題（PDF 8 ページ）](https://www.titech.ac.jp/graduate_school/news/pdf/17_H2904.H2809_sotei_denkidenshi.pdf#page=8)
