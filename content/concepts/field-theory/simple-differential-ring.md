---
title: 단순 미분환
title_en: Simple Differential Rings
aliases: [단순한 미분환, 극대 미분 아이디얼, simple differential ring, maximal differential ideal]
kind: theorem
field: field-theory
msc: ["12H05", "13N15"]
level: undergrad
summary: 미분 아이디얼이 영아이디얼과 전체뿐인 미분환을 단순 미분환이라 한다. 유리수를 품은 단순 미분환은 정역이고 그 분수체의 상수는 이미 그 환에 있다. 상수체가 대수적으로 닫힌 미분체 위에서 유한생성이면 분수체에 새 상수가 생기지 않는다.
requires: [derivation-of-a-ring, differential-constants, differential-homomorphism, derivation-on-a-field-of-fractions, universal-property-of-field-of-fractions, integral-domain, ideal, characteristic-of-a-ring, algebraic-element-and-minimal-polynomial, algebraically-closed-field, factor-theorem-for-polynomials, finitely-generated-algebra, maximal-condition-on-submodules, zariski-lemma, integral-element-over-a-ring]
proof: full
sources:
  - ref: dyckerhoff-inverse-differential-galois
    loc: "2절 Basic Picard-Vessiot theory, ∂-simple 의 정의, p.4; Lemma 2.2, p.5"
    checked: original
    note: "(1)의 진술이다. 출처는 영인자가 멱영이라는 것을 국소화의 핵으로 보인 뒤 근기를 다룬다. 이 항목은 멱영원이 없다는 것을 먼저 얻고 소멸자가 미분 아이디얼이라는 것을 식으로 보인다."
  - ref: singer-differential-galois
    loc: "1.3절, Definition 1.3.2 와 그 뒤의 문단, pp.10–11"
    checked: original
    note: "출처는 단순한 미분환의 정의를 적고, 기본해 행렬로 생성되는 단순한 미분환이 정역이고 상수체가 대수적으로 닫혔을 때 상수가 늘지 않는다는 것을 증명 없이 적으며 다른 책의 1.2장을 가리킨다. (3)은 유한생성인 경우로 적고 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(줄 단위 재독, 인용 번호 대조, 경계값 대입)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분환, 미분체, 미분 부분환, $a'$은 [[derivation-of-a-ring|환의 미분]]의 것이고, 미분 아이디얼과 몫환의 미분은 [[differential-homomorphism|미분체의 준동형]]의 것이다. $\operatorname{Const}$는 [[differential-constants|미분 상수]], 정역은 [[integral-domain|영인자와 정역]], 진아이디얼은 [[ideal|아이디얼]], 가환 대수와 생성은 [[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 것이다. 표수는 [[characteristic-of-a-ring|환의 표수]]의 것이다. $D$가 정역일 때 [[universal-property-of-field-of-fractions|분수체 꼴의 쌍]]으로서 $D$를 부분환으로 갖는 체를 $D$의 **분수체**라 하고, $D$가 미분환이면 그 분수체에는 [[derivation-on-a-field-of-fractions|분수체로 늘인 미분]]의 (1)의 미분을 준다.

**단순 미분환.** 미분환 $R$의 미분 아이디얼이 $\{0\}$과 $R$뿐일 때 $R$을 **단순 미분환**(simple differential ring)이라 한다.

**극대 미분 아이디얼.** $M$이 미분환 $R$의 진아이디얼인 미분 아이디얼이고, $M \subseteq J$인 $R$의 미분 아이디얼 $J$가 $M$과 $R$뿐일 때, $M$을 $R$의 **극대 미분 아이디얼**이라 한다. $M$이 $R$의 극대 아이디얼이어야 한다는 뜻은 아니다.

다음이 성립한다.

