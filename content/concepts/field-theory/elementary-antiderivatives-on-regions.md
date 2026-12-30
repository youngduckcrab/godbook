---
title: 초등적인 원시함수의 꼴
title_en: The Form of Elementary Antiderivatives
aliases: [초등함수인 원시함수, 함수에 대한 초등적분 정리, elementary antiderivative, integration in finite terms for functions]
kind: theorem
field: field-theory
msc: ["12H05", "30D30"]
level: undergrad
summary: 영역 위의 초등함수로 이루어진 미분체의 원소가 어떤 작은 영역에서라도 초등함수인 원시함수를 가지면, 그 원소는 미분체 안에서 상수를 계수로 하는 로그 미분의 일차결합과 한 원소의 미분의 합이고, 거꾸로도 성립한다. 실함수의 초등적인 원시함수에 대한 물음도 이 꼴로 바뀐다.
requires: [derivation-of-a-ring, differential-constants, differential-homomorphism, derivations-on-a-rational-function-field, field-of-meromorphic-functions, elementary-function-on-a-region, real-elementary-function, real-elementary-functions-extend, liouville-theorem-on-elementary-integrals, hermite-reduction, rational-functions-with-elementary-form, algebraically-closed-field, holomorphic-logarithm-and-roots, simply-connected-regions-examples, complex-derivative, complex-field, complex-plane-as-metric-space, zero-derivative-on-a-region, open-set-in-metric-space, interval, antiderivative-and-integral-of-power, natural-logarithm]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.3.1절, Liouville's First Theorem, p. 9"
    checked: original
    note: "출처는 연결된 리만 곡면 위의 유리형 함수로 된 미분체와 여러 값을 가질 수 있는 적분에 대해 진술한다. 이 항목은 평면의 영역 위의 한 값을 갖는 유리형 함수로 진술하고, 여러 값의 문제는 영역을 원판으로 줄여서 피한다."
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "1절, p. 1"
    checked: original
    note: "초등적으로 적분된다는 말과 상수체가 같을 때의 정리를 이 출처에서 가져와 유리형 함수의 체에 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 증명 순서의 순환 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
유리형 함수의 체 $\operatorname{Mer}(G)$, 그 미분 부분체 $\mathbb{C}(z)$, 제한 $f|_{G_1}$, 점에서 정칙이라는 말은 [[field-of-meromorphic-functions|유리형 함수의 체]]의 것이다. 초등함수의 체 $\operatorname{Elem}(G)$는 [[elementary-function-on-a-region|영역 위의 초등함수]], 초등적으로 적분된다는 말은 [[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]]의 것이다. 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 정칙함수는 [[complex-derivative|복소 미분]], 열린 공 $B(a, \rho)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 단사 $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 것이다. 구간 위의 초등함수는 [[real-elementary-function|구간 위의 초등함수]], 실함수의 원시함수는 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 것이다.

$G$가 비어 있지 않은 영역이고, $K$가 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$인 $\operatorname{Mer}(G)$의 미분 부분체라 하자. $\operatorname{Const}(K) = \mathbb{C}$이다. 따라서 $f \in K$가 $K$에서 초등적으로 적분된다는 것은, 정수 $r \ge 0$과 $c_1, \dots, c_r \in \mathbb{C}$와 $0$이 아닌 $u_1, \dots, u_r \in K$와 $v \in K$가 있어
$$
f = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'
$$
이라는 뜻이다. 다음이 성립한다. $f \in K$이다.

1. (**초등적인 원시함수의 꼴**) 비어 있지 않은 영역 $G_1 \subseteq G$와 $g' = f|_{G_1}$인 $g \in \operatorname{Elem}(G_1)$이 있으면, $f$는 $K$에서 초등적으로 적분된다.
2. (거꾸로) $f$가 $K$에서 초등적으로 적분된다고 하자. $G$에 포함되는 비어 있지 않은 모든 열린집합 $U$에 대하여, $B(a, \rho) \subseteq U$인 $a \in U$와 $\rho > 0$, 그리고 $B(a, \rho)$에서 정칙인 $H \in \operatorname{Elem}(B(a, \rho))$가 있어 $f$는 $B(a, \rho)$의 모든 점에서 정칙이고 거기서 $H' = f$이다.
3. (유리함수) $K = \mathbb{C}(z)$이면 모든 $f \in K$가 $K$에서 초등적으로 적분된다.
4. (**실함수**) $I$가 $\mathbb{R}$의 열린집합인 구간이고 $\varphi, \Phi : I \to \mathbb{R}$가 실함수이며, $\Phi$가 $\varphi$의 원시함수이고 $I$ 위의 초등함수라 하자. $h \in K$이고, 열린집합인 구간 $J \subseteq I$가 있어 모든 $x \in J$에서 $\iota(x) \in G$이고 $h$가 $\iota(x)$에서 정칙이며 $h(\iota(x)) = \iota(\varphi(x))$라 하자. 그러면 $h$는 $K$에서 초등적으로 적분된다.
:::

