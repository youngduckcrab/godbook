---
title: 모든 pⁿ 을 법으로 한 근과 p진 정수 근
title_en: Roots Modulo Every Power of p and p-adic Integer Roots
aliases: [다항식의 p진 정수 근, 합동식의 해와 p진 정수, p의 모든 거듭제곱을 법으로 한 근, roots modulo prime powers and p-adic roots]
kind: theorem
field: number-theory
msc: ["11S05", "11A07", "54D30"]
level: undergrad
summary: "계수가 p진 정수인 다항식이 p진 정수 근을 갖는 것은, p 의 모든 거듭제곱을 법으로 하는 근을 가질 때이고 그때뿐이다. 법마다의 근이 서로 이어져 있을 필요는 없다. 근사 근의 집합이 닫혀 있고 줄어들며 p진 정수환이 콤팩트하다는 것에서 나온다."
requires: [prime-number, congruence-modulo-n, field, ideal, quotient-ring, polynomial-ring, evaluation-homomorphism, set-operations, closed-set, subspace-topology, continuity-criteria, continuity-in-metric-spaces, compact-space, closed-subset-of-compact, cantor-intersection-theorem, p-adic-numbers, completeness-of-p-adic-numbers, p-adic-integers, topology-of-p-adic-numbers, compactness-of-p-adic-integers]
proof: full
sources:
  - ref: aitken-lemmermeyer-hasse
    loc: "Appendix A 의 Proposition 4 와 증명 (p.15–16)"
    checked: original
    note: "출처의 명제는 정수 계수의 동차식 여러 개로 된 연립방정식에 관한 것이고, 모든 pᵏ 를 법으로 하는 원시해가 있는 것과 0 이 아닌 p진 정수해가 있는 것, 0 이 아닌 p진수해가 있는 것이 서로 동치라고 말한다. (3)은 다항식 하나, 변수 하나이고 동차가 아닌 경우라서 출처의 명제에 포함되지도 않고 그것을 포함하지도 않는다. 출처의 증명은 얼마든지 높은 법까지 이어지는 해를 단계마다 하나 잡아 맞물린 수열을 만든다. 이 항목은 해를 잡지 않고 근사 근의 집합의 교집합을 쓴다."
  - ref: semmes-p-adic-numbers
    loc: "p.8, 식 (47)–(49)와 그 앞뒤"
    checked: original
    note: "식 (48)이 (1)의 (i)이다. 출처는 y = 0 인 경우를 먼저 보고 다항식을 옮기는 길과, 거듭제곱의 차를 인수분해하는 식 (49)를 쓰는 길을 말한다. 이 항목은 x − y 가 만드는 아이디얼로 나눈 몫환을 쓴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진 정수환 $\widehat{\mathbb{Z}}_p$와 그 합동 $x \equiv y \pmod{p^n}$은 [[p-adic-integers|p진 정수환]]의 것이고, $\widehat{\mathbb{Z}}_p$에는 $\mathbb{Q}_p$의 부분공간 위상을 준다. 다항식환 $\widehat{\mathbb{Z}}_p[X]$는 [[polynomial-ring|다항식환]], 다항식에 대입한 값 $f(x)$와 근은 [[evaluation-homomorphism|대입 준동형]]의 것이다. 정수 계수 다항식은 계수를 $\widehat{\mathbb{Z}}_p$의 원소로 읽어 $\widehat{\mathbb{Z}}_p[X]$의 원소로 본다. 아래에서 $f \in \widehat{\mathbb{Z}}_p[X]$이고, $f$는 영다항식이나 상수 다항식이어도 된다.

1. (값의 거리) $x, y \in \widehat{\mathbb{Z}}_p$라 하자.
   - (i) $|f(x) - f(y)|_p \le |x - y|_p$이다.
   - (ii) $n \ge 0$이 정수이고 $x \equiv y \pmod{p^n}$이면 $f(x) \equiv f(y) \pmod{p^n}$이다.
   - (iii) $x$에서의 값이 $f(x)$인 함수 $\widehat{\mathbb{Z}}_p \to \widehat{\mathbb{Z}}_p$는 연속이다.
