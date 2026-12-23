---
title: 하르나크 부등식
title_en: Harnack's Inequality
aliases: [조화함수의 하르나크 부등식, 양의 조화함수의 비교, Harnack inequality, Harnack's inequality for harmonic functions]
kind: theorem
field: partial-differential-equations
msc: ["31A05", "35J05", "35B45"]
level: undergrad
summary: "원판에서 0 이상인 조화함수의 안쪽 값은 중심의 값의 (R − ρ)/(R + ρ) 배와 (R + ρ)/(R − ρ) 배 사이에 있고, 이 두 상수는 푸아송 핵에서 등호가 되어 더 줄일 수 없다. 연결 열린집합의 콤팩트 부분집합에서는 두 점의 값의 비가 함수에 따르지 않는 상수 하나로 눌린다."
requires: [set, subset, set-operations, real-function-space, real-number-arithmetic, order-properties-of-reals, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-ball-is-open, open-set-in-metric-space, connected-space, compact-space, cosine-and-sine, circle-curve, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, zero-derivative-on-connected-open-set, mean-value-property-of-harmonic-functions, maximum-principle-for-harmonic-functions, poisson-kernel, dirichlet-problem-on-a-disc]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "7.2.3소절 Harnack's inequality, Theorem 7.2.7 (pp.179–180), Corollary 7.2.8 (pp.180–181), Exercise 7.2.19 (p.181), Exercise 7.2.20, Exercise 7.2.23 (p.182)"
    checked: original
    note: "Theorem 7.2.7 이 (1)이고 증명도 같다. 반지름을 조금 줄인 원에서 푸아송 적분을 쓰고 핵의 가장 큰 값과 가장 작은 값으로 누른 뒤 반지름을 되돌린다. 증명 뒤의 글이 (1 + z)/(1 − z) 의 실수부로 상수가 최선임을 말하고, 그것이 (3)이다. Corollary 7.2.8 은 (4)에 해당한다. 출처는 콤팩트 집합을 유한 개의 원판과 그것을 잇는 경로로 키워 증명하고, 이 항목은 한 점과 비교되는 점 전체가 열린집합이면서 닫힌집합임을 보인다. Exercise 7.2.19 는 연결이 아니면 Corollary 7.2.8 이 성립하지 않음을, Exercise 7.2.20 은 음수인 값을 허락하면 성립하지 않음을 보이게 하며, 반례 '연결이 아닌 열린집합'과 '값에 음수가 있는 조화함수'가 이 두 물음에 해당한다. Exercise 7.2.23 은 콤팩트 집합을 단위 원판 안에서 키우면 상수가 한없이 커짐을 보이게 하고, 확인 질문 'K 를 G 로 바꾸어도 (4)가 성립하는가?'와 겹친다."
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet Problem in a Ball 소절, laplace.tex:3033–3113 (Harnack's Inequality)"
    checked: original
    note: "출처는 ℝⁿ 의 공에서 같은 부등식을 푸아송 적분으로 증명한다. n = 2 로 두면 출처의 두 상수는 (1)의 것이 된다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
조화함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 것이고, $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], 콤팩트 집합은 [[compact-space|콤팩트 공간]], 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 것이다. 함수 $u$가 $0$ 이상이라는 것은 정의역의 모든 점 $x$에서 $u(x) \ge 0$이라는 뜻이다.

(1)–(3)에서 $p \in \mathbb{R}^2$이고 $R$는 양수이다.

1. (하르나크 부등식) $u$가 $B(p, R)$ 위의 $0$ 이상인 조화함수이고 $x \in B(p, R)$이며 $\rho = \lVert x - p \rVert$이면
   $$
   \begin{aligned}
   \frac{R - \rho}{R + \rho}\,u(p) &\le u(x) \\
   &\le \frac{R + \rho}{R - \rho}\,u(p)
   \end{aligned}
   $$
   이다.
2. (두 점의 비교) $0 \le \rho < R$라 하자. $u$가 $B(p, R)$ 위의 $0$ 이상인 조화함수이면 $C(p, \rho)$의 모든 점 $x$, $y$에서
   $$
   u(x) \le \Bigl(\frac{R + \rho}{R - \rho}\Bigr)^2 u(y)
   $$
   이다. 특히 $\rho = R/2$이면 $u(x) \le 9\,u(y)$이다.
3. (상수를 줄일 수 없다) $0 \le \rho < R$라 하자. $B(p, R)$ 위의 $0$ 이상인 조화함수 $h$가 있어 $h(p) = 1$이고, $\lVert x - p \rVert = \lVert x' - p \rVert = \rho$인 어떤 점 $x$, $x'$에서
   $$
   \begin{gathered}
   h(x) = \frac{R + \rho}{R - \rho}, \\
   h(x') = \frac{R - \rho}{R + \rho}
   \end{gathered}
   $$
   이다.
4. (연결 열린집합의 콤팩트 부분집합) $G$가 $\mathbb{R}^2$의 연결 열린집합이고 $K \subseteq G$가 콤팩트이면, $1$ 이상인 실수 $C$가 있어 $G$ 위의 $0$ 이상인 모든 조화함수 $u$와 $K$의 모든 점 $x$, $y$에서 $u(x) \le C\,u(y)$이다. $C$는 $G$와 $K$로 정해지고 $u$에 따르지 않는다.
:::

:::english
A function $u$ is nonnegative if $u(x) \ge 0$ at every point $x$ of its domain. In (1)–(3), $p \in \mathbb{R}^2$ and $R > 0$.

1. (Harnack's inequality) If $u$ is a nonnegative harmonic function on $B(p, R)$, $x \in B(p, R)$ and $\rho = \lVert x - p \rVert$, then
   $$
   \begin{aligned}
   \frac{R - \rho}{R + \rho}\,u(p) &\le u(x) \\
   &\le \frac{R + \rho}{R - \rho}\,u(p)
   \end{aligned}.
   $$
2. (Comparing two points) Let $0 \le \rho < R$. If $u$ is a nonnegative harmonic function on $B(p, R)$, then for all $x, y \in C(p, \rho)$
   $$
   u(x) \le \Bigl(\frac{R + \rho}{R - \rho}\Bigr)^2 u(y).
   $$
   In particular $u(x) \le 9\,u(y)$ when $\rho = R/2$.
3. (The constants cannot be improved) Let $0 \le \rho < R$. There is a nonnegative harmonic function $h$ on $B(p, R)$ with $h(p) = 1$ and points $x$, $x'$ with $\lVert x - p \rVert = \lVert x' - p \rVert = \rho$ such that
   $$
   \begin{gathered}
   h(x) = \frac{R + \rho}{R - \rho}, \\
   h(x') = \frac{R - \rho}{R + \rho}
   \end{gathered}.
   $$
4. (Compact subsets of a connected open set) If $G \subseteq \mathbb{R}^2$ is open and connected and $K \subseteq G$ is compact, there is a real number $C \ge 1$ such that $u(x) \le C\,u(y)$ for every nonnegative harmonic function $u$ on $G$ and all $x, y \in K$. The number $C$ depends on $G$ and $K$ but not on $u$.
:::

## 직관

원판 안의 한 점에서 조화함수의 값은 원 위의 값을 푸아송 핵으로 평균한 것입니다. 중심에서는 무게가 모두 같고, 다른 점에서는 가까운 쪽의 무게가 더 큽니다. 그렇지만 무게가 아무리 고르지 않아도 가장 큰 무게와 가장 작은 무게는 정해져 있습니다. 원 위의 값이 모두 $0$ 이상이면, 무게를 가장 큰 것으로 바꾸면 합이 줄지 않고 가장 작은 것으로 바꾸면 합이 늘지 않습니다. 그 두 합이 중심의 값의 상수배입니다.

$0$ 이상이라는 가정은 바로 이 자리에서 쓰입니다. 값에 음수가 섞이면 무게를 키울 때 합이 커진다고 말할 수 없습니다.

(4)는 원판을 이어 가며 비교한 것입니다. 반지름을 반으로 줄인 원판 안에서는 두 점의 값이 서로 $9$배를 넘지 않습니다. 다음 원판으로 넘어가면 또 $9$배가 곱해집니다. 콤팩트 집합은 유한 개의 원판으로 덮이므로 상수 하나로 끝납니다. 연결이 아니면 한 조각에서 다른 조각으로 넘어갈 수 없습니다.

## 증명

:::idea
(1)은 반지름이 $S < R$인 원에서 푸아송 적분을 쓰고 핵을 가장 큰 값과 가장 작은 값으로 바꾼 뒤 $S$를 $R$에 가깝게 합니다. (4)는 한 점 $x_0$과 비교되는 점 전체가 $G$라는 것을 연결로 보이고, 콤팩트성으로 상수를 하나로 만듭니다.
:::

:::hint
$u$는 $B(p, R)$의 원 위에서는 정해져 있지 않습니다. $\rho < S < R$인 $S$에서 먼저 부등식을 얻으세요.
:::

:::hint
(4)에서 "상수 하나로 $x_0$과 비교되는 부분집합" 전체를 모으면, 그런 집합 둘의 합집합도 그런 집합입니다.
:::

:::proof
**1의 증명.** $\rho < S < R$인 $S$를 잡는다. $C(p, S) \subseteq B(p, R)$이므로 $u$는 $C(p, S)$에서 연속이고 $B(p, S)$에서 조화이다. $x = (p_1 + \rho\cos\theta, p_2 + \rho\sin\theta)$인 실수 $\theta$를 잡고($\rho = 0$이면 아무 $\theta$) $r = \rho/S$, $\tilde{u}(\alpha) = u(p_1 + S\cos\alpha, p_2 + S\sin\alpha)$로 두면, [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (4)의 (i)과 (2), (6)에 의해
$$
\begin{aligned}
u(x) &= \frac{1}{2\pi}\int_{-\pi}^{\pi}\mathfrak{p}_r(\theta - \alpha)\,\tilde{u}(\alpha)\,d\alpha, \\
u(p) &= \frac{1}{2\pi}\int_{-\pi}^{\pi}\tilde{u}(\alpha)\,d\alpha
\end{aligned}
$$
이다. [[poisson-kernel|원판의 푸아송 핵]]의 (1)에 의해
$$
\begin{aligned}
\frac{S - \rho}{S + \rho} = \frac{1 - r}{1 + r} &\le \mathfrak{p}_r(\theta - \alpha) \\
&\le \frac{1 + r}{1 - r} = \frac{S + \rho}{S - \rho}
\end{aligned}
$$
이다. $\tilde{u}(\alpha) \ge 0$을 곱하고 적분하면([[monotonicity-of-the-integral|적분의 단조성]]의 (3), [[linearity-of-the-integral|적분의 선형성]])
$$
\frac{S - \rho}{S + \rho}\,u(p) \le u(x) \le \frac{S + \rho}{S - \rho}\,u(p)
$$
이다. 곧 $\rho < S < R$인 모든 $S$에서 $(S - \rho)u(p) \le (S + \rho)u(x)$이고 $(S - \rho)u(x) \le (S + \rho)u(p)$이다. 두 부등식의 양변은 $S$의 일차식이므로 $S = R$에서도 성립한다. $R - \rho > 0$으로 나누면 (1)이다.

**2의 증명.** $x \in C(p, \rho)$이고 $\rho' = \lVert x - p \rVert$라 하자. $\rho' \le \rho$이므로 $\frac{R + \rho'}{R - \rho'} \le \frac{R + \rho}{R - \rho}$이고, (1)에 의해 $u(x) \le \frac{R + \rho}{R - \rho}u(p)$이다. 같은 까닭으로 $y \in C(p, \rho)$이면 $u(p) \le \frac{R + \rho}{R - \rho}u(y)$이다. 둘을 이으면 된다. $\rho = R/2$이면 $\frac{R + \rho}{R - \rho} = 3$이다.

**3의 증명.** $y = (p_1 + R, p_2)$라 하고 $z \in B(p, R)$에서
$$
h(z) = \frac{R^2 - \lVert z - p \rVert^2}{\lVert z - y \rVert^2}
$$
이라 하자. 원판의 푸아송 핵의 (6)에 의해 $h$는 조화이고, $B(p, R)$에서 분자가 양수이므로 $h > 0$이며, $h(p) = R^2/R^2 = 1$이다. $x = (p_1 + \rho, p_2)$이면 $\lVert x - y \rVert = R - \rho$이므로 $h(x) = \frac{R^2 - \rho^2}{(R - \rho)^2} = \frac{R + \rho}{R - \rho}$이다. $x' = (p_1 - \rho, p_2)$이면 $\lVert x' - y \rVert = R + \rho$이므로 $h(x') = \frac{R - \rho}{R + \rho}$이다.

**4의 증명.** $G = \emptyset$이면 $K = \emptyset$이고 $C = 1$이면 된다. $G \ne \emptyset$이라 하고 $G$의 점 $x_0$을 하나 정한다. $G$의 점 $x$, $y$와 $C \ge 1$인 실수 $C$에 대하여, $G$ 위의 $0$ 이상인 모든 조화함수 $u$에서 $u(x) \le Cu(y)$이고 $u(y) \le Cu(x)$일 때 $x$와 $y$가 $C$로 비교된다고 하자. $x$와 $y$가 $C$로, $y$와 $z$가 $C'$으로 비교되면 $x$와 $z$는 $CC'$으로 비교된다. 또 $C$로 비교되면 $C$보다 큰 수로도 비교된다. $a \in G$이고 $s$가 $B(a, 2s) \subseteq G$인 양수이면 (2)에 의해 $B(a, s)$의 어느 두 점도 $9$로 비교된다.

$A$를 어떤 $C$로 $x_0$과 비교되는 $G$의 점 전체의 집합이라 하자. $x_0 \in A$이다. $a \in G$라 하고 $B(a, 2s) \subseteq G$인 양수 $s$를 잡자. $a \in A$이면 $B(a, s)$의 모든 점이 $a$를 거쳐 $x_0$과 비교되므로 $B(a, s) \subseteq A$이다. $a \notin A$이면 $B(a, s) \cap A = \emptyset$이다. $B(a, s) \cap A$에 점이 있다면 $a$가 그 점을 거쳐 $x_0$과 비교되기 때문이다. 그러므로 $A$와 $G - A$는 둘 다 열린집합이다. $G$는 연결이고 $A \ne \emptyset$이므로 [[connected-space|연결공간]]의 (1)에 의해 $A = G$이다.

$G$의 부분집합 $S$ 가운데, $S$의 모든 점이 $x_0$과 $C$로 비교되는 실수 $C$가 하나 있는 것 전체의 집합족을 $\mathcal{K}$라 하자. $\emptyset \in \mathcal{K}$이다. $S$에서 $C$, $S'$에서 $C'$이 통하면 $S \cup S'$에서는 두 수 가운데 큰 것이 통하므로 $S \cup S' \in \mathcal{K}$이다. $B(a, 2s) \subseteq G$이면 $a$는 $A = G$의 점이므로 어떤 $C$로 $x_0$과 비교되고, $B(a, s)$의 모든 점은 $9C$로 비교되므로 $B(a, s) \in \mathcal{K}$이다.

$B(a, 2s) \subseteq G$인 열린 공 $B(a, s)$ 전체는 $K$를 덮는다. $K$가 콤팩트이므로 [[compact-space|콤팩트 공간]]의 (3)에 의해 그 가운데 유한 개의 합집합이 $K$를 포함하고, 그 (1)의 (i)에 의해 그 합집합은 $\mathcal{K}$에 든다. 거기서 통하는 상수를 $C_0$이라 하면 $K$의 모든 점 $x$, $y$가 $x_0$을 거쳐 $C_0^2$으로 비교된다. $C = C_0^2$으로 두면 된다.
:::

## 예시와 반례

:::example[두 점의 값의 비를 어림하기]
$u$가 $B((0, 0), 1)$ 위의 $0$ 이상인 조화함수이고 $u(0, 0) = 1$이라 합니다. $\lVert x \rVert = \frac{1}{2}$이면 (1)에 의해 $\frac{1}{3} \le u(x) \le 3$입니다. $\lVert x \rVert = \frac{9}{10}$이면 $\frac{1}{19} \le u(x) \le 19$입니다. 예컨대 $u(x) = 1 + x_1$은 $0$ 이상이고, $\lVert x \rVert = \frac{1}{2}$에서 값이 $\frac{1}{2}$과 $\frac{3}{2}$ 사이에 있어 (1)과 맞습니다.
:::

:::counterexample[값에 음수가 있는 조화함수]
$u(x) = x_1$은 $B((0, 0), 1)$에서 조화이고 $u(0, 0) = 0$입니다. (1)의 부등식이 성립한다면 모든 점에서 $u(x) = 0$이어야 하지만 $u(\frac{1}{2}, 0) = \frac{1}{2}$입니다. $u$가 $0$ 이상이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[연결이 아닌 열린집합]
$G = B((0, 0), 1) \cup B((3, 0), 1)$이고 $K = \{(0, 0), (3, 0)\}$이라 합니다. 첫 원판에서 $1$, 둘째 원판에서 $0$인 함수 $u$는 $G$ 위의 $0$ 이상인 조화함수입니다. $u(0, 0) = 1$이고 $u(3, 0) = 0$이므로 $u(0, 0) \le C\,u(3, 0)$인 $C$는 없습니다. (4)의 연결 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[연결 열린집합 G 위의 0 이상인 조화함수가 한 점에서 0 이면 어떤 함수인가?]
모든 점에서 $0$입니다. $u(y) = 0$이고 $x$가 $G$의 아무 점이면 $K = \{x, y\}$에 (4)를 써서 $0 \le u(x) \le C \cdot 0 = 0$입니다. [[maximum-principle-for-harmonic-functions|조화함수의 최대 원리]]의 (4)로도 같은 결론을 얻습니다.
:::

:::check[K 를 G 로 바꾸어도 (4)가 성립하는가?]
성립하지 않을 수 있습니다. $G = B(p, R)$이고 $h$가 (3)의 증명의 함수이면 $h(p) = 1$이고, $x = (p_1 + \rho, p_2)$에서 $h(x) = \frac{R + \rho}{R - \rho}$는 $\rho$를 $R$에 가깝게 하면 얼마든지 커집니다. $G$의 모든 점에서 통하는 상수는 없습니다.
:::
