---
title: 유리함수와 지수의 곱의 적분
title_en: Integrals of a Rational Function Times an Exponential
aliases: [유리함수 곱하기 지수함수의 적분 판정, 리우빌의 판정법, integral of f times exp g, Liouville's criterion for f exp g]
kind: theorem
field: field-theory
msc: ["12H05", "30D30", "26A09"]
level: undergrad
summary: 유리함수와 유리함수의 지수를 곱한 함수가 초등함수인 원시함수를 갖는 것은 정확히 어떤 일차 미분방정식이 유리함수인 해를 가질 때이다. 해는 많아야 하나이고, 해의 극과 차수는 주어진 두 유리함수로 제한된다.
requires: [partial-fractions-over-a-field, order-at-an-irreducible-polynomial, field-of-meromorphic-functions, meromorphic-function, elementary-function-on-a-region, real-elementary-function, real-elementary-functions-extend, logarithmic-derivatives-in-a-transcendental-extension, liouville-theorem-on-elementary-integrals, elementary-antiderivatives-on-regions, exponential-of-a-rational-function-is-transcendental, algebraically-closed-field, complex-exponential-function, complex-field, complex-plane-as-metric-space, zero-derivative-on-a-region, interval, antiderivative-and-integral-of-power]
proof: full
sources:
  - ref: barket-england-gerhard-elementary-integrable
    loc: "3.2절 The Polynomial Part, Exponential extension, 식 (2), p. 10"
    checked: original
    note: "출처는 지수를 붙인 체에서 지수의 거듭제곱들의 합을 적분할 때 답의 꼴을 식으로 적고 같은 거듭제곱의 계수를 비교하면 된다고 설명한다. (2)는 거듭제곱이 1 인 항 하나만 있을 때 그 비교를 유리함수의 체 위에서 한 것이다. 극과 차수의 비교 (4), (5)와 실함수로 옮기는 (6)은 여기서 증명한다."
  - ref: jaoui-kirby-integration-in-finite-terms
    loc: "5.1절 The problem of integration in finite terms, p. 36"
    checked: original
    note: "출처는 같은 꼴의 적분을 초등적인지 판정하기 어려운 예로 들며, 계수가 e 와 π 의 다항식이어서 0 인지 알 수 없는 경우와 ln(e^z) − z 처럼 로그의 가지에 따라 달라지는 경우의 어려움을 말한다. 이 항목은 계수가 주어진 복소수인 유리함수이고 정의역을 정한 경우를 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산으로 미분 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\operatorname{Mer}(G)$, 그 미분 부분체 $\mathbb{C}(z)$, 제한 $F|_{G_1}$, 점에서 정칙이라는 말은 [[field-of-meromorphic-functions|유리형 함수의 체]], $\operatorname{Elem}(G)$는 [[elementary-function-on-a-region|영역 위의 초등함수]], $K$에서 초등적으로 적분된다는 말은 [[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]]의 것이다. 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], $\exp$는 [[complex-exponential-function|복소 지수함수]], $\mathbb{C}[z]$의 원소의 차수는 [[partial-fractions-over-a-field|체 위의 부분분수 분해]], $\operatorname{ord}_\alpha$와 "$\alpha$에서 극이 없다"는 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 것이다. 단사 $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]], 구간 위의 초등함수는 [[real-elementary-function|구간 위의 초등함수]], 실함수의 원시함수는 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 것이다.

$G$는 비어 있지 않은 영역이다. $F \in \operatorname{Mer}(G)$가 **$G$의 어떤 영역에서 초등적인 원시함수를 갖는다**는 것은 정확히, 비어 있지 않은 영역 $G_1 \subseteq G$와 $H \in \operatorname{Elem}(G_1)$이 있어 $H' = F|_{G_1}$일 때이다. 그런 $G_1$과 $H$가 하나도 없으면 $F$는 **$G$의 어느 영역에서도 초등적인 원시함수를 갖지 않는다**고 한다.

1. (같은 말) $K$가 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$인 $\operatorname{Mer}(G)$의 미분 부분체이고 $F \in K$라 하자. $F$가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 정확히 $F$가 $K$에서 초등적으로 적분될 때이다.

(2)와 (3)에서 $f, g \in \mathbb{C}(z)$이고, $g$는 상수가 아니며 $G$의 모든 점에서 정칙이다. $F = f \cdot (\exp \circ g) \in \operatorname{Mer}(G)$로 둔다.

2. (**판정**) $F$가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 정확히
   $$
   f = a' + ag'
   $$
   인 $a \in \mathbb{C}(z)$가 있을 때이다. 이때 $\operatorname{Elem}(G)$의 원소 $a \cdot (\exp \circ g)$의 미분은 $F$이다.
3. (하나뿐) $f = a' + ag'$인 $a \in \mathbb{C}(z)$는 많아야 하나이다. $a$가 그런 원소이고 $G_1 \subseteq G$가 비어 있지 않은 영역이며 $H \in \operatorname{Mer}(G_1)$이 $H' = F|_{G_1}$을 만족하면, $H$는 $a \cdot (\exp \circ g)$를 $G_1$로 제한한 것에 상수를 더한 것이다.
4. (극) $f, g, a \in \mathbb{C}(z)$이고 $f = a' + ag'$이라 하자. $\alpha \in \mathbb{C}$에서 $a$가 극이 있고 $k = -\operatorname{ord}_\alpha(a) \ge 1$이라 하자. 그러면 $f \ne 0$이고 다음이 성립한다.
   - (i) $g$가 $\alpha$에서 극이 없으면 $\operatorname{ord}_\alpha(f) = -(k + 1)$이다.
   - (ii) $g$가 $\alpha$에서 극이 있고 $m = -\operatorname{ord}_\alpha(g)$이면 $\operatorname{ord}_\alpha(f) = -(k + m + 1)$이다.

   따라서 $f$가 $\alpha$에서 극이 없으면 $a$도 $\alpha$에서 극이 없다.
5. (다항식) $f, g \in \mathbb{C}[z]$이고 $f \ne 0$이며 $g$가 상수가 아니라 하자. $a \in \mathbb{C}(z)$가 $f = a' + ag'$을 만족하면 $a \in \mathbb{C}[z]$이고 $a \ne 0$이며
   $$
   \deg f = \deg a + \deg g - 1
   $$
   이다. 따라서 $\deg f < \deg g - 1$이면 그런 $a$는 없다.
6. (**실함수**) $f, g \in \mathbb{C}(z) \subseteq \operatorname{Mer}(\mathbb{C})$이고 $g$가 상수가 아니라 하자. $I$가 $\mathbb{R}$의 열린집합인 구간이고 $\varphi : I \to \mathbb{R}$가 실함수이며, 모든 $x \in I$에서 $f$와 $g$가 $\iota(x)$에서 정칙이고
   $$
   f(\iota(x))\exp\bigl(g(\iota(x))\bigr) = \iota(\varphi(x))
   $$
   라 하자. $\varphi$가 $I$ 위의 초등함수인 원시함수를 가지면 $f = a' + ag'$인 $a \in \mathbb{C}(z)$가 있다.
:::

:::english
Let $G$ be a nonempty region. We say that $F \in \operatorname{Mer}(G)$ **has an elementary antiderivative on some region in $G$** exactly when there are a nonempty region $G_1 \subseteq G$ and $H \in \operatorname{Elem}(G_1)$ with $H' = F|_{G_1}$. If there are no such $G_1$ and $H$, we say that $F$ **has no elementary antiderivative on any region in $G$**.

1. (An equivalent phrase) Let $K$ be a differential subfield of $\operatorname{Mer}(G)$ with $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$, and let $F \in K$. Then $F$ has an elementary antiderivative on some region in $G$ exactly when $F$ has an elementary integral over $K$.

In (2) and (3), $f, g \in \mathbb{C}(z)$, and $g$ is nonconstant and holomorphic at every point of $G$. Put $F = f \cdot (\exp \circ g) \in \operatorname{Mer}(G)$.

2. (**Criterion**) $F$ has an elementary antiderivative on some region in $G$ exactly when there is $a \in \mathbb{C}(z)$ with
   $$
   f = a' + ag'.
   $$
   In that case the derivative of the element $a \cdot (\exp \circ g)$ of $\operatorname{Elem}(G)$ is $F$.
3. (At most one) There is at most one $a \in \mathbb{C}(z)$ with $f = a' + ag'$. If $a$ is such an element, $G_1 \subseteq G$ is a nonempty region and $H \in \operatorname{Mer}(G_1)$ satisfies $H' = F|_{G_1}$, then $H$ is the restriction of $a \cdot (\exp \circ g)$ to $G_1$ plus a constant.
4. (Poles) Let $f, g, a \in \mathbb{C}(z)$ with $f = a' + ag'$. Suppose $a$ has a pole at $\alpha \in \mathbb{C}$ and $k = -\operatorname{ord}_\alpha(a) \ge 1$. Then $f \ne 0$ and the following hold.
   - (i) If $g$ has no pole at $\alpha$, then $\operatorname{ord}_\alpha(f) = -(k + 1)$.
   - (ii) If $g$ has a pole at $\alpha$ and $m = -\operatorname{ord}_\alpha(g)$, then $\operatorname{ord}_\alpha(f) = -(k + m + 1)$.

   Hence if $f$ has no pole at $\alpha$, neither does $a$.
5. (Polynomials) Let $f, g \in \mathbb{C}[z]$ with $f \ne 0$ and $g$ nonconstant. If $a \in \mathbb{C}(z)$ satisfies $f = a' + ag'$, then $a \in \mathbb{C}[z]$, $a \ne 0$ and
   $$
   \deg f = \deg a + \deg g - 1.
   $$
   Hence there is no such $a$ if $\deg f < \deg g - 1$.
6. (**Real functions**) Let $f, g \in \mathbb{C}(z) \subseteq \operatorname{Mer}(\mathbb{C})$ with $g$ nonconstant. Let $I$ be an interval that is an open subset of $\mathbb{R}$ and $\varphi : I \to \mathbb{R}$ a real function such that for every $x \in I$, $f$ and $g$ are holomorphic at $\iota(x)$ and
   $$
   f(\iota(x))\exp\bigl(g(\iota(x))\bigr) = \iota(\varphi(x)).
   $$
   If $\varphi$ has an antiderivative that is an elementary function on $I$, then there is $a \in \mathbb{C}(z)$ with $f = a' + ag'$.
:::

## 직관

$x\exp(x)$를 적분할 때 우리는 답이 "무언가 곱하기 $\exp(x)$"일 것이라고 짐작하고 그 무언가를 찾습니다. (2)는 그 짐작이 언제나 옳다고 말합니다. $g$가 상수가 아닐 때 $f\exp(g)$ 꼴의 적분이 초등적이라면 답은 상수를 더하는 것을 빼고 유리함수 $a$와 $\exp(g)$의 곱입니다. 로그도, 다른 지수도, 제곱근도 나올 수 없습니다. 그래서 적분 문제는 유리함수 $a$를 찾는 문제가 됩니다.

$f = a' + ag'$은 $a\exp(g)$를 미분하고 $\exp(g)$로 나눈 등식입니다. 이 방정식의 유리함수인 해를 찾는 일은 극과 차수를 세는 일로 줄어듭니다. 미분하면 극은 깊어지고 다항식의 차수는 낮아집니다. (4)와 (5)는 $a$의 극과 차수가 $f$에 흔적을 남긴다는 것입니다. 열쇠 구멍의 모양을 보고 맞는 열쇠가 있는지 판단하는 것처럼, $f$와 $g$만 보고 $a$가 있을 수 있는지 압니다.

"어느 영역에서도 갖지 않는다"는 말은 강한 부정입니다. 전체에서 한 식으로 적을 수 없다는 것이 아니라, 아무리 작은 원판을 골라도 거기서조차 초등함수인 원시함수가 없다는 뜻입니다. (6)은 그것을 실수의 열린구간으로 옮깁니다.

## 증명

:::idea
지수를 붙인 체에서 초등적분에 관한 리우빌 정리를 쓰고 지수의 일차항의 계수를 비교하면 밑체의 방정식이 나온다. 그 방정식의 해는 미분이 극의 위수를 하나 올리고 다항식의 차수를 내린다는 것으로 제한된다.
:::

:::hint
$t = \exp \circ g$로 두면 $F = ft$입니다. $t^1$의 계수에 대해 앞 단원의 정리는 무엇을 말합니까?
:::

:::hint
$\alpha$에서 $a'$의 차수와 $ag'$의 차수를 견주십시오. 어느 쪽이 더 작습니까?
:::

:::proof
**1.** [[elementary-antiderivatives-on-regions|초등적인 원시함수의 꼴]]의 (1)이 한 방향이다. 거꾸로 $F$가 $K$에서 초등적으로 적분되면 같은 항목의 (2)를 $U = G$로 써서, 원판 $B \subseteq G$와 $B$에서 $H' = F$인 $H \in \operatorname{Elem}(B)$를 얻는다. 원판은 비어 있지 않은 영역이다.

**2.** $t = \exp \circ g$로 둔다. [[exponential-of-a-rational-function-is-transcendental|유리함수의 지수와 로그의 초월성]]의 (2)에 의해 $\frac{t'}{t} = g'$이고, $t$는 $\mathbb{C}(z)$ 위의 지수형 원소이며, $K = \mathbb{C}(z)(t)$에 새 상수가 없고 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$이다. $F = ft \in K$이다.

$f = a' + ag'$이면 $(at)' = a't + ag't = ft = F$이다. $at \in K \subseteq \operatorname{Elem}(G)$이므로 $G_1 = G$와 $H = at$가 원하는 것이다.

거꾸로 $F$가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는다고 하자. (1)에 의해 $c_1, \dots, c_r \in \mathbb{C}$와 $0$이 아닌 $u_1, \dots, u_r \in K$와 $v \in K$가 있어 $ft = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'$이다. $ft$는 $t$의 계수가 $f$이고 다른 계수가 $0$인 $\mathbb{C}(z)[t, t^{-1}]$의 원소이다. [[logarithmic-derivatives-in-a-transcendental-extension|초월 원소를 붙인 체의 로그 미분]]의 (4)의 (ii)를 $b = g'$으로 쓰면 $v \in \mathbb{C}(z)[t, t^{-1}]$이고, $v$의 $t$의 계수를 $a$라 할 때 $f = a' + g'a$이다.

**3.** $a_1$과 $a_2$가 그런 원소이고 $b = a_1 - a_2 \ne 0$이라 하자. $b' + bg' = 0$이므로 $\frac{b'}{b} = (-g)'$이다. 유리함수의 지수와 로그의 초월성의 (1)에 의해 $g$가 상수가 되어 가정에 어긋난다. 따라서 $a_1 = a_2$이다.

$H' = F|_{G_1}$이면 (2)에 의해 $H$에서 $a \cdot (\exp \circ g)$의 제한을 뺀 것의 미분은 $0$이다. 유리형 함수의 체의 (2)에 의해 그것은 상수함수이다.

**4.** $p = z - \alpha$로 두면 $p' = 1$이므로 $p \nmid p'$이다. 기약 다항식에서의 차수와 로그 미분의 (3)의 (ii)에 의해 $a' \ne 0$이고 $\operatorname{ord}_\alpha(a') = -k - 1$이다.

(i) $g$가 $\alpha$에서 극이 없으면 같은 항목의 (3)의 (i)에 의해 $g'$도 그렇다. 따라서 $ag' = 0$이거나 $\operatorname{ord}_\alpha(ag') \ge -k$이다. 어느 경우에나 같은 항목의 (1)의 (ii)에 의해 $f = a' + ag'$은 $0$이 아니고 차수가 $-k - 1$이다.

(ii) $\operatorname{ord}_\alpha(g) = -m < 0$이면 같은 항목의 (3)의 (ii)에 의해 $g' \ne 0$이고 $\operatorname{ord}_\alpha(g') = -m - 1$이다. 따라서 $\operatorname{ord}_\alpha(ag') = -k - m - 1$이고, 이것은 $\operatorname{ord}_\alpha(a') = -k - 1$보다 작다. 같은 항목의 (1)의 (ii)에 의해 $\operatorname{ord}_\alpha(f) = -k - m - 1$이다.

두 경우 모두 $f$는 $\alpha$에서 극이 있다.

**5.** $f$는 다항식이므로 모든 $\alpha \in \mathbb{C}$에서 극이 없다. (4)에 의해 $a$도 그렇다. [[algebraically-closed-field|대수적으로 닫힌 체]]의 (3)의 (i)과 (1)에 의해 $\mathbb{C}[z]$의 모닉 기약인 원소는 $z - \alpha$ 꼴뿐이므로, 기약 다항식에서의 차수와 로그 미분의 (2)의 (i)에 의해 $a \in \mathbb{C}[z]$이다. $f \ne 0$이므로 $a \ne 0$이다. $n = \deg a$, $d = \deg g \ge 1$로 두자. 같은 항목의 (5)의 (ii)에 의해 $a'$과 $g'$은 다항식의 형식적 도함수이고, 표수가 $0$이므로 $\deg g' = d - 1$이고 $\deg(ag') = n + d - 1 \ge n$이다. $a'$은 $0$이거나 차수가 $n - 1$이다. 따라서 $\deg f = n + d - 1$이다. $n \ge 0$이므로 $\deg f \ge d - 1$이다.

**6.** $f$와 $g$의 극의 집합을 합친 것을 $S \subseteq \mathbb{C}$라 하자. [[meromorphic-function|유리형 함수]]의 (1)에 의해 $\mathbb{C} - S$는 열린집합이다. $x_0 \in I$를 하나 잡으면 $\iota(x_0) \in \mathbb{C} - S$이므로 $B = B(\iota(x_0), \rho) \subseteq \mathbb{C} - S$인 $\rho > 0$이 있다($B$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 열린 공이다). $B$는 영역이고 $g$는 $B$의 모든 점에서 정칙이다. $J = I \cap (x_0 - \rho, x_0 + \rho)$는 $x_0$을 원소로 갖는 열린집합인 [[interval|구간]]이고, [[real-elementary-functions-extend|구간을 줄이면 정칙인 초등함수이다]]의 첫머리에 의해 $x \in J$이면 $\iota(x) \in B$이다.

유리형 함수의 체의 (3)과 (4)에 의해 $B$로의 제한은 단사인 미분 준동형이고, $\operatorname{Mer}(\mathbb{C})$ 안의 $\mathbb{C}(z)$를 $\operatorname{Mer}(B)$ 안의 $\mathbb{C}(z)$ 위로 보낸다. $f$와 $g$의 제한을 $f_1$, $g_1$이라 하면 $g_1$은 상수가 아니다. $K = \mathbb{C}(z)(\exp \circ g_1) \subseteq \operatorname{Mer}(B)$는 (2)의 증명에서 본 것처럼 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(B)$인 미분 부분체이다. $h = f_1 \cdot (\exp \circ g_1) \in K$는 $B$에서 정칙이고, 모든 $x \in J$에서 $h(\iota(x)) = \iota(\varphi(x))$이다.

$\varphi$가 $I$ 위의 초등함수인 원시함수를 가지면 초등적인 원시함수의 꼴의 (4)에 의해 $h$는 $K$에서 초등적으로 적분된다. (1)과 (2)를 $B$에 쓰면 $f_1 = a_1' + a_1g_1'$인 $a_1$이 $\operatorname{Mer}(B)$ 안의 $\mathbb{C}(z)$에 있다. $a_1$은 어떤 $a \in \mathbb{C}(z) \subseteq \operatorname{Mer}(\mathbb{C})$의 제한이고, 제한이 단사이므로 $f = a' + ag'$이다.
:::

## 예시와 반례

:::example[판정으로 원시함수 찾기]
$f = z^2$, $g = 3z$라 합시다. (5)에 의해 해가 있다면 차수가 $2$인 다항식입니다. $a = a_2z^2 + a_1z + a_0$을 $z^2 = a' + 3a$에 넣으면 $3a_2 = 1$, $2a_2 + 3a_1 = 0$, $a_1 + 3a_0 = 0$이므로 $a = \dfrac{1}{3}z^2 - \dfrac{2}{9}z + \dfrac{2}{27}$입니다. 따라서 실수 $x$에서 $\Bigl(\dfrac{1}{3}x^2 - \dfrac{2}{9}x + \dfrac{2}{27}\Bigr)\exp(3x)$의 도함수는 $x^2\exp(3x)$입니다.
:::

:::example[지수의 지수에 극이 있을 때]
$g = \dfrac{1}{z}$이고 $G = \mathbb{C} - \{0\}$이라 합시다. $f = \dfrac{1}{z^2}$이면 $a = -1$이 해이고, $\exp\Bigl(\dfrac{1}{x}\Bigr)$의 도함수가 $-\dfrac{1}{x^2}\exp\Bigl(\dfrac{1}{x}\Bigr)$인 것과 맞습니다. $f = 1$이면 (4)에 의해 $a$는 다항식이고 $1 = a' - \dfrac{a}{z^2}$입니다. $a \ne 0$의 차수를 $n$이라 하면 $z^2 + a = z^2a'$입니다. $n \ge 2$이면 왼쪽의 차수는 $n$ 이하인데 오른쪽의 차수는 $n + 1$이고, $n = 0$이면 오른쪽이 $0$이며, $n = 1$이면 $a = z^2(a' - 1)$의 오른쪽이 $0$이거나 차수가 $2$입니다. 모두 모순입니다. (6)에 의해 $0$을 원소로 갖지 않는 어느 열린구간에서도 $\exp\Bigl(\dfrac{1}{x}\Bigr)$의 원시함수는 초등함수가 아닙니다.
:::

:::counterexample[g 가 상수일 때]
$g = 0$이면 $\exp \circ g = 1$이고 $F = f$입니다. $f = \dfrac{1}{z}$은 로그를 원시함수로 가지므로 초등적으로 적분되지만 $\dfrac{1}{z} = a'$인 유리함수 $a$는 없습니다. (2)의 "답은 유리함수와 지수의 곱"이라는 결론에는 $g$가 상수가 아니라는 가정이 필요합니다.
:::

## 확인 질문

:::check[두 함수 F₁, F₂ 가 각각 초등적으로 적분되지 않으면 합도 그런가?]
아닙니다. $F_1 = \exp\Bigl(\dfrac{1}{z}\Bigr)$은 위의 예에서 본 것처럼 $\mathbb{C} - \{0\}$의 어느 영역에서도 초등적인 원시함수를 갖지 않고 $F_2 = -F_1$도 그렇지만, 합은 $0$입니다. 초등적으로 적분되는 원소 전체는 부분공간이지만 그 바깥은 덧셈에 닫혀 있지 않습니다.
:::

:::check[f = z³ 이고 g = z⁴ 이면 해 a 의 차수는 얼마인가?]
(5)에 의해 $3 = \deg a + 4 - 1$이므로 $\deg a = 0$입니다. 실제로 $a = \dfrac{1}{4}$이고 $\dfrac{1}{4}\exp(x^4)$의 도함수는 $x^3\exp(x^4)$입니다.
:::
