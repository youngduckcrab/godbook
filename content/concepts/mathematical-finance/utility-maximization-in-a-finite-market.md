---
title: 유한 시장에서 기대효용의 최대화
title_en: Expected Utility Maximization in a Finite Market
aliases: [기대효용의 최대화, 한계효용 가격, expected utility maximization, marginal utility pricing]
kind: theorem
field: mathematical-finance
msc: ["91G10", "90C25"]
level: undergrad
summary: 처음 금액에 이득의 공간의 벡터를 더해 얻는 양의 금액 가운데 기대효용이 가장 큰 것은, 확률에 한계효용을 곱해 맞춘 벡터가 모든 이득의 값을 0 으로 매기는 것이다. 이득의 공간이 조건 하나로 정해지면 답을 식으로 적을 수 있다.
requires: [matrix-game, standard-inner-product, subspace, componentwise-order-on-rn, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, interior-extremum, convexity-by-derivatives, convex-function, inverse-of-strictly-monotone-function, intermediate-value-theorem, composition-of-continuous-functions, continuous-function, natural-logarithm, laws-of-logarithm, relative-entropy, multi-period-market, fundamental-theorem-multi-period, complete-multi-period-market, finite-sum-of-reals, maximum-of-finite-set]
proof: full
sources:
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Choice/Utility/FiniteGainUtility.lean, marginalUtilityPricingVector 65행, isMaxOn_expectedUtility_iff_mem_pricingProbVectorsForGains 117행, strictConcaveOn_expectedUtility 139행, eq_of_isMaxOn_expectedUtility 154행; MathFinLib/Choice/Utility/FiniteLogUtility.lean, isMaxOn_logUtility_iff_mem_pricingProbVectorsForGains 83행, isMaxOn_logUtility_of_complete 146행"
    checked: original
    note: "117행이 (1)의 필요충분조건이고 154행이 유일함이다. 146행은 (3)의 W* = x p/q 이다. 출처는 직선 위의 도함수와 오목함수의 접선으로 증명하며 이 항목도 같은 길을 따른다. (2)는 일반의 효용함수에서 λ 를 사잇값 정리로 찾는다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "식 (4.10) (p.78), Example 4.2.8 (p.79–80)"
    checked: original
    note: "한 시기의 세 갈래 모형에서 지수 효용의 기댓값을 거래에 대하여 가장 크게 하는 것을 도함수가 0 인 조건으로 계산한다. 출처의 효용함수는 실수 전체에서 정해지고, 이 항목의 것은 양수에서 정해진다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$이 자연수이고 $\operatorname{Mix}_n$과 $\mathbf{1}_n$은 [[matrix-game|행렬 게임과 혼합 전략]]의 것, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이라 하자. 벡터의 대소는 [[componentwise-order-on-rn|성분별 순서]]이고, 벡터 $v > 0$은 모든 성분이 양수라는 뜻이다. $p \in \operatorname{Mix}_n$이고 $p > 0$이며, $\mathcal{G}$는 $\mathbb{R}^n$의 [[subspace|부분공간]], $x$는 양의 실수이다. $U : \mathbb{R}_{>0} \to \mathbb{R}$는 [[derivative|미분가능한 함수]]이고 도함수 $U'$은 값이 모두 양수이고 [[derivative-and-monotonicity|순감소]]라 하자.
$$
\begin{aligned}
\mathcal{W} = \{&x\mathbf{1}_n + G : \\
&G \in \mathcal{G},\ x\mathbf{1}_n + G > 0\}
\end{aligned}
$$
으로 두고, $W \in \mathcal{W}$에서
$$
u(W) = p_1U(W_1) + \cdots + p_nU(W_n)
$$
으로 둔다. $u$가 $W^* \in \mathcal{W}$에서 최댓값을 가지면 $W^*$을 **최적**이라 한다. 다음이 성립한다.

