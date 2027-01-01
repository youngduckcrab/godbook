---
title: 복합체 균형의 랴푸노프 함수
title_en: The Lyapunov Function of a Complex-Balanced Network
aliases: [혼–잭슨의 랴푸노프 함수, Horn–Jackson Lyapunov function, pseudo-Helmholtz function]
kind: theorem
field: mathematical-biology
msc: ["92E20", "34D20", "37B25"]
level: undergrad
proof: full
summary: "복합체 균형인 점이 하나 있으면 x ln x 꼴의 항을 더한 함수가 양의 해를 따라 줄어든다. 그래서 양의 평형점은 모두 복합체 균형이고, 각각은 자기 적합류의 양의 부분 안에서 점근 안정이며, 양의 주기해는 없다. 모든 양의 해가 균형점으로 간다는 것은 이 항목이 주장하지 않는다."
requires: [chemical-reaction-network, complex-balanced-equilibrium, unique-equilibrium-in-a-compatibility-class, population-equation-in-product-form, set, subset, sum-over-a-finite-set, standard-inner-product, orthogonal-complement, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, limits-of-exponential-logarithm-and-powers, derivative, derivative-rules, derivative-and-monotonicity, order-properties-of-reals, open-set-in-metric-space, open-ball, compact-space, heine-borel-in-rn, continuously-differentiable-map, rules-for-k-times-continuously-differentiable-maps, partial-derivative, equilibrium-and-stability, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, derivative-along-solutions, lotka-volterra-system]
sources:
  - ref: yu-craciun-reaction-systems
    loc: "2.1절 Theorem 2.3 과 식 (8), Remark 2.4 (p.6), 4절 Global Attractor Conjecture (pp.11–12)"
    checked: original
    note: "Theorem 2.3 의 평형점이 모두 복합체 균형이라는 것, 식 (8)이 랴푸노프 함수라는 것, 적합류 안에서 점근 안정이라는 것이 (2)와 (4)에 들어 있다. 식 (8)은 이 항목의 V 에서 상수 c₁ + ⋯ + c_m 을 뺀 것이다. 출처는 증명 없이 적는다. 모든 양의 해가 끌려가는지의 역사는 Remark 2.4 와 4절에 있다. Remark 2.4 는 랴푸노프 함수가 있다는 것만으로는 전역 수렴이 나오지 않는다고 말하며, 예시 '$V$가 준다는 것만으로는 전역 수렴이 나오지 않는다'가 그것과 같은 발상이다."
  - ref: baez-biamonte-stochastic-mechanics
    loc: "18.4절의 머리말 (p.183), Theorem 45, Conjecture 46 (pp.185–186)"
    checked: original
    note: "Theorem 45 의 뒤 문장이 약가역이고 반응망의 결손이 0인 경우의 (4)이다. 그 글에는 결손의 조건이 나오지 않고, 그 절의 머리말(p.183)이 그 조건을 말한다. Conjecture 46 은 이 항목이 주장하지 않는 전역 수렴이다."
  - ref: baez-pollard-relative-entropy
    loc: "5절 Reaction Networks, 식 (21), (22) (p.16), 식 (23)과 그 계산 (p.17)"
    checked: original
    note: "식 (21)의 I(P, Q) 가 이 항목의 V 이고(P 가 x, Q 가 c), 식 (22)가 복합체 균형의 조건이다. 출처는 I 가 0 이상이고 P = Q 일 때만 0 이라는 것과, 해를 따라 커지지 않는다는 식 (23)을 Feinberg 의 증명으로 보인다. (2)의 부등식의 증명은 그것과 같다. 반응마다 (ln x − ln y)y ≤ x − y 를 쓰고 복합체마다 묶어 더한다. (2)는 여기에 등호가 성립하는 점을 더한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$(\mathcal{Y}, \mathcal{R})$은 종이 $m$개인 [[chemical-reaction-network|반응망]]이고 $\kappa$는 그 비율상수, $x' = f(x)$는 그 질량작용 방정식, $S$는 반응 공간이다. $(0, \infty)^m$, $\ln x$, 적합류와 그 양의 부분, 양의 평형점도 그 항목의 것이다. 복합체 균형은 [[complex-balanced-equilibrium|복합체 균형 평형점]]의 것이다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^m$과 안정, 점근 안정은 [[equilibrium-and-stability|평형점과 점근 안정]], 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], 해를 따른 도함수 $V_f$는 [[derivative-along-solutions|해를 따른 도함수와 제일적분]], "$M$ 안에서 점근 안정"은 [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (5)의 것이다.