1. (정역) $R$이 단순 미분환이고 모든 자연수 $m$에서 $m \cdot 1$이 $R$의 가역원이면 $R$은 정역이다.
2. (분수체의 상수) $R$이 단순 미분환이고 정역이며 $E$가 그 분수체이면 $\operatorname{Const}(E) = \operatorname{Const}(R)$이다. 곧 $E$의 상수는 모두 $R$에 속한다. $\operatorname{Const}(R)$은 체이다.
3. (상수가 늘지 않는다) $K$가 표수가 $0$인 미분체이고 $C = \operatorname{Const}(K)$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. $R$이 $K$를 미분 부분환으로 갖는 단순 미분환이고 $K$-대수로 유한생성이면, $R$은 정역이고 그 분수체 $E$에서 $\operatorname{Const}(E) = C$이다.
4. (극대 미분 아이디얼) $R$이 미분환이라 하자.
   - (i) $M$이 $R$의 진아이디얼인 미분 아이디얼이라 하자. $M$이 극대 미분 아이디얼인 것은 정확히 몫환 $R/M$이 단순 미분환일 때이다.
   - (ii) $R$이 [[maximal-condition-on-submodules|극대 조건]]을 가지면, 진아이디얼인 모든 미분 아이디얼은 어떤 극대 미분 아이디얼에 포함된다. 특히 $R$에는 극대 미분 아이디얼이 있다.
:::

:::english
When $D$ is an integral domain, a field containing $D$ as a subring all of whose elements are quotients of elements of $D$ is called its **field of fractions**; if $D$ is a differential ring, its field of fractions carries the unique derivation extending that of $D$.

**Simple differential rings.** A differential ring $R$ whose only differential ideals are $\{0\}$ and $R$ is a **simple differential ring**.

**Maximal differential ideals.** A differential ideal $M$ of a differential ring $R$ is a **maximal differential ideal** if it is a proper ideal and the only differential ideals $J$ of $R$ with $M \subseteq J$ are $M$ and $R$. This does not mean that $M$ is a maximal ideal of $R$.

The following hold.

1. (Integral domain) If $R$ is a simple differential ring and $m \cdot 1$ is a unit of $R$ for every natural number $m$, then $R$ is an integral domain.
2. (Constants of the field of fractions) If $R$ is a simple differential ring and an integral domain with field of fractions $E$, then $\operatorname{Const}(E) = \operatorname{Const}(R)$; that is, all constants of $E$ belong to $R$. $\operatorname{Const}(R)$ is a field.
3. (No new constants) Let $K$ be a differential field of characteristic $0$ such that $C = \operatorname{Const}(K)$ is algebraically closed. If $R$ is a simple differential ring having $K$ as a differential subring and finitely generated as a $K$-algebra, then $R$ is an integral domain and its field of fractions $E$ satisfies $\operatorname{Const}(E) = C$.
4. (Maximal differential ideals) Let $R$ be a differential ring.
   - (i) Let $M$ be a differential ideal of $R$ that is a proper ideal. Then $M$ is a maximal differential ideal if and only if the quotient ring $R/M$ is a simple differential ring.
   - (ii) If $R$ satisfies the maximal condition, every differential ideal that is a proper ideal is contained in some maximal differential ideal. In particular $R$ has a maximal differential ideal.
:::

## 직관

체는 아이디얼이 둘뿐인 가환환입니다. 단순 미분환은 미분에 닫힌 아이디얼이 둘뿐인 환이므로, 체보다 너그러운 조건입니다. 예컨대 $\mathbb{Q}[X]$는 체가 아니지만 $X$로 미분하면 단순 미분환입니다. 아이디얼에 든 다항식을 자꾸 미분하면 언젠가 $0$이 아닌 수가 나오기 때문입니다.

이런 환에서 상수는 특별한 자리에 있습니다. 상수 $c$가 생성하는 아이디얼은 미분에 닫혀 있으므로, $0$이 아닌 상수는 모두 가역원이어야 합니다. (3)의 증명은 이것을 밀고 나갑니다. $C$에 없는 상수 $c$가 있으면 $c$에서 $C$의 원소 $\alpha$를 뺀 것이 모두 뒤집힙니다. 그런데 유한 개의 원소로 생성되는 환에서는 분모로 쓸 수 있는 식이 사실상 유한 개뿐입니다. 열쇠 몇 개로 무한히 많은 자물쇠를 다 열 수는 없는 것과 같습니다.

