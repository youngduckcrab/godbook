---
title: 한 시기의 자산가격 기본정리
title_en: Fundamental Theorem of Asset Pricing (One Period)
aliases: [자산가격결정의 기본정리, 자산가격 제1 기본정리, 상태가격, 상태가격 벡터, 위험중립 확률, 동치 마팅게일 측도, first fundamental theorem of asset pricing, FTAP, state price vector, risk-neutral probability, equivalent martingale measure]
kind: theorem
field: mathematical-finance
msc: ["91G20", "91G10"]
level: undergrad
summary: 한 시기의 유한 시장에 차익거래가 없는 것은 정확히 모든 성분이 양수인 상태가격 벡터가 있을 때이다. 상태마다 양수인 값을 매겨 모든 자산의 가격을 보수의 가중합으로 쓸 수 있다는 뜻이다. 보수가 일정한 포트폴리오가 있으면 상태가격은 위험중립 확률로 바뀌고, 가격은 할인한 보수의 평균이 된다. 슈팀케의 보조정리로 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, matrix, matrix-vector-product, transpose, standard-basis, standard-inner-product, rn-identifications-and-concatenation, componentwise-order-on-rn, polyhedron, matrix-game, convex-set, farkas-lemma, stiemke-lemma, sum-over-a-finite-set, discrete-probability-space, expectation, injective-surjective-bijective, one-period-market]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, 1.1 Notation and Definitions, Definition 5, 6, p.3; Definition 8, p.4; 1.2 Pricing in Single-Period Models, Proposition 1, Exercise 3, Theorem 2, p.5; Theorem 4, pp.6–7; Theorem 5, p.7"
    checked: original
    note: "출처의 Theorem 4 가 (1)이고, Theorem 2 와 식 (4)가 (3)의 대응이다. 출처는 가격이 모든 시각에 양수인 자산 하나를 기준자산으로 잡아 위험중립 확률을 정의하고(Definition 8), 이 항목은 기준을 포트폴리오로 넓혔다. (1)의 증명은 출처와 같이 보수행렬에 가격의 음수를 한 행으로 붙인 행렬을 쓴다. 출처의 Proposition 1 은 증명을 연습문제로 둔다(Exercise 2). Exercise 3 은 확률이 모두 양수라는 조건을 빼면 Proposition 1 이 성립하지 않음을 확인하라고 한다. 반례 '$0$인 성분이 있는 해만 있는 시장'과 같은 발상이다."
  - ref: riedel-finance-without-probabilistic-prior
    loc: "2.2 The Fundamental Theorem, Definition 2.2, Theorem 2.3, p.6 (증명은 pp.6–8)"
    checked: original
    note: "출처의 Theorem 2.3 은 상태의 집합이 폴란드 공간이고 보수가 연속인 시장에서, 차익거래가 없는 것과 모든 열린집합에 양수를 주는 마팅게일 측도가 있는 것이 같다는 것이다. 상태가 유한 개이면 그 조건은 모든 상태의 확률이 양수라는 것이다. 출처의 시장에는 가격과 보수가 1 인 자산이 있어 할인이 필요 없다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "4.1 1st Fundamental Theorem of Asset Pricing, Theorem 4.1.2, p.68"
    checked: original
    note: "출처는 여러 시기의 일반적인 시장에 대해 진술만 적는다. 이 항목은 그 한 시기 유한한 경우이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Pricing/FTAP/FTAPMultiState.lean, HasEMMMultiState (124줄부터), HasArbitrageMultiState (133줄부터), hasEMM_multi_iff_not_hasArbitrage (277–279줄)"
    checked: original
    note: "출처는 상태와 자산이 유한 개인 시장을 초과수익의 행렬로 적는다. 모든 자산의 초과수익의 평균이 0 이 되는 양수인 확률이 있는 것과, 초과수익이 모든 상태에서 0 이상이고 어떤 상태에서 양수인 포트폴리오가 없는 것이 같다고 증명한다. 무위험 자산이 있을 때의 (1)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$m$, $n$이 자연수이고 $(S, D)$가 상태가 $m$개, 자산이 $n$개인 [[one-period-market|한 시기의 유한 시장]]이라 하자. 비용 $\langle S, \theta \rangle$, 보수 $D\theta$, 차익거래는 그 항목의 것이다. $D^T$는 [[transpose|전치행렬]], 벡터 사이의 $\le$와 $<$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]], $\mathbf{1}_m$은 모든 성분이 $1$인 $\mathbb{R}^m$의 벡터([[matrix-game|행렬 게임과 혼합 전략]])이다.