2. (닫힌집합 안의 근) $A \subseteq \widehat{\mathbb{Z}}_p$가 닫힌집합이면 다음 두 조건은 서로 동치이다.
   - (a) $f$의 근이 $A$에 있다.
   - (b) 모든 자연수 $n$에 대하여 $f(x) \equiv 0 \pmod{p^n}$인 $x \in A$가 있다.
3. (모든 $p^n$을 법으로 한 근) 다음 두 조건은 서로 동치이다.
   - (a) $f$의 근이 $\widehat{\mathbb{Z}}_p$에 있다.
   - (b) 모든 자연수 $n$에 대하여 $f(a) \equiv 0 \pmod{p^n}$인 정수 $a$가 있다.

   $f$가 정수 계수 다항식이면 (b)의 합동은 정수의 합동([[congruence-modulo-n|합동 (mod n)]])이다.
4. (근이 없는 경우) $f$의 근이 $\widehat{\mathbb{Z}}_p$에 없으면, 자연수 $N$이 있어 모든 $x \in \widehat{\mathbb{Z}}_p$에서 $|f(x)|_p > p^{-N}$이다.
:::

:::english
Let $p$ be a prime. The ring $\widehat{\mathbb{Z}}_p$ of $p$-adic integers and its congruences $x \equiv y \pmod{p^n}$ are as before, and $\widehat{\mathbb{Z}}_p$ carries the subspace topology from $\mathbb{Q}_p$. The polynomial ring $\widehat{\mathbb{Z}}_p[X]$, the value $f(x)$ of a polynomial at $x$, and roots have their usual meaning. A polynomial with integer coefficients is regarded as an element of $\widehat{\mathbb{Z}}_p[X]$ by reading its coefficients as elements of $\widehat{\mathbb{Z}}_p$. Below $f \in \widehat{\mathbb{Z}}_p[X]$, and $f$ may be the zero polynomial or a constant polynomial.

1. (Distances between values) Let $x, y \in \widehat{\mathbb{Z}}_p$.
   - (i) $|f(x) - f(y)|_p \le |x - y|_p$.
   - (ii) If $n \ge 0$ is an integer and $x \equiv y \pmod{p^n}$, then $f(x) \equiv f(y) \pmod{p^n}$.
   - (iii) The function $\widehat{\mathbb{Z}}_p \to \widehat{\mathbb{Z}}_p$ whose value at $x$ is $f(x)$ is continuous.
2. (Roots in a closed set) If $A \subseteq \widehat{\mathbb{Z}}_p$ is closed, then the following two conditions are equivalent.
   - (a) $f$ has a root in $A$.
   - (b) For every positive integer $n$ there is $x \in A$ with $f(x) \equiv 0 \pmod{p^n}$.
3. (Roots modulo every $p^n$) The following two conditions are equivalent.
   - (a) $f$ has a root in $\widehat{\mathbb{Z}}_p$.
   - (b) For every positive integer $n$ there is an integer $a$ with $f(a) \equiv 0 \pmod{p^n}$.

   If $f$ has integer coefficients, then the congruence in (b) is a congruence of integers.
4. (No root) If $f$ has no root in $\widehat{\mathbb{Z}}_p$, then there is a positive integer $N$ such that $|f(x)|_p > p^{-N}$ for all $x \in \widehat{\mathbb{Z}}_p$.
:::

## 직관

방정식 $f(x) = 0$을 $p$진 정수에서 푸는 일은 합동식을 끝없이 푸는 일과 같습니다. 근이 있으면 그것을 법 $p$, 법 $p^2$, 법 $p^3$으로 줄인 것이 저마다 합동식의 해입니다. 이쪽은 쉽습니다.

거꾸로 가는 쪽이 이 정리의 알맹이입니다. 법마다 해가 하나씩 있다고만 했지, 그 해들이 서로 이어진다고는 하지 않았습니다. 법 $p^2$에서 찾은 해와 법 $p^3$에서 찾은 해가 전혀 다른 곳에 있을 수 있고, 그럴 때 해들을 늘어놓아도 수렴하지 않습니다.