$C$가 대수적으로 닫혔다는 가정은 두 번 쓰입니다. $c$가 $K$ 위에서 초월적이라는 것과, $C$가 무한집합이라는 것입니다.

## 증명

:::idea
(1)과 (2)에서는 알맞은 아이디얼이 미분에 닫혀 있음을 보이고 단순하다는 가정을 쓴다. (3)에서는 $C$에 없는 상수 $c$가 있다고 하고, $R$에 $K[c]$의 $0$이 아닌 원소의 역원을 모두 붙인 뒤 극대 아이디얼로 나눠 $K(c)$의 유한 확대를 얻는다. 거기서 $c - \alpha$의 역원이 만족하는 정수적 관계식에 $c = \alpha$를 넣으면 $1 = 0$이 나온다.
:::

:::hint
(3)에서 $y(c - \alpha) = 1$이고 $y^N + a_1y^{N-1} + \cdots + a_N = 0$이라 합시다. 양변에 $(c - \alpha)^N$을 곱하면 $y$가 사라집니다. 남은 식에서 $c$를 $\alpha$로 바꿀 수 있으려면 $a_i$의 분모가 어때야 할까요?
:::

:::proof
**1.** 미분체의 준동형의 (5)에 의해 $R$의 멱영원 전체 $N$은 미분 아이디얼이다. $1 \notin N$이므로 $N = \{0\}$이다. $a \in R$이 $0$이 아니라 하고 $J = \{b \in R : ab = 0\}$이라 하자. $J$는 아이디얼이다. $b \in J$이면 $0 = (ab)' = a'b + ab'$이므로
$$
\begin{aligned}
(ab')^2 &= -a'b \cdot ab' \\
&= -a'b'(ab) = 0
\end{aligned}
$$
이고, 멱영원은 $0$뿐이므로 $ab' = 0$, 곧 $b' \in J$이다. 따라서 $J$는 미분 아이디얼이다. $a \ne 0$이므로 $1 \notin J$이고 $J = \{0\}$이다. 곧 $a$는 영인자가 아니다.

**2.** $c \in \operatorname{Const}(E)$라 하고 $J = \{h \in R : hc \in R\}$라 하자. $J$는 $R$의 아이디얼이고, $h \in J$이면 $h'c = (hc)' \in R$이므로 미분 아이디얼이다. $c = ab^{-1}$, $a, b \in R$, $b \ne 0$으로 쓰면 $b \in J$이므로 $J \ne \{0\}$이다. 따라서 $1 \in J$이고 $c \in R$이다. 거꾸로 $\operatorname{Const}(R) \subseteq \operatorname{Const}(E)$이다. $\operatorname{Const}(E)$는 미분 상수의 (1)의 (iii)에 의해 체이다.

**3.** 자연수 $m$에서 $m \cdot 1$은 $K$의 $0$이 아닌 원소이므로 $R$의 가역원이고, (1)에 의해 $R$은 정역이다. (2)에 의해 $\operatorname{Const}(E) = \operatorname{Const}(R)$이다. $C$에 속하지 않는 $c \in \operatorname{Const}(R)$이 있다고 하고 모순을 얻는다.

*$c - \alpha$는 가역원이다.* $\alpha \in C$라 하자. $c - \alpha$는 $0$이 아닌 상수이므로 미분체의 준동형의 (4)의 (ii)에 의해 $(c - \alpha)R$은 $\{0\}$이 아닌 미분 아이디얼이고, 따라서 $R$이다. 곧 $c - \alpha$는 $R$의 가역원이다.

*$c$는 초월적이다.* $C$가 대수적으로 닫혀 있으므로 미분 상수의 (3)의 (ii)에 의해 $K$ 위에서 대수적인 $\operatorname{Const}(E)$의 원소는 $C$에 속한다. 따라서 $c$는 $K$ 위에서 초월적이고, $p \in K[T]$를 $p(c)$로 보내는 준동형 $K[T] \to K[c]$는 전단사이다.

*유한 확대로 옮기기.* $x_1, \dots, x_m$이 $K$-대수 $R$을 생성한다고 하자. $E$의 부분체 $K(c)$와 부분환 $R_1 = K(c)[x_1, \dots, x_m]$을 생각한다. $R \subseteq R_1$이다. $R_1$은 체 $K(c)$ 위의 유한생성 가환 대수이므로 극대 조건을 갖고(가환환 위의 유한생성 대수의 (4)), 극대 조건을 갖는 가군과 환의 (4)에 의해 극대 아이디얼 $\mathfrak{m}$을 갖는다. $L = R_1/\mathfrak{m}$이라 하고 $\psi : R_1 \to L$을 표준 준동형이라 하자. $\psi$는 $K(c)$에서 단사이고, [[zariski-lemma|자리스키의 보조정리]]의 (2)에 의해 $L$은 $\psi(K(c))$의 유한 확대이다.

*분모를 하나로.* 각 $\psi(x_i)$는 $\psi(K(c))$ 위에서 [[algebraic-element-and-minimal-polynomial|대수적]]이므로 모닉 다항식의 근이고, 그 계수는 유한 개이므로 공통 분모가 있다. 곧 $0 \ne q \in K[T]$가 있어, 그 계수가 모두 $E$의 부분환
$$
Q = \left\{\frac{p(c)}{q(c)^s} : p \in K[T],\ s \ge 0\right\}
$$
의 $\psi$에 의한 상 $\psi(Q)$에 속한다. $K \subseteq Q$이므로 $\psi(R) \subseteq \psi(Q)[\psi(x_1), \dots, \psi(x_m)]$이고, [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)에 의해 $\psi(R)$의 모든 원소는 $\psi(Q)$ 위에서 정수적이다.

*모순.* $q$의 근은 유한 개이고([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)) $C$는 무한집합이므로(대수적으로 닫힌 체의 (4)) $q(\alpha) \ne 0$인 $\alpha \in C$가 있다. $c - \alpha$가 $R$의 가역원이므로 $y = \psi\bigl((c - \alpha)^{-1}\bigr) \in \psi(R)$이고, 정수 $N \ge 1$과 $a_1, \dots, a_N \in Q$가 있어
$$
\begin{aligned}
&y^N + \psi(a_1)y^{N-1} \\
&\quad + \cdots + \psi(a_N) = 0
\end{aligned}
$$
이다. $\psi(c - \alpha)^N$을 곱하면 $\psi$의 단사성에 의해 $Q$에서
$$
1 + \sum_{i=1}^{N} a_i(c - \alpha)^i = 0
$$
이다. $c$가 $K$ 위에서 초월적이고 $q(\alpha) \ne 0$이므로, $\frac{p(c)}{q(c)^s}$를 $\frac{p(\alpha)}{q(\alpha)^s}$로 보내는 함수 $Q \to K$가 정해지고 이것은 $1$을 $1$로 보내는 환 준동형이다. 위의 등식을 이 준동형으로 옮기면 $c - \alpha$가 $0$으로 가므로 $1 = 0$이다. 모순이다.

따라서 $\operatorname{Const}(R) \subseteq C$이고, $C \subseteq \operatorname{Const}(R)$이므로 같다.

**4.** (i) $\pi : R \to R/M$을 표준 준동형이라 하자. 미분체의 준동형의 (3)의 (iii)에 의해, $R/M$의 미분 아이디얼 $J$에 $\pi^{-1}(J)$를 대응시키면 $M$을 포함하는 $R$의 미분 아이디얼이고 $\pi(\pi^{-1}(J)) = J$이다. $M$을 포함하는 $R$의 미분 아이디얼 $I$에서는 $\pi(I)$가 미분 아이디얼이고 $\pi^{-1}(\pi(I)) = I$이다. 따라서 $M$을 포함하는 미분 아이디얼이 $M$과 $R$뿐인 것은 정확히 $R/M$의 미분 아이디얼이 $\{0\}$과 $R/M$뿐일 때이다.

(ii) $\mathcal{S}$를 진아이디얼인 $R$의 미분 아이디얼 전체의 집합이라 하자. $I \in \mathcal{S}$이면 극대 조건을 갖는 가군과 환의 (6)에 의해 $I \subseteq M$인 $\mathcal{S}$의 극대 원소 $M$이 있고, 이것이 극대 미분 아이디얼이다. $\{0\} \in \mathcal{S}$이므로 극대 미분 아이디얼이 있다.
:::

## 예시와 반례

:::example[체가 아닌 단순 미분환]
$\mathbb{C}[X]$에 $f$를 $f'$으로 보내는 미분을 주면 단순 미분환입니다. $J$가 $\{0\}$이 아닌 미분 아이디얼이고 $f \in J$의 차수가 $d$이면, $f$를 $d$번 미분한 것은 $0$이 아닌 상수이므로 $J$는 전체입니다. $\{0\}$은 극대 미분 아이디얼이지만 극대 아이디얼은 아닙니다. (3)은 분수체 $\mathbb{C}(X)$의 상수체가 $\mathbb{C}$라는 것을 다시 말해 줍니다. 이때 $K = \mathbb{C}$에는 값이 모두 $0$인 미분을 줍니다.
:::

:::counterexample[단순하지 않은 미분환과 새 상수]
$K = \mathbb{C}$에 값이 모두 $0$인 미분을 주고 $R = \mathbb{C}[X]$에도 값이 모두 $0$인 미분을 줍시다. $R$의 모든 아이디얼이 미분 아이디얼이므로 $R$은 단순하지 않습니다. 분수체 $\mathbb{C}(X)$의 상수체는 $\mathbb{C}(X)$ 전체이고 $\mathbb{C}$보다 큽니다. $X^2\,\mathbb{C}[X]$로 나눈 몫환은 정역도 아닙니다.
:::

:::counterexample[유한생성이 아닌 경우]
$K = \mathbb{C}$와 유리함수체 $R = \mathbb{C}(X)$에 값이 모두 $0$인 미분을 줍시다. $R$은 체이므로 단순 미분환입니다. 그러나 $\operatorname{Const}(R) = \mathbb{C}(X) \ne \mathbb{C}$입니다. $\mathbb{C}(X)$는 $\mathbb{C}$-대수로 유한생성이 아니므로 (3)과 어긋나지 않습니다.
:::

:::counterexample[상수체가 대수적으로 닫혀 있지 않은 경우]
$K = \mathbb{R}$과 $R = \mathbb{C}$에 값이 모두 $0$인 미분을 줍시다. $R$은 $\mathbb{R}$-대수로 $i$ 하나로 생성되고 체이므로 단순 미분환입니다. $\operatorname{Const}(R) = \mathbb{C} \ne \mathbb{R}$입니다.
:::

## 확인 질문

:::check[미분체는 단순 미분환인가?]
그렇습니다. 체의 아이디얼은 $\{0\}$과 전체뿐이므로 미분 아이디얼도 그 둘뿐입니다.
:::

:::check[(4)의 (ii)에서 극대 조건 대신 초른의 보조정리를 쓰지 않은 까닭은 무엇인가?]
이 항목을 쓰는 환이 체 위의 유한생성 대수이고, 그런 환은 극대 조건을 갖습니다. 극대 조건이 진아이디얼인 미분 아이디얼 전체의 집합에 극대 원소를 바로 주므로 다른 것이 필요하지 않습니다.
:::
