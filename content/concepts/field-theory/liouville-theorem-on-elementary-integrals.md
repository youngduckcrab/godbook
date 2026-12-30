---
title: 초등적분에 관한 리우빌 정리
title_en: Liouville's Theorem on Elementary Integrals
aliases: [초등적으로 적분된다, 초등적분, 유한한 꼴의 적분에 관한 리우빌 정리, elementary integral, Liouville's theorem on integration in finite terms]
kind: theorem
field: field-theory
msc: ["12H05"]
level: undergrad
summary: 표수가 0 인 미분체의 원소가 상수체가 같은 초등 확대에서 원시함수를 가지면, 그 원소는 이미 밑체 안에서 상수를 계수로 하는 로그 미분의 일차결합과 한 원소의 미분의 합이다. 거꾸로 그런 원소는 상수체가 같은 초등 확대에서 원시함수를 갖는다.
requires: [derivation-of-a-ring, differential-constants, derivations-on-a-rational-function-field, elementary-function-on-a-region, logarithmic-and-exponential-elements, logarithmic-derivatives-in-a-transcendental-extension, averaging-over-a-finite-extension, simple-algebraic-extension, algebraic-element-and-minimal-polynomial, characteristic-of-a-ring, mathematical-induction, rational-integration-examples]
proof: full
sources:
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "1절, p. 1"
    checked: original
    note: "출처는 'an elementary integral over k'의 정의와 상수체가 같다는 가정이 붙은 정리를 진술하고 증명은 Rosenlicht의 논문(Ros68)을 인용한다. 초등적으로 적분되면 로그를 붙인 초등 확대를 만들 수 있다는 것은 관찰로 적었다. (4)는 그 확대의 상수체를 밑체와 같게 잡는 증명을 준다."
  - ref: khovanskii-comments-on-ritt
    loc: "2.3.1절, Liouville's First Theorem, p. 9; 2.3.2절, p. 9"
    checked: original
    note: "출처의 정리는 함수로 된 미분체에 대한 것이고 계수는 복소수이다. 탑의 길이에 대한 귀납으로 한 층씩 내려오는 것은 같고, 출처가 초월적인 층을 리 군의 작용으로 다루는 자리에서 이 항목은 극의 차수를 비교한다."
  - ref: mathlib4-differential-fields
    loc: "Mathlib/FieldTheory/Differential/Liouville.lean, IsLiouville(45행), IsLiouville.trans(56행), isLiouville_of_finiteDimensional(196행)"
    checked: original
    note: "출처는 확대마다 리우빌 정리의 결론이 성립한다는 성질을 정의하고, 그 성질이 확대를 이을 때 보존되는 것을 상수가 늘지 않는다는 가정에서, 유한 확대가 그 성질을 갖는 것을 따로 증명한다."
  - ref: barket-england-gerhard-elementary-integrable
    loc: "3절 The Risch Algorithm, Theorem 1, p. 7"
    checked: original
    note: "출처는 초등 확대에서 적분되는 원소의 적분이 밑체의 원소와 로그의 일차결합의 합이라는 정리를 다른 책에서 증명 없이 인용하고, 진술에 상수체가 같다는 가정을 적지 않는다. 이 항목은 상수체에 대한 가정을 진술에 두고 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 증명 순서의 순환 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체, 미분 부분체, 미분 확대체, 로그 미분은 [[derivation-of-a-ring|환의 미분]], $\operatorname{Const}$는 [[differential-constants|미분 상수]]의 것이고, 초등 확대와 초등 확대의 탑은 [[elementary-function-on-a-region|영역 위의 초등함수]]의 것이다. $K$는 [[characteristic-of-a-ring|표수]]가 $0$인 미분체이다.

**초등적으로 적분된다.** $f \in K$가 **$K$에서 초등적으로 적분된다**(has an elementary integral over $K$)는 것은 정확히, 정수 $r \ge 0$과 $c_1, \dots, c_r \in \operatorname{Const}(K)$와 $0$이 아닌 $u_1, \dots, u_r \in K$와 $v \in K$가 있어
$$
f = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'
$$
일 때이다. 모든 것이 $K$ 안에 있어야 한다.

다음이 성립한다. $f \in K$이다.

1. (기본 성질)
   - (i) $K$에서 초등적으로 적분되는 원소 전체는 모든 $v'$($v \in K$)을 원소로 갖고, $\operatorname{Const}(K)$ 위의 벡터공간 $K$의 부분공간이다. 곧 $f_1$, $f_2$가 $K$에서 초등적으로 적분되고 $c \in \operatorname{Const}(K)$이면 $f_1 + f_2$와 $cf_1$도 그렇다.
   - (ii) $L$이 $K$의 미분 확대체이고 $f$가 $K$에서 초등적으로 적분되면 $L$에서도 그렇다.
2. (**초등적분에 관한 리우빌 정리**) $L$이 $K$의 초등 확대이고 $\operatorname{Const}(L) = \operatorname{Const}(K)$라 하자. $f$가 $L$에서 초등적으로 적분되면 $K$에서도 초등적으로 적분된다.
3. (원시함수를 가지면) $L$이 $K$의 초등 확대이고 $\operatorname{Const}(L) = \operatorname{Const}(K)$라 하자. $g' = f$인 $g \in L$이 있으면 $f$는 $K$에서 초등적으로 적분된다.
4. (동치) $f$가 $K$에서 초등적으로 적분되는 것은 정확히, $\operatorname{Const}(L) = \operatorname{Const}(K)$이고 $g' = f$인 $g \in L$이 있는 $K$의 초등 확대 $L$이 있을 때이다.
:::

:::english
Let $K$ be a differential field of characteristic $0$.

**Elementary integrals.** An element $f \in K$ **has an elementary integral over $K$** exactly when there are an integer $r \ge 0$, $c_1, \dots, c_r \in \operatorname{Const}(K)$, nonzero $u_1, \dots, u_r \in K$ and $v \in K$ such that
$$
f = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'.
$$
Everything must lie in $K$.

The following hold for $f \in K$.

1. (Basic properties)
   - (i) The set of all elements having an elementary integral over $K$ contains every $v'$ with $v \in K$ and is a subspace of $K$ viewed as a vector space over $\operatorname{Const}(K)$. That is, if $f_1$ and $f_2$ have elementary integrals over $K$ and $c \in \operatorname{Const}(K)$, so do $f_1 + f_2$ and $cf_1$.
   - (ii) If $L$ is a differential extension field of $K$ and $f$ has an elementary integral over $K$, then $f$ has an elementary integral over $L$.
2. (**Liouville's theorem on elementary integrals**) Let $L$ be an elementary extension of $K$ with $\operatorname{Const}(L) = \operatorname{Const}(K)$. If $f$ has an elementary integral over $L$, then $f$ has an elementary integral over $K$.
3. (If there is an antiderivative) Let $L$ be an elementary extension of $K$ with $\operatorname{Const}(L) = \operatorname{Const}(K)$. If $g' = f$ for some $g \in L$, then $f$ has an elementary integral over $K$.
4. (Equivalence) $f$ has an elementary integral over $K$ exactly when there is an elementary extension $L$ of $K$ with $\operatorname{Const}(L) = \operatorname{Const}(K)$ containing some $g$ with $g' = f$.
:::

## 직관

어떤 함수의 원시함수를 찾으려고 지수, 로그, 거듭제곱근을 얼마든지 겹쳐 써도 된다고 합시다. 정리는 그런 노력이 거의 쓸모없다고 말합니다. 답이 있다면 그 답은 처음 함수와 같은 재료로 된 $v$에, 같은 재료의 로그를 상수배해 더한 $v + \sum c_i\log u_i$뿐입니다. 새 지수도, 로그의 로그도, 새 제곱근도 나타나지 않습니다.

까닭은 미분이 새 재료를 지우지 못하기 때문입니다. $e^u$를 미분하면 $e^u$가 남고, $(\log u)^2$을 미분하면 $\log u$가 남습니다. 미분해서 완전히 사라지는 새 재료는 $\log u$의 상수배뿐입니다. 거듭제곱근은 켤레와 평균을 내면 사라집니다. 이 세 가지를 탑의 층마다 확인해 맨 아래까지 내려갑니다.

가정 하나가 눈에 띄지 않게 중요합니다. 상수가 늘어나지 않아야 합니다. 실수 계수의 유리함수에서 시작해 $i$를 붙이면 $\dfrac{1}{x^2 + 1}$의 적분이 로그로 나타나지만, 그것은 실수 계수로는 되지 않는 일입니다.

## 증명

:::idea
탑의 길이에 대한 귀납법을 쓴다. 귀납 가정을 $K$가 아니라 탑의 첫 층 $K_1$을 밑체로 하여 쓰면 식이 $K_1$까지 내려오고, 남은 한 층은 대수적, 로그, 지수의 세 경우로 나누어 내린다.
:::

:::hint
$K \subseteq K_1 \subseteq \cdots \subseteq L$에서 $K_1$에서 $L$까지는 탑의 길이가 하나 짧습니다. $\operatorname{Const}(K_1)$은 무엇입니까?
:::

:::hint
한 층을 내린 식에는 $cb$라는 항이 남습니다. 로그를 붙였다면 $b = \frac{u'}{u}$이고 지수를 붙였다면 $b = u'$입니다. $c$가 상수라는 것은 어디에 쓰입니까?
:::

:::proof
**1.** (i) $r = 0$이면 $f = v'$이다. 두 식을 이어 적으면 $f_1 + f_2$의 식이고, 계수와 $v$에 $c$를 곱하면 $(cv)' = cv'$이므로 $cf_1$의 식이다. (ii) 같은 식을 $L$에서 읽는다. $\operatorname{Const}(K) \subseteq \operatorname{Const}(L)$이다.

**2.** 정수 $n \ge 0$에 대하여 다음 명제를 $P(n)$이라 하자.

- $K$가 표수가 $0$인 미분체이고, $L$이 $\operatorname{Const}(L) = \operatorname{Const}(K)$인 $K$의 미분 확대체이며, $K$에서 $L$로 가는 길이가 $n$인 초등 확대의 탑이 있다고 하자. 그러면 $L$에서 초등적으로 적분되는 모든 $f \in K$는 $K$에서 초등적으로 적분된다.

$P(n)$은 모든 $K$, $L$, $f$에 대한 명제이다. $P(0)$은 $L = K$이므로 참이다.

$n \ge 1$이고 $P(n - 1)$이 참이라 하자. $K$, $L$, $f$가 $P(n)$의 가정을 만족하고 탑이 $K = K_0 \subseteq K_1 \subseteq \cdots \subseteq K_n = L$과 $t_1, \dots, t_n$이라 하자. $C = \operatorname{Const}(K)$로 둔다. 영역 위의 초등함수의 (5)의 (i)에 의해 $K_1 = K(t_1)$은 $L$의 미분 부분체이다. 미분 상수의 (1)의 (i)에 의해
$$
C \subseteq \operatorname{Const}(K_1) \subseteq \operatorname{Const}(L) = C
$$
이므로 $\operatorname{Const}(K_1) = C$이다. $K_1 \subseteq \cdots \subseteq K_n$과 $t_2, \dots, t_n$은 $K_1$에서 $L$로 가는 길이 $n - 1$인 탑이고 $f \in K_1$이다. 밑체를 $K_1$로 하여 $P(n - 1)$을 쓰면, $f$는 $K_1$에서 초등적으로 적분된다. 곧 $c_1, \dots, c_r \in C$와 $0$이 아닌 $u_1, \dots, u_r \in K_1$과 $v \in K_1$이 있어 $f = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'$이다. 이 식을 $K$로 내린다.

*$t_1$이 $K$ 위에서 대수적일 때.* [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (iii)에 의해 $K_1$은 $K$의 유한 확대이다. $c_i \in C \subseteq K$이므로 [[averaging-over-a-finite-extension|유한 확대에서의 평균]]의 (1)에 의해 $f$는 $K$에서 초등적으로 적분된다. 새 계수 $\frac{c_i}{N}$도 $C$에 속한다.

*$t_1$이 $K$ 위에서 초월적일 때.* 탑의 조건 가운데 (가)가 아니므로 (나)나 (다)가 성립한다. (나)이면 $t_1' = \frac{u'}{u} \in K$이고 (다)이면 $\frac{t_1'}{t_1} = u' \in K$이다. 따라서 $t_1$은 $K$ 위의 [[logarithmic-and-exponential-elements|로그형 원소이거나 지수형 원소]]이고, $\operatorname{Const}(K_1) = C$이므로 새 상수가 없다. [[logarithmic-derivatives-in-a-transcendental-extension|초월 원소를 붙인 체의 로그 미분]]의 (5)에 의해 $d_1, \dots, d_s, c \in C$와 $0$이 아닌 $a_1, \dots, a_s \in K$와 $a \in K$가 있어
$$
f = \sum_{j=1}^{s} d_j\frac{a_j'}{a_j} + cb + a'
$$
이다. (나)이면 $b = \frac{u'}{u}$이고 $u \in K$, $u \ne 0$이므로 $cb$는 상수를 곱한 로그 미분이다. (다)이면 $b = u'$이고 $c$가 상수이므로 $cb + a' = (cu + a)'$이다. 두 경우 모두 $f$는 $K$에서 초등적으로 적분된다. 따라서 $P(n)$이 참이고, [[mathematical-induction|수학적 귀납법]]에 의해 (2)가 성립한다.

**3.** $f = g'$은 $L$에서 $r = 0$, $v = g$인 식이므로 $f$는 $L$에서 초등적으로 적분된다. (2)를 쓴다.

**4.** 그런 $L$이 있으면 (3)에 의해 $f$는 $K$에서 초등적으로 적분된다. 거꾸로 $f = \sum_{i=1}^{r} c_i\frac{u_i'}{u_i} + v'$이 $K$ 안의 식이고 $C = \operatorname{Const}(K)$라 하자. $L_0 = K$에서 시작해 $i = 1, \dots, r$에 대하여 차례로, $\operatorname{Const}(L_i) = C$인 $L_{i-1}$의 초등 확대 $L_i$와 $\ell_i' = \frac{u_i'}{u_i}$인 $\ell_i \in L_i$를 만든다.

- $a' = \frac{u_i'}{u_i}$인 $a \in L_{i-1}$이 있으면 $L_i = L_{i-1}$, $\ell_i = a$로 둔다.
- 그런 $a$가 없으면, [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (3)의 (i)과 (4)에 의해 있는 $L_{i-1}$ 위의 $t$의 유리함수체에 $L_{i-1}$의 미분을 늘이고 $t' = \frac{u_i'}{u_i}$인 미분을 준 것을 $L_i$로 하고 $\ell_i = t$로 둔다. $u_i \in L_{i-1}$이므로 탑의 조건 (나)에 의해 $L_i$는 $L_{i-1}$의 초등 확대이다. 로그형 원소와 지수형 원소의 (3)의 (i)에 의해 $\operatorname{Const}(L_i) = \operatorname{Const}(L_{i-1}) = C$이다.

$L = L_r$이라 하자. 영역 위의 초등함수의 (5)의 (ii)를 차례로 쓰면 $L$은 $K$의 초등 확대이고 $\operatorname{Const}(L) = C$이다. $g = \sum_{i=1}^{r} c_i\ell_i + v \in L$이면 $c_i$가 상수이므로 $g' = f$이다.
:::

## 예시와 반례

:::example[로그의 원시함수]
$K = \mathbb{C}(z)(t)$, $t' = \dfrac{1}{z}$, $f = t$라 합시다. $f = (zt - z)'$이므로 $r = 0$, $v = zt - z$로 $K$에서 초등적으로 적분됩니다. 새로 붙일 것이 없습니다. $K$를 $\mathbb{C}(z)$로 바꾸면 $f$가 $K$의 원소가 아니므로 정리를 쓸 수 없습니다. 밑체는 적분할 함수를 담을 만큼 커야 합니다.
:::

:::example[로그 하나를 새로 붙이는 경우]
같은 $K$에서 $f = \dfrac{1}{zt}$이면 $f = \dfrac{t'}{t}$입니다. $r = 1$, $c_1 = 1$, $u_1 = t$이므로 $K$에서 초등적으로 적분되고, (4)의 $L$은 $\log(\log x)$에 해당하는 원소를 붙인 체입니다. 정리의 식에는 $K$의 원소의 로그 미분만 나타납니다.
:::

:::counterexample[상수가 늘어나는 초등 확대]
$K = \mathbb{R}(z)$, $L_1 = \mathbb{C}(z) = K(i)$이고 $f = \dfrac{1}{z^2 + 1}$이라 합시다. $L_1$은 $K$의 초등 확대이고 $f$는 $L_1$에서 초등적으로 적분되지만, $K$에서는 그렇지 않습니다([[rational-integration-examples|유리함수의 적분의 예]]의 (3)). $\operatorname{Const}(L_1) = \mathbb{C} \ne \mathbb{R}$이므로 (2)에 어긋나지 않습니다. 상수체의 가정을 지우면 (2)는 거짓입니다.
:::

:::counterexample[로그의 계수가 상수가 아니면]
$K = \mathbb{C}(z)(t)$, $t' = \dfrac{1}{z}$에서 $z \cdot \dfrac{t'}{t} = \dfrac{1}{t}$입니다. 이것을 "계수가 $z$인 로그 미분"이라 보아 $\dfrac{1}{t}$이 초등적으로 적분된다고 말할 수는 없습니다. $\ell' = \dfrac{t'}{t}$인 $\ell$을 붙여도 $(z\ell)' = \ell + \dfrac{1}{t}$이어서 $z\ell$은 원시함수가 아닙니다. 정의에서 $c_i$가 상수여야 하는 까닭입니다.
:::

## 확인 질문

:::check[K 의 원소가 모두 상수이면 어떤 f ∈ K 가 K 에서 초등적으로 적분되는가?]
$f = 0$뿐입니다. $K$ 안의 $u_i'$과 $v'$이 모두 $0$이기 때문입니다. (3)에 의해, 상수체가 $K$인 $K$의 초등 확대에는 $z' = 1$인 원소 $z$가 없습니다. 실제로 상수에서 시작하면 붙일 수 있는 로그와 지수는 미분이 $0$이거나 로그 미분이 $0$인 원소뿐이어서 언제나 상수입니다.
:::

:::check[귀납 가정을 쓸 때 밑체가 K 가 아니라 K₁ 이어도 되는 까닭은 무엇인가?]
$P(n - 1)$을 모든 미분체 $K$에 대한 명제로 세웠기 때문입니다. $K_1$에서 $L$까지의 탑은 길이가 $n - 1$이고 $\operatorname{Const}(K_1) = \operatorname{Const}(L)$이므로 가정이 모두 맞습니다. $K$를 고정한 채 $L$에 대해서만 귀납법을 쓰면 이 단계를 쓸 수 없습니다.
:::
