---
title: 지수의 합의 초등적분
title_en: Elementary Integrals of Sums of Exponentials
aliases: [프레넬 적분은 초등함수가 아니다, 코사인과 사인이 든 초등적분, Fresnel integrals are not elementary, exponential polynomials]
kind: theorem
field: field-theory
msc: ["12H05", "33B20", "26A09"]
level: undergrad
summary: 한 유리함수의 정수배의 지수들을 유리함수를 계수로 하여 더한 함수는, 상수항을 뺀 각 항이 따로 초등적으로 적분될 때에만 초등적으로 적분된다. 코사인과 사인을 지수로 바꾸어 쓰면 프레넬 적분이 초등함수가 아니라는 것이 나온다.
requires: [integrals-of-rational-function-times-exponential, gaussian-has-no-elementary-antiderivative, exponential-of-a-rational-function-is-transcendental, logarithmic-and-exponential-elements, logarithmic-derivatives-in-a-transcendental-extension, liouville-theorem-on-elementary-integrals, elementary-antiderivatives-on-regions, field-of-meromorphic-functions, meromorphic-function, real-elementary-function, real-elementary-functions-extend, complex-exponential-function, addition-law-of-complex-exponential, cosine-and-sine, complex-field, complex-plane-as-metric-space, zero-derivative-on-a-region, interval, antiderivative-and-integral-of-power, finite-sums-in-a-ring]
proof: full
sources:
  - ref: barket-england-gerhard-elementary-integrable
    loc: "3.2절 The Polynomial Part, Exponential extension, 식 (2), p. 10"
    checked: original
    note: "출처는 지수를 붙인 체에서 음의 거듭제곱까지 든 합의 적분의 꼴을 적고 같은 거듭제곱의 계수를 비교하라고 한다. (1)은 유리함수의 체에 지수 하나를 붙인 경우에 그 비교가 필요충분조건이 된다는 것이다."
  - ref: jaoui-kirby-integration-in-finite-terms
    loc: "5.1절 The problem of integration in finite terms, Example 5.4, p. 37–38"
    checked: original
    note: "출처는 프레넬 적분을 광학에서 나오는 고전적인 예로 들고, 초등함수보다 넓은 함수족에도 속하지 않는다고 적는다(exponentially transcendental). 이 항목의 (4)는 초등함수가 아니라는 것을 증명하고, x 의 짝수 거듭제곱을 곱한 경우를 함께 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산으로 미분 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\operatorname{Mer}(G)$, $\mathbb{C}(z)$, 점에서 정칙이라는 말은 [[field-of-meromorphic-functions|유리형 함수의 체]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], $\exp$는 [[complex-exponential-function|복소 지수함수]], 합 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. "$G$의 어떤 영역에서 초등적인 원시함수를 갖는다"는 [[integrals-of-rational-function-times-exponential|유리함수와 지수의 곱의 적분]]의 말이다. $\cos$과 $\sin$은 [[cosine-and-sine|코사인과 사인]], 단사 $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]], 구간 위의 초등함수는 [[real-elementary-function|구간 위의 초등함수]], 원시함수는 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 것이다.

$G$는 비어 있지 않은 영역이고, $g \in \mathbb{C}(z)$는 상수가 아니며 $G$의 모든 점에서 정칙이다. $N \ge 0$이 정수이고 $f_{-N}, \dots, f_N \in \mathbb{C}(z)$라 하자.
$$
F = \sum_{n=-N}^{N} f_n \cdot \bigl(\exp \circ (ng)\bigr)
$$
로 둔다. 다음이 성립한다.

1. (**판정**) $F$가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 정확히, $-N \le n \le N$이고 $n \ne 0$인 모든 정수 $n$에서
   $$
   f_n = a_n' + ng'a_n
   $$
   인 $a_n \in \mathbb{C}(z)$가 있을 때이다. $f_0$에는 조건이 없다. 이때 $H = \sum_{n \ne 0} a_n \cdot \bigl(\exp \circ (ng)\bigr)$로 두면 $F = H' + f_0$이다.
2. (항마다) $F$가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 정확히, $n \ne 0$인 모든 항 $f_n \cdot \bigl(\exp \circ (ng)\bigr)$이 각각 $G$의 어떤 영역에서 초등적인 원시함수를 가질 때이다.
3. (**코사인과 사인**) $I$가 $\mathbb{R}$의 열린집합인 구간이고 $p_0, g_0 : I \to \mathbb{R}$가 실함수라 하자. $p, q \in \mathbb{C}(z) \subseteq \operatorname{Mer}(\mathbb{C})$이고 $q$가 상수가 아니며, 모든 $x \in I$에서 $p$와 $q$가 $\iota(x)$에서 정칙이고 $p(\iota(x)) = \iota(p_0(x))$, $q(\iota(x)) = \iota(g_0(x))$라 하자. $p_0(x)\cos(g_0(x))$로 정한 함수나 $p_0(x)\sin(g_0(x))$로 정한 함수가 $I$ 위의 초등함수인 원시함수를 가지면
   $$
   p = a' + iq'a
   $$
   인 $a \in \mathbb{C}(z)$가 있다.
