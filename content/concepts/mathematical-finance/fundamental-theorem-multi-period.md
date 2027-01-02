---
title: 여러 시기의 자산가격 기본정리
title_en: Fundamental Theorem of Asset Pricing in Several Periods
aliases: [자산가격의 제1 기본정리, 위험중립 확률, 동치 마팅게일 측도, 할인가격의 마팅게일, first fundamental theorem of asset pricing, equivalent martingale measure, risk-neutral measure]
kind: theorem
field: mathematical-finance
msc: ["91G20", "60G42"]
level: undergrad
summary: 여러 시기의 유한 시장에 차익거래가 없는 것은 모든 상태에 양수를 주고 할인가격을 모두 마팅게일로 만드는 확률이 있다는 것과 같음을 증명한다. 그런 확률 아래에서는 자기조달 거래 전략의 할인한 가치도 마팅게일이다. 증명은 여러 시기의 이득을 한 시기의 시장 하나로 모아 한 시기의 기본정리를 한 번 쓴다.
requires: [multi-period-market, discrete-probability-space, expectation, finite-martingale, convex-set, fundamental-theorem-one-period, linearity-of-expectation, sum-over-a-finite-set]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, 2.1 의 Definition 18 (p.11), 2.2 Pricing in Multi-Period Models, Proposition 8 (p.11–12), Proposition 9, Theorem 10 (p.12)"
    checked: original
    note: "Theorem 10 이 (2)이고 Proposition 8 이 (1)의 (가)에서 (다)로 가는 방향이다. 출처의 Theorem 10 의 증명은 마디마다의 한 시기 시장에 위험중립 확률을 얻어 곱한다. 이 항목의 증명은 모든 시기의 이득의 표를 한 시기의 시장 하나로 모아 확률을 한꺼번에 얻는다. Definition 18 은 나누는 자산을 번호 n 인 것으로 두며, 이 항목에서는 자산 0 이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Pricing/FTAP/FTAPDiscrete.lean, exists_isEMM_of_pos_dual (234줄), ftap_discrete (302줄); MathFinLib/Pricing/FTAP/FTAPComplete.lean, IsEMM.sum_mul_eq_zero_of_mem_gainsSubspace (60–62줄)"
    checked: original
    note: "출처는 표본공간이 유한하고 위험자산이 하나일 때, 이득의 부분공간을 0 이상인 벡터들의 단체와 분리해 얻은 양의 벡터를 정규화하여 확률을 만든다. 이득의 공간 전체를 한 번에 쓰는 것이 이 항목과 같고, 분리 대신 이 항목은 한 시기의 기본정리를 쓴다. 이 항목은 자산이 여러 개이다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "4.1절 1st Fundamental Theorem of Asset Pricing, Theorem 4.1.2 (p.68)"
    checked: original
    note: "출처는 같은 정리를 시장의 모형을 정하지 않고 증명 없이 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N$시기의 유한 시장과 상태의 집합 $\Omega = \{\omega_1, \dots, \omega_m\}$, 자산 $0, \dots, d$, 할인가격 $X^i_t$, 자기조달 거래 전략 $\theta$와 그 가치 $V_t(\theta)$, 마지막 할인 이득 전체의 공간 $\mathcal{G} \subseteq \mathbb{R}^m$, 차익거래는 [[multi-period-market|여러 시기의 유한 시장]]의 것이다. 함수 $\Omega \to \mathbb{R}$를 $\mathbb{R}^m$의 벡터로도 본다.

$q : \Omega \to \mathbb{R}$가 값이 모두 $0$ 이상이고 합이 $1$인 함수이면 $(\Omega, q)$는 [[discrete-probability-space|이산 확률공간]]이다. 그 위의 [[expectation|기댓값]]을 $\mathbb{E}_q$로 쓴다. $\Omega$가 유한집합이므로 모든 함수의 기댓값이 있고 $\mathbb{E}_q(Y) = \langle q, Y \rangle$이다. 마팅게일은 $(\Omega, q)$ 위에서 시장의 역사의 자료 $Z_0, \dots, Z_N$에 관한 [[finite-martingale|유한 시각의 마팅게일]]이다.

