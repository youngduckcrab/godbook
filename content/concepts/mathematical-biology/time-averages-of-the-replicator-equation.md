---
title: 복제자 방정식의 시간 평균과 안쪽 평형점
title_en: Time Averages and Interior Equilibrium Points of the Replicator Equation
aliases: [복제자 방정식의 시간 평균, 안쪽 평형점이 없을 때의 복제자 방정식, time averages of the replicator equation, interior equilibria of the replicator equation]
kind: theorem
field: mathematical-biology
msc: ["92D25", "91A22", "37C75"]
level: undergrad
proof: full
summary: "복제자 방정식에서 모든 비율이 한 양수 이상으로 남는 해의 시간 평균이 안쪽 평형점들에 한없이 가까워지고, 안쪽 평형점이 하나뿐이면 그 점으로 수렴함을 증명한다. 안쪽 평형점이 없으면 모든 종류가 있는 해의 ω-극한집합이 경계에 든다는 것도 보인다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, finite-sum-of-reals, derivative-and-monotonicity, oriented-integral, linearity-of-the-integral, monotonicity-of-the-integral, natural-logarithm, laws-of-logarithm, limit-at-infinity, limits-of-monotone-functions, matrix, matrix-vector-product, transpose, standard-inner-product, orthogonal-complement, kernel-and-range-of-adjoint, compact-space, closed-subset-of-compact, heine-borel-in-rn, convex-set, separation-of-disjoint-convex-sets, matrix-game, rules-for-k-times-continuously-differentiable-maps, equilibrium-and-stability, invariant-set-of-an-autonomous-system, orbit-of-an-autonomous-system, omega-limit-set, derivative-along-solutions, population-equation-in-product-form, replicator-equation]
sources:
  - ref: bratus-replicator-systems
    loc: "1.3절 Corollary 1.3.3과 그 증명 (p.13)"
    checked: original
    note: "출처는 하이퍼사이클이라는 특별한 행렬에 대하여, 모든 좌표가 양수인 해의 시간 평균이 안쪽 평형점이라고 적는다. 로그를 적분해 시간으로 나눈다는 생각은 (1)의 (ii)와 같다. 이 항목은 행렬이 일반적인 경우에 해가 경계에서 떨어져 있다는 것을 가정으로 적고, 수렴을 (2)에서 콤팩트 집합 위의 최솟값으로 증명한다. (3)은 볼록집합의 분리로 증명한다."
  - ref: hofbauer-schreiber-invasion-graphs
    loc: "4.1절 Lotka-Volterra systems (p.7)"
    checked: original
    note: "로트카–볼테라 방정식에서 해의 극한집합이 한 면의 안쪽에 들고 그 면의 안쪽 평형점이 하나이면, 해의 시간 평균이 그 평형점으로 수렴한다고 증명 없이 적는다. (2)는 복제자 방정식에서 이것과 같은 성질을 말한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ 실[[matrix|행렬]]이다. $A$가 정하는 복제자 방정식 $x' = f(x)$, 그 최대 해 $\varphi_x$, $\operatorname{supp} x$, $\operatorname{Mix}_n$과 그 안쪽 점은 [[replicator-equation|복제자 방정식]]의 것이다. $x \in \operatorname{Mix}_n$이면 그 항목의 (1)에 의해 $\varphi_x$는 $\mathbb{R}$에서 정의되고 값이 $\operatorname{Mix}_n$에 든다. 안쪽 점이 아닌 $\operatorname{Mix}_n$의 점을 $\operatorname{Mix}_n$의 **경계점**이라 하고, 안쪽 점인 평형점을 **안쪽 평형점**이라 한다. $\omega_f(x)$는 [[omega-limit-set|ω-극한집합]]이다.

**시간 평균.** $x \in \operatorname{Mix}_n$이고 $T$가 양수일 때, $i$번째 성분이
$$
\frac{1}{T}\int_0^T \varphi_{x,i}(t)\,dt
$$
인 벡터를 $z_x(T) \in \mathbb{R}^n$이라 하고
$$
m_x(T) = \frac{1}{T}\int_0^T \langle \varphi_x(t), A\varphi_x(t) \rangle\,dt
$$
라 하자. 차례로 시각 $0$부터 $T$까지의 비율의 평균과 평균 이득의 평균이다.