1. (**최적의 조건**) $W^* \in \mathcal{W}$라 하고 $1 \le k \le n$마다
   $$
   q^*_k = \frac{p_kU'(W^*_k)}{\sum_{j=1}^{n} p_jU'(W^*_j)}
   $$
   로 두면 $q^* \in \operatorname{Mix}_n$이고 $q^* > 0$이다. $W^*$이 최적인 것은 정확히 모든 $G \in \mathcal{G}$에서 $\langle q^*, G \rangle = 0$일 때이다. 최적인 $W^*$은 많아야 하나이다. 최적인 $W^*$이 있으면 $G \ge 0$이고 $G \ne 0$인 $G \in \mathcal{G}$는 없다.
2. (조건 하나로 정해지는 공간) $q \in \operatorname{Mix}_n$이고 $q > 0$이며 $\mathcal{G} = \{G \in \mathbb{R}^n : \langle q, G \rangle = 0\}$이라 하자. 또 $U'$이 연속이고 그 값 전체의 집합이 $\mathbb{R}_{>0}$이라 하고, $J : \mathbb{R}_{>0} \to \mathbb{R}_{>0}$를 $U'$의 역함수라 하자. 그러면
   $$
   \sum_{k=1}^{n} q_k\,J\Bigl(\frac{\lambda q_k}{p_k}\Bigr) = x
   $$
   인 양수 $\lambda$가 정확히 하나 있고, $k$번째 성분이 $W^*_k = J(\lambda q_k/p_k)$인 벡터가 최적이다.
3. (로그 효용) (2)에서 $U = \ln$이면 최적인 벡터는 $W^*_k = x\,\dfrac{p_k}{q_k}$이고 최댓값은
   $$
   u(W^*) = \ln x + \operatorname{D}(p \,\|\, q)
   $$
   이다. $\operatorname{D}$는 [[relative-entropy|상대 엔트로피]]이고, $p$와 $q$는 $\{1, \dots, n\}$ 위의 확률분포로 본다.
4. (시장의 경우) 상태가 $n$개인 [[multi-period-market|여러 시기의 유한 시장]]이 있고 $\mathcal{G}$가 그 마지막 할인 이득 전체의 공간이며 $v$가 $v/S^0_0 = x$인 실수라 하자. $p$를 상태의 확률로 읽으면, $\mathcal{W}$는 $V_0(\theta) = v$이고 모든 상태에서 $V_N(\theta) > 0$인 자기조달 거래 전략 $\theta$의 $V_N(\theta)/S^0_N$ 전체의 집합이다. 최적인 $W^*$이 있으면 (1)의 $q^*$은 [[fundamental-theorem-multi-period|위험중립 확률]]이고 시장에 차익거래가 없다. 시장이 [[complete-multi-period-market|완비 시장]]이면 하나뿐인 위험중립 확률 $q$에 대하여 $\mathcal{G} = \{G \in \mathbb{R}^n : \langle q, G \rangle = 0\}$이므로 (2)와 (3)을 쓸 수 있다.
:::

:::english
Let $n$ be a natural number, $\operatorname{Mix}_n$ and $\mathbf{1}_n$ as in the item on matrix games, and $\langle \cdot, \cdot \rangle$ the standard inner product. Vectors are compared componentwise, and $v > 0$ means that all components of the vector $v$ are positive. Let $p \in \operatorname{Mix}_n$ with $p > 0$, let $\mathcal{G}$ be a subspace of $\mathbb{R}^n$ and $x$ a positive real number. Let $U : \mathbb{R}_{>0} \to \mathbb{R}$ be differentiable with a strictly decreasing derivative $U'$ all of whose values are positive. Put
$$
\begin{aligned}
\mathcal{W} = \{&x\mathbf{1}_n + G : \\
&G \in \mathcal{G},\ x\mathbf{1}_n + G > 0\}
\end{aligned}
$$
and, for $W \in \mathcal{W}$,
$$
u(W) = p_1U(W_1) + \cdots + p_nU(W_n) .
$$
A vector $W^* \in \mathcal{W}$ is called optimal if $u$ attains its maximum at $W^*$. The following hold.