$c \in (0, \infty)^m$이 복합체 균형이라 하고, $x \in (0, \infty)^m$에 대하여
$$
\begin{aligned}
V(x) = \sum_{i=1}^{m} \Bigl(&x_i\ln\frac{x_i}{c_i} \\
&- x_i + c_i\Bigr)
\end{aligned}
$$
라 하자. 다음이 성립한다.

1. (함수 $V$) $V : (0, \infty)^m \to \mathbb{R}$는 연속미분가능하고 모든 $i$에서 $\partial_iV(x) = \ln x_i - \ln c_i$이다([[partial-derivative|편도함수와 방향 미분계수]]). $V(c) = 0$이고 $x \ne c$이면 $0 < V(x)$이다. 모든 실수 $B$에서 $\{x \in (0, \infty)^m : V(x) \le B\}$는 유계이다.
2. (해를 따라 늘지 않는다) 모든 $x \in (0, \infty)^m$에서 $V_f(x) \le 0$이다. 또 $x \in (0, \infty)^m$이면 다음 셋은 서로 같은 말이다: $V_f(x) = 0$이다; $x$는 복합체 균형이다; $x$는 평형점이다. 따라서 이 반응망과 비율상수의 양의 평형점은 모두 복합체 균형이다.
3. (양의 해) $x \in (0, \infty)^m$이라 하자.
   - (i) $0 \le t$인 모든 실수 $t$가 $I_x$에 들고, 그 모든 $t$에서 $\varphi_x(t) \in (0, \infty)^m$이고 $V(\varphi_x(t)) \le V(x)$이다.
   - (ii) $x$가 평형점이 아니면 $0 \le t$에서 $V(\varphi_x(t))$는 순감소이다. 따라서 $\varphi_x$는 주기해가 아니다.
4. (적합류 안의 점근 안정) $c'$이 복합체 균형이고 $M = (c' + S) \cap (0, \infty)^m$이 $c'$의 적합류의 양의 부분이라 하자. 그러면 $c'$은 $M$ 안에서 점근 안정이다.
5. (적합류를 벗어난 방향까지) $c'$이 복합체 균형이라 하자. $c'$은 안정이다. $S = \mathbb{R}^m$이면 $c'$은 점근 안정이고, $S \ne \mathbb{R}^m$이면 점근 안정이 아니다.
:::

:::english
Let $(\mathcal{Y}, \mathcal{R})$ be a reaction network with $m$ species, rate constants $\kappa$, mass-action equation $x' = f(x)$ and stoichiometric subspace $S$. The notations $(0, \infty)^m$, $\ln x$, compatibility classes, their positive parts and positive equilibrium points are also from that item. Complex balance is as in the item on complex-balanced equilibrium points. The maximal solution $\varphi_x : I_x \to \mathbb{R}^m$, stability, asymptotic stability, periodic solutions and the derivative $V_f$ along solutions are as in the corresponding items, and "asymptotically stable in $M$" is as in (5) of the item on equations in product form.

Let $c \in (0, \infty)^m$ be complex balanced, and for $x \in (0, \infty)^m$ put
$$
\begin{aligned}
V(x) = \sum_{i=1}^{m} \Bigl(&x_i\ln\frac{x_i}{c_i} \\
&- x_i + c_i\Bigr).
\end{aligned}
$$
The following hold.