다음이 성립한다.

1. (평균이 만족하는 식) $x \in \operatorname{Mix}_n$이고 $T$가 양수라 하자.
   - (i) $z_x(T) \in \operatorname{Mix}_n$이고 $\operatorname{supp} z_x(T) = \operatorname{supp} x$이다.
   - (ii) 모든 $i \in \operatorname{supp} x$에서
     $$
     \begin{aligned}
     &(Az_x(T))_i - m_x(T) \\
     &\quad = \frac{1}{T}\ln\frac{\varphi_{x,i}(T)}{x_i}
     \end{aligned}
     $$
     이다.
2. (경계에서 떨어진 해) $x$가 안쪽 점이고 양수 $\delta$가 있어 $0 \le t$인 모든 실수 $t$와 모든 $i$에서 $\delta \le \varphi_{x,i}(t)$라 하자. 모든 좌표가 $\delta$ 이상인 안쪽 평형점 전체의 집합을 $E$라 하자.
   - (i) $E$는 공집합이 아니다. 특히 안쪽 평형점이 있다.
   - (ii) 모든 양수 $\varepsilon$에 대하여 양수 $T_0$이 있어, $T_0 \le T$인 모든 $T$에서 $\lVert z_x(T) - q \rVert < \varepsilon$인 $q \in E$가 있다.
   - (iii) 안쪽 평형점이 $q$ 하나뿐이면, $T$가 $\infty$로 갈 때 $z_x(T)$는 $q$로 수렴하고 $m_x(T)$는 $\langle q, Aq \rangle$로 수렴한다.
3. (안쪽 평형점이 없을 때)
   - (i) 안쪽 평형점이 없는 것은 정확히, 좌표의 합이 $0$이고 $\operatorname{Mix}_n$의 모든 안쪽 점 $x$에서 $0 < \langle c, Ax \rangle$인 $c \in \mathbb{R}^n$이 있을 때이다.
   - (ii) $c$가 (i)과 같고 $x$가 안쪽 점이면, $t \in \mathbb{R}$에서의 값이 $c_1\ln\varphi_{x,1}(t) + \cdots + c_n\ln\varphi_{x,n}(t)$인 함수는 순증가이다.
   - (iii) 안쪽 평형점이 없으면, 모든 안쪽 점 $x$에서 $\omega_f(x)$의 점은 모두 경계점이다. 이때 안쪽 점에서 출발한 주기해는 없다.
:::

:::english
Let $n$ be a natural number and let $A$ be a real $n \times n$ matrix. The replicator equation $x' = f(x)$ determined by $A$, its maximal solutions $\varphi_x$, $\operatorname{supp} x$, and $\operatorname{Mix}_n$ with its interior points are those of the entry on the replicator equation. If $x \in \operatorname{Mix}_n$, then by (1) of that entry $\varphi_x$ is defined on $\mathbb{R}$ and has its values in $\operatorname{Mix}_n$. A point of $\operatorname{Mix}_n$ that is not an interior point is called a **boundary point** of $\operatorname{Mix}_n$, and an equilibrium point that is an interior point is called an **interior equilibrium point**. $\omega_f(x)$ is the ω-limit set.

**Time averages.** For $x \in \operatorname{Mix}_n$ and positive $T$, let $z_x(T) \in \mathbb{R}^n$ be the vector whose $i$-th component is
$$
\frac{1}{T}\int_0^T \varphi_{x,i}(t)\,dt
$$
and put
$$
m_x(T) = \frac{1}{T}\int_0^T \langle \varphi_x(t), A\varphi_x(t) \rangle\,dt.
$$
These are, in turn, the average of the shares and the average of the mean payoff from time $0$ to time $T$.

The following hold.

1. (The equation satisfied by the averages) Let $x \in \operatorname{Mix}_n$ and let $T$ be positive.
   - (i) $z_x(T) \in \operatorname{Mix}_n$ and $\operatorname{supp} z_x(T) = \operatorname{supp} x$.
   - (ii) For every $i \in \operatorname{supp} x$
     $$
     \begin{aligned}
     &(Az_x(T))_i - m_x(T) \\
     &\quad = \frac{1}{T}\ln\frac{\varphi_{x,i}(T)}{x_i}.
     \end{aligned}
     $$
