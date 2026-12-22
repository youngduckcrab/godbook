---
title: 모든 점에서 0 인 여러 변수 다항식
title_en: Polynomials in Several Variables Vanishing Everywhere
aliases: [여러 변수 다항식의 값으로 다항식 정하기, 무한 정역 위의 여러 변수 다항식과 다항함수, 상자 위에서 0 인 다항식, polynomials vanishing on a box, polynomial identity over an infinite domain, function extensionality for polynomials]
kind: theorem
field: ring-theory
msc: ["13"]
level: undergrad
summary: 정역 위의 영이 아닌 여러 변수 다항식은, 부정원마다 그 부정원에 대한 차수보다 원소가 많은 유한집합을 주면 그 가운데에서 고른 어떤 점에서 값이 0 이 아님을 증명한다. 따라서 무한 정역 위에서는 값이 모든 점에서 같은 두 다항식이 같다. 유한한 환 위에서는 모든 점에서 0 인 영이 아닌 다항식이 있다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, mathematical-induction, integers-modulo-n, fermats-little-theorem, ring, ring-examples, integral-domain, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, factor-theorem-for-polynomials, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "4.3.3 Roots, Exercise 4.3.12 (p.352); 4.3.4 Application to Z/p: Wilson revisited 의 첫머리 (p.352)와 Proposition 4.3.20 (p.353); 4.2.4 Evaluation, aka substitution for univariate polynomials, Example 4.2.7 (p.324); 4.3.3 Roots, Theorem 4.3.16 (p.349), Remark 4.3.17 (p.350); 4.3.7 Lagrange interpolation, Exercise 4.3.30 (p.367)"
    checked: original
    note: "Exercise 4.3.12 는 부정원이 둘인 경우의 (2)이다. x 에 대한 차수가 n 이하, y 에 대한 차수가 m 이하인 정역 위의 다항식이 서로 다른 n + 1 개의 a_i 와 m + 1 개의 b_j 로 만든 모든 점 (a_i, b_j) 에서 0 이면 0 이라는 것이고, 부정원이 n 개인 꼴도 비슷하게 얻는다고 적는다. 힌트는 한 변수의 근의 개수 정리를 거듭 쓰는 것이다. 4.3.4 의 첫머리는 Z/p 계수의 다항식 x^p − x 가 0 이 아니지만 모든 점에서 값이 0 이라는 것이고, Proposition 4.3.20 은 그것이 일차식 x − u 전부의 곱과 같다는 것이다. Example 4.2.7 은 Z/2 위의 x² + x 가 영다항식이 아니면서 모든 원소에서 0 이라는 예로, 첫째 확인 질문과 같은 현상이다. Theorem 4.3.16 은 정역 위의 차수 n 이하인 영이 아닌 다항식의 근이 n 개 이하라는 것이고, 둘째 확인 질문이 묻는 n = 1 인 경우이다. Remark 4.3.17 은 정역이 아닌 Z/8 에서 x² − 1 의 근이 넷이라는 예로, 반례 '정역이 아닌 계수환의 상자'와 같은 현상이다. Exercise 4.3.30 (a)는 체 위에서 x 와 y 에 대한 차수를 정해 두면 상자의 점마다 준 값을 갖는 다항식이 하나뿐이라는 것이고, 하나뿐이라는 쪽이 부정원이 둘인 (2)이다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.4 Examples, (3) 과 그 증명 (p.6)"
    checked: original
    note: "출처는 무한체 L 위에서 다항식의 영점의 집합의 여집합이 무한집합이라는 것을 부정원의 개수에 대한 귀납으로 보인다. f 를 X_n 에 대하여 정리하고, 앞의 부정원에 X_n 의 가장 높은 거듭제곱의 계수가 0 이 되지 않는 값을 넣는 것이 이 항목의 증명과 같은 길이다. 출처의 진술에는 f 가 0 이 아니라는 조건이 적혀 있지 않다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/Algebra/MvPolynomial/Funext.lean, funext_fin (Funext.lean:31–45), funext_set (Funext.lean:55), funext (Funext.lean:81)"
    checked: original
    note: "무한 정역에서, 부정원마다 무한한 부분집합을 주었을 때 그 곱 위의 값이 모두 같은 두 다항식은 같다는 것의 형식화된 진술과 증명이다. 부정원의 개수에 대한 귀납으로 부정원 하나를 떼어 증명한다. 이 항목의 (3)에 해당한다."
  - ref: judson-abstract-algebra
    loc: "17.5 Exercises 11, 24 (p.221)"
    checked: original
    note: "연습문제 24 는 x^p − x 가 Z_p 안에 서로 다른 영점을 p 개 갖는다는 것을 보이고 일차식의 곱으로 쓰게 한다. 이 항목의 (4)에서 n = 1 이고 R = A = Z_p 인 경우의 두 다항식이다. 연습문제 11 은 Z₆[x] 에서 차수보다 많은 영점을 갖는 다항식을 찾게 한다. 반례 '정역이 아닌 계수환의 상자'와 같은 현상이다."
