---
title: 여러 시기의 완비 시장
title_en: Complete Multi-Period Market
aliases: [완비 시장, 자산가격의 제2 기본정리, 마디마다의 완비성, 다음 역사의 개수, complete market, second fundamental theorem of asset pricing, backward recursion]
kind: theorem
field: mathematical-finance
msc: ["91G20"]
level: undergrad
summary: 모든 청구권을 복제할 수 있는 시장을 완비 시장이라 한다. 상태가 마지막 역사로 구별되고 차익거래가 없는 시장이 완비인 것은 위험중립 확률이 하나뿐인 것과 같음을 증명한다. 완비성을 역사마다의 한 시기의 연립방정식으로 판정하고, 이것에서 다음 역사의 개수가 자산의 개수를 넘지 못한다는 것을 얻는다.
requires: [multi-period-market, fundamental-theorem-multi-period, arbitrage-free-price-process, conditional-expectation-as-a-function, matrix-vector-product, orthogonal-complement, rank-nullity-theorem, mathematical-induction]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, 2.1 의 Definition 17 (p.11), 2.2 의 Proposition 11, Exercise 8, Theorem 12 (p.12), 3 Examples 의 Example 9 의 Q2 (p.15)"
    checked: original
    note: "Theorem 12 가 (1)의 (가)와 (다)이고, 출처는 Proposition 11 로 한 시기의 정리에 돌려 증명한다. Proposition 11 은 시장이 완비인 것과 그 안의 모든 한 시기의 모형이 완비인 것이 같다는 것이며 증명은 Exercise 8 로 남긴다. (2)가 그것이다. Example 9 의 Q2 는 상태 아홉, 자산 셋인 두 시기의 나무가 완비임을, 위험중립 확률이 하나뿐이라는 것과 마디마다의 보수행렬의 계수로 답한다. (1)과 (2)의 판정을 쓴 것이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Pricing/FTAP/FTAPComplete.lean, isCompleteMarket_of_unique (71–74줄), ftap_two (120–122줄)"
    checked: original
    note: "출처는 위험자산이 하나이고 마지막 시각에 모든 정보가 드러나는 시장에서 (1)의 (가)와 (다)가 같음을 증명한다. 위험중립 확률이 하나뿐이면 완비라는 방향을, 이득과 상수로 된 부분공간에 수직인 방향으로 확률을 조금 움직여 얻는 것이 이 항목이 쓰는 복제의 판정과 같다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "4.2절 2nd Fundamental Theorem of Asset Pricing, Definition 4.2.1, Theorem 4.2.2 (p.72)"
    checked: original
    note: "출처는 차익거래가 없는 시장에서 모든 파생상품을 복제할 수 있는 것을 완비라 하고, 그것이 위험중립 확률이 하나뿐인 것과 같다는 정리를 시장의 모형을 정하지 않고 증명 없이 적는다. (1)의 (가)와 (다)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
유한 시장, 상태의 집합 $\Omega$, 역사의 자료 $Z_0, \dots, Z_N$, 자산 $0, \dots, d$, 할인가격 $X^i_t$, $h$의 다음 역사의 집합 $C(h)$, 시각 $t$까지로 정해지는 함수 $Y$의 역사 $k$에서의 값 $Y(k)$, 공간 $\mathcal{G}$, 모든 값이 $1$인 함수 $\mathbf{1}$은 [[multi-period-market|여러 시기의 유한 시장]]의 것이고, 위험중립 확률의 집합 $\mathcal{M}$은 [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]], 청구권과 복제는 [[arbitrage-free-price-process|차익거래가 없는 가격 과정]]의 것이다.

시장에 차익거래가 없고, 서로 다른 상태는 마지막 역사가 다르다고 하자. 곧 $\omega \ne \omega'$이면 $Z_{\le N}(\omega) \ne Z_{\le N}(\omega')$이다. 그러면 모든 함수 $\Omega \to \mathbb{R}$가 청구권이다.

**완비 시장.** 모든 청구권을 복제할 수 있으면 이 시장을 **완비 시장**(complete market)이라 한다.

다음이 성립한다.

1. (**완비 시장의 판정**) 다음 셋은 서로 같은 말이다.
   - (가) 완비 시장이다.
   - (나) 모든 함수 $\Omega \to \mathbb{R}$는 실수 $a$와 $G \in \mathcal{G}$로 $a\mathbf{1} + G$의 꼴로 쓸 수 있다.
   - (다) $\mathcal{M}$의 원소는 하나뿐이다.