**상태가격.** $\psi \in \mathbb{R}^m$이 시장의 **상태가격 벡터**(state price vector)인 것은 정확히 $\psi > 0$이고 $D^T\psi = S$일 때이다. 상태가격 벡터 전체의 집합을 $\Psi$로 쓴다. $D^T\psi = S$는 $D$의 $(j, i)$ 성분을 $d_{j,i}$로 쓸 때 모든 자산 $i$에서 $S_i = \sum_{j=1}^{m} \psi_j d_{j,i}$라는 뜻이다.

**확률 질량 함수와 평균.** $q \in \mathbb{R}^m$이 $q \ge 0$이고 $\langle \mathbf{1}_m, q \rangle = 1$이면 $q$는 상태의 집합 $\{1, \dots, m\}$ 위의 확률 질량 함수이다([[discrete-probability-space|이산 확률공간]]의 (3)). $H \in \mathbb{R}^m$의 $q$에 관한 평균을 $\mathbb{E}_q(H)$로 쓴다. [[expectation|기댓값]]의 (3)의 (iii)에 의해 $\mathbb{E}_q(H) = \langle q, H \rangle$이다.

다음이 성립한다.

1. (**자산가격 기본정리**) 시장에 차익거래가 없는 것은 정확히 상태가격 벡터가 있을 때, 곧 $\Psi \ne \emptyset$일 때이다. $\psi \in \Psi$이면 모든 포트폴리오 $\theta \in \mathbb{R}^n$에서 $\langle S, \theta \rangle = \langle \psi, D\theta \rangle$이다.
2. (위험중립 확률) $R > 0$인 실수 $R$과, 비용이 $1$이고 모든 상태에서 보수가 $R$인 포트폴리오 $b$가 있다고 하자. 곧 $\langle S, b \rangle = 1$이고 $Db = R\mathbf{1}_m$이다. 이런 $R$은 차익거래가 없으면 하나뿐이다. $q \in \mathbb{R}^m$이 **위험중립 확률**(risk-neutral probability)인 것은 정확히 $q > 0$, $\langle \mathbf{1}_m, q \rangle = 1$이고 모든 $\theta \in \mathbb{R}^n$에서
   $$
   \langle S, \theta \rangle = R^{-1}\,\mathbb{E}_q(D\theta)
   $$
   일 때이다. $\psi \in \Psi$이면 $\langle \mathbf{1}_m, \psi \rangle = R^{-1}$이고, $\psi$를 $R\psi$로 보내는 함수는 $\Psi$에서 위험중립 확률 전체의 집합으로의 전단사이다. 따라서 차익거래가 없는 것은 정확히 위험중립 확률이 있을 때이다. $q$가 위험중립 확률이면 비용이 $1$인 모든 포트폴리오의 보수의 $q$에 관한 평균은 $R$이다.
