---
title: x 의 x 제곱의 적분
title_en: The Integral of x to the Power x
aliases: [x^x 의 원시함수, 밑과 지수가 모두 변수인 거듭제곱의 적분, integral of x to the x, x^x has no elementary antiderivative]
kind: theorem
field: field-theory
msc: ["12H05", "26A09"]
level: undergrad
summary: x 의 x 제곱과 그 역수를 비롯해 지수가 cx 인 거듭제곱은 어느 열린구간에서도 초등함수인 원시함수를 갖지 않는다. 로그를 붙인 체에 다시 지수를 붙인 두 층의 미분체에서 판정식을 세우고, 로그를 변수로 하는 다항식의 차수를 비교한다.
requires: [integrals-of-rational-function-times-exponential, exponential-of-a-rational-function-is-transcendental, logarithmic-and-exponential-elements, logarithmic-derivatives-in-a-transcendental-extension, rationally-independent-coefficients, elementary-antiderivatives-on-regions, order-at-an-irreducible-polynomial, partial-fractions-over-a-field, derivations-on-a-rational-function-field, derivation-of-a-ring, field-of-meromorphic-functions, elementary-function-on-a-region, real-elementary-function, holomorphic-logarithm-and-roots, principal-logarithm, complex-exponential-function, addition-law-of-complex-exponential, derivative-of-complex-exponential, complex-derivative-rules, real-power, natural-logarithm, complex-field, zero-derivative-on-a-region, antiderivative-and-integral-of-power]
proof: full
sources:
  - ref: barket-england-gerhard-elementary-integrable
    loc: "3.2절 The Polynomial Part, Exponential extension, 식 (2), p. 10"
    checked: original
    note: "출처는 이미 여러 원소를 붙인 체에 지수를 하나 더 붙였을 때의 계수 비교를 말한다. (2)는 로그를 붙인 체에 지수를 붙인 경우의 일차항을 비교한 것이다. (1)과 (3)은 여기서 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산으로 미분 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체와 로그 미분은 [[derivation-of-a-ring|환의 미분]], $\operatorname{Mer}(G)$와 $\mathbb{C}(z)$는 [[field-of-meromorphic-functions|유리형 함수의 체]], $\operatorname{Elem}(G)$는 [[elementary-function-on-a-region|영역 위의 초등함수]], 원소를 붙인 체는 [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 것이다. 로그형 원소, 지수형 원소, 새 상수가 없다는 말은 [[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]], 정칙 로그는 [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]], $\exp$는 [[complex-exponential-function|복소 지수함수]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. "$G$의 어떤 영역에서 초등적인 원시함수를 갖는다"는 [[integrals-of-rational-function-times-exponential|유리함수와 지수의 곱의 적분]]의 말이다. 양수 $x$와 실수 $y$에서 $x^y = \exp(y\ln x)$는 [[real-power|양수의 실수 거듭제곱]], 구간 위의 초등함수는 [[real-elementary-function|구간 위의 초등함수]], 원시함수는 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 것이다.

$G$는 비어 있지 않은 영역이고 $0 \notin G$이며, $\ell : G \to \mathbb{C}$는 좌표함수 $z$의 정칙 로그이다. $c \in \mathbb{C}$, $c \ne 0$이고
$$
E = \exp \circ (cz\ell)
$$
로 둔다. $K_1 = \mathbb{C}(z)(\ell)$, $K = K_1(E)$라 하자. $\ell$은 $\mathbb{C}(z)$ 위에서 초월적이고, $\mathbb{C}(z)[\ell]$의 원소에 쓰는 차수는 [[partial-fractions-over-a-field|체 위의 부분분수 분해]]의 뜻으로 $\ell$에 관한 차수이다. 다음이 성립한다.