2. (역사마다의 판정) 완비 시장인 것은 정확히 $1 \le t \le N$인 모든 $t$와 모든 $h \in Z_{\le t-1}(\Omega)$, 모든 함수 $f : C(h) \to \mathbb{R}$에 대하여
   $$
   a_0 + \sum_{i=1}^{d} a_iX^i_t(k) = f(k)
   $$
   가 모든 $k \in C(h)$에서 성립하는 실수 $a_0, \dots, a_d$가 있을 때이다.
3. (다음 역사의 개수) 완비 시장이면 $1 \le t \le N$인 모든 $t$와 모든 $h \in Z_{\le t-1}(\Omega)$에서 $|C(h)| \le d + 1$이고, $|\Omega| \le (d + 1)^N$이다.
:::

:::english
We use the notation of multi-period finite markets (states $\Omega$, history data $Z_0, \dots, Z_N$, assets $0, \dots, d$, discounted prices $X^i_t$, the set $C(h)$ of next histories of $h$, the value $Y(k)$ at a history $k$ of a function determined by time $t$, the space $\mathcal{G}$, the constant function $\mathbf{1}$), the set $\mathcal{M}$ of risk-neutral probabilities, and claims and replication.

Assume that the market has no arbitrage and that different states have different final histories: $\omega \ne \omega'$ implies $Z_{\le N}(\omega) \ne Z_{\le N}(\omega')$. Then every function $\Omega \to \mathbb{R}$ is a claim.

**Complete market.** The market is **complete** if every claim is attainable.

1. (**Criterion for completeness**) The following are equivalent: (a) the market is complete; (b) every function $\Omega \to \mathbb{R}$ has the form $a\mathbf{1} + G$ with $a \in \mathbb{R}$ and $G \in \mathcal{G}$; (c) $\mathcal{M}$ has only one element.
2. (Criterion at each history) The market is complete exactly when for all $1 \le t \le N$, all $h \in Z_{\le t-1}(\Omega)$ and all functions $f : C(h) \to \mathbb{R}$ there are reals $a_0, \dots, a_d$ with $a_0 + \sum_{i=1}^{d} a_iX^i_t(k) = f(k)$ for $k \in C(h)$.
3. (Number of next histories) If the market is complete, then $|C(h)| \le d + 1$ for all $1 \le t \le N$ and $h \in Z_{\le t-1}(\Omega)$, and $|\Omega| \le (d + 1)^N$.
:::

## 직관

역사 하나에 서서 다음 시각을 바라보면, 다음 역사마다 원하는 금액이 적힌 표가 있습니다. 가진 도구는 자산 $d + 1$개의 양입니다. 표의 칸이 도구보다 많으면 모든 표를 맞출 수는 없습니다. 그래서 완비 시장에서는 한 마디에서 갈라지는 가지가 $d + 1$개를 넘지 못합니다.

거꾸로 어느 마디에서나 표를 맞출 수 있으면 뒤에서부터 차례로 내려오면 됩니다. 마지막 시각의 보수를 보고, 그것을 만들 수 있는 시각 $N - 1$의 금액을 역사마다 구하고, 그 금액을 새 목표로 삼아 한 시각 앞으로 옵니다. 시각 $0$에 이르면 처음에 드는 금액과 전략이 모두 정해집니다.

(1)의 (다)는 같은 사실을 확률로 본 것입니다. 가격이 확률을 하나로 못박을 만큼 자산이 많다는 것과, 모든 보수를 만들 수 있을 만큼 자산이 많다는 것이 같습니다. 이 판정은 차익거래가 없다는 가정 아래에서만 쓸 수 있습니다. 차익거래가 있으면 $\mathcal{M}$은 공집합입니다.

## 증명

:::idea
(1)은 복제의 판정을 모든 청구권에 쓴 것이다. (2)의 한 방향은 시각 $t$에 정해지는 함수를 복제하고 그 가치를 본다. 다른 방향은 시각 $N$에서 거꾸로 내려오며 연립방정식을 푼다.
:::

:::hint
(2)에서 연립방정식의 해가 여럿일 수 있다. 계수 행렬의 핵에 수직인 해는 하나뿐이므로 그것을 쓴다.
:::

:::proof
마지막 역사가 상태를 구별하므로 모든 함수는 시각 $N$까지로 정해진다. 곧 모든 함수가 청구권이다.

**(1)** $S^0_N > 0$이므로 $H$가 모든 함수를 나타내면 $H/S^0_N$도 모든 함수를 나타낸다. 따라서 [[arbitrage-free-price-process|차익거래가 없는 가격 과정]]의 (1)의 앞부분에 의해 (가)와 (나)는 같은 말이다.