3. (기준자산) 차익거래가 없고, $b \in \mathbb{R}^n$이 $Db > 0$인 포트폴리오라 하자. 그러면 $\langle S, b \rangle > 0$이다. $\psi \in \Psi$에 대하여 $q^b \in \mathbb{R}^m$을
   $$
   q^b_j = \frac{\psi_j\,(Db)_j}{\langle S, b \rangle} \quad (1 \le j \le m)
   $$
   로 정하면 $q^b > 0$, $\langle \mathbf{1}_m, q^b \rangle = 1$이고 모든 $\theta \in \mathbb{R}^n$에서
   $$
   \frac{\langle S, \theta \rangle}{\langle S, b \rangle} = \sum_{j=1}^{m} q^b_j\,\frac{(D\theta)_j}{(Db)_j}
   $$
   이다. $\psi$를 $q^b$로 보내는 함수는 $\Psi$에서, $q^b$의 자리에 놓았을 때 이 세 조건을 만족하는 $\mathbb{R}^m$의 벡터 전체의 집합으로의 전단사이다. 이 벡터를 $b$를 **기준자산**(numeraire)으로 하는 위험중립 확률이라 한다.
4. (약한 꼴) $\langle S, \theta \rangle < 0$이고 $D\theta \ge 0$인 $\theta \in \mathbb{R}^n$이 없는 것은 정확히 $\psi \ge 0$이고 $D^T\psi = S$인 $\psi \in \mathbb{R}^m$이 있을 때이다.
5. ($\Psi$의 모양) $\Psi$는 [[convex-set|볼록집합]]이다. $\psi \in \Psi$이고 $\psi' \in \mathbb{R}^m$이 $\psi' \ge 0$, $D^T\psi' = S$이며 $0 < t \le 1$이면 $t\psi + (1 - t)\psi' \in \Psi$이다.
:::

:::english
Let $m$, $n$ be natural numbers and $(S, D)$ a one-period finite market with $m$ states and $n$ assets. The cost of a portfolio $\theta$ is $\langle S, \theta \rangle$ and its payoff is $D\theta$. $D^T$ is the transpose, $\le$ and $<$ between vectors refer to the componentwise order, and $\mathbf{1}_m$ is the vector of $\mathbb{R}^m$ all of whose components are $1$.

**State prices.** A vector $\psi \in \mathbb{R}^m$ is a **state price vector** of the market exactly when $\psi > 0$ and $D^T\psi = S$. The set of all state price vectors is written $\Psi$. With $d_{j,i}$ the $(j, i)$ entry of $D$, the equation $D^T\psi = S$ means $S_i = \sum_{j=1}^{m} \psi_j d_{j,i}$ for every asset $i$.

**Probability mass functions and means.** If $q \in \mathbb{R}^m$ satisfies $q \ge 0$ and $\langle \mathbf{1}_m, q \rangle = 1$, then $q$ is a probability mass function on the set of states $\{1, \dots, m\}$. The mean of $H \in \mathbb{R}^m$ with respect to $q$ is written $\mathbb{E}_q(H)$, and $\mathbb{E}_q(H) = \langle q, H \rangle$.

The following hold.

1. (**Fundamental theorem of asset pricing**) The market has no arbitrage exactly when a state price vector exists, that is, when $\Psi \ne \emptyset$. If $\psi \in \Psi$, then $\langle S, \theta \rangle = \langle \psi, D\theta \rangle$ for every portfolio $\theta \in \mathbb{R}^n$.
2. (Risk-neutral probabilities) Suppose that there are a real number $R > 0$ and a portfolio $b$ of cost $1$ whose payoff is $R$ in every state, that is, $\langle S, b \rangle = 1$ and $Db = R\mathbf{1}_m$. If there is no arbitrage, only one such $R$ exists. A vector $q \in \mathbb{R}^m$ is a **risk-neutral probability** exactly when $q > 0$, $\langle \mathbf{1}_m, q \rangle = 1$ and
   $$
   \langle S, \theta \rangle = R^{-1}\,\mathbb{E}_q(D\theta)
   $$
   for every $\theta \in \mathbb{R}^n$. If $\psi \in \Psi$, then $\langle \mathbf{1}_m, \psi \rangle = R^{-1}$, and the function sending $\psi$ to $R\psi$ is a bijection from $\Psi$ onto the set of all risk-neutral probabilities. Hence there is no arbitrage exactly when a risk-neutral probability exists. If $q$ is a risk-neutral probability, the payoff of every portfolio of cost $1$ has mean $R$ with respect to $q$.