그래서 해를 하나씩 뒤쫓는 대신 해가 있을 수 있는 자리 전체를 봅니다. $K_n$을 $f(x)$가 $p^n$으로 나누어떨어지는 $x$ 전체라 합시다. 조건이 점점 까다로워지므로 $K_1, K_2, K_3, \dots$는 줄어듭니다. 가정은 이것들이 하나도 비어 있지 않다는 것입니다. 콤팩트한 공간에서는 비어 있지 않은 닫힌집합이 이렇게 줄어들 때 끝까지 남는 점이 있습니다. 그 점에서 $f$의 값은 $p$의 모든 거듭제곱으로 나누어떨어지므로 $0$입니다.

(4)는 같은 말을 뒤집은 것입니다. $p$진 정수 근이 없다면 그 사실은 법 $p^N$ 하나에서 이미 드러납니다. 유한 번의 계산으로 근이 없다는 것을 확인할 수 있다는 뜻입니다. 다만 $N$이 얼마나 큰지는 이 정리가 말해 주지 않습니다.

## 증명

:::idea
$f$의 값이 $p^n$으로 나누어떨어지는 점의 집합을 $K_n$이라 두고, 콤팩트 공간에서 줄어드는 닫힌집합의 교집합이 공집합이 아니라는 정리를 씁니다. 법마다 근을 하나씩 고를 필요가 없습니다.
:::

:::hint
(1)의 (i)은 $x - y$가 $f(x) - f(y)$를 나눈다는 말입니다. $x - y$의 배수 전체로 나눈 몫환에서 $x$와 $y$는 같은 원소가 됩니다.
:::

:::hint
$K_n$이 닫혀 있다는 것은 $p^n\widehat{\mathbb{Z}}_p$가 닫혀 있고 $f$가 연속이라는 데서 나옵니다.
:::

:::proof
**(1).** (i) $I = (x - y)\widehat{\mathbb{Z}}_p$라 하자. $I = \widehat{\mathbb{Z}}_p$이면 $x - y$가 가역원이므로 $|x - y|_p = 1$이고, $f(x) - f(y) \in \widehat{\mathbb{Z}}_p$에서 $|f(x) - f(y)|_p \le 1$이다. $I \ne \widehat{\mathbb{Z}}_p$이면 [[quotient-ring|몫환]] $\widehat{\mathbb{Z}}_p/I$는 단위원을 갖는 가환환이고 표준 준동형 $\pi : \widehat{\mathbb{Z}}_p \to \widehat{\mathbb{Z}}_p/I$는 $1$을 $1$로 보내는 환 준동형이다(그 항목의 (4)와 (5)). $x - y \in I$이므로 $\pi(x) = \pi(y)$이다. [[evaluation-homomorphism|대입 준동형]]의 (5)를 두 번 쓰면
$$
\begin{aligned}
\pi(f(x)) &= f^{\pi}(\pi(x)) \\
&= f^{\pi}(\pi(y)) = \pi(f(y))
\end{aligned}
$$
이다. 따라서 $f(x) - f(y) \in I$이다. 곧 $f(x) - f(y) = (x - y)z$인 $z \in \widehat{\mathbb{Z}}_p$가 있고, $|z|_p \le 1$이므로 $|f(x) - f(y)|_p \le |x - y|_p$이다.

(ii) $x \equiv y \pmod{p^n}$은 $|x - y|_p \le p^{-n}$이라는 말이므로 (i)에서 나온다.

(iii) 양의 실수 $\varepsilon$에 대하여 $\delta = \varepsilon$으로 두면 (i)에 의해 $|x - y|_p < \delta$일 때 $|f(x) - f(y)|_p < \varepsilon$이다. [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)를 쓴다.

**(2).** (a)이면 (b)이다. $x \in A$가 근이면 모든 자연수 $n$에서 $f(x) = 0 \equiv 0 \pmod{p^n}$이다.