4. (**프레넬 적분**) $I$가 $\mathbb{R}$의 열린집합인 구간이고 $c$가 $0$이 아닌 실수이며 $m \ge 0$이 짝수라 하자. $x^m\cos(cx^2)$으로 정한 함수와 $x^m\sin(cx^2)$으로 정한 함수 $I \to \mathbb{R}$의 원시함수는 어느 것도 $I$ 위의 초등함수가 아니다. 특히 $\cos(x^2)$과 $\sin(x^2)$의 원시함수가 그렇다.
:::

:::english
Let $G$ be a nonempty region and let $g \in \mathbb{C}(z)$ be nonconstant and holomorphic at every point of $G$. Let $N \ge 0$ be an integer and $f_{-N}, \dots, f_N \in \mathbb{C}(z)$. Put
$$
F = \sum_{n=-N}^{N} f_n \cdot \bigl(\exp \circ (ng)\bigr).
$$
The following hold.

1. (**Criterion**) $F$ has an elementary antiderivative on some region in $G$ exactly when for every integer $n$ with $-N \le n \le N$ and $n \ne 0$ there is $a_n \in \mathbb{C}(z)$ with
   $$
   f_n = a_n' + ng'a_n.
   $$
   There is no condition on $f_0$. In that case, with $H = \sum_{n \ne 0} a_n \cdot \bigl(\exp \circ (ng)\bigr)$ we have $F = H' + f_0$.
2. (Term by term) $F$ has an elementary antiderivative on some region in $G$ exactly when each term $f_n \cdot \bigl(\exp \circ (ng)\bigr)$ with $n \ne 0$ has an elementary antiderivative on some region in $G$.
3. (**Cosine and sine**) Let $I$ be an interval that is an open subset of $\mathbb{R}$ and $p_0, g_0 : I \to \mathbb{R}$ real functions. Let $p, q \in \mathbb{C}(z) \subseteq \operatorname{Mer}(\mathbb{C})$ with $q$ nonconstant, and suppose that for every $x \in I$, $p$ and $q$ are holomorphic at $\iota(x)$ with $p(\iota(x)) = \iota(p_0(x))$ and $q(\iota(x)) = \iota(g_0(x))$. If the function $p_0(x)\cos(g_0(x))$ or the function $p_0(x)\sin(g_0(x))$ has an antiderivative that is an elementary function on $I$, then there is $a \in \mathbb{C}(z)$ with
   $$
   p = a' + iq'a.
   $$
4. (**Fresnel integrals**) Let $I$ be an interval that is an open subset of $\mathbb{R}$, $c$ a nonzero real number and $m \ge 0$ an even integer. No antiderivative of either of the functions $x^m\cos(cx^2)$ and $x^m\sin(cx^2)$ from $I$ to $\mathbb{R}$ is an elementary function on $I$. In particular this holds for $\cos(x^2)$ and $\sin(x^2)$.
:::

## 직관

여러 함수를 더한 것의 적분은 위험합니다. 하나하나는 적분되지 않아도 합은 적분될 수 있기 때문입니다. 그러나 $\exp(g), \exp(2g), \exp(-g)$처럼 서로 다른 정수배의 지수들 사이에서는 그런 지워짐이 일어나지 않습니다. 미분은 $\exp(ng)$가 붙은 항을 같은 $n$의 항으로 보내므로, 서로 다른 $n$은 서로 다른 서랍처럼 섞이지 않습니다.

이 사실은 코사인과 사인을 다룰 때 필요합니다. $\cos y$는 $\exp(iy)$와 $\exp(-iy)$의 평균이므로 항이 둘입니다. (3)은 두 항 가운데 하나만 봐도 된다고 합니다. 실수의 적분 문제인데 $i$가 든 방정식을 푸는 것이 어색해 보이지만, 코사인보다 지수의 미분이 훨씬 다루기 쉽습니다.

$n = 0$인 항에 조건이 없는 것은 유리함수가 언제나 초등적으로 적분되기 때문입니다. 그 자리에서는 로그가 나올 수 있습니다.

## 증명

:::idea
지수를 붙인 체의 원소로 보고 거듭제곱마다 계수를 비교한다. 코사인과 사인은 오일러 공식으로 두 지수의 합으로 바꾼다.
:::