3. (Numeraire) Suppose that there is no arbitrage and that $b \in \mathbb{R}^n$ is a portfolio with $Db > 0$. Then $\langle S, b \rangle > 0$. For $\psi \in \Psi$ define $q^b \in \mathbb{R}^m$ by
   $$
   q^b_j = \frac{\psi_j\,(Db)_j}{\langle S, b \rangle} \quad (1 \le j \le m).
   $$
   Then $q^b > 0$, $\langle \mathbf{1}_m, q^b \rangle = 1$, and for every $\theta \in \mathbb{R}^n$
   $$
   \frac{\langle S, \theta \rangle}{\langle S, b \rangle} = \sum_{j=1}^{m} q^b_j\,\frac{(D\theta)_j}{(Db)_j}.
   $$
   The function sending $\psi$ to $q^b$ is a bijection from $\Psi$ onto the set of all vectors of $\mathbb{R}^m$ that satisfy these three conditions when put in the place of $q^b$. Such a vector is called a risk-neutral probability with $b$ as **numeraire**.
4. (Weak form) There is no $\theta \in \mathbb{R}^n$ with $\langle S, \theta \rangle < 0$ and $D\theta \ge 0$ exactly when there is $\psi \in \mathbb{R}^m$ with $\psi \ge 0$ and $D^T\psi = S$.
5. (Shape of $\Psi$) $\Psi$ is a convex set. If $\psi \in \Psi$, if $\psi' \in \mathbb{R}^m$ satisfies $\psi' \ge 0$ and $D^T\psi' = S$, and if $0 < t \le 1$, then $t\psi + (1 - t)\psi' \in \Psi$.
:::

## 직관

상태 $j$에서만 $1$을 주는 쪽지를 생각합시다. $\psi_j$는 그 쪽지의 값입니다. 자산 $i$는 상태마다 $d_{j,i}$를 주므로 쪽지 여러 장을 묶은 것과 같고, 묶음의 값은 $\sum_j \psi_j d_{j,i}$입니다. 모든 자산의 가격이 같은 쪽지값으로 설명된다는 것이 $D^T\psi = S$입니다. 쪽지가 실제로 거래되지 않아도 됩니다.

쪽지값이 모두 양수이면 차익거래가 없다는 쪽은 곧바로 보입니다. $0$ 이상이고 $0$이 아닌 보수의 값이 양수이기 때문입니다. 기본정리의 알맹이는 거꾸로의 쪽입니다. 차익거래가 없다는 것만 알아도 그런 쪽지값을 매길 수 있습니다.

비용이 $1$이고 모든 상태에서 $R$을 주는 포트폴리오가 있으면 쪽지값의 합이 $R^{-1}$로 정해지고, $R$을 곱해 합을 $1$로 맞춘 것이 위험중립 확률입니다. 이 확률에서는 비용이 $1$인 포트폴리오의 평균 보수가 모두 $R$입니다. 위험중립 확률은 가격과 보수에서 계산한 수이고, 상태가 실제로 얼마나 자주 나타나는가에 관한 말이 아닙니다. 모형에 그런 자료가 들어 있지 않습니다.

(3)은 할인하는 기준을 바꾼 것입니다. 금액을 돈이 아니라 $b$ 몇 개어치인가로 재면 그 단위에 맞는 확률이 따로 있습니다.

## 증명

:::idea
차익거래는 $M\theta \ge 0$, $M\theta \ne 0$인 $\theta$이다($M$은 $D$ 아래에 $-S$를 놓은 행렬). 그런 $\theta$가 없으면 슈팀케의 보조정리가 모든 성분이 양수인 $y$를 주고, $y$의 마지막 성분으로 나머지를 나눈 것이 $\psi$이다.
:::