(b)이면 (a)임을 보이자. 자연수 $n$에 대하여
$$
\begin{aligned}
K_n &= \{x \in A : f(x) \equiv 0 \ (\mathrm{mod}\ p^n)\} \\
&= A \cap \{x \in \widehat{\mathbb{Z}}_p : \\
&\qquad\quad f(x) \in p^n\widehat{\mathbb{Z}}_p\}
\end{aligned}
$$
라 하자. $p^n\widehat{\mathbb{Z}}_p$는 $\mathbb{Q}_p$에서 닫힌집합이므로([[topology-of-p-adic-numbers|p진수체의 위상]]의 (3)의 (ii)) $\widehat{\mathbb{Z}}_p$에서도 닫혀 있다([[subspace-topology|부분공간 위상]]의 (3)의 (i)). $f$가 정하는 함수가 연속이므로 [[continuity-criteria|연속의 판정]]의 (1)에 의해 둘째 집합은 $\widehat{\mathbb{Z}}_p$에서 닫혀 있고, 두 닫힌집합의 교집합 $K_n$도 $\widehat{\mathbb{Z}}_p$에서 닫혀 있다([[closed-set|위상공간의 닫힌집합]]의 (2)). (b)에 의해 $K_n \ne \emptyset$이고, $p^{n+1}\widehat{\mathbb{Z}}_p \subseteq p^n\widehat{\mathbb{Z}}_p$이므로 $K_{n+1} \subseteq K_n$이다. $\widehat{\mathbb{Z}}_p$는 콤팩트 공간이므로([[compactness-of-p-adic-integers|p진 정수환의 콤팩트성]]의 (1)) 닫힌집합 $K_1$은 $\widehat{\mathbb{Z}}_p$의 콤팩트 부분집합이다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)). 공간 $\widehat{\mathbb{Z}}_p$에 [[cantor-intersection-theorem|칸토어 교집합 정리]]의 (2)를 쓰면 모든 자연수 $n$에서 $x \in K_n$인 $x$가 있다. 이 $x$는 $A$에 속하고 모든 자연수 $n$에서 $f(x) \equiv 0 \pmod{p^n}$이므로, [[p-adic-integers|p진 정수환]]의 (4)의 (iii)에 의해 $f(x) = 0$이다.

$A$가 $\mathbb{Q}_p$에서 닫혀 있는 것과 $\widehat{\mathbb{Z}}_p$에서 닫혀 있는 것은 같은 말이므로([[subspace-topology|부분공간 위상]]의 (3)의 (iii)) (2)의 "닫힌집합"은 어느 쪽으로 읽어도 된다.

