---
title: 적합류마다 평형점 하나
title_en: One Equilibrium Point in Each Compatibility Class
aliases: [적합류마다 균형점 하나, 버치의 정리, unique equilibrium in a compatibility class, Birch's theorem]
kind: theorem
field: mathematical-biology
msc: ["92E20", "34C08", "26B25"]
level: undergrad
proof: full
summary: "복합체 균형인 점이 하나라도 있으면, 양의 부분이 공집합이 아닌 적합류마다 복합체 균형인 점이 정확히 하나 있다. 반응망이 약가역이고 반응망의 결손이 0이면 그 점이 적합류의 하나뿐인 양의 평형점이다. 증명은 반응 공간의 직교 여공간 위에서 지수함수의 합을 최소로 하는 것이다."
requires: [chemical-reaction-network, deficiency-of-a-reaction-network, kernel-of-a-weakly-reversible-network, complex-balanced-equilibrium, set, subset, subspace, standard-inner-product, orthogonal-complement, exponential-function, laws-of-exponential-function, natural-logarithm, square-root-exists, order-properties-of-reals, absolute-value, derivative, derivative-rules, interior-extremum, continuity-of-maps-into-rn, closed-set-and-limits, compact-space, heine-borel-in-rn, equilibrium-and-stability]
sources:
  - ref: yu-craciun-reaction-systems
    loc: "2.1절 Theorem 2.3 (p.6), 2.2절 Theorem 2.8, Example 2.9 (p.7)"
    checked: original
    note: "(2)는 Theorem 2.3 의 하나뿐이라는 부분이고 (3)은 Theorem 2.8 의 평형점에 관한 부분이다. 출처는 둘 다 증명 없이 적는다. 이 항목은 양의 부분이 공집합일 수 있다는 것을 진술에 밝혔다."
  - ref: baez-biamonte-stochastic-mechanics
    loc: "18.4절의 머리말 (p.183), Theorem 45 (p.185)"
    checked: original
    note: "(3)의 평형점이 하나뿐이라는 부분을 적합류의 말로 적은 진술이다. Theorem 45 의 글에는 결손이 0 이라는 조건이 나오지 않지만, p.183 은 이 정리를 약가역이고 결손이 0 인 반응망의 것으로 소개한다. 이 항목은 (1)을 지수함수와 일차식의 차의 최솟값으로 직접 증명하고, 그것으로 (2)와 (3)을 얻는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$m$은 자연수이고 $\mathbb{R}^m$의 내적은 [[standard-inner-product|표준내적]], $E^\perp$는 [[orthogonal-complement|직교 여공간]], $\exp$는 [[exponential-function|지수함수]], 콤팩트 부분집합은 [[compact-space]]의 것이다. $(0, \infty)^m$과 $[0, \infty)^m$은 [[chemical-reaction-network|화학 반응망과 질량작용 방정식]]의 것이다.

1. (부분공간 위의 최솟값) $E$가 $\mathbb{R}^m$의 [[subspace|부분공간]]이고 $a$, $c \in (0, \infty)^m$이라 하자. $u \in E^\perp$에 대하여
   $$
   \Gamma(u) = \sum_{i=1}^{m} \bigl(c_i\exp(u_i) - a_iu_i\bigr)
   $$
   라 하자.
   - (i) 모든 실수 $M$에서 $\{u \in E^\perp : \Gamma(u) \le M\}$은 $\mathbb{R}^m$의 콤팩트 부분집합이다.
   - (ii) 성분이 $z_i = c_i\exp(u_i)$인 점 $z$에 대하여 $z - a \in E$가 되는 $u \in E^\perp$가 정확히 하나 있다. 이 $u$는 $\Gamma$가 $E^\perp$에서 최솟값을 갖는 하나뿐인 점이다.

(2)와 (3)에서 $(\mathcal{Y}, \mathcal{R})$은 종이 $m$개인 반응망이고 $\kappa$는 그 비율상수, $S$는 반응 공간이다. 적합류와 그 양의 부분, 양의 평형점은 화학 반응망과 질량작용 방정식의 것이고, 복합체 균형은 [[complex-balanced-equilibrium|복합체 균형 평형점]], 반응망의 결손 $\delta$는 [[deficiency-of-a-reaction-network|반응망의 결손]], 약가역은 [[kernel-of-a-weakly-reversible-network|약가역 반응망의 핵]]의 것이다. $x \in [0, \infty)^m$이고 $M_x = (x + S) \cap (0, \infty)^m$은 $x$의 적합류의 양의 부분이다.

2. (적합류마다 하나) 복합체 균형인 점 $c$가 있다고 하자. $M_x \ne \emptyset$이면 $M_x$에는 복합체 균형인 점이 정확히 하나 있다. 특히 $x \in (0, \infty)^m$이면 그렇다.
3. (약가역이고 반응망의 결손이 $0$일 때) 반응망이 약가역이고 $\delta = 0$이라 하자. $M_x \ne \emptyset$이면, 비율상수 $\kappa$가 무엇이든 $M_x$에는 평형점이 정확히 하나 있고 그 점은 복합체 균형이다.
:::

:::english
Let $m$ be a natural number, take the standard inner product on $\mathbb{R}^m$, and let $E^\perp$ be the orthogonal complement, $\exp$ the exponential function; compact subsets are as usual. The sets $(0, \infty)^m$ and $[0, \infty)^m$ are those of the item on chemical reaction networks.

1. (A minimum on a subspace) Let $E$ be a subspace of $\mathbb{R}^m$ and let $a$, $c \in (0, \infty)^m$. For $u \in E^\perp$ put
   $$
   \Gamma(u) = \sum_{i=1}^{m} \bigl(c_i\exp(u_i) - a_iu_i\bigr).
   $$
   - (i) For every real $M$ the set $\{u \in E^\perp : \Gamma(u) \le M\}$ is a compact subset of $\mathbb{R}^m$.
   - (ii) There is exactly one $u \in E^\perp$ such that the point $z$ with coordinates $z_i = c_i\exp(u_i)$ satisfies $z - a \in E$. This $u$ is the only point at which $\Gamma$ attains its minimum on $E^\perp$.

In (2) and (3), $(\mathcal{Y}, \mathcal{R})$ is a reaction network with $m$ species, $\kappa$ its rate constants and $S$ its stoichiometric subspace. Compatibility classes, their positive parts and positive equilibrium points are as in the item on chemical reaction networks; complex balance, the deficiency $\delta$ and weak reversibility are as in the corresponding items. Let $x \in [0, \infty)^m$ and let $M_x = (x + S) \cap (0, \infty)^m$ be the positive part of the compatibility class of $x$.

2. (One in each class) Suppose there is a complex balanced point $c$. If $M_x \ne \emptyset$, then $M_x$ contains exactly one complex balanced point. This is so in particular when $x \in (0, \infty)^m$.
3. (Weakly reversible networks of deficiency zero) Suppose the network is weakly reversible and $\delta = 0$. If $M_x \ne \emptyset$, then for any rate constants $\kappa$ there is exactly one equilibrium point in $M_x$, and it is complex balanced.
:::

## 직관

복합체 균형인 점은 로그로 보면 $S^\perp$를 옮겨 놓은 집합입니다. 적합류는 $S$를 옮겨 놓은 집합입니다. $S$와 $S^\perp$는 수직이고 차원을 더하면 $m$이므로, 둘 다 평평했다면 한 점에서 만날 것입니다. 그런데 하나는 원래 좌표에서, 다른 하나는 로그를 취한 좌표에서 평평합니다. 그래도 정확히 한 점에서 만난다는 것이 이 정리입니다.

그 점을 직접 풀어서 찾지 않고, 어떤 함수의 최솟점으로 찾습니다. $\Gamma$의 기울기를 재면 $c_i\exp(u_i) - a_i$가 나옵니다. 그래서 $E^\perp$ 안의 어느 방향으로도 기울기가 $0$이라는 말이 바로 $z - a$가 $E^\perp$와 수직이라는 말, 곧 $z - a \in E$입니다.

최솟점이 있는 까닭은 $\Gamma$가 멀리서 커지기 때문입니다. $u_i$가 커지면 지수함수가 $a_iu_i$를 이기고, $u_i$가 음수 쪽으로 멀어지면 $-a_iu_i$가 커집니다. 뒤의 경우에 $a_i > 0$이 쓰입니다. 적합류가 한없이 뻗어 있어도 이 논법은 그대로입니다. 적합류가 아니라 $E^\perp$ 위에서 최솟값을 찾기 때문입니다.

## 증명

:::idea
$1 + s \le \exp(s)$ 하나로 모두 한다. 이 부등식을 옮겨 쓰면 $\Gamma$가 멀리서 커진다는 것이 나오고, 한 점에서 쓰면 $z - a \in E$인 점이 최솟점이라는 것이 나온다.
:::

:::hint
$c_i\exp(s)$를 $2a_i\exp(s - \theta)$로 쓰면 $s \ge 0$에서 $c_i\exp(s) - a_is \ge a_is - (\text{상수})$를 얻는다.
:::

:::hint
$z - a \in E$인 $u$와 다른 $v \in E^\perp$에 대하여 $\Gamma(v) - \Gamma(u)$의 항마다 $\exp(v_i) = \exp(u_i)\exp(v_i - u_i)$를 써 보라.
:::

:::proof
**(1)** (i) $i \in \{1, \dots, m\}$에 대하여 $\theta_i = \ln(2a_i/c_i)$, $\beta_i = 2a_i|1 - \theta_i|$라 하자. 모든 실수 $s$에서
$$
c_i\exp(s) - a_is \ge a_i|s| - \beta_i
$$
임을 보이자. $s \le 0$이면 왼쪽은 $-a_is = a_i|s|$보다 크다. $s \ge 0$이면 [[laws-of-exponential-function|지수함수의 성질]]의 (4)에 의해
$$
\begin{aligned}
c_i\exp(s) &= 2a_i\exp(s - \theta_i) \\
&\ge 2a_i(1 + s - \theta_i) \\
&\ge 2a_is - \beta_i
\end{aligned}
$$
이므로 왼쪽은 $a_is - \beta_i$ 이상이다.

$\beta = \beta_1 + \cdots + \beta_m$이라 하자. 모든 $u \in E^\perp$에서 $\Gamma(u) \ge a_1|u_1| + \cdots + a_m|u_m| - \beta$이다. 따라서 $\Gamma(u) \le M$이면 모든 $i$에서 $a_i|u_i| \le M + \beta$, 곧 $|u_i| \le (M + \beta)/a_i$이다. 그러므로 $K_M = \{u \in E^\perp : \Gamma(u) \le M\}$은 유계이다. $E^\perp$는 $w \in E$마다의 닫힌집합 $\{u : \langle u, w \rangle = 0\}$의 교집합이므로 $\mathbb{R}^m$의 닫힌집합이고, $\Gamma$의 식은 $\mathbb{R}^m$에서 연속이므로 $K_M$은 닫힌집합이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $K_M$은 콤팩트이다.

(ii) 먼저 $u \in E^\perp$이고 $z_i = c_i\exp(u_i)$이며 $z - a \in E$라 하자. $v \in E^\perp$이고 $v \ne u$이면
$$
\begin{aligned}
&\Gamma(v) - \Gamma(u) \\
&\ = \sum_{i=1}^{m} \bigl(z_i(\exp(v_i - u_i) - 1) \\
&\qquad\qquad - a_i(v_i - u_i)\bigr) \\
&\ > \sum_{i=1}^{m} (z_i - a_i)(v_i - u_i) \\
&\ = \langle z - a, v - u \rangle = 0
\end{aligned}
$$
이다. 부등호는 지수함수의 성질의 (4)와 $z_i > 0$에서 나온다. $v_i \ne u_i$인 $i$가 있으므로 같지 않다. 끝의 등호는 $z - a \in E$이고 $v - u \in E^\perp$이기 때문이다. 따라서 $\Gamma$는 $E^\perp$에서 $u$에서만 최솟값을 갖고, 이런 $u$는 많아야 하나이다.

이제 그런 $u$가 있음을 보이자. $M = \Gamma(0)$이라 하면 $0 \in K_M$이므로 (i)의 $K_M$은 공집합이 아닌 콤팩트 집합이다. 하이네–보렐 정리의 (4)에 의해 $\Gamma$는 $K_M$의 어떤 점 $u$에서 $K_M$ 위의 최솟값을 갖는다. $K_M$ 밖에서는 $\Gamma$의 값이 $M$보다 크므로 이것은 $E^\perp$ 위의 최솟값이다. $v \in E^\perp$라 하자. 실수 $s$에서의 값이 $\Gamma(u + sv)$인 함수는 미분가능하고 $0$에서 최솟값을 가지므로, [[interior-extremum|극값에서 미분계수는 0 이다]]의 (1), (3)에 의해
$$
\begin{aligned}
0 &= \sum_{i=1}^{m} \bigl(c_i\exp(u_i) - a_i\bigr)v_i \\
&= \langle z - a, v \rangle
\end{aligned}
$$
이다. $v$가 아무 원소였으므로 $z - a \in (E^\perp)^\perp$이고, 직교 여공간의 (5)에 의해 $(E^\perp)^\perp = E$이다.

**(2)** $a \in M_x$를 하나 잡는다. $a - x \in S$이므로 $x + S = a + S$이다. $E = S$로 두자. 복합체 균형 평형점의 (4)에 의해 복합체 균형인 점은 정확히 $u \in S^\perp$에 대하여 $z_i = c_i\exp(u_i)$인 점 $z$이고, $u_i = \ln z_i - \ln c_i$이므로 $z$마다 $u$는 하나이다. 이런 $z$는 늘 $(0, \infty)^m$에 들므로, $z \in M_x$인 것은 정확히 $z - a \in S$일 때이다. (1)의 (ii)에 의해 그런 $u$가 정확히 하나 있다. $x \in (0, \infty)^m$이면 $x \in M_x$이므로 $M_x \ne \emptyset$이다.

**(3)** 복합체 균형 평형점의 (3)에 의해 복합체 균형인 점이 있으므로, (2)에 의해 $M_x$에는 복합체 균형인 점이 정확히 하나 있다. 그 항목의 (1)의 (iii)에 의해 그 점은 평형점이고, (5)에 의해 $M_x$에 드는 평형점은 모두 복합체 균형이다. 그러므로 $M_x$의 평형점은 그 점 하나이다.
:::

## 예시와 반례

:::example[합쳐지고 갈라지는 반응망에서 평형점 찾기]
$X_1 + X_2 \to X_3$과 $X_3 \to X_1 + X_2$의 비율상수가 차례로 $2$와 $1$이라 합시다. 복합체 균형인 점은 $2x_1x_2 = x_3$인 양의 점입니다. $x = (1, 2, 1/2)$에서 출발하면 $x_2 - x_1 = 1$과 $x_1 + x_3 = 3/2$가 보존됩니다. $x_1 = s$로 두면
$$
2s(s + 1) = \frac{3}{2} - s
$$
이고, 이것을 풀면 $s = (-3 \pm \sqrt{21})/4$입니다. 양수는 하나뿐이고, 그 점은
$$
\Bigl(\frac{\sqrt{21} - 3}{4},\ \frac{\sqrt{21} + 1}{4},\ \frac{9 - \sqrt{21}}{4}\Bigr)
$$
입니다. 어림하면 $(0.396, 1.396, 1.104)$입니다. 음수인 근은 $x + S$에 들지만 양의 부분에는 들지 않습니다.
:::

:::example[한없이 뻗은 적합류]
종이 둘이고 반응이 $X_1 + X_2 \to 0$과 $0 \to X_1 + X_2$이며 비율상수가 모두 $1$이라 합시다. $S$는 $(1, 1)$의 배수 전체이고, $(1, 2)$의 적합류는 $s \ge 0$에 대한 $(s, s + 1)$ 전체여서 유계가 아닙니다. 균형의 식은 $x_1x_2 = 1$이고, $s(s + 1) = 1$의 양수인 근은 $s = (\sqrt{5} - 1)/2$ 하나입니다.

(1)로 보면 $c = (1, 1)$, $a = (1, 2)$이고 $E^\perp$의 원소는 $(t, -t)$입니다. $\Gamma(t, -t) = \exp(t) + \exp(-t) + t$이고, 도함수가 $0$이 되는 곳은 $\exp(t) = (\sqrt{5} - 1)/2$일 때입니다. 같은 점을 얻습니다.
:::

:::counterexample[양의 부분이 공집합인 적합류]
(2)에서 $M_x \ne \emptyset$이라는 가정은 필요합니다. $X_1 \to X_2$와 $X_2 \to X_1$의 반응망에서 $S$는 $(1, -1)$의 배수 전체이고, $0$의 적합류는 $\{0\}$입니다. 양의 부분은 공집합이므로 거기에는 균형점이 없습니다. $0$은 평형점이지만 양의 평형점이 아닙니다.
:::

:::counterexample[경계에도 평형점이 있는 적합류]
하나뿐이라는 말은 양의 부분에 관한 것입니다. $X_1 + X_2 \to 2X_1$과 $2X_1 \to X_1 + X_2$의 비율상수가 모두 $1$이라 합시다. 방정식은 $x_1' = x_1x_2 - x_1^2$, $x_2' = x_1^2 - x_1x_2$입니다. 반응망은 약가역이고 반응망의 결손은 $2 - 1 - 1 = 0$입니다. $(1, 1)$의 적합류는 $x_1 + x_2 = 2$인 선분이고, 양의 평형점은 $(1, 1)$ 하나입니다. 그런데 선분의 끝점 $(0, 2)$도 평형점입니다.
:::

## 확인 질문

:::check[$S = \{0\}$이면 (2)는 무엇을 말하는가? $S = \mathbb{R}^m$이면 어떤가?]
$S = \{0\}$이면 반응이 하나도 없고, $x \in (0, \infty)^m$의 적합류는 $\{x\}$입니다. 모든 양의 점이 복합체 균형이므로 그 하나가 $x$ 자신입니다. (1)에서는 $u_i = \ln a_i - \ln c_i$입니다.

$S = \mathbb{R}^m$이면 적합류는 $[0, \infty)^m$ 하나이고 $S^\perp = \{0\}$입니다. 복합체 균형인 점이 있으면 전체에서 하나뿐이라는 말이 됩니다.
:::

:::check[(1)에서 어떤 $a_i$가 $0$이어도 되는가?]
안 됩니다. $m = 1$, $E = \{0\}$, $c = 1$, $a = 0$이면 $\Gamma(u) = \exp(u)$이고 최솟값이 없습니다. $z - a \in E$는 $\exp(u) = 0$이라는 말이 되어 그런 $u$도 없습니다.
:::