**위험중립 확률.** $q$가 $\Omega$ 위의 확률 질량 함수이고 $1 \le i \le d$인 모든 $i$에서 $X^i_0, \dots, X^i_N$이 $(\Omega, q)$ 위의 마팅게일이라 하자. 이런 $q$ 전체의 집합을 $\overline{\mathcal{M}}$로 쓰고, 그 가운데 $q > 0$인 것, 곧 모든 상태에서 값이 양수인 것 전체의 집합을 $\mathcal{M}$로 쓴다. $\mathcal{M}$의 원소를 시장의 **위험중립 확률**(risk-neutral probability) 또는 동치 마팅게일 측도(equivalent martingale measure)라 한다.

다음이 성립한다.

1. (위험중립의 여러 꼴) $\Omega$ 위의 확률 질량 함수 $q$에 대하여 다음 넷은 서로 같은 말이다.
   - (가) $q \in \overline{\mathcal{M}}$이다.
   - (나) 모든 $G \in \mathcal{G}$에서 $\mathbb{E}_q(G) = 0$이다.
   - (다) 모든 자기조달 거래 전략 $\theta$에서 $V_0(\theta)/S^0_0, \dots, V_N(\theta)/S^0_N$은 $(\Omega, q)$ 위의 마팅게일이다.
   - (라) 모든 자기조달 거래 전략 $\theta$에서 $\mathbb{E}_q\bigl(V_N(\theta)/S^0_N\bigr) = V_0(\theta)/S^0_0$이다.
2. (**자산가격 기본정리**) 시장에 차익거래가 없는 것은 정확히 $\mathcal{M} \ne \emptyset$일 때이다.
3. ($\mathcal{M}$의 모양) $\mathcal{M}$과 $\overline{\mathcal{M}}$는 [[convex-set|볼록집합]]이다. $q \in \mathcal{M}$, $q' \in \overline{\mathcal{M}}$이고 $0 < \lambda \le 1$이면 $\lambda q + (1 - \lambda)q' \in \mathcal{M}$이다.
4. (한 시기일 때) $N = 1$이고 시장에 차익거래가 없으면 $\mathcal{M}$은, 여러 시기의 유한 시장의 (5)의 한 시기 시장 $(S, D)$에서 자산 $0$ 하나로 된 포트폴리오를 기준자산으로 하는 [[fundamental-theorem-one-period|한 시기의 자산가격 기본정리]]의 (3)의 위험중립 확률 전체의 집합과 같다.
5. (모은 시장의 상태가격) 여러 시기의 유한 시장의 (6)의 한 시기 시장 $(\bar{S}, \bar{D})$에서, $\mathcal{M}$은 상태가격 벡터 전체의 집합과 같고, $\overline{\mathcal{M}}$는 $\psi \ge 0$이고 $\bar{D}^T\psi = \bar{S}$인 $\psi \in \mathbb{R}^m$ 전체의 집합과 같다.
6. (역사마다의 확률을 잇기) 서로 다른 상태는 마지막 역사 $Z_{\le N}(\omega)$가 다르다고 하자. $K$를 $1 \le t \le N$인 모든 $t$의 역사 $k \in Z_{\le t}(\Omega)$ 전체의 집합이라 하고, 다음을 만족하는 함수 $w : K \to \mathbb{R}$를 생각하자. $w > 0$이고, $1 \le t \le N$인 모든 $t$와 모든 $h \in Z_{\le t-1}(\Omega)$, $1 \le i \le d$인 모든 $i$에서
   $$
   \begin{aligned}
   \sum_{k \in C(h)} w(k) &= 1, \\
   \sum_{k \in C(h)} w(k)\,X^i_t(k) &= X^i_{t-1}(h)
   \end{aligned}
   $$
   이다. 여기서 $C(h)$는 $h$의 다음 역사의 집합이다. 이런 $w$마다
   $$
   q(\omega) = w(Z_{\le 1}(\omega)) \cdots w(Z_{\le N}(\omega))
   $$
   로 정한 $q$는 $\mathcal{M}$의 원소이고, $w$를 $q$로 보내는 함수는 이런 $w$ 전체의 집합에서 $\mathcal{M}$으로의 전단사이다. $q \in \mathcal{M}$의 짝은 $k \in C(h)$에서 $w(k) = q(\{Z_{\le t} = k\})/q(\{Z_{\le t-1} = h\})$이다. 여기서 $q(E)$는 사건 $E$의 확률이다.
:::