1. (The function $V$) The function $V : (0, \infty)^m \to \mathbb{R}$ is continuously differentiable and $\partial_iV(x) = \ln x_i - \ln c_i$ for all $i$. We have $V(c) = 0$, and $0 < V(x)$ if $x \ne c$. For every real $B$ the set $\{x \in (0, \infty)^m : V(x) \le B\}$ is bounded.
2. (No increase along solutions) For all $x \in (0, \infty)^m$ we have $V_f(x) \le 0$. Moreover, for $x \in (0, \infty)^m$ the following three statements are equivalent: $V_f(x) = 0$; $x$ is complex balanced; $x$ is an equilibrium point. Hence every positive equilibrium point of this network with these rate constants is complex balanced.
3. (Positive solutions) Let $x \in (0, \infty)^m$.
   - (i) Every real $t$ with $0 \le t$ belongs to $I_x$, and for all these $t$ we have $\varphi_x(t) \in (0, \infty)^m$ and $V(\varphi_x(t)) \le V(x)$.
   - (ii) If $x$ is not an equilibrium point, then $V(\varphi_x(t))$ is strictly decreasing on $0 \le t$. Hence $\varphi_x$ is not a periodic solution.
4. (Asymptotic stability in the class) Let $c'$ be complex balanced and let $M = (c' + S) \cap (0, \infty)^m$ be the positive part of the compatibility class of $c'$. Then $c'$ is asymptotically stable in $M$.
5. (Directions leaving the class) Let $c'$ be complex balanced. Then $c'$ is stable. If $S = \mathbb{R}^m$, then $c'$ is asymptotically stable; if $S \ne \mathbb{R}^m$, it is not.
:::

## 직관

반응 $y \to y'$ 하나가 한 번 일어나면 $V$는 대략 $\langle y', \mu \rangle - \langle y, \mu \rangle$만큼 바뀝니다. 여기서 $\mu_i = \ln(x_i/c_i)$는 $i$번째 종이 균형보다 얼마나 많은지를 로그로 잰 것입니다. 복합체 $y$의 높이를 $\langle y, \mu \rangle$라고 부르면, 반응은 높이가 다른 두 복합체 사이를 오갑니다.

높은 복합체일수록 반응이 빨리 일어납니다. $x^y$가 균형일 때의 값 $c^y$의 $\exp\langle y, \mu \rangle$배이기 때문입니다. 그래서 높은 데서 낮은 데로 내려가는 일이 올라가는 일보다 잦습니다. 균형일 때의 흐름은 복합체마다 들어오고 나가는 양이 같으므로 높이의 이득과 손해가 상쇄됩니다. 거기에 높은 곳을 더 무겁게 세면 손해가 남습니다. 이것이 $V_f \le 0$입니다.

이 논법은 반응을 하나씩 보고 부등식을 쓴 다음 전체를 더합니다. 균형의 가정은 맨 끝의 합이 $0$이 되는 곳에서 한 번 쓰입니다.

## 증명

:::idea
실수 $p$, $q$에서 $\exp(p)(q - p) \le \exp(q) - \exp(p)$이다. 반응마다 이것을 쓰고 더하면 오른쪽의 합이 복합체 균형의 셋째 꼴이 되어 $0$이다.
:::

:::hint
$\mu = \ln x - \ln c$라 하면 $x^y = c^y\exp\langle y, \mu \rangle$이다. $V_f(x)$를 반응에 관한 합으로 써 보라.
:::

:::hint
(4)에서는 $V$의 $c$를 $c'$으로 바꾸어 쓴다. $c'$도 복합체 균형이므로 (1)과 (2)가 그대로 성립한다. $M$ 안에서 도함수가 $0$인 점은 몇 개인가?
:::

