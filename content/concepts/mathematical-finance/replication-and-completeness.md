---
title: 복제와 완비 시장
title_en: Replication and Complete Markets
aliases: [청구권, 조건부 청구권, 복제할 수 있는 청구권, 복제 포트폴리오, 완비 시장, 불완비 시장, 자산가격 제2 기본정리, contingent claim, attainable claim, replicating portfolio, complete market, second fundamental theorem of asset pricing]
kind: theorem
field: mathematical-finance
msc: ["91G20", "15A06"]
level: undergrad
summary: 상태마다 받을 금액을 적은 벡터를 청구권이라 하고, 포트폴리오의 보수로 나타낼 수 있으면 복제할 수 있다고 한다. 모든 청구권을 복제할 수 있는 시장이 완비 시장이며, 이것은 보수행렬의 계수가 상태의 개수와 같다는 것이다. 차익거래가 없을 때 청구권을 복제할 수 있는 것은 정확히 모든 상태가격이 그 청구권에 같은 값을 매길 때이고, 시장이 완비인 것은 정확히 상태가격 벡터가 하나뿐일 때이다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, maximum-of-finite-set, matrix, matrix-vector-product, transpose, rank-of-a-matrix, standard-basis, standard-inner-product, orthogonal-complement, dimension-of-subspace, subspace, componentwise-order-on-rn, one-period-market, fundamental-theorem-one-period]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, 1.1 Notation and Definitions, Definition 3, p.2; Remark 1, p.3; Definition 9, p.4; 1.2 Pricing in Single-Period Models, Theorem 6, Example 6, p.7; Example 7, pp.7–8; Theorem 7 과 증명, 그 뒤의 Remark, p.8"
    checked: original
    note: "출처의 Theorem 6 이 (1)이고 Theorem 7 이 (5)이다. 출처의 Theorem 7 은 가격이 늘 양수인 자산이 있다고 가정하고 위험중립 확률로 적으며, 이 항목은 그런 자산을 가정하지 않고 상태가격 벡터로 적는다. 출처의 증명은 복제할 수 없는 청구권이 있을 때 위험중립 확률 하나를 조금 움직여 다른 하나를 만든다. 이 항목의 (4)도 같은 방법을 상태가격 벡터에 쓴다. 증명 뒤의 Remark 는 이때 그 청구권의 값이 두 확률에서 다르다고 적는다. Remark 1 은 상태 하나에서만 1 을 주는 증권을 복제할 수 있으면 그 가격이 그 상태의 상태가격이라는 것으로, (5)의 끝과 같다. Example 6 은 상태가 넷이고 자산이 셋이라 완비가 아닌 시장, Example 7 은 거기에 자산 하나를 더한 완비 시장이다."
  - ref: riedel-finance-without-probabilistic-prior
    loc: "3.1 Claims and No Arbitrage Prices, Definition 3.1, Corollary 3.2, pp.10–11"
    checked: original
    note: "출처는 어떤 수를 청구권의 가격으로 하여 시장을 넓혔을 때 차익거래가 없으면 그 수를 청구권의 무차익 가격이라 한다. 이 항목은 복제할 수 있는 청구권에만 무차익 가격이라는 말을 쓴다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "4.2 2nd Fundamental Theorem of Asset Pricing, Definition 4.2.1, Theorem 4.2.2, p.72"
    checked: original
    note: "출처는 여러 시기의 일반적인 시장에 대해 완비 시장의 정의와 (5)에 해당하는 정리를 적는다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Pricing/AttainableClaims.lean, exists_isEMM_integral_lt_and_gt_of_not_isAttainableClaim (152–155줄), isAttainableClaim_iff_emmPrice_eq (192–195줄), attainableClaim_characterization (230–241줄)"
    checked: original
    note: "출처는 상태가 유한 개인 여러 시기의 시장에서 할인한 청구권을 다룬다. 첫째 정리는 복제할 수 없는 청구권의 위험중립 기댓값마다 그보다 작은 것과 큰 것이 있다는 것으로 (4)에, 나머지 둘은 복제할 수 있는 것과 모든 위험중립 기댓값이 같은 것이 서로 같은 말이라는 것을 담고 있어 (3)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$m$, $n$이 자연수이고 $(S, D)$가 상태가 $m$개, 자산이 $n$개인 [[one-period-market|한 시기의 유한 시장]]이라 하자. 상태가격 벡터와 그 전체의 집합 $\Psi$는 [[fundamental-theorem-one-period|한 시기의 자산가격 기본정리]]의 것이고, $\operatorname{rank} D$는 [[rank-of-a-matrix|행렬의 계수]]이다.