:::english
Let $G$ be a nonempty region and $K$ a differential subfield of $\operatorname{Mer}(G)$ with $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$. Then $\operatorname{Const}(K) = \mathbb{C}$. Hence $f \in K$ has an elementary integral over $K$ exactly when there are an integer $r \ge 0$, $c_1, \dots, c_r \in \mathbb{C}$, nonzero $u_1, \dots, u_r \in K$ and $v \in K$ such that
$$
f = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'.
$$
The following hold for $f \in K$.

1. (**The form of an elementary antiderivative**) If there are a nonempty region $G_1 \subseteq G$ and $g \in \operatorname{Elem}(G_1)$ with $g' = f|_{G_1}$, then $f$ has an elementary integral over $K$.
2. (Converse) Suppose $f$ has an elementary integral over $K$. For every nonempty open set $U$ contained in $G$ there are $a \in U$ and $\rho > 0$ with $B(a, \rho) \subseteq U$, and $H \in \operatorname{Elem}(B(a, \rho))$ holomorphic on $B(a, \rho)$, such that $f$ is holomorphic at every point of $B(a, \rho)$ and $H' = f$ there.
3. (Rational functions) If $K = \mathbb{C}(z)$, then every $f \in K$ has an elementary integral over $K$.
4. (**Real functions**) Let $I$ be an interval that is an open subset of $\mathbb{R}$, and let $\varphi, \Phi : I \to \mathbb{R}$ be real functions such that $\Phi$ is an antiderivative of $\varphi$ and an elementary function on $I$. Let $h \in K$, and suppose there is an interval $J \subseteq I$, open in $\mathbb{R}$, such that for every $x \in J$ we have $\iota(x) \in G$, $h$ is holomorphic at $\iota(x)$ and $h(\iota(x)) = \iota(\varphi(x))$. Then $h$ has an elementary integral over $K$.
:::

## 직관

"이 함수의 부정적분은 초등함수로 적히지 않는다"를 증명하려면 부정할 대상이 분명해야 합니다. (1)은 그 대상을 가장 넓게 잡습니다. 원시함수가 $f$의 정의역 전체에서 초등함수일 필요가 없고, 아무리 작은 영역에서라도 초등함수이면 됩니다. 그래도 결론은 $K$ 안의 등식 하나입니다. 그래서 $K$ 안에 그런 등식이 없음을 보이면 어느 작은 영역에서도 초등적인 원시함수가 없다는 것이 증명됩니다.

작은 영역의 등식이 큰 영역의 등식이 되는 까닭은 일치 정리입니다. 유리형 함수는 작은 영역에서의 모습으로 정해지므로, 제한한 함수들의 등식은 원래 함수들의 등식입니다.

(2)에서 영역을 원판으로 줄이는 까닭은 로그입니다. $\dfrac{1}{z}$의 원시함수는 $\mathbb{C} - \{0\}$ 전체에서는 한 값을 갖는 함수로 잡을 수 없지만 $0$을 피하는 원판에서는 잡을 수 있습니다. (4)는 실함수에 대한 물음을 (1)로 옮깁니다.

## 증명

:::idea
$K$를 $G_1$로 제한한 미분체에 초등적분에 관한 리우빌 정리를 쓴다. 유리형 함수의 체 안에서는 상수가 언제나 $\mathbb{C}$이므로 상수체의 가정이 저절로 성립한다. 제한이 단사이므로 얻은 등식을 $G$로 되돌린다.
:::

:::hint
$\operatorname{Elem}(G_1)$의 원소 $g$는 $\mathbb{C}(z)$의 초등 확대에 속합니다. $K$를 제한한 체의 초등 확대에도 속합니까?
:::

:::hint
(4)에서 $h$에는 극이 있을 수 있습니다. $J$의 한 점의 둘레에서 $h$가 정칙인 원판을 먼저 잡으십시오.
:::