:::proof
**(1)** 양수 $a$를 고정하고 $0 < s$에서 $h(s) = s\ln(s/a) - s + a$라 하자. $h'(s) = \ln(s/a) + 1 - 1 = \ln s - \ln a$이고 이것은 연속이다. 따라서 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)와 합성에 의해 $V$는 연속미분가능하고 $\partial_iV(x) = \ln x_i - \ln c_i$이다.

$p = \ln(s/a)$라 하면 $a = s\exp(-p)$이므로
$$
h(s) = s\bigl(\exp(-p) - 1 + p\bigr)
$$
이다. [[laws-of-exponential-function|지수함수의 성질]]의 (4)에 의해 $h(s) \ge 0$이고, 등호는 정확히 $p = 0$, 곧 $s = a$일 때 성립한다. 이것을 $a = c_i$, $s = x_i$로 써서 더하면 $V(c) = 0$이고 $x \ne c$이면 $0 < V(x)$이다.

$V(x) \le B$라 하자. $V$의 각 항이 $0$ 이상이므로 모든 $i$에서 $x_i\ln(x_i/c_i) - x_i + c_i \le B$이다. $x_i \ge c_i\exp(2)$이면 $\ln(x_i/c_i) \ge 2$이므로 왼쪽은 $x_i$보다 크고, $x_i \le B$이다. 그러므로 어느 경우에나 $0 < x_i \le \max\{c_i\exp(2), B\}$이다.