1. (Condition for optimality) Let $W^* \in \mathcal{W}$ and, for $1 \le k \le n$,
   $$
   q^*_k = \frac{p_kU'(W^*_k)}{\sum_{j=1}^{n} p_jU'(W^*_j)} .
   $$
   Then $q^* \in \operatorname{Mix}_n$ and $q^* > 0$. The vector $W^*$ is optimal if and only if $\langle q^*, G \rangle = 0$ for all $G \in \mathcal{G}$. There is at most one optimal $W^*$. If there is an optimal $W^*$, then no $G \in \mathcal{G}$ satisfies $G \ge 0$ and $G \ne 0$.
2. (A space given by one condition) Let $q \in \operatorname{Mix}_n$ with $q > 0$ and $\mathcal{G} = \{G \in \mathbb{R}^n : \langle q, G \rangle = 0\}$. Let $U'$ be continuous with $\mathbb{R}_{>0}$ as its set of values, and let $J : \mathbb{R}_{>0} \to \mathbb{R}_{>0}$ be the inverse function of $U'$. Then there is exactly one positive $\lambda$ with
   $$
   \sum_{k=1}^{n} q_k\,J\Bigl(\frac{\lambda q_k}{p_k}\Bigr) = x ,
   $$
   and the vector with the components $W^*_k = J(\lambda q_k/p_k)$ is optimal.
3. (Logarithmic utility) If $U = \ln$ in (2), the optimal vector is $W^*_k = x\,\dfrac{p_k}{q_k}$ and the maximum is
   $$
   u(W^*) = \ln x + \operatorname{D}(p \,\|\, q) ,
   $$
   where $\operatorname{D}$ is the relative entropy and $p$, $q$ are regarded as probability distributions on $\{1, \dots, n\}$.
4. (The case of a market) Let a finite market with several periods and $n$ states be given, let $\mathcal{G}$ be the space of its final discounted gains and let $v$ be the real number with $v/S^0_0 = x$. Read $p$ as the probability of the states. Then $\mathcal{W}$ is the set of all $V_N(\theta)/S^0_N$ for self-financing trading strategies $\theta$ with $V_0(\theta) = v$ and $V_N(\theta) > 0$ in every state. If there is an optimal $W^*$, then $q^*$ in (1) is a risk-neutral probability and the market has no arbitrage. If the market is complete, then $\mathcal{G} = \{G \in \mathbb{R}^n : \langle q, G \rangle = 0\}$ for its only risk-neutral probability $q$, so (2) and (3) apply.
:::

## 직관

금액 $x$에서 시작해 이득 $G$를 더하면 상태마다 금액 $W_k = x + G_k$가 됩니다. 고를 수 있는 $G$가 공간 $\mathcal{G}$로 정해져 있을 때 기대효용을 가장 크게 하는 $W$를 찾는 문제입니다.

최적인 곳에서는 어느 방향 $G$로 조금 움직여도 기대효용의 변화율이 $0$입니다. 상태 $k$에서 금액이 조금 늘 때 얻는 효용은 확률 $p_k$와 한계효용 $U'(W_k)$의 곱에 비례합니다. 그래서 변화율은 $p_kU'(W_k)$를 무게로 한 $G$의 합이고, 이 무게를 합이 $1$이 되게 맞춘 것이 $q^*$입니다. 곧 최적인 벡터에서 상태마다 매긴 무게가 모든 이득의 값을 $0$으로 만듭니다.

가게에서 예산을 나누어 쓰는 일과 비슷합니다. 어느 두 물건에 대해서도 한쪽에서 조금 줄여 다른 쪽을 늘리는 것으로 더 나아지지 않을 때, 물건마다의 만족이 늘어나는 정도는 그 값에 비례합니다. 물건이 상태, 값이 $q_k$, 만족이 늘어나는 정도가 $p_kU'(W_k)$입니다. (2)는 이 비례식 $p_kU'(W_k) = \lambda q_k$를 푼 것입니다.