:::hint
$t = \exp \circ g$로 두면 $F$는 $t$와 $t^{-1}$의 다항식입니다. $t^n$의 계수에 대해 무엇을 압니까?
:::

:::hint
(3)에서 $g = iq$, $N = 1$로 두고 $f_1$을 적어 보십시오.
:::

:::proof
$t = \exp \circ g$로 둔다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해 모든 정수 $n$에서 $\exp \circ (ng) = t^n$이므로 $F = \sum_{n=-N}^{N} f_nt^n$이다. [[exponential-of-a-rational-function-is-transcendental|유리함수의 지수와 로그의 초월성]]의 (2)에 의해 $\frac{t'}{t} = g'$이고, $t$는 $\mathbb{C}(z)$ 위의 지수형 원소이며, $K = \mathbb{C}(z)(t)$에 새 상수가 없고 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$이다. $F \in \mathbb{C}(z)[t, t^{-1}] \subseteq K$이다. 유리함수와 지수의 곱의 적분의 (1)에 의해, $F$가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 $F$가 $K$에서 초등적으로 적분되는 것과 같다.

**1.** $F$가 $K$에서 초등적으로 적분된다고 하자. $F = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'$이고 $c_i \in \mathbb{C}$이다. [[logarithmic-derivatives-in-a-transcendental-extension|초월 원소를 붙인 체의 로그 미분]]의 (4)의 (ii)에 의해 $v \in \mathbb{C}(z)[t, t^{-1}]$이고, $v$의 $t^n$의 계수를 $a_n$이라 하면 $n \ne 0$에서 $f_n = a_n' + ng'a_n$이다.

거꾸로 그런 $a_n$들이 있다고 하자. $H = \sum_{n \ne 0} a_nt^n \in K$로 두면 [[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]]의 (2)의 (i)에 의해 $H' = \sum_{n \ne 0}(a_n' + ng'a_n)t^n = F - f_0$이다. $f_0 \in \mathbb{C}(z)$는 [[elementary-antiderivatives-on-regions|초등적인 원시함수의 꼴]]의 (3)에 의해 $\mathbb{C}(z)$에서 초등적으로 적분되므로, [[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]]의 (1)의 (ii)에 의해 $K$에서도 그렇다. 같은 (1)의 (i)에 의해 $F = H' + f_0$도 $K$에서 초등적으로 적분된다.

**2.** $n \ne 0$이면 $ng$는 상수가 아니고 $G$의 모든 점에서 정칙이다. 유리함수와 지수의 곱의 적분의 (2)를 $f_n$과 $ng$에 쓰면, $f_n = a_n' + ng'a_n$인 $a_n \in \mathbb{C}(z)$가 있는 것은 정확히 $f_n \cdot (\exp \circ (ng))$이 $G$의 어떤 영역에서 초등적인 원시함수를 가질 때이다. (1)과 합치면 된다.

**3.** 코사인과 사인의 (1)과 (3)에 의해 실수 $y$에서
$$
\begin{aligned}
\iota(\cos y) &= \tfrac{1}{2}\bigl(\exp(iy) + \exp(-iy)\bigr), \\
\iota(\sin y) &= \tfrac{1}{2i}\bigl(\exp(iy) - \exp(-iy)\bigr)
\end{aligned}
$$
이다. 코사인이면 $\lambda = \mu = \frac{1}{2}$, 사인이면 $\lambda = \frac{1}{2i}$, $\mu = -\frac{1}{2i}$로 둔다.

$p$와 $q$의 극의 집합을 합친 것을 $S$라 하자. [[meromorphic-function|유리형 함수]]의 (1)에 의해 $\mathbb{C} - S$는 열린집합이므로, $x_0 \in I$를 하나 잡으면 [[complex-plane-as-metric-space|열린 공]] $B = B(\iota(x_0), \rho) \subseteq \mathbb{C} - S$인 $\rho > 0$이 있다. $J = I \cap (x_0 - \rho, x_0 + \rho)$는 열린집합인 [[interval|구간]]이고 $x \in J$이면 $\iota(x) \in B$이다([[real-elementary-functions-extend|구간을 줄이면 정칙인 초등함수이다]]의 첫머리). $p$와 $q$를 $B$로 제한한 것을 $p_1$, $q_1$이라 하자. 유리형 함수의 체의 (3)과 (4)에 의해 둘은 $\mathbb{C}(z) \subseteq \operatorname{Mer}(B)$의 원소이고 $q_1$은 상수가 아니다.

$g = iq_1$, $t = \exp \circ g$로 두고 앞의 내용을 $B$에 쓴다. $h = \lambda p_1t + \mu p_1t^{-1} \in K$는 $B$에서 정칙이고, 위의 두 식에 의해 $x \in J$에서 $h(\iota(x))$는 문제의 실함수의 $x$에서의 값을 $\iota$로 옮긴 것이다. 그 실함수가 $I$ 위의 초등함수인 원시함수를 가지면 초등적인 원시함수의 꼴의 (4)에 의해 $h$는 $K$에서 초등적으로 적분된다. (1)을 $N = 1$, $f_1 = \lambda p_1$, $f_0 = 0$, $f_{-1} = \mu p_1$에 쓰면 $\lambda p_1 = a_1' + iq_1'a_1$인 $a_1 \in \mathbb{C}(z)$가 있다. $\lambda \ne 0$은 상수이므로 $p_1 = (\lambda^{-1}a_1)' + iq_1'(\lambda^{-1}a_1)$이다. $\lambda^{-1}a_1$은 어떤 $a \in \mathbb{C}(z) \subseteq \operatorname{Mer}(\mathbb{C})$의 제한이고 제한은 단사인 미분 준동형이므로 $p = a' + iq'a$이다.

**4.** 초등함수인 원시함수가 있다고 하자. (3)을 $p = z^m$, $q = cz^2$에 쓰면 $z^m = a' + 2icza$인 $a \in \mathbb{C}(z)$가 있다. 유리함수와 지수의 곱의 적분의 (2)에 의해 $z^m\exp(icz^2)$은 $\mathbb{C}$의 어떤 영역에서 초등적인 원시함수를 갖는다. $ic \ne 0$이고 $m$이 짝수이므로 [[gaussian-has-no-elementary-antiderivative|가우스 함수의 원시함수는 초등함수가 아니다]]의 (2)에 어긋난다.
:::

## 예시와 반례

:::example[x 를 곱하면 적분되는 프레넬 적분]
$x\cos(x^2)$의 원시함수는 $\dfrac{1}{2}\sin(x^2)$입니다. (3)의 방정식은 $z = a' + 2iza$이고 $a = \dfrac{1}{2i}$가 해입니다. (4)에서 $m$이 짝수라는 가정이 필요한 까닭입니다.
:::

:::example[두 지수가 섞인 합]
$F = \exp(z) + \dfrac{1}{z^2}\exp(2z) + \dfrac{1}{z}$을 $\mathbb{C} - \{0\}$에서 봅시다. $f_1 = 1$에는 $a_1 = 1$이 있습니다. $f_2 = \dfrac{1}{z^2}$이면 $\dfrac{1}{z^2} = a' + 2a$에서 $a$의 극은 $0$에서만 나오고 위수가 $1$이므로(유리함수와 지수의 곱의 적분의 (4)) $a = \dfrac{\gamma}{z} + b$, $b \in \mathbb{C}[z]$입니다. $\dfrac{1}{z^2}$의 계수에서 $\gamma = -1$이고, $\dfrac{1}{z}$의 계수에서 $2\gamma = 0$이므로 모순입니다. 따라서 $F$는 $\mathbb{C} - \{0\}$의 어느 영역에서도 초등적인 원시함수를 갖지 않습니다.
:::

:::counterexample[지수가 같은 항끼리는 지워진다]
$2z^2\exp(z^2)$과 $\exp(z^2)$은 각각 초등적으로 적분되지 않지만 합은 $\bigl(z\exp(z^2)\bigr)'$입니다. (2)의 "항"은 같은 $n$의 지수를 모두 모은 것입니다. 계수를 $z^2$의 항과 상수항으로 더 쪼개면 (2)와 같은 결론이 성립하지 않습니다.
:::

## 확인 질문

:::check[N = 0 이면 (1)은 무엇을 말하는가?]
$F = f_0$은 유리함수이고 조건이 없으므로 언제나 초등적인 원시함수를 갖는다는 것입니다. 유리함수의 적분에서 이미 본 사실입니다.
:::

:::check[(sin x)² 의 원시함수는 초등함수인데 sin(x²) 의 원시함수는 왜 아닌가?]
$(\sin x)^2 = \dfrac{1}{2} - \dfrac{1}{4}\exp(2ix) - \dfrac{1}{4}\exp(-2ix)$에서는 $g = 2iz$의 차수가 $1$이어서 상수 계수의 방정식 $-\dfrac{1}{4} = a' + 2ia$에 상수인 해 $a = \dfrac{i}{8}$가 있습니다. $\sin(x^2)$에서는 $g = iz^2$의 차수가 $2$여서 상수인 $f_1$에 맞는 해가 없습니다. 지수 안의 차수가 답을 바꿉니다.
:::