:::proof
유리형 함수의 체의 (2)와 (4)에 의해 $\operatorname{Mer}(G)$는 표수가 $0$인 미분체이고 $\operatorname{Const}(\operatorname{Mer}(G)) = \mathbb{C} \subseteq \mathbb{C}(z)$이다. 미분 상수의 (1)의 (i)에 의해, $\mathbb{C}(z)$를 포함하는 $\operatorname{Mer}(G)$의 모든 미분 부분체의 상수체는 $\mathbb{C}$이다. $G$를 다른 비어 있지 않은 영역으로 바꾸어도 같다. 특히 $\operatorname{Const}(K) = \mathbb{C}$이다.

**1.** $\rho : \operatorname{Mer}(G) \to \operatorname{Mer}(G_1)$이 제한이라 하자. 유리형 함수의 체의 (3)에 의해 $\rho$는 단사인 미분 준동형이다. $K_1 = \rho(K)$는 [[differential-homomorphism|미분체의 준동형]]의 (1)의 (ii)에 의해 $\operatorname{Mer}(G_1)$의 미분 부분체이고, 유리형 함수의 체의 (4)와 영역 위의 초등함수의 (3)에 의해 $\mathbb{C}(z) \subseteq K_1 \subseteq \operatorname{Elem}(G_1)$이다.