:::english
We use the notation of multi-period finite markets: the set of states $\Omega = \{\omega_1, \dots, \omega_m\}$, assets $0, \dots, d$, discounted prices $X^i_t$, self-financing strategies $\theta$ with values $V_t(\theta)$, the space $\mathcal{G} \subseteq \mathbb{R}^m$ of final discounted gains, and arbitrage. If $q : \Omega \to \mathbb{R}$ has nonnegative values with sum $1$, then $(\Omega, q)$ is a discrete probability space; its expectation is written $\mathbb{E}_q$, every function has one, and $\mathbb{E}_q(Y) = \langle q, Y \rangle$. Martingales are taken on $(\Omega, q)$ with respect to the history data $Z_0, \dots, Z_N$ of the market.

**Risk-neutral probability.** Let $\overline{\mathcal{M}}$ be the set of probability mass functions $q$ on $\Omega$ for which $X^i_0, \dots, X^i_N$ is a martingale on $(\Omega, q)$ for every $1 \le i \le d$, and let $\mathcal{M}$ be the set of those with $q > 0$, that is, with positive values at all states. Elements of $\mathcal{M}$ are called **risk-neutral probabilities** of the market, or equivalent martingale measures.

1. (Forms of risk neutrality) For a probability mass function $q$ on $\Omega$ the following are equivalent: (a) $q \in \overline{\mathcal{M}}$; (b) $\mathbb{E}_q(G) = 0$ for all $G \in \mathcal{G}$; (c) for every self-financing strategy $\theta$, $V_0(\theta)/S^0_0, \dots, V_N(\theta)/S^0_N$ is a martingale on $(\Omega, q)$; (d) $\mathbb{E}_q\bigl(V_N(\theta)/S^0_N\bigr) = V_0(\theta)/S^0_0$ for every self-financing strategy $\theta$.
2. (**Fundamental theorem of asset pricing**) The market has no arbitrage exactly when $\mathcal{M} \ne \emptyset$.
3. (Shape of $\mathcal{M}$) $\mathcal{M}$ and $\overline{\mathcal{M}}$ are convex. If $q \in \mathcal{M}$, $q' \in \overline{\mathcal{M}}$ and $0 < \lambda \le 1$, then $\lambda q + (1 - \lambda)q' \in \mathcal{M}$.
4. (One period) If $N = 1$ and the market has no arbitrage, then $\mathcal{M}$ equals the set of risk-neutral probabilities of the associated one-period market $(S, D)$ with the portfolio consisting of one unit of asset $0$ as numeraire.
5. (State prices of the collected market) For the one-period market $(\bar{S}, \bar{D})$ that collects all periods, $\mathcal{M}$ equals the set of state price vectors, and $\overline{\mathcal{M}}$ equals the set of all $\psi \in \mathbb{R}^m$ with $\psi \ge 0$ and $\bar{D}^T\psi = \bar{S}$.
6. (Linking probabilities at the histories) Assume that different states have different final histories $Z_{\le N}(\omega)$. Let $K$ be the set of all histories $k \in Z_{\le t}(\Omega)$, $1 \le t \le N$, and consider functions $w : K \to \mathbb{R}$ with $w > 0$ such that $\sum_{k \in C(h)} w(k) = 1$ and $\sum_{k \in C(h)} w(k)\,X^i_t(k) = X^i_{t-1}(h)$ for all $1 \le t \le N$, $h \in Z_{\le t-1}(\Omega)$ and $1 \le i \le d$, where $C(h)$ is the set of next histories of $h$. For each such $w$ the function $q(\omega) = w(Z_{\le 1}(\omega)) \cdots w(Z_{\le N}(\omega))$ belongs to $\mathcal{M}$, and $w$ is sent to $q$ bijectively onto $\mathcal{M}$. The function belonging to $q \in \mathcal{M}$ is $w(k) = q(\{Z_{\le t} = k\})/q(\{Z_{\le t-1} = h\})$ for $k \in C(h)$, where $q(E)$ is the probability of the event $E$.
:::

## 직관

할인가격이 마팅게일이라는 것은, 자산 $0$을 단위로 재었을 때 어느 역사에서나 다음 가격의 평균이 지금 가격과 같다는 말입니다. 공정한 내기에서는 지난 일을 보고 판돈을 어떻게 바꾸어도 평균이 달라지지 않습니다. 그래서 공짜로 시작해 손해 없이 이득만 남기는 거래가 있을 수 없습니다. 이것이 (2)의 쉬운 방향입니다.