(3)에서는 상대 엔트로피 $\operatorname{D}(p \,\|\, q)$가 클수록 최댓값이 큽니다. $p = q$이면 $W^* = x\mathbf{1}_n$이고 최댓값은 $\ln x$입니다.

이 정리는 정해진 $p$와 $U$에 대한 최댓값 문제의 답이며, 어떤 거래를 하라는 말이 아닙니다.

## 증명

:::idea
필요조건은 한 변수의 극값에서 미분계수가 $0$이라는 것에서, 충분조건은 순오목함수의 그래프가 접선보다 아래에 있다는 것에서 나옵니다.
:::

:::hint
$W^*$이 최적이면 $G \in \mathcal{G}$를 정하고 $s$에서의 값이 $u(W^* + sG)$인 함수를 보세요. $s$가 $0$에 가까우면 $W^* + sG$는 $\mathcal{W}$에 듭니다.
:::

:::hint
(2)에서 $\lambda$를 찾을 때 모든 $k$에서 $\lambda q_k/p_k \le U'(x)$인 $\lambda$와 모든 $k$에서 $\lambda q_k/p_k \ge U'(x)$인 $\lambda$를 잡으세요.
:::

:::proof
**준비.** $-U$의 도함수는 순증가이므로 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (3)에 의해 모든 $y, c > 0$에서
$$
U(y) \le U(c) + U'(c)(y - c)
$$
이고, 등호는 $y = c$일 때만 성립한다.

**(1)의 증명.** $M = \sum_{j=1}^{n} p_jU'(W^*_j)$로 두면 $M > 0$이고 $q^*_k = p_kU'(W^*_k)/M > 0$이며 그 합은 $1$이다.

$W^*$이 최적이라 하고 $G \in \mathcal{G}$라 하자. $W^*_1, \dots, W^*_n$ 가운데 가장 작은 것을 $w > 0$, $|G_1|, \dots, |G_n|$ 가운데 가장 큰 것을 $g$라 하고 $\delta = w/(1 + g)$로 두자. $|s| < \delta$이면 모든 $k$에서 $W^*_k + sG_k > w - \delta g > 0$이므로 $W^* + sG \in \mathcal{W}$이다. 구간 $(-\delta, \delta)$에서 $\phi(s) = u(W^* + sG)$로 정한 함수는 [[chain-rule|연쇄 법칙]]의 (2)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1), (2)에 의해 미분가능하고
$$
\begin{aligned}
\phi'(0) &= \sum_{k=1}^{n} p_kU'(W^*_k)G_k \\
&= M\langle q^*, G \rangle
\end{aligned}
$$
이다. $\phi$는 $0$에서 최댓값을 가지므로 [[interior-extremum|극값에서 미분계수는 0 이다]]의 (1)과 (3)에 의해 $\phi'(0) = 0$이고 $\langle q^*, G \rangle = 0$이다.

거꾸로 모든 $G \in \mathcal{G}$에서 $\langle q^*, G \rangle = 0$이라 하고 $W \in \mathcal{W}$라 하자. $W - W^* \in \mathcal{G}$이다. 준비의 부등식에 $y = W_k$, $c = W^*_k$를 넣고 $p_k$를 곱해 더하면
$$
\begin{aligned}
u(W) &\le u(W^*) + M\langle q^*, W - W^* \rangle \\
&= u(W^*)
\end{aligned}
$$
이다. 따라서 $W^*$은 최적이다. $p > 0$이므로 등호가 성립하면 모든 $k$에서 $W_k = W^*_k$이다.

