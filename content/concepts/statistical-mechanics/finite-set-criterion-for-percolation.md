---
title: 유한집합 판정
title_en: A Finite-Set Criterion for Percolation
aliases: [유한집합으로 정한 임계 확률, 유한 판정, 뒤미닐코팽-타시옹 판정, finite criterion for subcriticality, Duminil-Copin-Tassion criterion]
kind: proposition
field: statistical-mechanics
msc: ["60K35", "82B43"]
level: undergrad
summary: 원점을 포함하는 유한집합에서 밖으로 나가는 열린 변의 평균 개수를 재는 양을 정한다. 이 양이 1 보다 작은 유한집합이 있는 확률 p 의 범위는 0 에서 시작하는 구간이고, 그 오른쪽 끝은 구간에 들지 않는다.
requires: [bernoulli-percolation, percolation-probability-and-critical-point, sum-over-a-finite-set, polynomials-and-polynomial-functions, continuous-function, upper-bound-and-supremum, least-upper-bound-property, maximum-of-finite-set, power-of-a-real-number]
proof: full
sources:
  - ref: duminil-copin-tassion-percolation-zd
    loc: "1절 Phase transition, p.2, 그리고 Remark 3 과 4, p.2–3"
    checked: original
    note: "φ_p(S) 와 p̃_c 의 정의가 출처의 것이다. 출처는 φ_p(S) 가 1 보다 작은 S 가 있는 p 의 집합이 [0, 1] 의 열린 부분집합이라 p̃_c 가 거기에 들지 않는다는 것과, 원점 하나로 된 집합에서 값이 2dp 라는 것을 비고로 적는다. 출처는 d 가 2 이상일 때만 말한다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "2.2.1절, 식 (2.4), (2.5), p.24, Remark 2.6, 2.7, p.26"
    checked: original
    note: "같은 정의와 같은 두 비고가 있다. Remark 2.7 은 S 가 있는 p 의 집합이 [0, p_c) 라고 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
격자 $\mathbb{Z}^d$의 이웃, $\Lambda_n$, $S_n$, $P_p$, $0 \overset{S}{\leftrightarrow} x$는 [[bernoulli-percolation|베르누이 스며들기]]의 것이고, 단조증가하는 확률은 [[percolation-probability-and-critical-point|스며들 확률과 임계점]]의 (1)의 것이다. $d$는 자연수이고 $0 \le p \le 1$이다. $S$는 $0 \in S$인 $\mathbb{Z}^d$의 유한 부분집합이다. $x \in S$, $y \notin S$이고 $x$와 $y$가 이웃인 순서쌍 $(x, y)$ 전체의 집합을 $\partial^{\to} S$로 쓴다. 이것은 유한집합이다.
$$
\varphi_p(S) = p \sum_{(x, y) \in \partial^{\to} S} P_p\bigl(0 \overset{S}{\leftrightarrow} x\bigr)
$$
로 두고, $\varphi_p(S) < 1$인 $S$가 있는 $p \in [0, 1]$ 전체의 집합의 상한을 $\tilde{p}_c(d)$로 쓴다. 다음이 성립한다.

1. ($\varphi_p$의 성질) $\varphi_p(\{0\}) = 2dp$이다. $S$를 고정하면 $p$에 $\varphi_p(S)$를 대응시키는 $[0, 1]$ 위의 함수는 다항함수의 제한이고 단조증가하며, $\varphi_0(S) = 0$이고 $\varphi_1(S) \ge 1$이다.
2. (임계값) $\varphi_p(S) < 1$인 $S$가 있는 것은 정확히 $0 \le p < \tilde{p}_c(d)$일 때이다. 따라서 $\tilde{p}_c(d) \le p \le 1$이면 모든 $S$에서 $\varphi_p(S) \ge 1$이다. 또 $\dfrac{1}{2d} \le \tilde{p}_c(d) \le 1$이다.
3. ($1$차원) $d = 1$이고 $n \ge 0$이면 $\varphi_p(\Lambda_n) = 2p^{n+1}$이고, $\tilde{p}_c(1) = 1$이다.
:::