어려운 방향은 거꾸로입니다. 차익거래가 없다는 것만 알 때 내기를 공정하게 만드는 확률이 있을까요? 마디마다 확률을 찾아 이어 붙일 수도 있지만, 여기서는 모든 시기의 이득의 표를 나란히 놓고 한 시기의 시장으로 봅니다. 이득의 공간 $\mathcal{G}$가 $0$ 이상이면서 $0$이 아닌 벡터를 갖지 않으면 $\mathcal{G}$에 수직인 양의 벡터가 있고, 그것을 합이 $1$이 되게 줄인 것이 찾는 확률입니다.

이 확률은 상태가 얼마나 자주 나타나는지를 재서 얻은 것이 아닙니다. 가격이 정하는 수이고, 시장의 정의에도 상태의 확률은 들어 있지 않습니다. 하나뿐이지 않을 수도 있습니다.

## 증명

:::idea
마팅게일의 조건은 $g_{t,i,h}$의 평균이 $0$이라는 것과 글자 그대로 같다. 그러므로 $\mathcal{M}$은 $\mathcal{G}$에 수직인 양의 확률 질량 함수의 집합이고, 한 시기로 모은 시장의 상태가격 벡터의 집합과 같다.
:::

:::hint
(1)에서 (나)이면 (다)라는 것은 유한 시각의 마팅게일의 (4)의 판돈을 거는 변환이다.
:::

:::proof
$g_{t,i,h} = \chi_{\{Z_{\le t-1} = h\}}(X^i_t - X^i_{t-1})$은 [[multi-period-market|여러 시기의 유한 시장]]의 (3)의 함수이고 $\mathcal{G}$는 이것들의 생성이다.

**(1)** (가)와 (나). $\Omega$가 유한집합이므로 $X^i_t$의 기댓값이 있고([[expectation|기댓값]]의 (3)의 (iii)), $X^i_t$는 시각 $t$까지로 정해진다. 그러므로 $X^i_0, \dots, X^i_N$이 마팅게일인 것은 정확히 $1 \le t \le N$인 모든 $t$와 모든 함수 $h$에서
$$
\begin{aligned}
&\mathbb{E}_q\bigl(X^i_t\chi_{\{Z_{\le t-1} = h\}}\bigr) \\
&\quad = \mathbb{E}_q\bigl(X^i_{t-1}\chi_{\{Z_{\le t-1} = h\}}\bigr)
\end{aligned}
$$
일 때이다. $h \notin Z_{\le t-1}(\Omega)$이면 두 쪽이 모두 $0$이고, $h \in Z_{\le t-1}(\Omega)$이면 이 식은 $\mathbb{E}_q(g_{t,i,h}) = 0$이다. 따라서 (가)는 모든 $g_{t,i,h}$의 평균이 $0$이라는 것이고, 기댓값이 선형이므로([[linearity-of-expectation|기댓값의 선형성]]) 이것은 (나)와 같은 말이다.

(가)이면 (다)이다. $\theta$가 자기조달이라 하자. $1 \le i \le d$마다 $\theta^i_s$는 시각 $s - 1$까지로 정해지고 유한집합 위의 함수이므로 유계이다. [[finite-martingale|유한 시각의 마팅게일]]의 (4)에 의해
$$
X^i_0 + \sum_{s=1}^{t} \theta^i_s(X^i_s - X^i_{s-1})
$$
을 $t$번째 항으로 하는 열은 마팅게일이다. $X^i_0$은 상수함수이므로 그 항목의 (6)에 의해 이 열들에서 상수 $X^i_0$을 빼고 $i$에 걸쳐 더한 뒤 상수 $V_0(\theta)/S^0_0$을 더한 열도 마팅게일이다. 여러 시기의 유한 시장의 (1)의 (iii)에 의해 그 $t$번째 항은 $V_t(\theta)/S^0_t$이다.

(다)이면 유한 시각의 마팅게일의 (3)의 (iii)에 의해 (라)이다. (라)를 가정하고 $G \in \mathcal{G}$라 하자. 여러 시기의 유한 시장의 (3)에 의해 $V_0(\theta) = 0$이고 $V_N(\theta)/S^0_N = G$인 자기조달 거래 전략 $\theta$가 있으므로 $\mathbb{E}_q(G) = 0$이다. 이것이 (나)이다.