$W^*$과 $W$가 모두 최적이면, 위에서 보인 것에 의해 $W^*$에 대하여 모든 $G \in \mathcal{G}$에서 $\langle q^*, G \rangle = 0$이고 $u(W) = u(W^*)$이므로 $W = W^*$이다. 끝으로 $W^*$이 최적이고 $G \in \mathcal{G}$가 $G \ge 0$, $G \ne 0$이면 $q^* > 0$이므로 $\langle q^*, G \rangle > 0$인데, 이것은 $\langle q^*, G \rangle = 0$에 어긋난다.

**(2)의 증명.** $U'$은 순감소인 연속함수이므로 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (2)와 (3)에 의해 $J$는 순감소인 연속함수이다. $\lambda > 0$에서 $h(\lambda) = \sum_{k=1}^{n} q_kJ(\lambda q_k/p_k)$로 두면 $q > 0$이므로 $h$는 순감소이고, [[composition-of-continuous-functions|연속함수의 합성]]과 합으로 얻으므로 연속이다. 따라서 $h(\lambda) = x$인 $\lambda$는 많아야 하나이다.

$p_kU'(x)/q_k$ ($1 \le k \le n$) 가운데 가장 작은 것을 $\lambda_1$, 가장 큰 것을 $\lambda_2$라 하자. 모든 $k$에서 $\lambda_1q_k/p_k \le U'(x)$이므로 $J(\lambda_1q_k/p_k) \ge J(U'(x)) = x$이고, $q$의 성분의 합이 $1$이므로 $h(\lambda_1) \ge x$이다. 모든 $k$에서 $\lambda_2q_k/p_k \ge U'(x)$이므로 $J(\lambda_2q_k/p_k) \le x$이고 $h(\lambda_2) \le x$이다. $\lambda_1 = \lambda_2$이면 $h(\lambda_1) = x$이고, $\lambda_1 < \lambda_2$이면 [[intermediate-value-theorem|사잇값 정리]]의 (2)와 (3)에 의해 $h(\lambda) = x$인 $\lambda \in [\lambda_1, \lambda_2]$가 있다.

이 $\lambda$로 $W^*_k = J(\lambda q_k/p_k)$라 하면 $W^* > 0$이고 $\langle q, W^* - x\mathbf{1}_n \rangle = h(\lambda) - x = 0$이므로 $W^* \in \mathcal{W}$이다. $p_kU'(W^*_k) = \lambda q_k$이고 $q$의 성분의 합이 $1$이므로 (1)의 $q^*$은 $q$이다. $\mathcal{G}$의 정의에 의해 모든 $G \in \mathcal{G}$에서 $\langle q, G \rangle = 0$이므로 (1)에 의해 $W^*$은 최적이다.

**(3)의 증명.** [[natural-logarithm|자연로그]]의 (2)에 의해 $U'(y) = \frac{1}{y}$이고, 이것은 값 전체의 집합이 $\mathbb{R}_{>0}$인 순감소 연속함수이며 $J(y) = \frac{1}{y}$이다. $h(\lambda) = \sum_{k=1}^{n} q_k\frac{p_k}{\lambda q_k} = \frac{1}{\lambda}$이므로 $\lambda = \frac{1}{x}$이고 $W^*_k = x\frac{p_k}{q_k}$이다. [[laws-of-logarithm|로그의 성질]]의 (1)에 의해
$$
\begin{aligned}
u(W^*) &= \sum_{k=1}^{n} p_k\Bigl(\ln x + \ln\frac{p_k}{q_k}\Bigr) \\
&= \ln x + \operatorname{D}(p \,\|\, q)
\end{aligned}
$$
이다.

**(4)의 증명.** 여러 시기의 유한 시장의 (3)에 의해 $\mathcal{G}$는 $\mathbb{R}^n$의 부분공간이고, $V_0(\theta) = v$인 자기조달 거래 전략의 $V_N(\theta)/S^0_N$ 전체의 집합은 $\{x\mathbf{1}_n + G : G \in \mathcal{G}\}$이다. $S^0_N > 0$이므로 $V_N(\theta) > 0$인 것은 정확히 $V_N(\theta)/S^0_N > 0$일 때이다.

최적인 $W^*$이 있으면 (1)에 의해 모든 $G \in \mathcal{G}$에서 $\langle q^*, G \rangle = 0$이고 $q^* > 0$이다. 여러 시기의 자산가격 기본정리의 (1)의 (나)에 의해 $q^*$은 위험중립 확률이고, 그 항목의 (2)에 의해 시장에 차익거래가 없다.

완비 시장이라 하고 $q$를 하나뿐인 위험중립 확률이라 하자. 기본정리의 (1)의 (나)에 의해 모든 $G \in \mathcal{G}$에서 $\langle q, G \rangle = 0$이다. 거꾸로 $Y \in \mathbb{R}^n$이 $\langle q, Y \rangle = 0$이면, 여러 시기의 완비 시장의 (1)의 (나)에 의해 $Y = a\mathbf{1}_n + G$인 실수 $a$와 $G \in \mathcal{G}$가 있고 $0 = \langle q, Y \rangle = a$이므로 $Y = G \in \mathcal{G}$이다.
:::

## 예시와 반례

:::example[상태가 둘인 경우]
$p = \left(\frac{1}{2}, \frac{1}{2}\right)$, $q = \left(\frac{1}{5}, \frac{4}{5}\right)$, $x = 1$이고 $\mathcal{G} = \{G : \langle q, G \rangle = 0\}$이라 합시다.

$U = \ln$이면 $W^* = \left(\frac{5}{2}, \frac{5}{8}\right)$이고 최댓값은 $\frac{1}{2}\ln\frac{25}{16} = \ln\frac{5}{4} \approx 0.2231$입니다.

$U(y) = -\frac{1}{y}$이면 $U'(y) = y^{-2}$이고 $J(y) = \frac{1}{\sqrt{y}}$이므로 $W^*_k$는 $\sqrt{p_k/q_k}$에 비례합니다. $\langle q, W^* \rangle = 1$로 맞추면 $W^* = \left(\frac{5}{3}, \frac{5}{6}\right)$입니다. 두 상태의 금액의 차가 로그 효용보다 작습니다.
:::

:::counterexample[이득만 있는 벡터가 있으면 최적이 없다]
$n = 2$이고 $\mathcal{G}$가 $(1, 0)$의 실수배 전체이면 $W = (x + s, x)$의 기대효용은 $s$가 커질수록 커지므로 최댓값이 없습니다. $(1, 0) \ge 0$이고 $(1, 0) \ne 0$이므로 (1)의 마지막 문장과 맞습니다.
:::

:::counterexample[기대효용의 상한이 값이 아닐 수 있다]
위의 반례에서 $U(y) = -\frac{1}{y}$이면 $u(W) = -\frac{p_1}{x + s} - \frac{p_2}{x}$는 $-\frac{p_2}{x}$보다 늘 작고 $s$가 커지면 그 수에 가까워집니다. 위로 유계이지만 최댓값은 없습니다.
:::

## 확인 질문

:::check[(3)에서 $p = q$이면 최적인 벡터와 최댓값은 무엇인가요?]
$W^* = x\mathbf{1}_n$이고 최댓값은 $\ln x$입니다. 이득을 더하지 않는 것이 최적입니다. 일반의 $U$에서도 $p = q$이면 (1)의 $q^*$이 $W^* = x\mathbf{1}_n$에서 $p$이므로 같은 벡터가 최적입니다.
:::

:::check[$\mathcal{G} = \{0\}$이면 (1)은 무엇을 말하나요?]
$\mathcal{W} = \{x\mathbf{1}_n\}$이므로 그 벡터가 최적입니다. 조건 $\langle q^*, G \rangle = 0$은 $G = 0$에서만 확인하면 되고 늘 성립합니다. 이때 $q^* = p$입니다.
:::