**청구권과 복제.** $H \in \mathbb{R}^m$을 **청구권**(contingent claim)이라 한다. $H_j$는 상태 $j$에서 받는 금액이고, 음수이면 내는 금액이다. $D\theta = H$인 포트폴리오 $\theta \in \mathbb{R}^n$을 $H$의 **복제 포트폴리오**(replicating portfolio)라 하고, 그런 $\theta$가 있으면 $H$를 **복제할 수 있다**(attainable)고 한다. 모든 청구권 $H \in \mathbb{R}^m$을 복제할 수 있으면 시장을 **완비 시장**(complete market)이라 하고, 그렇지 않으면 **불완비 시장**(incomplete market)이라 한다.

다음이 성립한다.

1. (계수) 시장이 완비 시장인 것은 정확히 $\operatorname{rank} D = m$일 때이다. 따라서 완비 시장이면 $n \ge m$이다.

(2)–(5)에서는 시장에 차익거래가 없다고 한다.

2. (복제 비용) $H$를 복제할 수 있으면 $H$의 모든 복제 포트폴리오의 비용이 같고, 그 값은 모든 $\psi \in \Psi$에서 $\langle \psi, H \rangle$이다. 이 값을 $H$의 **무차익 가격**(no-arbitrage price)이라 한다.
3. (복제할 수 있는 청구권) $H$를 복제할 수 있는 것은 정확히 $\langle \psi, H \rangle$가 $\psi \in \Psi$에 관계없이 같은 값일 때이다.
4. (복제할 수 없는 청구권) $H$를 복제할 수 없고 $\psi \in \Psi$이면
   $$
   \langle \psi^-, H \rangle < \langle \psi, H \rangle < \langle \psi^+, H \rangle
   $$
   인 $\psi^-, \psi^+ \in \Psi$가 있다.
5. (**완비 시장과 상태가격**) 시장이 완비 시장인 것은 정확히 $\Psi$의 원소가 하나일 때이다. 이때 그 원소를 $\psi$라 하면 모든 청구권 $H$의 무차익 가격은 $\langle \psi, H \rangle$이고, 특히 상태 $j$에서만 $1$을 주는 청구권 $e_j$의 무차익 가격은 $\psi_j$이다.
:::

:::english
Let $m$, $n$ be natural numbers and $(S, D)$ a one-period finite market with $m$ states and $n$ assets. $\Psi$ is the set of all state price vectors, and $\operatorname{rank} D$ is the rank of $D$.

**Claims and replication.** A vector $H \in \mathbb{R}^m$ is called a **contingent claim**. $H_j$ is the amount received in state $j$; if it is negative, it is paid. A portfolio $\theta \in \mathbb{R}^n$ with $D\theta = H$ is called a **replicating portfolio** of $H$, and $H$ is said to be **attainable** if such a $\theta$ exists. If every claim $H \in \mathbb{R}^m$ is attainable, the market is called a **complete market**; otherwise it is an **incomplete market**.

The following hold.

1. (Rank) The market is complete exactly when $\operatorname{rank} D = m$. Hence $n \ge m$ in a complete market.

In (2)–(5) the market is assumed to have no arbitrage.

2. (Cost of replication) If $H$ is attainable, all replicating portfolios of $H$ have the same cost, and this value is $\langle \psi, H \rangle$ for every $\psi \in \Psi$. It is called the **no-arbitrage price** of $H$.
3. (Attainable claims) $H$ is attainable exactly when $\langle \psi, H \rangle$ has the same value for all $\psi \in \Psi$.
4. (Claims that are not attainable) If $H$ is not attainable and $\psi \in \Psi$, then there are $\psi^-, \psi^+ \in \Psi$ with
   $$
   \langle \psi^-, H \rangle < \langle \psi, H \rangle < \langle \psi^+, H \rangle.
   $$
5. (**Completeness and state prices**) The market is complete exactly when $\Psi$ has exactly one element. In that case, if $\psi$ is this element, the no-arbitrage price of every claim $H$ is $\langle \psi, H \rangle$; in particular the claim $e_j$, which pays $1$ in state $j$ only, has the no-arbitrage price $\psi_j$.
:::

## 직관