**(5)** $\bar{D}$의 열은 $\mathbf{1}, g_1, \dots, g_r$이고 $\bar{S} = (1, 0, \dots, 0)$이므로, $\bar{D}^T\psi = \bar{S}$는 $\langle \psi, \mathbf{1} \rangle = 1$이고 모든 $k$에서 $\langle \psi, g_k \rangle = 0$이라는 것이다. $\psi \ge 0$일 때 앞의 것은 $\psi$가 확률 질량 함수라는 말이고, 뒤의 것은 모든 $G \in \mathcal{G}$에서 $\mathbb{E}_\psi(G) = 0$이라는 말이다. (1)에 의해 이것은 $\psi \in \overline{\mathcal{M}}$이라는 말이고, $\psi > 0$인 것만 모으면 $\mathcal{M}$이다.

**(2)** 여러 시기의 유한 시장의 (6)에 의해 시장에 차익거래가 없는 것은 정확히 $(\bar{S}, \bar{D})$에 차익거래가 없을 때이다. [[fundamental-theorem-one-period|한 시기의 자산가격 기본정리]]의 (1)에 의해 이것은 $(\bar{S}, \bar{D})$에 상태가격 벡터가 있다는 것과 같고, (5)에 의해 $\mathcal{M} \ne \emptyset$이라는 것과 같다.

**(3)** (1)의 (나)에 의해 $\overline{\mathcal{M}}$은 $q \ge 0$, $\langle q, \mathbf{1} \rangle = 1$이고 모든 $G \in \mathcal{G}$에서 $\langle q, G \rangle = 0$인 $q$의 집합이다. 이 조건은 모두 $\lambda q + (1 - \lambda)q'$($0 \le \lambda \le 1$)에서도 성립하므로 볼록집합이다. $q > 0$이고 $q' \ge 0$이며 $0 < \lambda \le 1$이면 $\lambda q + (1 - \lambda)q' > 0$이다. 이것이 마지막 말이고, $\mathcal{M}$이 볼록집합이라는 것도 여기서 나온다($\lambda = 0$이면 $q'$이다).

**(4)** $N = 1$이면 모든 벡터 $\theta \in \mathbb{R}^{d+1}$가 자기조달 거래 전략이고 $V_0(\theta) = \langle S, \theta \rangle$, $V_1(\theta) = D\theta$이다. $b = (1, 0, \dots, 0) \in \mathbb{R}^{d+1}$은 $\langle S, b \rangle = S^0_0$, $Db = S^0_1 > 0$이다. 한 시기의 자산가격 기본정리의 (3)의 조건은 $q > 0$이고 합이 $1$이며 모든 $\theta$에서
$$
\frac{\langle S, \theta \rangle}{S^0_0} = \mathbb{E}_q\Bigl(\frac{D\theta}{S^0_1}\Bigr)
$$
이라는 것이다. 이것은 (1)의 (라)이므로 $q \in \mathcal{M}$과 같은 말이다.

**(6)** $w$가 조건을 만족한다고 하고 $q$를 진술의 식으로 정하자. $0 \le t \le N$과 $k \in Z_{\le t}(\Omega)$에 대하여
$$
\begin{aligned}
&\sum_{\omega \,:\, Z_{\le t}(\omega) = k} w(Z_{\le t+1}(\omega)) \cdots w(Z_{\le N}(\omega)) \\
&\quad = 1
\end{aligned}
$$
임을 $t = N$에서 거꾸로 내려오며 보인다. $t = N$이면 그런 $\omega$는 하나이고 빈 곱은 $1$이다. $t < N$이면 $\omega$를 다음 역사 $k' = Z_{\le t+1}(\omega) \in C(k)$에 따라 나누어 더한다([[sum-over-a-finite-set|유한집합 위의 합]]의 (6)). $w(k')$를 묶어 내면 나머지 합은 $t + 1$의 경우에 의해 $1$이므로 전체는 $\sum_{k' \in C(k)} w(k') = 1$이다.