2. (Solutions away from the boundary) Let $x$ be an interior point and suppose that there is a positive $\delta$ with $\delta \le \varphi_{x,i}(t)$ for every real $t$ with $0 \le t$ and every $i$. Let $E$ be the set of all interior equilibrium points all of whose coordinates are at least $\delta$.
   - (i) $E$ is not empty. In particular there is an interior equilibrium point.
   - (ii) For every positive $\varepsilon$ there is a positive $T_0$ such that for every $T$ with $T_0 \le T$ there is $q \in E$ with $\lVert z_x(T) - q \rVert < \varepsilon$.
   - (iii) If $q$ is the only interior equilibrium point, then as $T$ tends to $\infty$, $z_x(T)$ converges to $q$ and $m_x(T)$ converges to $\langle q, Aq \rangle$.
3. (When there is no interior equilibrium point)
   - (i) There is no interior equilibrium point exactly when there is $c \in \mathbb{R}^n$ whose coordinates have sum $0$ and for which $0 < \langle c, Ax \rangle$ for every interior point $x$ of $\operatorname{Mix}_n$.
   - (ii) If $c$ is as in (i) and $x$ is an interior point, then the function whose value at $t \in \mathbb{R}$ is $c_1\ln\varphi_{x,1}(t) + \cdots + c_n\ln\varphi_{x,n}(t)$ is strictly increasing.
   - (iii) If there is no interior equilibrium point, then for every interior point $x$ all points of $\omega_f(x)$ are boundary points. In that case there is no periodic solution starting at an interior point.
:::

## 직관

비율이 끝없이 오르내리는 해도 오래 평균을 내면 잔잔해질 수 있습니다. 왜 그럴까요? $i$번째 종류의 로그 비율이 시각 $0$부터 $T$까지 변한 양은, 그 종류의 이득과 평균 이득의 차이를 그동안 적분한 것입니다. 비율이 $0$에 가까이 가지 않는다면 로그 비율은 정해진 범위를 벗어나지 못합니다. 그러니 적분을 $T$로 나눈 평균은 $0$에 가까워집니다. 이득은 비율의 일차식이므로, 평균 낸 비율에서 잰 이득은 이득의 평균과 같습니다. 결국 평균 낸 비율에서는 모든 종류의 이득이 거의 같고, 그것은 안쪽 평형점의 조건입니다.

"비율이 $0$에 가까이 가지 않는다"는 가정은 로그가 아래로 유계라는 데에 쓰입니다. 이것이 없으면 한 종류의 로그 비율이 $T$에 비례해 내려갈 수 있고, 그러면 평균은 평형점의 조건을 만족하지 않습니다.

안쪽 평형점이 여럿이면 (2)는 평균이 그 집합에 가까워진다고만 말합니다. 어느 한 점으로 간다고는 말하지 않습니다.

안쪽 평형점이 아예 없으면 어떨까요? 모든 이득을 같게 만드는 안쪽 비율이 없다는 것은 일차식들의 문제이고, 볼록집합의 분리가 답을 줍니다. 이득들을 합이 $0$인 어떤 무게 $c$로 더하면 안쪽 어디서나 양수가 됩니다. 그러면 같은 무게로 로그 비율을 더한 값이 쉬지 않고 늘어나므로, 해가 한 안쪽 점 가까이로 끝없이 되돌아오는 일은 없습니다.

## 증명

:::idea
(2)에서는 이득들이 서로 얼마나 다른지를 재는 연속함수를 콤팩트 집합에서 생각한다. 평균에서는 이 함수의 값이 $1/T$의 상수배 이하이다. (3)에서는 양수 좌표의 벡터 전체와 어떤 행렬의 핵을 분리한다.
:::

:::hint
성장률이 곱해진 방정식의 (2)의 (i)에서 $g_i$의 적분을 일차식의 적분으로 적는다.
:::

:::hint
(2)에서 $D(y) = |(Ay)_1 - (Ay)_n| + \cdots + |(Ay)_{n-1} - (Ay)_n|$을 본다. 안쪽 점에서 $D(y) = 0$이라는 것은 무슨 뜻인가?
:::

:::hint
(3)의 (i)에서 $i$번째 행이 $A$의 $i$번째 행에서 $n$번째 행을 뺀 것인 행렬 $M$을 만든다. 안쪽 평형점이 없다는 것은 $Mx = 0$이고 좌표가 모두 양수인 $x$가 없다는 말이다.
:::