:::hint
[[one-period-market|한 시기의 유한 시장과 차익거래]]의 (1)에 슈팀케의 보조정리의 (1)을 쓰면 $y' > 0$, $t > 0$이고 $D^T y' - tS = 0$인 $y'$과 $t$가 나옵니다.
:::

:::proof
시장 항목의 번호를 "시장의 (1)"처럼 쓴다.

**(1)의 증명.** $M = \begin{pmatrix} D \\ -S \end{pmatrix}$로 두자. 시장의 (1)에 의해 차익거래가 없는 것은 정확히 $M\theta \ge 0$이고 $M\theta \ne 0$인 $\theta$가 없을 때이고, [[stiemke-lemma|슈팀케의 보조정리]]의 (1)에 의해 이것은 정확히 $y > 0$이고 $M^T y = 0$인 $y \in \mathbb{R}^{m+1}$이 있을 때이다. $y = y' \frown te_1$ ($y' \in \mathbb{R}^m$, $t \in \mathbb{R}$)로 쓰면 [[componentwise-order-on-rn|성분별 순서]]의 (7)에 의해 $y > 0$은 $y' > 0$이고 $t > 0$인 것과 같고, [[polyhedron|다면체]]의 (1)의 (iv)에 의해 $M^T y = D^T y' - tS$이다. 그런 $y$가 있으면 $\psi = t^{-1}y'$은 $\psi > 0$이고 $D^T\psi = S$이므로 상태가격 벡터이다. 거꾸로 $\psi \in \Psi$이면 $y = \psi \frown e_1$은 $y > 0$이고 $M^T y = D^T\psi - S = 0$이다.

$\psi \in \Psi$이면 [[standard-inner-product|표준내적]]의 (4)에 의해
$$
\begin{aligned}
\langle S, \theta \rangle &= \langle D^T\psi, \theta \rangle \\
&= \langle \psi, D\theta \rangle
\end{aligned}
$$
이다.

**(3)의 증명.** 시장의 (2)의 (iv)에 의해 $\beta = \langle S, b \rangle > 0$이다. $\psi \in \Psi$라 하자. $\psi_j > 0$이고 $(Db)_j > 0$이므로 $q^b > 0$이다. (1)에 의해
$$
\langle \mathbf{1}_m, q^b \rangle = \beta^{-1}\langle \psi, Db \rangle = \beta^{-1}\langle S, b \rangle = 1
$$
이고, 모든 $\theta$에서
$$
\begin{aligned}
\sum_{j=1}^{m} q^b_j\,\frac{(D\theta)_j}{(Db)_j} &= \beta^{-1}\sum_{j=1}^{m} \psi_j (D\theta)_j \\
&= \beta^{-1}\langle S, \theta \rangle
\end{aligned}
$$
이다. 곧 $q^b$는 세 조건을 만족한다.

$\psi_j = \beta\,q^b_j/(Db)_j$이므로 $\psi$는 $q^b$에서 되찾을 수 있고 이 함수는 [[injective-surjective-bijective|단사]]이다. 거꾸로 $q \in \mathbb{R}^m$이 $q^b$의 자리에서 세 조건을 만족한다고 하자. $\psi_j = \beta\,q_j/(Db)_j$로 두면 $\psi > 0$이고, 셋째 조건에 의해 모든 $\theta \in \mathbb{R}^n$에서
$$
\begin{aligned}
\langle S, \theta \rangle &= \sum_{j=1}^{m} \psi_j (D\theta)_j \\
&= \langle D^T\psi, \theta \rangle
\end{aligned}
$$
이다. $\theta = e_i$로 두면 $S_i = (D^T\psi)_i$이므로 $D^T\psi = S$이고 $\psi \in \Psi$이다. 이 $\psi$에서 만든 $q^b$는 $q$이므로 전사이다.