proof: full
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$이 $0$ 이상인 정수이고 $R$이 단위원을 갖는 가환환([[ring|환]]의 뜻)이라 하자. $P = R[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이고, $R^n$과 대입한 값 $f(r)$은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이며, $f \ne 0$일 때의 $X_k$에 대한 차수 $\deg_k f$는 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 것이다. 유한집합, 무한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

1. (상자 안의 $0$이 아닌 값) $R$이 [[integral-domain|정역]]이고 $f \in P$, $f \ne 0$이며, $A_1, \dots, A_n$이 모든 $k$에서 $\deg_k f < |A_k|$인 $R$의 유한 부분집합이라 하자. 그러면 모든 $k$에서 $s_k \in A_k$이고 $f(s) \ne 0$인 $s \in R^n$이 있다.
2. (상자 위의 값으로 정하기) $R$이 정역이고 $A_1, \dots, A_n$이 $R$의 유한 부분집합이며, $f, g \in P$가 각각, $0$이거나 모든 $k$에서 $X_k$에 대한 차수가 $|A_k|$보다 작다고 하자. 모든 $k$에서 $s_k \in A_k$인 모든 $s \in R^n$에서 $f(s) = g(s)$이면 $f = g$이다.
3. (무한 정역) $R$이 정역이고 $E$가 $R$의 [[finite-set|무한]] 부분집합이라 하자. $f, g \in P$이고 모든 항이 $E$에 속하는 모든 $s \in R^n$에서 $f(s) = g(s)$이면 $f = g$이다. 특히 $R$이 무한 정역이면, 모든 $s \in R^n$에서 $f(s) = 0$인 다항식은 $f = 0$뿐이고, $f \in P$에 $s$에서의 값이 $f(s)$인 함수 $R^n \to R$를 대응시키는 함수는 단사이다.
4. (유한한 환) $n \ge 1$이고 $A$가 $R$의 유한 부분집합이라 하자. $h = \prod_{c \in A} (X_1 - c) \in P$라 하면 $h \ne 0$이고 $\deg_1 h = |A|$이며, $s_1 \in A$인 모든 $s \in R^n$에서 $h(s) = 0$이다. 특히 $R$이 유한집합이면 $A = R$로 둔 $h$는 모든 점에서 값이 $0$인 $0$이 아닌 다항식이다. $p$가 소수이면 $X_1^p - X_1 \in \mathbb{Z}_p[X_1, \dots, X_n]$도 모든 점에서 값이 $0$인 $0$이 아닌 다항식이다.
:::

:::english
Let $n$ be an integer with $n \ge 0$ and let $R$ be a commutative ring with unity (in the sense of the item on rings). Here $P = R[X_1, \dots, X_n]$ is the polynomial ring in several variables, $R^n$ and the value $f(r)$ are those of the item on substitution in several variables, and for $f \ne 0$ the degree $\deg_k f$ in $X_k$ is that of (6) of the item on separating one indeterminate. Finite sets, infinite sets and the number of elements $|A|$ are those of the corresponding items.

1. (A nonzero value in a box) Let $R$ be an integral domain, let $f \in P$ with $f \ne 0$, and let $A_1, \dots, A_n$ be finite subsets of $R$ with $\deg_k f < |A_k|$ for all $k$. Then there is $s \in R^n$ with $s_k \in A_k$ for all $k$ and $f(s) \ne 0$.
2. (Determined by the values on a box) Let $R$ be an integral domain, let $A_1, \dots, A_n$ be finite subsets of $R$, and let each of $f, g \in P$ be either $0$ or of degree in $X_k$ less than $|A_k|$ for all $k$. If $f(s) = g(s)$ for all $s \in R^n$ with $s_k \in A_k$ for all $k$, then $f = g$.
3. (Infinite domains) Let $R$ be an integral domain and let $E$ be an infinite subset of $R$. If $f, g \in P$ and $f(s) = g(s)$ for all $s \in R^n$ all of whose terms lie in $E$, then $f = g$. In particular, if $R$ is an infinite integral domain, the only polynomial $f$ with $f(s) = 0$ for all $s \in R^n$ is $f = 0$, and the function sending $f \in P$ to the function $R^n \to R$ whose value at $s$ is $f(s)$ is injective.
4. (Finite rings) Let $n \ge 1$ and let $A$ be a finite subset of $R$. If $h = \prod_{c \in A} (X_1 - c) \in P$, then $h \ne 0$, $\deg_1 h = |A|$, and $h(s) = 0$ for all $s \in R^n$ with $s_1 \in A$. In particular, if $R$ is a finite set, then $h$ with $A = R$ is a nonzero polynomial whose value is $0$ at every point. If $p$ is a prime number, then $X_1^p - X_1 \in \mathbb{Z}_p[X_1, \dots, X_n]$ is also a nonzero polynomial whose value is $0$ at every point.
:::

## 직관

한 변수에서는 $0$이 아닌 다항식의 근이 차수보다 많을 수 없었습니다. 여러 변수에서는 영점이 무한히 많을 수 있습니다. $X - Y$는 $(t, t)$ 꼴의 모든 점에서 $0$입니다. 그래서 영점의 개수만 세어서는 다항식이 $0$인지 알 수 없습니다. 대신 점을 격자 모양으로 놓습니다. 부정원 $X_k$마다 차수보다 하나라도 많은 값을 준비해 모든 조합을 넣어 보면, $0$이 아닌 다항식은 그 가운데 한 점에서는 $0$이 아닌 값을 냅니다.

이유는 부정원을 하나씩 정하는 것입니다. $f$를 $X_n$의 다항식으로 정리하면 계수 가운데 $0$이 아닌 것이 있습니다. 앞의 부정원에 그 계수가 $0$이 되지 않는 값을 먼저 넣습니다. 그러면 $X_n$만 남은 $0$이 아닌 한 변수 다항식이 되고, 준비한 값이 차수보다 많으므로 근이 아닌 것이 남습니다.

정역이라는 가정은 한 변수의 근의 개수 정리에서 쓰입니다. 무한하다는 가정은 (3)에서 얼마든지 많은 값을 준비하는 데 쓰입니다. 유한한 환에서는 모든 원소를 근으로 갖는 다항식을 만들 수 있어서 "다항식"과 "다항식이 정하는 함수"가 달라집니다.

## 증명

:::idea
부정원의 개수에 대한 귀납법으로 (1)을 보인다. $X_n$을 떼어 $0$이 아닌 계수 하나를 잡고, 귀납 가정으로 앞의 $n - 1$개의 값을 정한 다음, 남은 한 변수 다항식에 근의 개수 정리를 쓴다.
:::

:::hint
떼어 낸 계수의 $X_k$에 대한 차수는 $f$의 $X_k$에 대한 차수를 넘지 않습니다. 그래서 같은 $A_k$를 그대로 쓸 수 있습니다.
:::

:::proof
**쓰는 사실.** "떼기의 (k)"는 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (k), "대입의 (k)"는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (k)이다.

**1의 증명.** $n$에 대한 [[mathematical-induction|귀납법]](시작점 $0$)을 쓴다. $n = 0$이면 $f$는 $0$이 아닌 상수 다항식이고, 빈 열 $s$에서 $f(s) = \operatorname{coef}_{\mathbf{0}}(f) \ne 0$이다(대입의 (1)). $n \ge 1$이고 부정원이 $n - 1$개일 때 성립한다고 하자. $B = R[X_1, \dots, X_{n-1}]$이라 하고 떼기의 (3)의 $\operatorname{sep} f \in B[X]$를 보자. $\operatorname{sep} f \ne 0$이므로 $b = \operatorname{coef}_j(\operatorname{sep} f) \ne 0$인 $j$가 있다. 떼기의 (6)의 (iii)에 의해 $k \le n - 1$이면 $\deg_k b \le \deg_k f < |A_k|$이므로, 귀납 가정에 의해 모든 $k \le n - 1$에서 $a_k \in A_k$이고 $b(a) \ne 0$인 $a \in R^{n-1}$이 있다.

떼기의 (5)의 $q = f(a, \cdot) \in R[X]$를 보자. $\operatorname{coef}_j(q) = b(a) \ne 0$이므로 $q \ne 0$이다. $i > \deg(\operatorname{sep} f)$이면 $\operatorname{coef}_i(\operatorname{sep} f) = 0$이고 $\operatorname{coef}_i(q)$는 이것에 $a$를 대입한 값이므로 $0$이다. 따라서 [[degree-of-a-polynomial|다항식의 차수]]와 떼기의 (6)의 (ii)에 의해 $\deg q \le \deg(\operatorname{sep} f) = \deg_n f < |A_n|$이다. $A_n$의 모든 원소가 $q$의 근이라면 전단사 $\{1, \dots, |A_n|\} \to A_n$의 항이 모두 $q$의 서로 다른 근이므로 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 $|A_n| \le \deg q$가 되어 모순이다. 따라서 $q(t) \ne 0$인 $t \in A_n$이 있다. $s = (a_1, \dots, a_{n-1}, t)$로 두면 떼기의 (5)의 (ii)에 의해 $f(s) = q(t) \ne 0$이다.

**2의 증명.** $h = f - g$가 $0$이 아니라 하자. 받침은 $\operatorname{supp} f \cup \operatorname{supp} g$에 포함되므로([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (6)의 (i)) 모든 $\alpha \in \operatorname{supp} h$와 모든 $k$에서 $\alpha_k < |A_k|$이고, 따라서 $\deg_k h < |A_k|$이다. (1)에 의해 모든 $k$에서 $s_k \in A_k$이고 $h(s) \ne 0$인 $s$가 있다. 그런데 $h(s) = f(s) - g(s) = 0$이므로 모순이다.

**3의 증명.** 먼저 $0$ 이상인 모든 정수 $m$에 대하여 원소가 정확히 $m$개인 $E$의 유한 부분집합이 있음을 $m$에 대한 귀납법으로 보인다. $m = 0$이면 공집합이다. $A \subseteq E$가 원소를 $m$개 가지면, $E$가 유한집합이 아니므로 $A \ne E$이고 $e \in E - A$가 있다. $A \cup \{e\}$는 원소를 $m + 1$개 갖는다([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]).

$h = f - g \ne 0$이라 하고, $m$을 모든 $k$에서 $\deg_k h < m$인 자연수라 하자(예컨대 $1 + \deg_1 h + \cdots + \deg_n h$). 원소가 $m$개인 $A \subseteq E$를 잡고 $A_1 = \cdots = A_n = A$로 두면 (1)에 의해 모든 항이 $E$에 속하고 $h(s) \ne 0$인 $s$가 있다. 이것은 $h(s) = f(s) - g(s) = 0$과 어긋난다. 뒤의 문장은 $E = R$인 경우이다. 단사라는 것은 함수의 같음([[function|함수]])에서 나온다.

**4의 증명.** 부정원이 하나인 [[polynomial-ring|다항식환]] $R[X]$에서 $h_0 = \prod_{c \in A} (X - c)$는 차수가 $|A|$인 모닉 다항식이다([[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (10)). $R[X]$에서 $R[X_1]$로 가는 떼기의 (4)의 (i)의 동형사상과, $\tau(1) = 1$인 $\tau : \{1\} \to \{1, \dots, n\}$으로 만든 떼기의 (1)의 $\varepsilon_\tau : R[X_1] \to P$를 합성한 준동형을 $\eta$라 하자. $\eta$는 상수 $c$를 $c$로, $X$를 $X_1$로 보내므로 $\eta(h_0) = h$이다(같은 곱의 항목의 (5)의 (i)). $\eta$는 단사이므로 $h \ne 0$이다. $h$의 받침은 $\operatorname{coef}_j(h_0) \ne 0$인 $j$마다 $X^\alpha = X_1^j$인 $\alpha$ 하나씩으로 이루어지므로 $\deg_1 h = \deg h_0 = |A|$이다. $s_1 \in A$이면 대입 준동형에 의해 $h(s) = \prod_{c \in A} (s_1 - c)$이고, 이것은 $c = s_1$인 인수 $0$으로 나누어떨어지므로(같은 항목의 (9)) $0$이다.

$p$가 소수이면 $X_1^p$와 $X_1$은 서로 다른 단항식이므로 $X_1^p - X_1 \ne 0$이다. 정수 $a$에 대하여 $a^p \equiv a \pmod p$이므로([[fermats-little-theorem|페르마의 소정리]]의 (2)) $[a]^p - [a] = [0]$이고, $\mathbb{Z}_p$의 모든 원소는 $[a]$ 꼴이다([[integers-modulo-n|법 n의 정수]]).
:::

## 예시와 반례

:::example[값이 0 이 아닌 점을 유한 번에 찾기]
$f = X^2Y - XY \in \mathbb{R}[X, Y]$는 $\deg_1 f = 2$, $\deg_2 f = 1$입니다. $A_1 = \{0, 1, 2\}$, $A_2 = \{0, 1\}$이면 (1)의 조건이 성립합니다. $f = XY(X - 1)$이므로 여섯 점 가운데 $(2, 1)$에서만 값이 $0$이 아니고 $f(2, 1) = 2$입니다. $A_1$을 $\{0, 1\}$로 줄이면 원소의 개수가 $\deg_1 f$와 같아 (1)의 조건이 깨지고, 실제로 네 점에서 모두 $0$입니다.
:::

:::example[정수점에서의 값으로 정해지는 실계수 다항식]
$f, g \in \mathbb{R}[X_1, \dots, X_n]$의 값이 모든 항이 정수인 점에서 같으면 $f = g$입니다. (3)에서 $R = \mathbb{R}$, $E = \mathbb{Z}$로 둔 것입니다. 정수점은 무한히 많지만, 각 부정원에 대한 차수를 알고 있으면 (2)에 의해 그 가운데 유한 개의 점에서만 비교해도 충분합니다.
:::

:::counterexample[무한히 많은 점에서 0 인 영이 아닌 다항식]
$X - Y \in \mathbb{R}[X, Y]$는 모든 $t \in \mathbb{R}$에서 $(t, t)$를 영점으로 갖습니다. 무한집합 위의 값이 $0$이라는 것만으로는 다항식이 $0$이라고 할 수 없습니다. (3)의 가정은 $E$의 원소로 만든 모든 조합 $(s_1, s_2)$에서 $0$이라는 것입니다. $E = \{1, 2\}$만 보아도 $(1, 2)$에서 값이 $-1$입니다.
:::

:::counterexample[정역이 아닌 계수환의 상자]
$\mathbb{Z}_6$은 정역이 아닙니다([[integral-domain|영인자와 정역]]의 (3)의 (i)). $\mathbb{Z}_6[X_1]$에서 $f = [3]X_1$의 차수는 $1$이고 $A_1 = \{[0], [2], [4]\}$의 원소는 세 개이지만, $[3][2] = [6] = [0]$이고 $[3][4] = [12] = [0]$이므로 $f$는 $A_1$의 모든 원소에서 $0$입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_2[X, Y]$에서 $X^2Y + XY$는 영다항식인가? 정하는 함수는 무엇인가?]
받침이 $\{(2, 1), (1, 1)\}$이므로 영다항식이 아닙니다. $\mathbb{Z}_2$의 모든 원소 $a$에서 $a^2 = a$이므로 $(a, b)$에서의 값은 $a^2b + ab = ab + ab = [2]ab = [0]$입니다. 정하는 함수는 값이 늘 $[0]$인 함수입니다.
:::

:::check[부정원이 $n = 1$일 때 (1)은 어떤 정리가 되는가?]
$0$이 아닌 한 변수 다항식은 차수보다 원소가 많은 유한집합의 모든 원소를 근으로 가질 수 없다는 것입니다. 이것은 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)와 같은 내용이고, 증명의 귀납 단계도 이 정리를 씁니다.
:::