:::proof
$i$번째 성장률은 $g_i(x) = (Ax)_i - \langle x, Ax \rangle$이다. $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임]]의 (1)의 (ii)에 의해 콤팩트이다.

**(1)** (i) 모든 $t$에서 $\varphi_x(t)$의 좌표는 $0$ 이상이고 합이 $1$이므로, 적분의 단조성과 선형성에 의해 $z_x(T)$도 그렇다. $i \notin \operatorname{supp} x$이면 $\varphi_{x,i}$는 늘 $0$이므로 평균도 $0$이다. $i \in \operatorname{supp} x$이면 $\varphi_{x,i}$는 $[0, T]$에서 양수인 연속함수이므로 그 최솟값이 양수이고, 평균은 그 최솟값 이상이다.

(ii) [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (2)의 (i)에 의해 $g_i(\varphi_x(t))$의 $0$부터 $T$까지의 적분은 $\ln(\varphi_{x,i}(T)/x_i)$이다. $(A\varphi_x(t))_i$는 $\varphi_x(t)$의 좌표의 일차결합이므로 그 적분은 $T(Az_x(T))_i$이고, 평균 이득의 적분은 $T\,m_x(T)$이다. $T$로 나누면 식을 얻는다.

**(2)** $0 \le t$이면 $\delta \le \varphi_{x,i}(t) \le 1$이고 $t = 0$에서 $\delta \le x_i \le 1$이므로, $R = \ln\frac{1}{\delta}$로 두면 $0 \le R$이고 (1)의 (ii)의 오른쪽의 절댓값은 $\frac{R}{T}$ 이하이다. $y \in \mathbb{R}^n$에서
$$
D(y) = \sum_{i=1}^{n} |(Ay)_i - (Ay)_n|
$$
이라 하면 $D$는 연속이고, 삼각부등식에 의해 모든 양수 $T$에서
$$
\begin{aligned}
&|(Az_x(T))_i - (Az_x(T))_n| \le \frac{2R}{T}, \\
&D(z_x(T)) \le \frac{2nR}{T}
\end{aligned}
$$
이다. $K = \{y \in \operatorname{Mix}_n : \text{모든 } i \text{에서 } \delta \le y_i\}$는 콤팩트 집합의 닫힌 부분집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트이고, 적분의 단조성에 의해 $z_x(T) \in K$이다. $K$의 점은 모두 안쪽 점이므로, 복제자 방정식의 (3)의 (iii)에 의해 $y \in K$가 평형점인 것은 정확히 $D(y) = 0$일 때이다. 곧 $E = \{y \in K : D(y) = 0\}$이다.

(i) $E$가 공집합이면 $D$는 공집합이 아닌 콤팩트 집합 $K$에서 양수이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 그 최솟값 $d$가 양수이다. $2nR < dT$인 $T$를 잡으면 $D(z_x(T)) < d$가 되어 모순이다.

(ii) $K' = \{y \in K : \text{모든 } q \in E \text{에서 } \varepsilon \le \lVert y - q \rVert\}$라 하자. $K'$은 $K$와 닫힌집합들의 교집합이므로 콤팩트이고, $E$의 점을 품지 않으므로 $K'$에서 $D$는 양수이다. $K'$이 공집합이면 $T_0 = 1$이면 된다. 공집합이 아니면 $K'$에서의 $D$의 최솟값 $d$는 양수이고, $2nR < dT_0$인 양수 $T_0$을 잡으면 $T_0 \le T$일 때 $D(z_x(T)) < d$이므로 $z_x(T) \notin K'$이다. 곧 $\lVert z_x(T) - q \rVert < \varepsilon$인 $q \in E$가 있다.

(iii) (i)에 의해 $E = \{q\}$이고, (ii)는 $z_x(T)$가 $q$로 수렴한다는 말이 된다. (1)의 (ii)를 $i = 1$로 쓰면 $|m_x(T) - (Az_x(T))_1| \le \frac{R}{T}$이므로 $m_x(T)$는 $(Aq)_1$로 수렴한다. $q$는 안쪽 평형점이므로 $(Aq)_1 = \langle q, Aq \rangle$이다.

**(3)** (i) 그런 $c$가 있으면, 안쪽 평형점 $q$가 있다고 할 때 $Aq = s\,\mathbf{1}_n$인 실수 $s$가 있어 $\langle c, Aq \rangle = s(c_1 + \cdots + c_n) = 0$이 되므로 모순이다. 따라서 안쪽 평형점이 없다.

거꾸로 안쪽 평형점이 없다고 하자. $n = 1$이면 $e_1$이 안쪽 평형점이므로 $2 \le n$이다. $M$을 $i$번째 행이 $A$의 $i$번째 행에서 $n$번째 행을 뺀 것인 $(n-1) \times n$ 행렬이라 하고
$$
\begin{aligned}
P &= \{x \in \mathbb{R}^n : \text{모든 } i \text{에서 } 0 < x_i\}, \\
H &= \{x \in \mathbb{R}^n : Mx = 0\}
\end{aligned}
$$
이라 하자. $x \in P \cap H$가 있으면, $x$를 좌표의 합으로 나눈 것은 이득이 모두 같은 안쪽 점이므로 안쪽 평형점이 되어 모순이다. 따라서 $P \cap H = \emptyset$이다. $P$는 열린 볼록집합이고 $H$는 부분공간이며 둘 다 공집합이 아니므로, [[separation-of-disjoint-convex-sets|서로소인 볼록집합의 분리]]의 (1)에 의해 $0$이 아닌 $a \in \mathbb{R}^n$과 실수 $\beta$가 있어 모든 $x \in P$, $w \in H$에서
$$
\langle a, x \rangle \le \beta \le \langle a, w \rangle
$$
이다. $w \in H$이고 $s$가 실수이면 $sw \in H$이므로 $\beta \le s\langle a, w \rangle$가 모든 실수 $s$에서 성립하고, 따라서 $\langle a, w \rangle = 0$이다. 또 $w = 0$으로 두면 $\beta \le 0$이다. 어떤 $i$에서 $0 < a_i$라면 $i$번째 좌표가 크고 다른 좌표가 $1$인 $x \in P$에서 $\langle a, x \rangle$가 양수가 되므로 모순이다. 그러므로 $b = -a$는 좌표가 모두 $0$ 이상이고 $0$이 아니며 $H$의 모든 원소와 직교한다.

[[kernel-and-range-of-adjoint|상과 핵의 직교 관계]]의 (7)에 의해 $b$는 $M$의 행들의 일차결합이다. 곧 $b = M^Tc'$인 $c' \in \mathbb{R}^{n-1}$이 있다. $i < n$이면 $c_i = c'_i$, $c_n = -(c'_1 + \cdots + c'_{n-1})$이라 하자. $c$의 좌표의 합은 $0$이고, 안쪽 점 $x$에서
$$
\begin{aligned}
\langle c, Ax \rangle &= \sum_{i=1}^{n-1} c'_i\bigl((Ax)_i - (Ax)_n\bigr) \\
&= \langle c', Mx \rangle = \langle b, x \rangle
\end{aligned}
$$
이다. $b$의 좌표는 $0$ 이상이고 적어도 하나가 양수이며 $x$의 좌표는 모두 양수이므로 오른쪽은 양수이다.

(ii) $x \in P$에서 $L(x) = c_1\ln x_1 + \cdots + c_n\ln x_n$이라 하자. $L$은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2), (6)에 의해 연속미분가능하고, $c$의 좌표의 합이 $0$이므로 [[derivative-along-solutions|해를 따른 도함수]]는
$$
\begin{aligned}
L_f(x) &= \sum_{i=1}^{n} \frac{c_i}{x_i}\,x_i\,g_i(x) \\
&= \langle c, Ax \rangle
\end{aligned}
$$
이다. 안쪽 점 전체의 집합은 불변이므로, 해를 따른 도함수의 (3)을 $-L$에 쓰면 $L(\varphi_x(t))$가 순증가임을 안다.