**(2)의 증명.** 먼저 $\psi \in \Psi$이면 (1)에 의해 $1 = \langle S, b \rangle = \langle \psi, R\mathbf{1}_m \rangle$이므로 $\langle \mathbf{1}_m, \psi \rangle = R^{-1}$이다. 차익거래가 없으면 (1)에 의해 이런 $\psi$가 있고, 왼쪽은 $b$와 $R$에 관계없이 정해지므로 $R$은 하나뿐이다.

차익거래가 없다고 하자. $Db = R\mathbf{1}_m > 0$이고 $\langle S, b \rangle = 1$이므로 (3)을 쓸 수 있다. $q^b_j = R\psi_j$이고, (3)의 셋째 조건은
$$
\langle S, \theta \rangle = \sum_{j=1}^{m} q^b_j\,\frac{(D\theta)_j}{R} = R^{-1}\,\mathbb{E}_{q^b}(D\theta)
$$
이므로 세 조건은 위험중립 확률의 조건과 같다. 따라서 $\psi$를 $R\psi$로 보내는 함수는 $\Psi$에서 위험중립 확률 전체의 집합으로의 전단사이다.

차익거래가 있으면 (1)에 의해 $\Psi = \emptyset$이다. 이때 위험중립 확률 $q$가 있다면 $\psi = R^{-1}q > 0$에 대하여 모든 $\theta$에서 $\langle S, \theta \rangle = \langle \psi, D\theta \rangle = \langle D^T\psi, \theta \rangle$이고, $\theta = e_i$로 두면 $D^T\psi = S$이므로 $\psi \in \Psi$가 되어 모순이다. 따라서 위험중립 확률의 집합도 공집합이고, 이때에도 전단사라는 말이 성립한다. 두 집합 가운데 하나가 공집합인 것은 정확히 다른 하나가 공집합일 때이므로, (1)에서 차익거래가 없는 것과 위험중립 확률이 있는 것이 같다는 것이 나온다. $q$가 위험중립 확률이고 $\langle S, \theta \rangle = 1$이면 정의의 식에서 $\mathbb{E}_q(D\theta) = R$이다.

**(4)의 증명.** [[farkas-lemma|파르카스 보조정리]]의 (2)를 $n \times m$ 행렬 $D^T$와 $S \in \mathbb{R}^n$에 쓴다. 그 (가)는 $D^T\psi = S$이고 $\psi \ge 0$인 $\psi \in \mathbb{R}^m$이 있다는 것이고, (나)는 $(D^T)^T\theta = D\theta \ge 0$이고 $\langle S, \theta \rangle < 0$인 $\theta \in \mathbb{R}^n$이 있다는 것이다. 정확히 하나가 성립하므로 (나)가 성립하지 않는 것은 (가)가 성립하는 것과 같다.

**(5)의 증명.** 둘째 문장부터 보인다. $\psi'' = t\psi + (1 - t)\psi'$이라 하자. $t > 0$이므로 $t\psi > 0$이고, $1 - t \ge 0$이므로 $(1 - t)\psi' \ge 0$이다. 성분별 순서의 (2)의 (iv)에 의해 $\psi'' > 0$이다. 또 $D^T\psi'' = tS + (1 - t)S = S$이다. 따라서 $\psi'' \in \Psi$이다. $\psi, \psi' \in \Psi$이고 $0 \le s \le 1$이면 $(1 - s)\psi + s\psi'$은 $s < 1$일 때 이 문장에 의해, $s = 1$일 때 $\psi'$이므로 $\Psi$에 든다. 따라서 $\Psi$는 볼록집합이다.
:::

## 예시와 반례