1. (두 층의 체) $\dfrac{E'}{E} = c(1 + \ell)$이다. $E$는 $K_1$ 위의 지수형 원소이고 $K$에 새 상수가 없다. $K_1$과 $K$는 $\operatorname{Mer}(G)$의 미분 부분체이고 $\mathbb{C}(z) \subseteq K_1 \subseteq K \subseteq \operatorname{Elem}(G)$이다.
2. (판정) $f \in K_1$이라 하자. $fE$가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 정확히
   $$
   f = a' + c(1 + \ell)a
   $$
   인 $a \in K_1$이 있을 때이다. 이때 $(aE)' = fE$이다.
3. (**차수**) $f \in \mathbb{C}(z)[\ell]$이고 $f \ne 0$이라 하자. $a \in K_1$이 (2)의 등식을 만족하면 $a \in \mathbb{C}(z)[\ell]$이고 $a \ne 0$이며 $\deg f = \deg a + 1$이다. 따라서 $f \in \mathbb{C}(z)$이고 $f \ne 0$이면 $fE$는 $G$의 어느 영역에서도 초등적인 원시함수를 갖지 않는다. 특히 $E$가 그렇다.
4. (**실함수**) $I$가 $\mathbb{R}$의 열린집합인 구간이고 그 원소가 모두 양수이며, $c$가 $0$이 아닌 실수라 하자. $x^{cx}$으로 정한 함수 $I \to \mathbb{R}$의 원시함수는 어느 것도 $I$ 위의 초등함수가 아니다. 특히 $x^x$과 $x^{-x}$의 원시함수가 그렇다.
:::

:::english
Let $G$ be a nonempty region with $0 \notin G$ and $\ell : G \to \mathbb{C}$ a holomorphic logarithm of the coordinate function $z$. Let $c \in \mathbb{C}$, $c \ne 0$, and put
$$
E = \exp \circ (cz\ell).
$$
Let $K_1 = \mathbb{C}(z)(\ell)$ and $K = K_1(E)$. The element $\ell$ is transcendental over $\mathbb{C}(z)$, and the degree of an element of $\mathbb{C}(z)[\ell]$ means its degree in $\ell$. The following hold.

1. (A field in two steps) $\dfrac{E'}{E} = c(1 + \ell)$. The element $E$ is exponential over $K_1$, and $K$ has no new constants. $K_1$ and $K$ are differential subfields of $\operatorname{Mer}(G)$, and $\mathbb{C}(z) \subseteq K_1 \subseteq K \subseteq \operatorname{Elem}(G)$.
2. (Criterion) Let $f \in K_1$. Then $fE$ has an elementary antiderivative on some region in $G$ exactly when there is $a \in K_1$ with
   $$
   f = a' + c(1 + \ell)a.
   $$
   In that case $(aE)' = fE$.
3. (**Degree**) Let $f \in \mathbb{C}(z)[\ell]$ with $f \ne 0$. If $a \in K_1$ satisfies the equation in (2), then $a \in \mathbb{C}(z)[\ell]$, $a \ne 0$ and $\deg f = \deg a + 1$. Hence if $f \in \mathbb{C}(z)$ and $f \ne 0$, then $fE$ has no elementary antiderivative on any region in $G$. In particular this holds for $E$.
4. (**Real functions**) Let $I$ be an interval that is an open subset of $\mathbb{R}$ and all of whose elements are positive, and let $c$ be a nonzero real number. No antiderivative of the function $I \to \mathbb{R}$ given by $x^{cx}$ is an elementary function on $I$. In particular this holds for $x^x$ and $x^{-x}$.
:::

## 직관

$x^x = \exp(x\ln x)$의 지수에는 유리함수가 아닌 $\ln x$가 들어 있습니다. 그래서 유리함수의 체에 지수 하나를 붙이는 것으로는 모자라고, 먼저 로그를 붙인 다음 그 위에 지수를 붙여야 합니다. 이층집과 같습니다. 위층의 적분 문제는 아래층 $K_1$의 방정식 $f = a' + c(1 + \ell)a$로 내려오고, 아래층의 문제는 다시 로그를 변수로 하는 다항식의 문제로 내려옵니다.

아래층에서 쓰는 저울은 $\ell$에 관한 차수입니다. $\ell$의 다항식을 미분하면 차수가 올라가지 않는데 $1 + \ell$을 곱하면 차수가 하나 올라갑니다. 그래서 $a \ne 0$이면 $a' + c(1 + \ell)a$에는 언제나 $\ell$이 남고, $1$처럼 $\ell$이 없는 함수는 될 수 없습니다. 가우스 함수에서 $z$에 관한 차수로 한 일을 $\ell$에 관한 차수로 되풀이한 것입니다.

$x^x(1 + \ln x)$는 $x^x$의 도함수이므로 적분됩니다. $x^x$보다 복잡해 보이는 함수가 더 쉽게 적분되는 까닭은 $\ell$이 있기 때문입니다.

## 증명

:::idea
로그를 붙인 체 위에서 다시 지수형 원소의 판정을 쓴다. 판정식의 해는 $\ell$에 관한 유리함수인데, 극이 있으면 미분이 극을 깊게 하고, 다항식이면 $1 + \ell$이 차수를 올린다.
:::

:::hint
(1)에서 $\dfrac{a'}{a} = n \cdot c(1 + \ell)$인 $a \in K_1$이 있다고 하십시오. 오른쪽은 $\ell$의 다항식입니다. 로그 미분이 $\ell$의 다항식이면 $a$는 어떤 원소입니까?
:::

:::hint
(3)에서 $a$가 $\mathbb{C}(z)[\ell]$의 기약 다항식 $p$에서 극이 있다면 $a'$과 $(1 + \ell)a$ 가운데 어느 쪽의 극이 더 깊습니까?
:::

:::proof
"로그 미분 (n)"은 [[logarithmic-derivatives-in-a-transcendental-extension|초월 원소를 붙인 체의 로그 미분]], "차수 (n)"은 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 번호이다.

**1.** 정칙 로그와 정칙 n제곱근의 (1)의 (i)에 의해 $\ell' = \frac{1}{z}$이다. [[exponential-of-a-rational-function-is-transcendental|유리함수의 지수와 로그의 초월성]]의 (3)을 $u = z$로 쓰면, $\ell$은 $\mathbb{C}(z)$ 위의 로그형 원소이고 $K_1$에 새 상수가 없으며, $K_1$은 $\mathbb{C}(z) \subseteq K_1 \subseteq \operatorname{Elem}(G)$인 미분 부분체이다. 특히 $\operatorname{Const}(K_1) = \mathbb{C}$이다.

$cz\ell \in \operatorname{Elem}(G)$는 $G$에서 정칙이므로 영역 위의 초등함수의 (2)의 (i)에 의해 $E \in \operatorname{Elem}(G)$이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해 $E \ne 0$이다. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)과 연쇄법칙([[complex-derivative-rules|복소 미분의 계산 법칙]]의 (5))에 의해
$$
E' = (cz\ell)'E = c(\ell + 1)E
$$
이다.

$E$에 로그형 원소와 지수형 원소의 (3)의 (ii)를 $K_1$과 $b = c(1 + \ell)$로 쓴다. 정수 $n \ge 1$과 $a \in K_1$, $a \ne 0$이 있어 $\frac{a'}{a} = n \cdot c(1 + \ell)$이라 하자. 오른쪽은 $\mathbb{C}(z)[\ell]$의 원소이다. 로그 미분 (2)를 $\mathbb{C}(z)$와 $\ell$, $r = 1$, $c_1 = 1$, $u_1 = a$, $v = 0$으로 쓴다. 표수가 $0$이므로 열 $1$은 [[rationally-independent-coefficients|유리수 위에서 일차독립]]이고, 따라서 $a \in \mathbb{C}(z)$이다. 그러면 $\frac{a'}{a} \in \mathbb{C}(z)$인데 $n \cdot c(1 + \ell)$은 $\ell$에 관한 차수가 $1$이므로 모순이다. 그런 $n$과 $a$가 없으므로 $E$는 $K_1$ 위에서 초월적이고 $K$에 새 상수가 없다. $\frac{E'}{E} \in K_1$이므로 $E$는 지수형 원소이다.

$E' \in K_1(E)$이므로 유리함수체의 미분의 (5)의 (ii)에 의해 $K$는 미분 부분체이고, $\operatorname{Elem}(G)$는 $K_1$과 $E$를 담는 체이므로 $K \subseteq \operatorname{Elem}(G)$이다.

**2.** $f = a' + c(1 + \ell)a$이면 $(aE)' = a'E + ac(1 + \ell)E = fE$이고 $aE \in \operatorname{Elem}(G)$이다.

거꾸로 $fE \in K$가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는다고 하자. 유리함수와 지수의 곱의 적분의 (1)에 의해 $fE$는 $K$에서 초등적으로 적분되므로 $fE = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'$이고 $c_i \in \mathbb{C}$, $u_i, v \in K$이다. 로그 미분 (4)의 (ii)를 $K_1$과 $E$, $b = c(1 + \ell)$에 쓰면 $v \in K_1[E, E^{-1}]$이고, $v$의 $E$의 계수를 $a \in K_1$이라 할 때 $f = a' + c(1 + \ell)a$이다.

**3.** $a$가 모닉 기약인 $p \in \mathbb{C}(z)[\ell]$에서 극이 있다고 하고 $k = -\operatorname{ord}_p(a) \ge 1$로 두자. 로그형 원소와 지수형 원소의 (1)의 (iii)에 의해 $p \nmid p'$이므로 차수 (3)의 (ii)에 의해 $\operatorname{ord}_p(a') = -k - 1$이다. $c(1 + \ell)$은 $\mathbb{C}(z)[\ell]$의 $0$이 아닌 원소이므로 $c(1 + \ell)a$의 $p$에서의 차수는 $-k$ 이상이다. 차수 (1)의 (ii)에 의해 $\operatorname{ord}_p(f) = -k - 1 < 0$이다. $f \in \mathbb{C}(z)[\ell]$이므로 차수 (2)의 (i)에 어긋난다. 따라서 $a$는 모든 $p$에서 극이 없고 같은 (2)의 (i)에 의해 $a \in \mathbb{C}(z)[\ell]$이다.

$f \ne 0$이므로 $a \ne 0$이다. $n = \deg a$라 하자. 로그형 원소와 지수형 원소의 (1)의 (i)에 의해 $a'$은 $0$이거나 차수가 $n$ 이하이고, $c(1 + \ell)a$의 차수는 $n + 1$이다. 따라서 $\deg f = n + 1 \ge 1$이다. $0$이 아닌 $f \in \mathbb{C}(z)$의 차수는 $0$이므로 (2)의 등식을 만족하는 $a$가 없고, (2)에 의해 $fE$는 $G$의 어느 영역에서도 초등적인 원시함수를 갖지 않는다. $f = 1$이면 $fE = E$이다.

**4.** [[principal-logarithm|주 로그]]의 영역 $\Omega$를 $G$로, $\operatorname{Log}$를 $\ell$로 둔다. 주 로그의 (3)에 의해 $\operatorname{Log}$는 $z$의 정칙 로그이다. $x \in I$이면 $0 < x$이므로 주 로그의 (1)의 (i)과 (6)에 의해 $\iota(x) \in \Omega$이고 $\operatorname{Log}\iota(x) = \iota(\ln x)$이다($\iota$는 [[complex-field|복소수체]]의 단사, $\ln$은 [[natural-logarithm|자연로그]]이다). 따라서 복소 지수함수의 (2)에 의해
$$
\begin{aligned}
E(\iota(x)) &= \exp\bigl(\iota(cx\ln x)\bigr) \\
&= \iota(x^{cx})
\end{aligned}
$$
이다. $E$는 $\Omega$에서 정칙이고 $E \in K$이다. $x^{cx}$이 $I$ 위의 초등함수인 원시함수를 가지면 [[elementary-antiderivatives-on-regions|초등적인 원시함수의 꼴]]의 (4)를 $h = E$, $J = I$로 써서 $E$가 $K$에서 초등적으로 적분된다. 유리함수와 지수의 곱의 적분의 (1)에 의해 $E$는 $\Omega$의 어떤 영역에서 초등적인 원시함수를 갖는데, 이것은 (3)에 어긋난다. $c = 1$과 $c = -1$이 마지막 문장이다.
:::

## 예시와 반례

:::example[적분되는 경우]
$c = 1$이고 $f = 1 + \ell$이면 $a = 1$이 (2)의 해입니다. $0 < x$에서 $x^x(1 + \ln x)$의 원시함수는 $x^x$입니다. $a = z$이면 $f = 1 + z(1 + \ell)$이고, $x^x(1 + x + x\ln x)$의 원시함수는 $x \cdot x^x = x^{x+1}$입니다.
:::

:::example[로그만 곱한 경우]
$c = 1$이고 $f = \ell$이라 합시다. (3)에 의해 해 $a$가 있다면 $\deg a = 0$이므로 $a \in \mathbb{C}(z)$입니다. $\ell = a' + a + a\ell$에서 $\ell$의 계수를 비교하면 $a = 1$이고, 나머지를 비교하면 $a' + a = 0$입니다. 둘은 함께 성립할 수 없습니다. 따라서 $E\ell$은 $G$의 어느 영역에서도 초등적인 원시함수를 갖지 않습니다. $x^x$과 $x^x\ln x$는 각각 초등함수인 원시함수를 갖지 않지만 둘의 합은 갖습니다.
:::

:::counterexample[c = 0 일 때]
$c = 0$이면 $E = 1$이고 원시함수는 $z$입니다. $\dfrac{E'}{E} = 0$이므로 $E$는 $K_1$ 위에서 초월적이 아니고, (3)의 결론도 $f = 1$, $a = z$에서 거짓이 됩니다.
:::

## 확인 질문

:::check[로그를 먼저 붙이지 않고 ℂ(z)에 E 만 붙이면 왜 안 되는가?]
$\mathbb{C}(z)(E)$는 미분 부분체가 아니기 때문입니다. $c = 1$로 두고 봅시다. 미분 부분체라면 $\dfrac{E'}{E} = 1 + \ell$도 담으므로 $\ell \in \mathbb{C}(z)(E)$인데, (1)에 의해 $E$는 $\mathbb{C}(z)(\ell)$ 위에서 초월적이고 $\ell$은 $\mathbb{C}(z)$ 위에서 초월적이므로 그럴 수 없습니다.
:::

:::check[f 의 ℓ 에 관한 차수가 1 이상이면 언제나 적분되는가?]
아닙니다. (3)은 해가 있을 때의 차수를 말할 뿐입니다. 위의 예 '로그만 곱한 경우'에서 $f = \ell$의 차수는 $1$이지만 해가 없습니다.
:::