:::english
Neighbours in the lattice $\mathbb{Z}^d$, $\Lambda_n$, $S_n$, $P_p$ and $0 \overset{S}{\leftrightarrow} x$ are those of the entry on Bernoulli percolation, and the monotonicity of probabilities is (1) of the entry on the percolation probability and the critical point. Here $d$ is a natural number and $0 \le p \le 1$. The set $S$ is a finite subset of $\mathbb{Z}^d$ with $0 \in S$. Write $\partial^{\to} S$ for the set of all ordered pairs $(x, y)$ with $x \in S$, $y \notin S$ and $x$, $y$ neighbours. It is a finite set. Put
$$
\varphi_p(S) = p \sum_{(x, y) \in \partial^{\to} S} P_p\bigl(0 \overset{S}{\leftrightarrow} x\bigr),
$$
and write $\tilde{p}_c(d)$ for the supremum of the set of all $p \in [0, 1]$ for which there is $S$ with $\varphi_p(S) < 1$. The following hold.

1. (Properties of $\varphi_p$) $\varphi_p(\{0\}) = 2dp$. For fixed $S$, the function on $[0, 1]$ sending $p$ to $\varphi_p(S)$ is the restriction of a polynomial function and is increasing, with $\varphi_0(S) = 0$ and $\varphi_1(S) \ge 1$.
2. (The critical value) There is $S$ with $\varphi_p(S) < 1$ if and only if $0 \le p < \tilde{p}_c(d)$. Hence $\varphi_p(S) \ge 1$ for every $S$ if $\tilde{p}_c(d) \le p \le 1$. Moreover $\dfrac{1}{2d} \le \tilde{p}_c(d) \le 1$.
3. (Dimension $1$) If $d = 1$ and $n \ge 0$, then $\varphi_p(\Lambda_n) = 2p^{n+1}$, and $\tilde{p}_c(1) = 1$.
:::

## 직관

원점의 덩어리가 무한한지는 끝없이 큰 구역을 보아야 알 수 있습니다. 그런데 유한한 구역 $S$ 하나만 보고도 "멀리 가지 못한다"고 말할 수 있는 경우가 있습니다. $S$ 안에서 가장자리의 점 $x$까지 간 다음 열린 변으로 한 걸음 밖으로 나가는 방법의 평균 개수가 $\varphi_p(S)$입니다. 이 수가 $1$보다 작으면, $S$를 벗어날 때마다 살아 있는 길의 평균 개수가 줄어드는 셈입니다. 벗어난 곳에서 다시 같은 모양의 구역을 놓고 되풀이하면 멀리 갈 확률이 빠르게 작아지리라 짐작할 수 있습니다.

$S = \{0\}$이면 $\varphi_p(S)$는 원점에 붙은 열린 변의 평균 개수 $2dp$입니다. 큰 $S$를 쓰면 더 큰 $p$에서도 $1$보다 작은 값을 찾을 수 있습니다. 한 $p$에서 통하는 $S$는 그보다 조금 큰 $p$에서도 통합니다. 값이 $p$에 따라 이어져 변하기 때문입니다. 그래서 판정이 통하는 범위에는 마지막 수가 없습니다.

## 증명

:::idea
$\varphi_p(S)$는 $p$의 다항식이고 단조증가한다. (2)는 이 두 성질과 상한의 뜻만으로 나온다.
:::

:::hint
$\varphi_p(S) < 1$이면 $p$보다 조금 큰 $p'$에서도 $\varphi_{p'}(S) < 1$입니다.
:::

:::proof
**(1)** $S = \{0\}$이면 $\partial^{\to} S$는 $0$과 그 이웃 $2d$개로 된 순서쌍의 집합이고 $0 \overset{S}{\leftrightarrow} 0$의 확률은 $1$이다. $S$가 일반적일 때, 사건 $\{0 \overset{S}{\leftrightarrow} x\}$는 $S$ 안의 변으로 정해지는 증가사건이므로 그 확률은 $p$의 다항함수의 제한이고(베르누이 스며들기의 (1), (4)의 (ii)) 단조증가한다. $0$ 이상이고 단조증가하는 함수들의 합과 곱은 단조증가하므로 $\varphi_p(S)$도 그렇다. $\varphi_0(S) = 0$은 앞의 인수 $p$에서 나온다.

$p = 1$이라 하자. $S$가 유한집합이므로 $0, e_1, 2e_1, \dots, ke_1 \in S$인 가장 큰 $k \ge 0$이 있다. $S$ 안의 변이 모두 열려 있을 확률이 $1$이므로 $P_1\bigl(0 \overset{S}{\leftrightarrow} ke_1\bigr) = 1$이고, $(ke_1, (k + 1)e_1) \in \partial^{\to} S$이다. 따라서 $\varphi_1(S) \ge 1$이다.