청구권은 "상태마다 얼마를 준다"는 약속입니다. 시장에 이미 있는 자산을 섞어 똑같은 약속을 만들 수 있으면 약속의 값은 섞는 데 든 비용입니다. 두 약속이 모든 상태에서 같은데 값이 다르면 차익거래가 생기기 때문입니다.

$D\theta = H$는 식이 $m$개, 미지수가 $n$개인 연립일차방정식입니다. 오른쪽이 무엇이든 풀린다는 것이 완비 시장이므로 계수의 조건이 나오고, 자산이 상태보다 적으면 완비 시장이 될 수 없습니다.

상태가격 쪽에서 보면 미지수의 역할이 바뀝니다. $D^T\psi = S$는 식이 $n$개, 미지수가 $m$개입니다. 차익거래가 없는 시장에 복제할 수 없는 청구권이 있으면 이 방정식의 해를 조금 움직일 자리가 남고, 그 움직임이 그 청구권에 매기는 값을 바꿉니다. 자산의 가격만으로는 그 청구권의 값이 정해지지 않는 것입니다.

여기서 "복제"는 포트폴리오로 같은 보수를 만든다는 뜻이며, 양자정보나 생물의 모형에서 쓰는 복제와 관계가 없습니다.

## 증명

:::idea
(4)가 핵심이다. $H$가 $D$의 열공간에 들지 않으면 열공간에 수직이면서 $H$에는 수직이 아닌 $\lambda$가 있다. $\lambda$ 방향으로 $\psi$를 움직여도 $D^T\psi = S$는 그대로이고, 조금만 움직이면 모든 성분이 양수인 채로 있다.
:::

:::hint
$E = \{D\theta : \theta \in \mathbb{R}^n\}$은 $\mathbb{R}^m$의 부분공간입니다. $(E^\perp)^\perp = E$를 쓰면 $H \notin E$일 때 $\langle \lambda, H \rangle \ne 0$인 $\lambda \in E^\perp$가 나옵니다.
:::

:::proof
**(1)의 증명.** 완비 시장이라는 것은 $\theta$를 $D\theta$로 보내는 함수 $\mathbb{R}^n \to \mathbb{R}^m$이 전사라는 말이므로 [[rank-of-a-matrix|행렬의 계수]]의 (3)에 의해 $\operatorname{rank} D = m$과 같다. 행렬의 계수의 (1)에 의해 $\operatorname{rank} D \le n$이므로 이때 $m \le n$이다.

이제 시장에 차익거래가 없다고 하자. 기본정리의 (1)에 의해 $\Psi \ne \emptyset$이다.

**(2)의 증명.** $D\theta = H$이면 기본정리의 (1)에 의해 모든 $\psi \in \Psi$에서 $\langle S, \theta \rangle = \langle \psi, D\theta \rangle = \langle \psi, H \rangle$이다. 오른쪽은 $\theta$에 관계없으므로 모든 복제 포트폴리오의 비용이 같고, 왼쪽은 $\psi$에 관계없으므로 그 값은 모든 $\psi \in \Psi$에서 $\langle \psi, H \rangle$이다.

**(4)의 증명.** $E = \{D\theta : \theta \in \mathbb{R}^n\}$은 [[matrix-vector-product|행렬과 벡터의 곱]]의 (6)에 의해 $D$의 열들이 생성하는 $\mathbb{R}^m$의 [[subspace|부분공간]]이고 [[dimension-of-subspace|유한차원]]이다. $H$를 복제할 수 없으므로 $H \notin E$이다. [[orthogonal-complement|직교 여공간]]의 (5)에 의해 $(E^\perp)^\perp = E$이므로 $\langle \lambda, H \rangle \ne 0$인 $\lambda \in E^\perp$가 있다. 필요하면 $\lambda$를 $-\lambda$로 바꾸어 $\langle \lambda, H \rangle > 0$이라 하자.

모든 $\theta$에서 $\langle D^T\lambda, \theta \rangle = \langle \lambda, D\theta \rangle = 0$이므로([[standard-inner-product|표준내적]]의 (4)) $\theta = D^T\lambda$로 두면 $D^T\lambda = 0$이다. $\lambda \ne 0$이므로 [[maximum-of-finite-set|유한집합의 최댓값]] $\mu = \max\{|\lambda_1|, \dots, |\lambda_m|\}$은 양수이고, $\psi > 0$이므로 $\rho = \min\{\psi_1, \dots, \psi_m\}$도 양수이다. $\varepsilon = \rho/(2\mu) > 0$으로 두면 모든 $j$에서 $|\varepsilon\lambda_j| \le \rho/2 < \psi_j$이므로
$$
\psi^+ = \psi + \varepsilon\lambda > 0, \quad \psi^- = \psi - \varepsilon\lambda > 0
$$
이다. $D^T\psi^{\pm} = S \pm \varepsilon D^T\lambda = S$이므로 $\psi^+, \psi^- \in \Psi$이고, $\langle \psi^{\pm}, H \rangle = \langle \psi, H \rangle \pm \varepsilon\langle \lambda, H \rangle$이다.