**(3).** $A = \widehat{\mathbb{Z}}_p$로 두고 (2)를 쓴다. 자연수 $n$에 대하여 $f(x) \equiv 0 \pmod{p^n}$인 $x \in \widehat{\mathbb{Z}}_p$가 있으면, $x \equiv a \pmod{p^n}$인 정수 $a$가 있고([[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (2)의 (i)), (1)의 (ii)에 의해 $f(a) \equiv f(x) \equiv 0 \pmod{p^n}$이다. 거꾸로 정수는 $\widehat{\mathbb{Z}}_p$의 원소이다. 따라서 (3)의 (b)는 $A = \widehat{\mathbb{Z}}_p$일 때의 (2)의 (b)와 같은 말이다. $f$가 정수 계수이면 정수 $a$에서의 값 $f(a)$는 정수이고, 두 합동은 [[p-adic-integers|p진 정수환]]의 (4)의 (i)에 의해 같은 말이다.

**(4).** $A = \widehat{\mathbb{Z}}_p$에서 (2)의 (a)가 거짓이므로 (b)도 거짓이다. 곧 어떤 자연수 $N$에서는 $f(x) \equiv 0 \pmod{p^N}$인 $x \in \widehat{\mathbb{Z}}_p$가 하나도 없다. 이것은 모든 $x \in \widehat{\mathbb{Z}}_p$에서 $|f(x)|_p > p^{-N}$이라는 말이다.
:::

## 예시와 반례

:::example[3X − 1 과 2의 거듭제곱]
$f = 3X - 1$입니다. $3$은 모든 $2^n$과 서로소이므로 $3a \equiv 1 \pmod{2^n}$인 정수 $a$가 $n$마다 있습니다. (3)에 의해 $2$진 정수 근이 있고, 그것은 $\dfrac{1}{3}$입니다. 정수 근은 없습니다. 곧 (3)의 (a)에서 "$\widehat{\mathbb{Z}}_p$에 있다"를 "$\mathbb{Z}$에 있다"로 바꿀 수 없습니다.
:::

:::example[근의 목록이 이어지지 않는 경우]
$f = X(X - 1)$이고, 법 $p^n$에서 찾은 근을 $n$이 홀수이면 $a_n = p^n$, 짝수이면 $a_n = 1$이라 합시다. $n$이 홀수이면 $f(a_n) = p^n(p^n - 1)$이므로 모든 $n$에서 $f(a_n) \equiv 0 \pmod{p^n}$입니다. 그러나 $(a_n)$은 $0$ 가까이와 $1$을 오가므로 수렴하지 않습니다. 근 $0$과 $1$은 이 목록의 극한이 아니라 $K_n$들의 교집합에서 나타납니다.
:::

:::counterexample[법 하나에서만 있는 근]
$p = 2$이고 $f = X^2 + 1$이면 $f(1) = 2 \equiv 0 \pmod{2}$이므로 법 $2$에서는 근이 있습니다. 그러나 정수의 제곱을 $4$로 나눈 나머지는 $0$이나 $1$이므로 $f(a) \equiv 0 \pmod{4}$인 정수 $a$는 없습니다. 따라서 $f$는 $2$진 정수 근을 갖지 않고, (4)에서 $N = 2$로 둘 수 있습니다. (3)의 (b)는 모든 $n$을 요구합니다.
:::

:::counterexample[p진 정수가 아닌 근]
$f = pX - 1$은 $\mathbb{Q}_p$에 근 $\dfrac{1}{p}$을 갖지만 법 $p$에서 근이 없습니다. $f(a) = pa - 1 \equiv -1 \pmod{p}$이기 때문입니다. (3)은 $\widehat{\mathbb{Z}}_p$ 안의 근에 관한 것이고 $\mathbb{Q}_p$의 근은 놓칠 수 있습니다.
:::

:::counterexample[닫혀 있지 않은 집합 안의 근]
(2)에서 $A$가 닫혀 있다는 가정을 빼면 결론이 깨질 수 있습니다. $f = X$이고 $A = \widehat{\mathbb{Z}}_p - \{0\}$이면 모든 자연수 $n$에서 $f(p^n) \equiv 0 \pmod{p^n}$이고 $p^n \in A$이지만, 하나뿐인 근 $0$은 $A$에 없습니다.
:::

## 확인 질문

:::check[상수 다항식 $c \ne 0$ 과 영다항식에서 (3)의 (b)는 각각 언제 성립하는가?]
$c \ne 0$이고 $c$에서 $p$의 지수가 $k$이면 $c \equiv 0 \pmod{p^n}$인 것은 $n \le k$일 때뿐이므로 (b)는 거짓이고, 근도 없습니다. (4)의 $N$으로 $k + 1$을 쓸 수 있습니다. 영다항식이면 모든 정수가 모든 법에서 근이므로 (b)가 참이고, 모든 $p$진 정수가 근입니다.
:::

:::check[$X^2 - 2$ 는 $\widehat{\mathbb{Z}}_5$ 에 근을 갖는가? $\widehat{\mathbb{Z}}_2$ 에는?]
둘 다 아닙니다. 정수의 제곱을 $5$로 나눈 나머지는 $0, 1, 4$뿐이므로 법 $5$에서 근이 없습니다. $p = 2$이면 법 $2$에서는 $0$이 근이지만, 정수의 제곱을 $4$로 나눈 나머지는 $0$이나 $1$이므로 법 $4$에서 근이 없습니다. 근이 없다는 것을 보이는 데는 이렇게 법 하나면 충분합니다. 근이 있다는 것을 (3)으로 보이려면 모든 $n$을 다루어야 합니다.
:::
