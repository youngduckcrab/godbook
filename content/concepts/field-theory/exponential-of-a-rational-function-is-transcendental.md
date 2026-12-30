---
title: 유리함수의 지수와 로그의 초월성
title_en: Transcendence of Exponentials and Logarithms of Rational Functions
aliases: [유리함수의 지수함수는 초월적이다, 로그는 유리함수체 위에서 초월적이다, transcendence of the exponential function, transcendence of the logarithm]
kind: theorem
field: field-theory
msc: ["12H05", "30D30"]
level: undergrad
summary: 상수가 아닌 유리함수의 지수함수와, 상수가 아닌 유리함수의 로그는 유리함수의 체 위에서 초월적이고, 이것을 붙인 체에는 새 상수가 생기지 않는다. 유리함수의 로그 미분이 다른 유리함수의 미분이 되는 일은 둘 다 상수일 때뿐이라는 계산 하나에서 나온다.
requires: [derivation-of-a-ring, derivations-on-a-rational-function-field, order-at-an-irreducible-polynomial, rational-functions-with-elementary-form, field-of-meromorphic-functions, elementary-function-on-a-region, logarithmic-and-exponential-elements, algebraically-closed-field, algebraic-element-and-minimal-polynomial, complex-exponential-function, addition-law-of-complex-exponential, complex-derivative-rules, derivative-of-complex-exponential, zero-derivative-on-a-region, principal-logarithm, characteristic-of-a-ring]
proof: full
sources:
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "2절, Proposition 2.5, p. 6"
    checked: original
    note: "출처의 명제는 붙인 원소가 초월적이고 상수체가 같다는 것을 가정으로 둔다. 이 항목은 유리함수의 지수와 로그를 붙일 때 그 가정이 성립한다는 것을 유수로 확인한다."
  - ref: singer-differential-galois
    loc: "1.3절, Examples 1.3.3, p.11"
    checked: original
    note: "출처의 2)는 Y′ = Y 에서 0 아닌 진 미분 아이디얼이 없다는 것을 말하며, (2)의 g = z 인 경우에 해당한다. 1)의 Case 1 은 반례 'g 가 유리함수가 아닐 때'와 같은 종류의 방정식 Y′ = (α/x)Y 를 α 가 유리수일 때 다룬다. 출처는 최고차항을 비교하고 유리함수의 로그 미분의 꼴을 쓰며, 이 항목은 (1)을 유수로 얻는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산으로 미분 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체와 로그 미분은 [[derivation-of-a-ring|환의 미분]], 초월적이라는 말은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. $\operatorname{Mer}(G)$, 그 미분 부분체 $\mathbb{C}(z)$, 점에서 정칙이라는 말은 [[field-of-meromorphic-functions|유리형 함수의 체]], $\operatorname{Elem}(G)$는 [[elementary-function-on-a-region|영역 위의 초등함수]]의 것이고, 로그형 원소, 지수형 원소, 새 상수가 없다는 말은 [[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]]의 것이다. $\exp$는 [[complex-exponential-function|복소 지수함수]]이다.

$G$는 비어 있지 않은 영역이고 $\mathbb{C}(z) \subseteq \operatorname{Mer}(G)$이다. 상수함수를 그 값으로 쓴다. 다음이 성립한다.