:::example[두 상태의 시장에서 상태가격 구하기]
$$
S = (1, 4), \quad D = \begin{pmatrix} 5/4 & 6 \\ 5/4 & 3 \end{pmatrix}
$$
이라 합시다. 자산 $1$은 모든 상태에서 $R = \frac{5}{4}$를 줍니다. $D^T\psi = S$는
$$
\begin{aligned}
\tfrac{5}{4}(\psi_1 + \psi_2) &= 1, \\
6\psi_1 + 3\psi_2 &= 4
\end{aligned}
$$
이고 해는 $\psi = (\frac{8}{15}, \frac{4}{15})$ 하나입니다. 두 성분이 모두 양수이므로 차익거래가 없습니다. 위험중립 확률은 $q = R\psi = (\frac{2}{3}, \frac{1}{3})$이고, 자산 $2$의 평균 보수는 $6 \cdot \frac{2}{3} + 3 \cdot \frac{1}{3} = 5 = 4R$입니다.

자산 $2$를 기준자산으로 하면 $q^b = (\frac{8}{15} \cdot \frac{6}{4}, \frac{4}{15} \cdot \frac{3}{4}) = (\frac{4}{5}, \frac{1}{5})$입니다. 자산 $1$을 자산 $2$로 잰 값의 평균은
$$
\frac{4}{5} \cdot \frac{5/4}{6} + \frac{1}{5} \cdot \frac{5/4}{3} = \frac{1}{6} + \frac{1}{12} = \frac{1}{4}
$$
이고, 이것은 $S_1/S_2$입니다.
:::

:::counterexample[$0$인 성분이 있는 해만 있는 시장]
$$
S = (1, 1), \quad D = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}
$$
이면 $\psi_1 + \psi_2 = 1$, $\psi_1 + 2\psi_2 = 1$의 해는 $(1, 0)$뿐이므로 $\Psi = \emptyset$입니다. (1)에 의해 차익거래가 있고, 자산 $1$을 하나 팔고 자산 $2$를 하나 사는 $\theta = (-1, 1)$은 비용이 $0$이고 보수가 $(0, 1)$입니다. 한편 $(1, 0) \ge 0$이므로 (4)에 의해 비용이 음수이고 보수가 $0$ 이상인 포트폴리오는 없습니다. (1)에서 $\psi > 0$을 $\psi \ge 0$으로 바꿀 수 없습니다.
:::

:::example[상태가 하나인 시장]
$m = 1$이면 $D$의 행은 $r \in \mathbb{R}^n$ 하나입니다. 차익거래가 없는 것은 정확히 $S = \psi_1 r$인 실수 $\psi_1 > 0$이 있을 때입니다. 상태가 하나뿐이면 차익거래가 없는 시장의 모든 가격은 보수에 같은 양수를 곱한 것입니다.
:::

## 확인 질문

:::check[모든 상태에서 $1$을 주는 자산의 가격이 $1$이고, 다른 자산 하나가 두 상태에서 $4$와 $8$을 줍니다. 차익거래가 없는 가격은 어떤 것입니까?]
$4$보다 크고 $8$보다 작은 가격입니다. $R = 1$이므로 위험중립 확률 $q = (q_1, 1 - q_1)$에서 가격은 $4q_1 + 8(1 - q_1)$이고, $q > 0$은 $0 < q_1 < 1$이라는 뜻입니다. $q_1$이 이 범위를 움직이면 가격은 $4$와 $8$ 사이의 모든 값이 되고 $4$와 $8$은 되지 않습니다.
:::

:::check[보수가 모든 상태에서 $0$ 이상이고 어떤 상태에서는 양수인 자산의 가격이 $0$일 수 있습니까?]
차익거래가 없는 시장에서는 그럴 수 없습니다. 상태가격 벡터 $\psi$가 있고 그 자산의 가격은 $0$ 이상이고 $0$이 아닌 보수와 $\psi > 0$의 내적이므로 양수입니다. 가격이 $0$이면 그 자산을 하나 사는 것이 차익거래입니다.
:::