**(3)의 증명.** $H$를 복제할 수 있으면 (2)에 의해 값이 모두 같다. 복제할 수 없으면 $\Psi \ne \emptyset$이므로 (4)에 의해 값이 서로 다른 $\Psi$의 원소들이 있다.

**(5)의 증명.** 시장이 완비 시장이고 $\psi, \psi' \in \Psi$라 하자. $e_j$를 복제할 수 있으므로 (2)에 의해 $\psi_j = \langle \psi, e_j \rangle = \langle \psi', e_j \rangle = \psi'_j$이다. 모든 $j$에서 그러하므로 $\psi = \psi'$이고, $\Psi \ne \emptyset$이므로 $\Psi$의 원소는 하나이다. 거꾸로 $\Psi$의 원소가 하나이면 모든 $H$에서 (3)의 조건이 성립하므로 모든 청구권을 복제할 수 있다. 가격에 관한 말은 (2)이다.
:::

## 예시와 반례

:::example[완비 시장에서 복제하기]
$$
S = (1, 4), \quad D = \begin{pmatrix} 5/4 & 6 \\ 5/4 & 3 \end{pmatrix}
$$
의 상태가격 벡터는 $(\frac{8}{15}, \frac{4}{15})$ 하나이므로 완비 시장입니다. $H = (2, 0)$을 복제하려면
$$
\begin{aligned}
\tfrac{5}{4}\theta_1 + 6\theta_2 &= 2, \\
\tfrac{5}{4}\theta_1 + 3\theta_2 &= 0
\end{aligned}
$$
을 풉니다. $\theta_2 = \frac{2}{3}$, $\theta_1 = -\frac{8}{5}$이고 비용은 $-\frac{8}{5} + \frac{8}{3} = \frac{16}{15}$입니다. 상태가격으로 계산해도 $2 \cdot \frac{8}{15} = \frac{16}{15}$입니다.
:::

:::example[불완비 시장]
상태가 셋이고 자산이 하나인 시장 $S = e_1$, $D = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$의 상태가격 벡터는 성분이 모두 양수이고 합이 $1$인 벡터들입니다. 복제할 수 있는 청구권은 세 성분이 같은 것뿐입니다. $H = (1, 0, 0)$의 값 $\langle \psi, H \rangle = \psi_1$은 $0$과 $1$ 사이의 모든 수가 됩니다.
:::

:::counterexample[차익거래가 있는 시장에서 (3)과 (5)]
$$
S = (1, 3), \quad D = \begin{pmatrix} 1 & 3 \\ 1 & 1 \end{pmatrix}
$$
은 $\operatorname{rank} D = 2$이므로 완비 시장입니다. 그런데 $D^T\psi = S$의 해는 $(1, 0)$뿐이라 $\Psi = \emptyset$이고, $\Psi$의 원소가 하나라는 말은 거짓입니다. 또 $S = (1, 2)$, $D = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$이면 $\Psi = \emptyset$이므로 (3)의 조건은 견줄 것이 없어 모든 $H$에서 성립하지만, $H = (1, 0)$을 복제할 수 없습니다.
:::

## 확인 질문

:::check[완비 시장에 자산을 하나 더 넣으면 완비 시장입니까?]
그렇습니다. 본래의 복제 포트폴리오에서 새 자산의 양을 $0$으로 두면 됩니다. 본래의 시장에 차익거래가 없더라도 새 자산의 가격이 그 보수의 무차익 가격과 다르면 넓힌 시장에는 차익거래가 생깁니다.
:::

:::check[차익거래가 없는 불완비 시장의 상태가격 벡터는 몇 개입니까?]
무한히 많습니다. (4)에 의해 서로 다른 $\psi, \psi' \in \Psi$가 있고, $\Psi$는 볼록집합이므로 $0 \le t \le 1$인 모든 $t$에서 $(1 - t)\psi + t\psi' \in \Psi$입니다. $\psi \ne \psi'$이므로 이 벡터들은 서로 다릅니다.
:::
