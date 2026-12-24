---
sidebar_label: "2008年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Nodal-Analysis
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2008年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

(1) 図 1 の回路の端子 $\mathrm{ab}$ 間の電圧 $V_{ab}$ を求めよ。

![図1 電圧源と電流源のある直流回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2008/eb_2008_circuit_q1.png)

(2) 図 2 の回路は，抵抗 $R$ およびインダクタンス $L$ およびキャパシタンス $C$ より構成される。合成インピーダンス $Z$ が角周波数 $\omega$ に依存しないときの $L,C$ と $R$ の関係を求めよ。また，その条件での合成インピーダンス $Z$ を求めよ。ただし，$L\ne0,\ C\ne0$ である。

![図2 抵抗とリアクタンスからなる回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2008/eb_2008_circuit_q2.png)

### 問題番号 2

図の回路において，スイッチ $\mathrm{S1}$ と $\mathrm{S2}$ は閉，$\mathrm S$ は開で，定常状態になっている。今，スイッチ $\mathrm{S1}$ と $\mathrm{S2}$ を開くと同時にスイッチ $\mathrm S$ を閉じるとすれば，電流 $i(t)$ はどのようになるか。ここで，$CR^2=4L$ とする。

![問題2 三つのスイッチを切り替える回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2008/eb_2008_circuit_q3.png)

### 题目描述

#### 第 1 题

(1) 求图 1 中端子 $\mathrm a$、$\mathrm b$ 间的电压 $V_{ab}$。

(2) 图 2 由电阻 $R$、电感 $L$ 和电容 $C$ 构成，$L\ne0,\ C\ne0$。求等效阻抗 $Z$ 与角频率 $\omega$ 无关时 $L,C,R$ 间的关系及此时的 $Z$。

#### 第 2 题

原来 $\mathrm{S1},\mathrm{S2}$ 闭合，$\mathrm S$ 断开，电路处于稳态。断开 $\mathrm{S1},\mathrm{S2}$ 的同时闭合 $\mathrm S$。已知 $CR^2=4L$，求图示电流 $i(t)$。

## **Kai**

### 問題番号 1

(1) $\mathrm b$ を基準とし，電流源の上端の電位を $U$ とする。左の二つの電圧源を電流源に変換すると

$$
\left(\frac13+\frac12+\frac14+\frac15\right)U=3+\frac33+\frac24=\frac92.
$$

よって $U=270/77\ \mathrm V$。右端で分圧すると

$$
V_{ab}=\frac25U=\frac{108}{77}\ \mathrm V.
$$

(2) 上下の並列部分を直列に加えると

$$
Z=\frac{j\omega LR}{R+j\omega L}+\frac R{1+j\omega CR}=R+\frac{j\omega R(L-CR^2)}{(R+j\omega L)(1+j\omega CR)}.
$$

$\omega\to0$ で $Z\to R$ だから，一定値は $R$ に限る。したがって条件は $L=CR^2$，このとき $Z=R$ である。

### 問題番号 2

切替え前，コイルには下向きに $V/R$ が流れ，コンデンサの上端は下端より $V$ だけ高い。切替え後，図の電流の向きでは $i(0+)=-V/R$ となる。

$$
Li'+Ri+v_C=0,\qquad v_C(0+)=V
$$

より $i'(0+)=0$。さらに微分し，$CR^2=4L$ を使うと

$$
i''+\frac4{CR}i'+\frac4{C^2R^2}i=0.
$$

特性方程式は重根 $-2/(CR)$ をもつ。$i(t)=(A+Bt)e^{-2t/(CR)}$ に初期条件を入れて

$$
i(t)=-\frac VR\left(1+\frac{2t}{CR}\right)e^{-2t/(CR)}\qquad(t\ge0).
$$

## **Reference**

- 早稲田大学大学院 先進理工学研究科 電気・情報生命専攻 2007年度9月入学・2008年度4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