(iii) (i)의 $c$와 (ii)의 $L$을 잡는다. $x$가 안쪽 점이고 안쪽 점 $y$가 $\omega_f(x)$에 든다고 하자. $L$은 $y$에서 연속이므로, ω-극한집합의 정의에 의해 $L(\varphi_x(t)) < L(y) + 1$인 얼마든지 큰 $t$가 있다. $L(\varphi_x(t))$는 순증가이므로 위로 유계이고, [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $\infty$에서 어떤 실수 $\ell$로 수렴한다. ω-극한집합의 (7)에 의해 $\omega_f(x)$의 안쪽 점에서 $L$의 값은 모두 $\ell$이다. ω-극한집합의 (3)에 의해 $\omega_f(x)$는 불변이고 안쪽 점 전체의 집합도 불변이므로, 모든 실수 $t$에서 $L(\varphi_y(t)) = \ell$이다. 이것은 (ii)에 모순이다.

안쪽 점 $x$에서 출발한 주기해가 있으면 ω-극한집합의 (6)에 의해 $x \in \omega_f(x)$이므로 방금 보인 것에 모순이다.
:::

## 예시와 반례

:::example[맴돌아도 평균은 수렴합니다]
가위바위보 행렬
$$
A = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ -1 & 1 & 0 \end{pmatrix}
$$
에서는 복제자 방정식의 예시에서 본 대로 안쪽 해를 따라 세 비율의 곱이 변하지 않습니다. 그 곱을 $\delta$라 하면, 비율은 모두 $1$ 이하이므로 어느 비율도 $\delta$보다 작아지지 않습니다. 안쪽 평형점은 $q = \bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$ 하나뿐이므로 (2)의 (iii)에 의해 안쪽 해의 시간 평균은 모두 $q$로 수렴합니다. 그런데 $q$가 아닌 안쪽 점에서 출발한 해 자신은 $q$로 수렴하지 않습니다.
:::

:::example[안쪽 평형점이 없을 때의 $c$]
$n = 2$이고 $A = \begin{pmatrix} 2 & 3 \\ 1 & 1 \end{pmatrix}$이면 안쪽 점에서 $(Ax)_1 - (Ax)_2 = x_1 + 2x_2$는 양수이므로 안쪽 평형점이 없습니다. $c = (1, -1)$이면 $\langle c, Ax \rangle$가 바로 이 수입니다. (3)의 (ii)에 의해 $\ln x_1 - \ln x_2$가 해를 따라 늘어나고, 해는 경계점 $e_1$로 갑니다.
:::

:::example[안쪽 평형점이 여럿일 때]
$A$의 성분이 모두 $0$이면 모든 점이 평형점이고, 안쪽 점 $x$에서 출발한 해의 시간 평균은 늘 $x$입니다. 평균이 수렴하는 점이 출발점에 따라 다르므로, (2)의 (iii)에서 "하나뿐"이라는 가정을 빼면 모든 해에 통하는 한 점 $q$를 말할 수 없습니다.
:::

:::counterexample[경계로 가는 해의 평균은 안쪽 평형점으로 가지 않습니다]
$A = \begin{pmatrix} 2 & 0 \\ 1 & 2 \end{pmatrix}$의 안쪽 평형점은 $q = \bigl(\frac{2}{3}, \frac{1}{3}\bigr)$ 하나뿐입니다. 그러나 첫째 비율이 $\frac{2}{3}$보다 큰 안쪽 점에서 출발한 해는 $e_1$로 수렴하고, 그 시간 평균도 $e_1$로 수렴합니다. 둘째 비율이 $0$으로 가므로 (2)의 $\delta$가 없습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 $\delta$가 있다는 가정은 어디에 쓰입니까?]
두 군데입니다. 첫째, $\ln(\varphi_{x,i}(T)/x_i)$의 절댓값이 $T$와 상관없는 수 $\ln\frac{1}{\delta}$ 이하라는 데에 쓰입니다. 그래서 $T$로 나눈 것이 $0$으로 갑니다. 둘째, 평균 $z_x(T)$가 모두 좌표가 $\delta$ 이상인 콤팩트 집합에 들게 해, 거기서 찾은 평형점이 안쪽 점임을 보장합니다.
:::

:::check[안쪽 평형점이 없는 복제자 방정식에서, 모든 비율이 $\frac{1}{100}$ 이상으로 계속 남는 안쪽 해가 있을 수 있습니까? $n \le 100$이라 합시다.]
없습니다. 그런 해가 있으면 $\delta = \frac{1}{100}$으로 (2)의 (i)을 쓸 수 있어 안쪽 평형점이 있게 됩니다.
:::