$k \in Z_{\le t}(\Omega)$이면 $Z_{\le t}(\omega) = k$인 $\omega$에서 처음 $t$개의 인수 $w(Z_{\le 1}(\omega)), \dots, w(Z_{\le t}(\omega))$는 $k$로 정해진다. 그 곱을 $\pi(k)$라 하면 $q(\{Z_{\le t} = k\}) = \pi(k)$이다. $t = 0$이면 $q$의 합이 $1$이라는 말이다. $q > 0$이고, $k \in C(h)$이면 $\pi(k) = \pi(h)w(k)$이므로 $w(k)$는 진술의 비이다. 또
$$
\begin{aligned}
&\mathbb{E}_q\bigl(X^i_t\chi_{\{Z_{\le t-1} = h\}}\bigr) \\
&\quad = \pi(h)\sum_{k \in C(h)} w(k)\,X^i_t(k) \\
&\quad = \pi(h)\,X^i_{t-1}(h) \\
&\quad = \mathbb{E}_q\bigl(X^i_{t-1}\chi_{\{Z_{\le t-1} = h\}}\bigr)
\end{aligned}
$$
이므로 $q \in \mathcal{M}$이다. $w$가 $q$로 정해지므로 이 대응은 단사이다.

거꾸로 $q \in \mathcal{M}$이라 하고 $w(k)$를 진술의 비로 정하자. $q > 0$이므로 분모는 양수이고 $w > 0$이다. $\{Z_{\le t-1} = h\}$는 $k \in C(h)$에 걸친 서로소인 $\{Z_{\le t} = k\}$들의 합집합이므로 $w(k)$의 합은 $1$이다. $g_{t,i,h}$의 평균이 $0$이라는 식을 $q(\{Z_{\le t-1} = h\})$로 나누면 둘째 조건이다. 비를 차례로 곱하면 분자와 분모가 지워지고 $q(\{Z_{\le 0} = Z_{\le 0}(\omega)\}) = q(\Omega) = 1$이므로 곱은 $q(\{Z_{\le N} = Z_{\le N}(\omega)\}) = q(\omega)$이다. 따라서 이 대응은 전사이다.
:::

## 예시와 반례

:::example[두 시기의 나무에서 위험중립 확률 찾기]
$\Omega = \{1, 2, 3, 4\}$, $N = 2$, $d = 1$이고 시각 $1$에는 $\omega \in \{1, 2\}$인지만, 시각 $2$에는 $\omega$가 드러난다고 합시다. $S^0_t = \mathbf{1}$, $S^1_0 = 4$, $S^1_1 = (6, 6, 3, 3)$, $S^1_2 = (8, 5, 5, 2)$입니다. 마팅게일의 조건은
$$
\begin{aligned}
4 &= 6(q_1 + q_2) + 3(q_3 + q_4), \\
6(q_1 + q_2) &= 8q_1 + 5q_2, \\
3(q_3 + q_4) &= 5q_3 + 2q_4
\end{aligned}
$$
입니다. 첫 식과 합이 $1$이라는 것에서 $q_1 + q_2 = 1/3$이고, 나머지에서 $q_1 = 1/9$, $q_2 = 2/9$, $q_3 = 2/9$, $q_4 = 4/9$입니다. 모두 양수이므로 차익거래가 없습니다.
:::

:::counterexample[0 이상인 확률만 있을 때]
$N = 1$, $d = 1$, $\Omega = \{1, 2\}$, $S^0_t = \mathbf{1}$, $S^1_0 = 1$, $S^1_1 = (1, 2)$라 합시다. $q = (1, 0)$은 $\overline{\mathcal{M}}$의 원소이지만 $q > 0$인 것은 없습니다. 실제로 자산 $1$을 하나 사고 자산 $0$을 하나 팔면 이득이 $(0, 1)$이므로 차익거래가 있습니다. 모든 상태에서 양수라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[모든 할인가격이 시각과 상태에 따라 변하지 않는 시장의 위험중립 확률은 무엇일까요?]
모든 $g_{t,i,h}$가 $0$이므로 $\mathcal{G} = \{0\}$입니다. (1)의 (나)에 의해 모든 확률 질량 함수가 $\overline{\mathcal{M}}$의 원소이고, $\mathcal{M}$은 모든 값이 양수인 확률 질량 함수 전체입니다.
:::

:::check[할인하지 않은 가격도 위험중립 확률 아래에서 마팅게일일까요?]
일반적으로는 아닙니다. $S^0_t = (1 + r)^t$이고 $r > 0$이면 자산 $0$ 자신의 가격이 커지기만 하므로 마팅게일이 아닙니다. 자산 $0$의 가격이 모든 시각에 같은 상수이면 할인가격은 가격을 그 상수로 나눈 것이므로 가격도 마팅게일입니다.
:::