$g \in \operatorname{Elem}(G_1)$이므로 영역 위의 초등함수의 (4)에 의해, $g \in L$인 $\operatorname{Mer}(G_1)$의 미분 부분체 $L$로서 $K_1$의 초등 확대인 것이 있다. $\operatorname{Const}(L) = \mathbb{C} = \operatorname{Const}(K_1)$이고 $g' = \rho(f) \in K_1$이다. 초등적분에 관한 리우빌 정리의 (3)에 의해 $c_i \in \mathbb{C}$와 $0$이 아닌 $\bar{u}_i \in K_1$과 $\bar{v} \in K_1$이 있어 $\rho(f) = \sum_{i=1}^{r} c_i\frac{\bar{u}_i'}{\bar{u}_i} + \bar{v}'$이다. $\bar{u}_i = \rho(u_i)$, $\bar{v} = \rho(v)$인 $u_i, v \in K$를 잡으면 $u_i \ne 0$이다. $\rho$는 미분 준동형이고 상수함수를 같은 값의 상수함수로 보내므로
$$
\rho(f) = \rho\Bigl(\sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'\Bigr)
$$
이다. $\rho$가 단사이므로 $f$는 $K$에서 초등적으로 적분된다.

**2.** $f = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'$이 $K$ 안의 식이라 하자. 유리형 함수의 체의 (5)를 $f, v, u_1, \dots, u_r$과 $U$에 쓰면, $B = B(a, \rho) \subseteq U$가 있어 이 함수들이 모두 $B$의 모든 점에서 정칙이고 $u_i$는 $B$에서 값 $0$을 갖지 않는다. [[simply-connected-regions-examples|단일연결 영역의 예와 판정]]의 (1)에 의해 $B$는 단일연결 영역이므로, [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (5)에 의해 $u_i|_B$의 정칙 로그 $\ell_i$가 있고 같은 항목의 (1)의 (i)에 의해 $\ell_i' = \frac{u_i'}{u_i}$이다.

영역 위의 초등함수의 (3)에 의해 $u_i|_B, v|_B \in \operatorname{Elem}(B)$이고, 같은 항목의 (2)의 (ii)에 의해 $\ell_i \in \operatorname{Elem}(B)$이다. 같은 항목의 (1)의 (ii)에 의해 $H = \sum_{i=1}^{r} c_i\ell_i + v|_B$도 $\operatorname{Elem}(B)$의 원소이다. $H$는 $B$에서 정칙이고 $H' = f|_B$이다.

**3.** [[hermite-reduction|에르미트 환원]]의 (1)에 의해 $f = g' + \frac{A}{D}$이고, $D$는 모닉이고 제곱 인수가 없으며 $A = 0$이거나 $\deg A < \deg D$이다. $A = 0$이면 $f = g'$이다. $A \ne 0$이면 $\deg D \ge 1$이다. [[algebraically-closed-field|대수적으로 닫힌 체]]의 (3)의 (i)과 (1)에 의해 $D = d(z)$인 $d \in \mathbb{C}[X]$는 $\mathbb{C}$에서 분해된다. [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (2)를 $k = E = \mathbb{C}$로 쓰면 $\frac{A}{D}$는 $\gamma_i \in \mathbb{C}$를 계수로 하는 로그 미분 $\frac{(z - \alpha_i)'}{z - \alpha_i}$의 일차결합이다.

**4.** $h$의 극의 집합을 $S$라 하면 $G - S$는 열린집합이고 $J$의 원소 $x$마다 $\iota(x) \in G - S$이다. $J$의 원소 $x_0$을 하나 잡고 $B_0 = B(\iota(x_0), \rho_0) \subseteq G - S$인 $\rho_0 > 0$을 잡는다. $J_0 = J \cap (x_0 - \rho_0, x_0 + \rho_0)$은 $x_0$을 원소로 갖는 열린집합인 구간이고, 모든 $x \in J_0$에서 $\iota(x) \in B_0$이고 $h(\iota(x)) = \iota(\varphi(x))$이다. $B_0$은 영역이고 $h|_{B_0}$은 정칙함수이다. [[real-elementary-functions-extend|구간을 줄이면 정칙인 초등함수이다]]의 (3)을 $\varphi$, $\Phi$, $B_0$, $h|_{B_0}$, $J_0$에 쓰면, $B_1 = B(\iota(c), \rho_1) \subseteq B_0$과 $H \in \operatorname{Elem}(B_1)$이 있어 $B_1$에서 $H' = h$이다. $G_1 = B_1$로 두고 (1)을 쓰면 $h$는 $K$에서 초등적으로 적분된다.
:::

## 예시와 반례

:::example[밑체를 잡는 법]
$G = \mathbb{C}$에서 $f(z) = z\exp(z^2)$을 봅시다. $K = \mathbb{C}(z)(\exp(z^2))$은 도함수가 $K$에 속하는 원소를 붙인 체이므로 미분 부분체이고 $\operatorname{Elem}(\mathbb{C})$에 포함됩니다. $f = \Bigl(\dfrac{1}{2}\exp(z^2)\Bigr)'$이므로 $r = 0$으로 (1)의 꼴이 됩니다. 물음을 다룰 때는 이처럼 $f$를 담는 미분체 $K$를 되도록 작게 잡고 $K$ 안에서 등식을 찾습니다.
:::

:::example[로그가 나오는 경우]
$K = \mathbb{C}(z)$이고 $f = \dfrac{1}{z^2 + 1}$이면 $u_1 = z - i$, $u_2 = z + i$이고 계수는 $\dfrac{1}{2i}$, $-\dfrac{1}{2i}$입니다. (2)에 의해 $\pm i$를 피하는 어느 열린집합 안에도 $\dfrac{1}{2i}(\ell_1 - \ell_2)$가 원시함수인 원판이 있습니다. 실수 $x$에서 $\dfrac{1}{x^2+1}$의 원시함수 $\arctan$는 복소수로 보면 이런 로그의 차입니다.
:::

:::counterexample[영역 전체에서는 원시함수가 없을 수 있다]
$G = \mathbb{C} - \{0\}$, $K = \mathbb{C}(z)$, $f = \dfrac{1}{z}$이면 $f$는 $K$에서 초등적으로 적분됩니다. 그러나 $G$ 전체에서 $g' = \dfrac{1}{z}$인 $g \in \operatorname{Mer}(G)$는 없습니다. 그런 $g$는 $G$에서 정칙이고([[field-of-meromorphic-functions|유리형 함수의 체]]의 (2)에 의해 $g$의 극은 $g'$의 극입니다), 정칙 로그와 정칙 n제곱근의 (1)의 (ii)에 의해 $z$의 정칙 로그가 있게 되어 같은 항목의 (7)의 (i)에 어긋납니다. (2)가 작은 원판을 말하는 까닭입니다.
:::

## 확인 질문

:::check[초등적분에 관한 리우빌 정리에 있던 상수체의 가정이 여기에는 왜 없는가?]
$\operatorname{Mer}(G_1)$의 상수는 상수함수뿐이고, $\mathbb{C}(z)$를 포함하는 미분 부분체는 이미 그것을 모두 가지고 있기 때문입니다. 함수로 된 미분체 안에서만 확대하면 새 상수가 생기지 않습니다. 가정이 없어진 것이 아니라 저절로 성립하는 것입니다.
:::

:::check[실함수 φ 의 원시함수가 초등함수가 아니라는 것을 (4)로 보이려면 무엇을 보이면 되는가?]
어떤 열린구간에서 $\varphi$와 값이 같은 $h \in K$를 찾고, $h$가 $K$에서 초등적으로 적분되지 않는다는 것을 보이면 됩니다. (4)의 대우에 의해 그 열린구간을 포함하는, $\varphi$의 정의역 안의 어느 열린집합인 구간에서도 $\varphi$의 원시함수는 초등함수가 아닙니다.
:::