1. (유리함수의 로그 미분과 미분) $a, h \in \mathbb{C}(z)$이고 $a \ne 0$이라 하자. $\dfrac{a'}{a} = h'$이면 $a$와 $h$는 둘 다 상수이다.
2. (**지수**) $g \in \mathbb{C}(z)$가 상수가 아니고 $G$의 모든 점에서 정칙이라 하자. $t = \exp \circ g$로 둔다.
   - (i) $t \in \operatorname{Elem}(G)$이고 $t \ne 0$이며 $\dfrac{t'}{t} = g'$이다.
   - (ii) $t$는 $\mathbb{C}(z)$ 위의 지수형 원소이고 $\mathbb{C}(z)(t)$에 새 상수가 없다. 특히 $t$는 $\mathbb{C}(z)$ 위에서 초월적이다.
   - (iii) $K = \mathbb{C}(z)(t)$는 $\operatorname{Mer}(G)$의 미분 부분체이고 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$이다.
3. (**로그**) $u \in \mathbb{C}(z)$가 상수가 아니고 $\ell \in \operatorname{Mer}(G)$가 $\ell' = \dfrac{u'}{u}$을 만족한다고 하자.
   - (i) $\ell \in \operatorname{Elem}(G)$이다.
   - (ii) $\ell$은 $\mathbb{C}(z)$ 위의 로그형 원소이고 $\mathbb{C}(z)(\ell)$에 새 상수가 없다. 특히 $\ell$은 $\mathbb{C}(z)$ 위에서 초월적이다.
   - (iii) $K = \mathbb{C}(z)(\ell)$은 $\operatorname{Mer}(G)$의 미분 부분체이고 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$이다.
:::

:::english
Let $G$ be a nonempty region and $\mathbb{C}(z) \subseteq \operatorname{Mer}(G)$. We write a constant function as its value. The following hold.

1. (Logarithmic derivatives and derivatives of rational functions) Let $a, h \in \mathbb{C}(z)$ with $a \ne 0$. If $\dfrac{a'}{a} = h'$, then $a$ and $h$ are both constant.
2. (**Exponentials**) Let $g \in \mathbb{C}(z)$ be nonconstant and holomorphic at every point of $G$. Put $t = \exp \circ g$.
   - (i) $t \in \operatorname{Elem}(G)$, $t \ne 0$ and $\dfrac{t'}{t} = g'$.
   - (ii) $t$ is an exponential element over $\mathbb{C}(z)$, and $\mathbb{C}(z)(t)$ has no new constants. In particular $t$ is transcendental over $\mathbb{C}(z)$.
   - (iii) $K = \mathbb{C}(z)(t)$ is a differential subfield of $\operatorname{Mer}(G)$ and $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$.
3. (**Logarithms**) Let $u \in \mathbb{C}(z)$ be nonconstant and let $\ell \in \operatorname{Mer}(G)$ satisfy $\ell' = \dfrac{u'}{u}$.
   - (i) $\ell \in \operatorname{Elem}(G)$.
   - (ii) $\ell$ is a logarithmic element over $\mathbb{C}(z)$, and $\mathbb{C}(z)(\ell)$ has no new constants. In particular $\ell$ is transcendental over $\mathbb{C}(z)$.
   - (iii) $K = \mathbb{C}(z)(\ell)$ is a differential subfield of $\operatorname{Mer}(G)$ and $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$.
:::

## 직관

지수함수나 로그가 유리함수와 덧셈, 곱셈, 근 구하기만으로 얻어질 수 있을까요? (2)와 (3)은 아니라고 답합니다. 앞 단원의 정리들은 붙인 원소가 초월적이고 새 상수가 생기지 않는다는 것을 가정으로 요구하므로, 실제의 함수에 쓰려면 이 확인이 먼저입니다.

증명에 필요한 계산은 (1) 하나입니다. 유리함수를 미분한 것에는 유수가 남지 않고, 로그 미분의 유수는 영점과 극의 개수를 셉니다. 장부 두 권을 맞춰 보는 것과 같습니다. 한쪽 장부의 잔액이 모든 점에서 $0$이면 다른 쪽도 그래야 하고, 영점도 극도 없는 유리함수는 상수뿐입니다.

(2)와 (3)은 (1)에서 두 자리의 역할만 바꾼 것입니다. 지수에서는 $h$ 자리에 $g$의 정수배가, 로그에서는 $a$ 자리에 $u$가 들어갑니다.

## 증명

:::idea
미분의 유수는 $0$이고 로그 미분의 유수는 차수이다. 두 식이 같으면 모든 점에서 차수가 $0$이므로 상수이다. 초월성과 새 상수가 없다는 것은 밑체 안에서 판정하는 정리로 한꺼번에 얻는다.
:::

:::hint
$\alpha \in \mathbb{C}$에서 $h'$의 유수와 $\dfrac{a'}{a}$의 유수를 각각 구하십시오.
:::

:::hint
로그형 원소와 지수형 원소의 (3)은 $\mathbb{C}(z)$ 안에 어떤 원소가 없으면 된다고 합니까?
:::

:::proof
유리형 함수의 체의 (2)와 (4)에 의해 $\operatorname{Mer}(G)$는 [[characteristic-of-a-ring|표수]]가 $0$인 미분체이고, $\mathbb{C}(z)$는 $z' = 1$인 $\mathbb{C}$ 위의 $z$의 유리함수체이며 $\operatorname{Const}(\mathbb{C}(z)) = \mathbb{C}$이다.

**1.** [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (1)을 $E = \mathbb{C}$로 쓴다. $\alpha \in \mathbb{C}$이면 그 (ii)에 의해 $\operatorname{res}_\alpha(h') = 0$이고, 그 (iii)에 의해 $\operatorname{res}_\alpha\bigl(\frac{a'}{a}\bigr) = \operatorname{ord}_\alpha(a) \cdot 1$이다. 두 값이 같고 $\mathbb{C}$의 표수가 $0$이므로 $\operatorname{ord}_\alpha(a) = 0$이다. [[algebraically-closed-field|대수적으로 닫힌 체]]의 (3)의 (i)과 (1)에 의해 $\mathbb{C}[z]$의 모닉 기약인 원소는 $z - \alpha$ 꼴뿐이다. 따라서 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (2)의 (ii)에 의해 $a \in \mathbb{C}$이다. 그러면 $h' = 0$이므로 $h \in \operatorname{Const}(\mathbb{C}(z)) = \mathbb{C}$이다.

**2.** (i) $g \in \mathbb{C}(z) \subseteq \operatorname{Elem}(G)$이고 $g$는 $G$에서 정칙이므로 영역 위의 초등함수의 (2)의 (i)에 의해 $t \in \operatorname{Elem}(G)$이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해 $\exp$는 값 $0$을 갖지 않으므로 $t \ne 0$이다. $\exp$의 도함수가 $\exp$라는 것([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1))과 연쇄법칙([[complex-derivative-rules|복소 미분의 계산 법칙]]의 (5))에 의해 $t' = g't$이다.

(ii) $b = g'$으로 두자. 정수 $n \ge 1$과 $a \in \mathbb{C}(z)$, $a \ne 0$이 있어 $\frac{a'}{a} = n \cdot b$라 하면 $\frac{a'}{a} = (n \cdot g)'$이다. (1)에 의해 $n \cdot g$는 상수이고, $n \ne 0$이므로 $g$도 상수이다. 이것은 가정에 어긋난다. 그런 $n$과 $a$가 없으므로 로그형 원소와 지수형 원소의 (3)의 (ii)에 의해 $t$는 $\mathbb{C}(z)$ 위에서 초월적이고 $\mathbb{C}(z)(t)$에 새 상수가 없다. $\frac{t'}{t} = g' \in \mathbb{C}(z)$이므로 $t$는 지수형 원소이다.

(iii) $t' = g't \in \mathbb{C}(z)(t)$이므로 [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (5)의 (ii)에 의해 $K$는 미분 부분체이다. 영역 위의 초등함수의 (1)의 (ii)에 의해 $\operatorname{Elem}(G)$는 $\mathbb{C}(z)$와 $t$를 담는 부분체이고, 유리함수체의 미분의 (1)에 의해 $K$는 그런 부분체 가운데 가장 작으므로 $K \subseteq \operatorname{Elem}(G)$이다.

**3.** (i) $u \ne 0$이고 $u \in \operatorname{Elem}(G)$이므로 영역 위의 초등함수의 (2)의 (iv)에 의해 $\ell \in \operatorname{Elem}(G)$이다.

(ii) $a \in \mathbb{C}(z)$가 $a' = \frac{u'}{u}$을 만족한다고 하자. (1)을 $u$와 $a$에 쓰면 $u$가 상수가 되어 가정에 어긋난다. 그런 $a$가 없으므로 로그형 원소와 지수형 원소의 (3)의 (i)에 의해 $\ell$은 $\mathbb{C}(z)$ 위에서 초월적이고 $\mathbb{C}(z)(\ell)$에 새 상수가 없다. $\ell' \in \mathbb{C}(z)$이므로 $\ell$은 로그형 원소이다.

(iii) $\ell' \in \mathbb{C}(z)$이므로 (2)의 (iii)과 같은 근거로 $K$는 미분 부분체이고, $\ell \in \operatorname{Elem}(G)$이므로 $K \subseteq \operatorname{Elem}(G)$이다.
:::

## 예시와 반례

:::example[계수가 유리함수인 관계식]
$G = \mathbb{C}$에서 $z^2\exp(3z) + (z - 1)\exp(z) + 5 = 0$이 모든 점에서 성립할 수 있을까요? $t = \exp(z)$로 두면 왼쪽은 $z^2t^3 + (z - 1)t + 5$입니다. (2)의 (ii)에 의해 $t$는 $\mathbb{C}(z)$ 위에서 초월적이고 $z^2X^3 + (z - 1)X + 5$는 영다항식이 아니므로, 왼쪽은 영함수가 아닙니다. $G$를 아무리 작은 영역으로 바꾸어도 답은 같습니다.
:::

:::example[로그를 붙인 체]
[[principal-logarithm|주 로그]]의 $\Omega$를 $G$로, $u = z$, $\ell = \operatorname{Log}$로 두면 (3)의 가정이 성립합니다. $u = z^2 + 1$처럼 다른 유리함수의 로그도 정칙으로 잡히는 영역에서는 $\mathbb{C}(z)$ 위에서 초월적입니다. $\ell$에 상수를 더한 것도 $\ell' = \dfrac{u'}{u}$을 만족하므로 가정에 들어갑니다.
:::

:::counterexample[g 가 유리함수가 아닐 때]
$G = \Omega$이고 $g = \dfrac{1}{2}\operatorname{Log}$이면 $g$는 상수가 아니지만 $t = \exp \circ g$는 $t^2 = z$를 만족해 $\mathbb{C}(z)$ 위에서 대수적입니다. $\dfrac{t'}{t} = \dfrac{1}{2z}$은 유리함수이지만 유리함수의 미분이 아닙니다. (1)에서 $h$가 유리함수라는 것이 빠지면 이런 일이 생깁니다.
:::

:::counterexample[g 나 u 가 상수일 때]
$g = 1$이면 $\exp \circ g$는 상수함수이므로 $\mathbb{C}(z)$의 원소입니다. $u = 3$이면 $\ell' = 0$이므로 $\ell$은 상수입니다. 두 경우 모두 초월적이 아닙니다.
:::

## 확인 질문

:::check[(1)에서 오른쪽이 h′ 이 아니라 그냥 유리함수이면 결론이 성립하는가?]
성립하지 않습니다. $a = z$이면 $\dfrac{a'}{a} = \dfrac{1}{z}$은 유리함수이지만 $a$는 상수가 아닙니다. 오른쪽이 미분이라는 것은 모든 점의 유수가 $0$이라는 데 쓰였습니다.
:::

:::check[실수에서 ln x 가 어떤 열린구간에서 유리함수와 같을 수 있는가?]
없습니다. 실계수 유리함수 $R$이 $0 < x$인 열린구간에서 $\ln x$와 같다면 미분해서 $R'(x) = \dfrac{1}{x}$이 그 구간에서 성립합니다. 두 유리함수가 무한히 많은 점에서 같으므로 $\mathbb{C}(z)$에서 $R' = \dfrac{z'}{z}$이고, (1)에 의해 $z$가 상수가 되어 모순입니다.
:::