**(2)** $x \in (0, \infty)^m$이라 하고 $\mu = \ln x - \ln c$, $g(y) = \exp\langle y, \mu \rangle$라 하자($y \in \mathcal{Y}$). 화학 반응망과 질량작용 방정식의 (1)에 의해 $\ln(x^y) = \langle y, \ln c \rangle + \langle y, \mu \rangle$이므로 $x^y = c^yg(y)$이다. (1)의 편도함수를 쓰면
$$
\begin{aligned}
&V_f(x) = \langle \mu, f(x) \rangle \\
&\ = \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,c^y\,g(y) \\
&\qquad \cdot \bigl(\langle y', \mu \rangle - \langle y, \mu \rangle\bigr)
\end{aligned}
$$
이다. 실수 $p$, $q$에서 지수함수의 성질의 (4)에 의해 $1 + (q - p) \le \exp(q - p)$이고, 양변에 $\exp(p)$를 곱하면
$$
\exp(p)(q - p) \le \exp(q) - \exp(p)
$$
이다. 등호는 정확히 $p = q$일 때 성립한다. $p = \langle y, \mu \rangle$, $q = \langle y', \mu \rangle$로 두고 양수 $\kappa_{y \to y'}\,c^y$를 곱해 더하면
$$
\begin{aligned}
V_f(x) &\le \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,c^y \\
&\qquad \cdot \bigl(g(y') - g(y)\bigr) = 0
\end{aligned}
$$
이다. 끝의 등호는 $c$가 복합체 균형이므로 복합체 균형 평형점의 (1)의 (ii)에서 나온다.

$V_f(x) = 0$인 것은 정확히 모든 $(y, y') \in \mathcal{R}$에서 $\langle y' - y, \mu \rangle = 0$일 때이고, 화학 반응망과 질량작용 방정식의 (3)의 (i)에 의해 $\mu \in S^\perp$일 때이다. 복합체 균형 평형점의 (4)에 의해 이것은 $x$가 복합체 균형이라는 것과 같다. $x$가 복합체 균형이면 그 항목의 (1)의 (iii)에 의해 평형점이고, $x$가 평형점이면 $f(x) = 0$이므로 $V_f(x) = 0$이다. 이것으로 셋이 같은 말이다.

**(3)** (i) $(0, \infty)^m$은 화학 반응망과 질량작용 방정식의 (2)에 의해 앞쪽 불변이다. 따라서 해를 따른 도함수와 제일적분의 (3)과 (2)에 의해, $0 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in (0, \infty)^m$이고 $V(\varphi_x(t)) \le V(x)$이다. $E = \{y \in (0, \infty)^m : V(y) \le V(x)\}$라 하자. 해를 따른 도함수와 제일적분의 (4)의 (i)에 의해 $E$는 앞쪽 불변이고, [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (3)에 의해 그 폐포 $\overline{E}$도 앞쪽 불변이다($f$의 정의역은 $\mathbb{R}^m$이다). (1)에 의해 $E$는 유계이므로 $\overline{E}$는 유계인 닫힌집합이고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. 그러므로 자율 연립 방정식의 불변집합의 (4)에 의해 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다.

(ii) $x$가 평형점이 아니면 해의 궤도와 주기해의 (4)의 (ii)에 의해 모든 $t \in I_x$에서 $\varphi_x(t)$는 평형점이 아니다. (2)에 의해 $0 \le t$에서 $V_f(\varphi_x(t)) < 0$이므로 해를 따른 도함수와 제일적분의 (3)에 의해 $V(\varphi_x(t))$는 순감소이다. $T > 0$이면 $V(\varphi_x(T)) < V(x)$이므로 $\varphi_x(T) \ne x$이고, $\varphi_x$에는 주기가 없다.

**(4)** $c$ 대신 $c'$으로 만든 함수를 $W : (0, \infty)^m \to \mathbb{R}$라 하자. $c'$이 복합체 균형이므로 (1)과 (2)가 $W$에도 성립한다. 성장률이 곱해진 방정식의 (6)을 $q = c'$, $N = M$, $V = W|_M$, $O = (0, \infty)^m$으로 쓴다. 가정은 다음과 같이 확인된다.
- $M$은 화학 반응망과 질량작용 방정식의 (3)의 (iii)에 의해 앞쪽 불변이고, 닫힌집합 $c' + S$와 열린집합 $(0, \infty)^m$의 교집합이다. 따라서 그 (6)의 (v)에 의해 필요한 $r_0$이 있다.
- $W(c') = 0$이고 $x \ne c'$인 $x \in M$에서 $0 < W(x)$이다.
- $x \in M$이고 $x \ne c'$이면 [[unique-equilibrium-in-a-compatibility-class|적합류마다 평형점 하나]]의 (2)에 의해 $x$는 복합체 균형이 아니고, (2)에 의해 $W_f(x) < 0$이다.

따라서 그 (6)의 (iv)와 (iii)에 의해 $c'$은 $M$ 안에서 점근 안정이다.

**(5)** (4)의 $W$를 쓰고, 이번에는 $M$과 $N$을 모두 $P = (0, \infty)^m$으로 둔다. $P$는 앞쪽 불변인 열린집합이고 $P = \mathbb{R}^m \cap P$이므로 성장률이 곱해진 방정식의 (6)의 (v)의 $r_0$이 있다. 모든 $x \in P$에서 $W_f(x) \le 0$이므로 그 (6)의 (iv)와 (ii)에 의해 $c'$은 $P$ 안에서 안정이다. $P$는 $c'$을 중심으로 하는 닫힌 공을 포함하므로 그 (5)의 (iii)에 의해 $c'$은 안정이다.

$S = \mathbb{R}^m$이면 (4)의 $M$은 $P$이고, 같은 (5)의 (iii)에 의해 $c'$은 점근 안정이다. $S \ne \mathbb{R}^m$이면 직교 여공간의 (5)에 의해 $S^\perp \ne \{0\}$이므로 $0$이 아닌 $u \in S^\perp$를 잡는다. 양수 $\varepsilon$마다 성분이 $c'_i\exp(\varepsilon u_i)$인 점은 복합체 균형 평형점의 (4)에 의해 복합체 균형이고, 따라서 $c'$과 다른 평형점이다. 그 점에서 출발한 해는 상수이므로 $c'$으로 수렴하지 않는다. $\varepsilon$을 작게 하면 이 점은 $c'$에 얼마든지 가까우므로 $c'$은 점근 안정이 아니다.
:::

## 예시와 반례

:::example[합쳐지고 갈라지는 반응망]
$X_1 + X_2 \to X_3$과 $X_3 \to X_1 + X_2$의 비율상수가 차례로 $2$와 $1$이고 $c = (1, 1, 2)$라 합시다. $v = 2x_1x_2 - x_3$이라 하면 $f(x) = (-v, -v, v)$이고
$$
V_f(x) = -(2x_1x_2 - x_3)\ln\frac{2x_1x_2}{x_3}
$$
입니다. 괄호와 로그는 부호가 같으므로 이 값은 $0$ 이하이고, $2x_1x_2 = x_3$일 때만 $0$입니다. $S^\perp \ne \{0\}$이므로 균형점들은 안정이지만 점근 안정이 아닙니다. 적합류 하나만 보면 점근 안정입니다.
:::

:::example[$V$가 준다는 것만으로는 전역 수렴이 나오지 않는다]
(4)는 균형점 가까이에서 출발한 해만 말합니다. $V$가 줄어드는 양의 해가 모두 균형점으로 간다고 말하려면, 해가 경계의 평형점으로 가지 않는다는 것을 따로 보여야 합니다. $V$의 값으로는 막을 수 없는 경우가 있습니다.

$X_1 + X_2 \to 2X_1$의 비율상수가 $1$, $2X_1 \to X_1 + X_2$의 비율상수가 $3$이라 합시다. $c = (1, 3)$이 복합체 균형이고, 그 적합류는 $x_1 + x_2 = 4$인 선분입니다. 끝점 $(0, 4)$는 경계에 있는 평형점입니다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $x_1\ln x_1$은 $x_1$이 $0$으로 갈 때 $0$으로 가므로, $V$는 $(0, 4)$까지 연속으로 늘릴 수 있고 거기서의 값은
$$
4\ln\frac{4}{3}
$$
입니다. 이것은 $2$보다 작습니다. 그런데 $(3.9, 0.1)$에서 $V$의 값은 $4$보다 큽니다. 그러므로 $V$가 준다는 사실만으로는 $(3.9, 0.1)$에서 출발한 해가 $(0, 4)$로 가지 않는다고 말할 수 없습니다.

이 예에서는 다른 까닭으로 가지 않습니다. 첫째 식은 $x_1' = x_1(x_2 - 3x_1)$이고 $(0, 4)$에서 성장률은 $4$로 양수이므로, 성장률이 곱해진 방정식의 (3)의 (ii)에 의해 $0 < x_1$인 해는 $(0, 4)$로 수렴하지 않습니다.
:::

:::counterexample[복합체 균형인 점이 없을 때]
복합체 균형인 점이 있다는 가정을 양의 평형점이 있다는 것으로 바꿀 수 없습니다. 반응망 $X_1 \to 2X_1$, $X_1 + X_2 \to 2X_2$, $X_2 \to 0$의 비율상수를 모두 $1$로 두면 [[lotka-volterra-system|로트카–볼테라 방정식]]에서 $\alpha = 1$인 경우입니다. 양의 평형점 $(1, 1)$이 있지만, 그 항목의 (5)에 의해 다른 모든 양의 점에서 출발한 해는 주기해입니다. (3)의 결론이 성립하지 않습니다.
:::

## 확인 질문

:::check[반응이 하나도 없으면 (4)와 (5)는 무엇을 말하는가?]
$S = \{0\}$이고 $M = \{c'\}$이므로 (4)는 한 점에서 출발한 상수해만 말합니다. 모든 양의 점이 평형점이므로 각각은 안정이지만 점근 안정이 아닙니다. $m \ge 1$이므로 $S \ne \mathbb{R}^m$이고, (5)와 맞습니다.
:::

:::check[비율상수를 모두 두 배로 하면 $V$를 바꾸어야 하는가?]
아닙니다. 균형의 식의 두 쪽이 모두 두 배가 되므로 $c$는 그대로 복합체 균형입니다. $V$도 그대로이고 $V_f$만 두 배가 됩니다.
:::