(가)를 가정하자. 차익거래가 없으므로 $\mathcal{M} \ne \emptyset$이다. $\omega \in \Omega$마다 $H = S^0_N\chi_{\{\omega\}}$를 복제할 수 있으므로 같은 항목의 (1)에 의해 $\mathbb{E}_q(\chi_{\{\omega\}}) = q(\omega)$는 모든 $q \in \mathcal{M}$에서 같다. 그러므로 $\mathcal{M}$의 원소는 하나뿐이다. (다)를 가정하면 모든 청구권 $H$에서 $\mathbb{E}_q(H/S^0_N)$은 모든 $q \in \mathcal{M}$에서 같으므로 다시 (1)에 의해 (가)이다.

**(2)** 완비 시장이라 하고 $t$, $h$, $f$가 주어졌다고 하자. 함수 $F : \Omega \to \mathbb{R}$를 $Z_{\le t-1}(\omega) = h$이면 $F(\omega) = f(Z_{\le t}(\omega))$, 아니면 $F(\omega) = 0$으로 정한다. $F$는 시각 $t$까지로 정해진다. $S^0_NF$를 복제하는 자기조달 거래 전략 $\theta$와 $q \in \mathcal{M}$을 잡으면, 차익거래가 없는 가격 과정의 (2)와 [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 (3)에 의해
$$
\frac{V_t(\theta)}{S^0_t} = \mathbb{E}_q(F \mid Z_{\le t}) = F
$$
이다. [[multi-period-market|여러 시기의 유한 시장]]의 (1)의 (iii)을 $t$와 $t - 1$에서 쓰면
$$
F = \frac{V_{t-1}(\theta)}{S^0_{t-1}} + \sum_{i=1}^{d} \theta^i_t(X^i_t - X^i_{t-1})
$$
이다. $V_{t-1}(\theta)/S^0_{t-1}$, $\theta^i_t$, $X^i_{t-1}$은 시각 $t - 1$까지로 정해지므로 $\{Z_{\le t-1} = h\}$에서 상수이다. 이 상수들로 $a_i = \theta^i_t(h)$($1 \le i \le d$)와 $a_0 = (V_{t-1}(\theta)/S^0_{t-1})(h) - \sum_{i=1}^{d} a_iX^i_{t-1}(h)$를 두면 모든 $k \in C(h)$에서 $f(k) = a_0 + \sum_{i=1}^{d} a_iX^i_t(k)$이다.

거꾸로 진술의 조건이 성립한다고 하고 $H$를 청구권이라 하자. $t$와 $h \in Z_{\le t-1}(\Omega)$마다 $C(h)$의 원소를 늘어놓고, $k \in C(h)$의 행이 $(1, X^1_t(k), \dots, X^d_t(k))$인 행렬을 $B_h$라 하자. 조건은 $f \in \mathbb{R}^{|C(h)|}$마다 $B_ha = f$인 $a = (a_0, \dots, a_d)$가 있다는 것이다. $a$를 $B_ha$로 보내는 선형사상 $T_{B_h}$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 것이다. 이런 $a$ 가운데 $T_{B_h}$의 핵의 직교 여공간에 있는 것은 정확히 하나이다. $a$가 해이면 $a$에서 그 핵으로의 직교사영을 뺀 것이 그런 해이고([[orthogonal-complement|직교 여공간]]의 (3)), 그런 두 해의 차는 핵과 그 직교 여공간에 함께 있으므로 $0$이다(같은 항목의 (2)). 이 해를 $a(h, f)$로 쓴다. 이것은 $h$와 $f$로 정해진다.

시각 $N$에서 거꾸로 $Y_N, \dots, Y_0$과 $\theta^i_t$($1 \le i \le d$)를 정한다. $Y_N = H/S^0_N$이다. $1 \le t \le N$이고 시각 $t$까지로 정해지는 $Y_t$가 있으면, $h \in Z_{\le t-1}(\Omega)$마다 $C(h)$로 제한한 $Y_t$의 값을 $f$로 하여 $a = a(h, f)$를 얻고, $\{Z_{\le t-1} = h\}$에서
$$
\begin{aligned}
\theta^i_t &= a_i \quad (1 \le i \le d), \\
Y_{t-1} &= a_0 + \sum_{i=1}^{d} a_iX^i_{t-1}(h)
\end{aligned}
$$
로 정한다. 둘 다 시각 $t - 1$까지로 정해지고, $Y_t = a_0 + \sum_{i=1}^{d} a_iX^i_t$이므로
$$
Y_t - Y_{t-1} = \sum_{i=1}^{d} \theta^i_t(X^i_t - X^i_{t-1})
$$
이다. 더하면 $H/S^0_N = Y_N = Y_0 + G_N(\theta)$이고 $Y_0$은 상수이다. 마지막 할인 이득은 $\mathcal{G}$의 원소이므로 차익거래가 없는 가격 과정의 (1)에 의해 $H$를 복제할 수 있다.

**(3)** (2)에 의해 $T_{B_h} : \mathbb{R}^{d+1} \to \mathbb{R}^{|C(h)|}$는 전사이므로 [[rank-nullity-theorem|차원 정리]]에 의해 $|C(h)| \le d + 1$이다. $Z_0$이 상수함수이므로 $|Z_{\le 0}(\Omega)| = 1$이고, $Z_{\le t}(\Omega)$는 $h \in Z_{\le t-1}(\Omega)$에 걸친 $C(h)$들의 합집합이므로 $|Z_{\le t}(\Omega)| \le (d + 1)|Z_{\le t-1}(\Omega)|$이다. $t$에 관한 [[mathematical-induction|수학적 귀납법]]으로 $|Z_{\le N}(\Omega)| \le (d + 1)^N$이고, $Z_{\le N}$이 단사이므로 왼쪽은 $|\Omega|$이다.
:::

## 예시와 반례

:::example[두 시기에 걸친 거꾸로 계산]
$\Omega = \{1, 2, 3, 4\}$, $N = 2$, $d = 1$이고 시각 $1$에는 $\omega \in \{1, 2\}$인지만, 시각 $2$에는 $\omega$가 드러나며, $S^0_t = \mathbf{1}$, $S^1_0 = 4$, $S^1_1 = (6, 6, 3, 3)$, $S^1_2 = (8, 5, 5, 2)$라 합시다. $H = (4, 1, 1, 0)$을 복제해 봅니다.

시각 $1$의 가격이 $6$인 역사에서는 $a_0 + 8a_1 = 4$, $a_0 + 5a_1 = 1$을 풀어 $a_1 = 1$, $a_0 = -4$이고 $Y_1 = -4 + 6 = 2$입니다. 가격이 $3$인 역사에서는 $a_0 + 5a_1 = 1$, $a_0 + 2a_1 = 0$에서 $a_1 = 1/3$, $a_0 = -2/3$이고 $Y_1 = 1/3$입니다. 시각 $0$에서는 $a_0 + 6a_1 = 2$, $a_0 + 3a_1 = 1/3$에서 $a_1 = 5/9$, $a_0 = -4/3$이고 $Y_0 = -4/3 + 20/9 = 8/9$입니다.
:::

:::counterexample[가지가 둘뿐이어도 완비가 아닌 경우]
(3)의 역은 성립하지 않습니다. $N = 1$, $d = 1$, $\Omega = \{1, 2\}$, $Z_1(\omega) = \omega$이고 모든 가격이 $1$이면 다음 역사는 $2 = d + 1$개이지만 만들 수 있는 보수는 두 상태에서 같은 금액뿐입니다. $\mathcal{M}$은 모든 값이 양수인 확률 질량 함수 전체입니다.
:::

:::counterexample[마지막 역사가 상태를 구별하지 못할 때]
$N = 1$, $d = 1$이고 $\Omega = \{1, 2\}$, $Z_1$이 상수함수이면 가격은 상태를 구별할 수 없고 청구권도 상수뿐입니다. 모든 가격이 $1$이면 모든 청구권을 복제할 수 있지만 $\mathcal{M}$의 원소는 여럿입니다. (1)에는 상태가 마지막 역사로 구별된다는 가정이 있어야 합니다.
:::

## 확인 질문

:::check[자산이 둘(d = 1)이고 세 시기인 완비 시장의 상태는 많아야 몇 개일까요?]
(3)에 의해 $2^3 = 8$개입니다. 어느 역사에서나 다음 역사가 둘이고 다음 할인가격이 서로 다르면 꼭 $8$개가 됩니다.
:::

:::check[어느 역사의 다음 역사가 하나뿐이면 그 자리의 조건은 언제나 성립할까요?]
그렇습니다. $a_0 = f(k)$로 두고 나머지를 $0$으로 두면 됩니다. 그런 자리는 완비성을 막지 않습니다.
:::