**(2)** $\varphi_p(S) < 1$인 $S$가 있는 $p$ 전체의 집합을 $U$라 하자. $0 \in U$이다. $p \in U$이고 $0 \le p' \le p$이면 (1)의 단조성에 의해 같은 $S$에서 $\varphi_{p'}(S) \le \varphi_p(S) < 1$이므로 $p' \in U$이다. $p \in U$이고 $\varphi_p(S) < 1$이라 하자. (1)에 의해 $p < 1$이고, $\varphi_p(S)$는 $p$의 연속함수이므로 $p < p' < 1$이고 $\varphi_{p'}(S) < 1$인 $p'$이 있다. 곧 $U$에는 최댓값이 없다. 따라서 $\tilde{p}_c(d) = \sup U$는 $U$에 들지 않는다. $p < \tilde{p}_c(d)$이면 $p < p'$인 $p' \in U$가 있으므로 $p \in U$이다. 이것이 첫 문장이고, 둘째 문장은 그 대우이다. $2dp < 1$인 $p$는 (1)에 의해 $U$에 들므로 $\tilde{p}_c(d) \ge \frac{1}{2d}$이고, $U \subseteq [0, 1]$이므로 $\tilde{p}_c(d) \le 1$이다.

**(3)** $d = 1$이고 $S = \Lambda_n$이면 $\partial^{\to} S$는 $(n, n + 1)$과 $(-n, -n - 1)$의 두 원소로 된 집합이다. $0$이 $\Lambda_n$ 안에서 $n$과 이어지는 것은 정확히 둘 사이의 변 $n$개가 모두 열려 있을 때이고, $-n$도 그렇다. 따라서 $\varphi_p(\Lambda_n) = p(p^n + p^n) = 2p^{n+1}$이다. $n = 0$이어도 맞다. $p < 1$이면 $n$을 크게 하여 이 값을 $1$보다 작게 할 수 있으므로 $p \in U$이고, $\tilde{p}_c(1) = 1$이다.
:::

## 예시와 반례

:::example[점 두 개로 된 집합]
$d = 2$이고 $S = \{0, e_1\}$이라 합시다. $0$에서 밖으로 나가는 순서쌍이 $3$개, $e_1$에서 나가는 것이 $3$개이고 $P_p\bigl(0 \overset{S}{\leftrightarrow} e_1\bigr) = p$이므로 $\varphi_p(S) = p(3 + 3p) = 3p + 3p^2$입니다. $p = \frac{26}{100}$이면 $0.9828$로 $1$보다 작습니다. $S = \{0\}$의 값 $4p = 1.04$로는 이 $p$를 판정할 수 없습니다.
:::

:::counterexample[값이 1 이상인 집합 하나로는 아무것도 알 수 없다]
$d = 1$, $p = \frac{3}{4}$이면 $\varphi_p(\{0\}) = \frac{3}{2} > 1$이지만 $\varphi_p(\Lambda_2) = 2 \cdot \frac{27}{64} = \frac{27}{32} < 1$입니다. $\varphi_p(S) \ge 1$인 $S$가 하나 있다고 해서 $p \ge \tilde{p}_c$인 것은 아닙니다. (2)는 모든 $S$에서 $1$ 이상인 경우를 말합니다.
:::

## 확인 질문

:::check[(1)에서 p = 1 일 때 φ 의 값은 정확히 1 일 수 있을까요?]
$d = 1$이면 $\varphi_1(\Lambda_n) = 2$이고, 일반적으로 $S$에서 $e_1$ 방향으로 나가는 쌍과 $-e_1$ 방향으로 나가는 쌍을 하나씩 찾을 수 있으므로 $\varphi_1(S) \ge 2$입니다. 진술의 $1$은 넉넉한 하한이고, (2)의 증명에는 이것으로 충분합니다.
:::

:::check[점 두 개로 된 집합 {0, e₁} 은 2차원에서 임계값의 하한을 얼마나 올려 주나요?]
$3p + 3p^2 < 1$인 것은 $p < \frac{-3 + \sqrt{21}}{6}$, 약 $0.2638$일 때입니다. 따라서 $\tilde{p}_c(2) \ge 0.263$이고, $\{0\}$에서 얻는 $\frac{1}{4}$보다 조금 큽니다.
:::
