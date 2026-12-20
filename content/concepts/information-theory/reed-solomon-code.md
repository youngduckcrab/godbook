---
title: 리드–솔로몬 부호
title_en: Reed–Solomon Code
aliases: [리드–솔로몬 부호, 리드-솔로몬 부호, RS code, Reed–Solomon code, Reed-Solomon code]
kind: definition
proof: full
field: information-theory
msc: ["94B05", "94B15"]
level: undergrad
summary: 원소가 q 개인 유한체 F 에서 길이 n = q − 1 인 BCH 부호를, 최소다항식을 잡을 큰 체 없이 F 자신에서(E = F) 만든 것을 리드–솔로몬 부호라 한다. 생성 다항식은 일차식 δ − 1 개의 곱이어서 차원은 n − δ + 1 이고 최소 거리는 정확히 설계 거리 δ 이므로 MDS 부호이다. b = 1 이면 부호어는 정확히 차수가 k − 1 이하인 다항식을 F 의 0 이 아닌 원소 전부에서 매긴 값의 열이다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, field, ring-homomorphism, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, order-of-a-finite-field, finite-multiplicative-subgroup-is-cyclic, element-of-order-n-in-extension-of-finite-field, least-common-multiple-of-polynomials, block-code-and-minimum-distance, linear-code, minimum-distance-of-linear-code, singleton-bound, mds-code, cyclic-shift-and-cyclic-code, generator-polynomial-of-cyclic-code, dimension-of-cyclic-code, roots-of-cyclic-code, bch-code, designed-distance-of-bch-code]
sources:
  - ref: sudan-algebra-algorithmic-coding-theory
    loc: "3절 The Reed-Solomon Codes, Definition 3.1 과 그 앞 문단, p.5; Theorem 3.2 와 그 증명, pp.5–6"
    checked: original
    note: "출처의 Definition 3.1 은 k ≤ n ≤ q 와 원소가 n 개인 부분집합 S ⊆ F_q 를 잡고, 메시지 (m₀, …, m_{k−1}) ∈ F_q^k 를 다항식 P_m = Σ m_i X^i 의 S 위의 값으로 보내는 함수의 상을 Reed-Solomon code 라 한다. 이 항목은 리드–솔로몬 부호를 BCH 부호의 특별한 경우(E = F, n = q − 1)로 정의하고, (4)에서 b = 1 이면 이것이 출처의 정의에서 S = F − {0}(곧 S = {ω⁰, …, ω^{n−1}})인 경우와 같은 집합임을 보인다. 출처는 S 의 원소를 늘어놓는 차례를 정하지 않고 단어를 S 위의 함수로 보며, 이 항목은 ω 의 거듭제곱의 차례로 늘어놓는다. 출처의 Theorem 3.2 는 최소 거리를 상대 거리 δ(C^RS) = 1 − k/n + 1/n 으로 진술하고(출처의 δ 는 상대 거리이고 이 항목의 δ 는 설계 거리이다), 증명은 영이 아닌 d차 다항식의 근이 d 개 이하라는 것 하나로 한다. 이 항목의 (3)은 같은 수 d_min = n − k + 1 을 BCH 부호의 최소 거리와 싱글턴 한계로 얻고, (4)의 단사성의 증명이 출처의 증명과 같은 논법이다. 출처는 Theorem 3.2 뒤에서 리드–솔로몬 부호가 상대 거리의 한계 δ ≤ 1 − k/n + 1/n 에 정확히 닿는다고 적는다(p.6). 이것이 (3)의 MDS 부호라는 말이다."
  - ref: judson-abstract-algebra
    loc: "22장 Finite Fields, 22.2절 Polynomial Codes 의 BCH Codes 소절, 정의 문단, p.287"
    checked: original
    note: "출처의 BCH 부호의 정의는 ℤ₂ 위에서만 하고, 이 사이트의 BCH 부호 항목이 그것을 아무 유한체로 넓혔다. 이 항목은 그 넓힌 정의에서 E = F 인 경우이다. 출처에서 Reed, Solomon, MDS, Singleton 으로 찾으면 8장 Algebraic Coding Theory 8.1절 끝의 Historical Note(p.98)에 나오는 Reed-Muller (32, 6)-block codes 와, 다른 장의 참고문헌에 나오는 저자 이름 Solomon 만 나온다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체, 위수가 $n$인 원소, BCH 부호와 설계 거리는 [[order-of-a-finite-field|유한체]], [[element-of-order-n-in-extension-of-finite-field|유한체의 확대에서 위수가 n인 원소]], [[bch-code|BCH 부호]]의 것이고, $F$ 위의 최소다항식 $m_\beta$는 [[roots-of-cyclic-code|근으로 정한 순환 부호]]의 것이다. 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것이며, MDS 부호는 [[mds-code|MDS 부호]]의 것이다. 다항식의 대입한 값 $P(\gamma)$는 [[evaluation-homomorphism|대입 준동형]]의 것이고, 유한집합 위의 곱 $\prod_{\gamma \in W}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이며, $\langle \omega \rangle$는 [[finite-multiplicative-subgroup-is-cyclic|유한체의 곱셈군은 순환군]]에서처럼 순환 부분군이다.

**리드–솔로몬 부호.** $F$가 유한체이고 $q = |F| \ge 3$이며 $n = q - 1$이라 하자. $\omega$가 $F$의 위수가 $n$인 원소이고, $b$가 $0$ 이상인 정수, $\delta$가 $2 \le \delta \le n$인 정수라 하자. BCH 부호의 정의에서 $E = F$, $\iota$를 항등함수로 두고 $\omega$, $b$, $\delta$로 정한 $F$ 위의 길이 $n$인 BCH 부호를 $\omega$, $b$, $\delta$로 정한 $F$ 위의 **리드–솔로몬 부호**(Reed–Solomon code)라 한다. 아래에서 $C$는 이 리드–솔로몬 부호이고, $g$는 그 생성 다항식, $k$는 그 차원이다. $q = 2$이면 $n = 1$이어서 $2 \le \delta \le n$인 $\delta$가 없으므로 $q \ge 3$으로 둔다.

다음이 성립한다.

1. (위수가 $n$인 원소) $F$에는 위수가 $n$인 원소가 있다. $\omega \in F$에 대하여, $\omega$가 위수가 $n$인 원소인 것은 정확히 $F^{\times} = \langle \omega \rangle$일 때이다.
2. (생성 다항식은 일차식의 곱이다) $\omega^b, \omega^{b+1}, \dots, \omega^{b+\delta-2}$는 서로 다르다. $W = \{\omega^i : b \le i \le b + \delta - 2\}$로 두면($\omega$, $b$, $\delta$에 따라 정해지는, 이 항목 안의 이름이다) $W$는 원소가 정확히 $\delta - 1$개인 유한집합이고
   $$
   \begin{aligned}
   g &= \prod_{\gamma \in W} (X - \gamma) \\
   &= (X - \omega^b)(X - \omega^{b+1}) \\
   &\qquad \cdots (X - \omega^{b+\delta-2})
   \end{aligned}
   $$
   이다. 따라서 $\deg g = \delta - 1$이고 $k = n - \delta + 1 \ge 1$이다.
3. (최소 거리, MDS) $C \ne \{0\}$이고 $d_{\min}(C) = \delta = n - k + 1$이다. 따라서 $C$는 MDS 부호이고, 무게가 정확히 $\delta$인 부호어가 있다.
4. (값을 매기는 꼴) $b = 1$이라 하자. $P \in F[X]$에 대하여 $F^n$의 원소
   $$
   \begin{aligned}
   \operatorname{ev}(P) &= \bigl(P(\omega^0), P(\omega^1), \\
   &\qquad \dots, P(\omega^{n-1})\bigr)
   \end{aligned}
   $$
   를 두고, $L_k = \{P \in F[X] : P = 0 \text{ 또는 } \deg P \le k - 1\}$이라 하자(둘 다 이 항목 안의 이름이다). 그러면
   $$
   C = \{\operatorname{ev}(P) : P \in L_k\}
   $$
   이고, $L_k$에서 $C$로 $P$에 $\operatorname{ev}(P)$를 대응시키는 함수는 전단사이다.
:::

:::english
Let $F$ be a finite field with $q = |F| \ge 3$ elements and $n = q - 1$. Let $\omega$ be an element of $F$ of order $n$, $b \ge 0$ an integer and $\delta$ an integer with $2 \le \delta \le n$. The BCH code of length $n$ over $F$ determined by $\omega$, $b$, $\delta$ with $E = F$ and $\iota$ the identity is called the **Reed–Solomon code** over $F$ determined by $\omega$, $b$, $\delta$. Let $C$ be this code, $g$ its generator polynomial and $k$ its dimension.

1. $F$ has elements of order $n$, and $\omega \in F$ has order $n$ if and only if $F^{\times} = \langle \omega \rangle$.
2. $\omega^b, \dots, \omega^{b+\delta-2}$ are distinct; with $W = \{\omega^i : b \le i \le b + \delta - 2\}$, which has exactly $\delta - 1$ elements, $g = \prod_{\gamma \in W}(X - \gamma) = (X - \omega^b)\cdots(X - \omega^{b+\delta-2})$. Hence $\deg g = \delta - 1$ and $k = n - \delta + 1 \ge 1$.
3. $C \ne \{0\}$ and $d_{\min}(C) = \delta = n - k + 1$, so $C$ is an MDS code and has a codeword of weight exactly $\delta$.
4. Let $b = 1$. For $P \in F[X]$ put $\operatorname{ev}(P) = (P(\omega^0), \dots, P(\omega^{n-1})) \in F^n$, and let $L_k$ be the set of polynomials that are $0$ or of degree at most $k - 1$. Then $C = \{\operatorname{ev}(P) : P \in L_k\}$, and $P \mapsto \operatorname{ev}(P)$ is a bijection from $L_k$ onto $C$.
:::

## 직관

BCH 부호를 만들 때 큰 체 $E$가 필요했던 것은 위수가 $n$인 원소를 얻기 위해서였습니다. 길이를 $n = q - 1$로 잡으면 그런 원소가 이미 $F$ 안에 있습니다. $F$의 $0$이 아닌 원소 전체가 순환군을 이루기 때문입니다((1)). 그러면 $\omega^i$의 최소다항식은 일차식 $X - \omega^i$이고, 근 $\delta - 1$개마다 차수가 정확히 하나씩 들어서 생성 다항식의 차수가 $\delta - 1$이 됩니다((2)). [[designed-distance-of-bch-code|BCH 부호의 최소 거리와 차원]]의 (3)의 한계 $\deg g \le (\delta - 1)[E : \iota(F)]$에서 $[E : \iota(F)] = 1$인 경우입니다.

그래서 리드–솔로몬 부호에서는 두 한계가 맞닿습니다. BCH 한계는 최소 거리가 $\delta$ 이상이라 하고, 차원이 $n - \delta + 1$이므로 [[singleton-bound|싱글턴 한계]]는 최소 거리가 $n - k + 1 = \delta$ 이하라 합니다. 최소 거리는 정확히 $\delta$이고, 주어진 길이와 차원에서 더 큰 최소 거리는 있을 수 없습니다((3)).

다른 쪽에서 보면 리드–솔로몬 부호는 "차수가 $k - 1$ 이하인 다항식을 $n$개의 점에서 매긴 값"입니다((4)). 두 다항식이 다르면 그 차는 근이 $k - 1$개 이하이므로, 값의 열은 적어도 $n - k + 1$개의 자리에서 다릅니다. 이것이 같은 최소 거리를 다항식의 근의 개수로 보는 방법입니다. 다만 이 꼴은 $b = 1$일 때의 것이고, $b$가 다르면 부호어의 집합이 달라집니다(아래 반례).

## 증명

:::idea
(1)은 유한체의 곱셈군이 원소가 $n$개인 순환군이라는 것, (2)는 $E = F$이면 최소다항식이 일차식이라는 것이다. (3)은 BCH 부호의 최소 거리 아래 한계와 싱글턴 한계를 맞댄 것이다. (4)는 $X^j$의 값의 열이 부호어 판정을 만족한다는 것을 유한 등비합으로 보이고, 단사성은 근의 개수로, 상이 $C$ 전체라는 것은 두 쪽의 원소 수가 $q^k$로 같다는 것으로 보인다.
:::

:::proof
$E = F$이고 $\iota$가 항등함수이므로, [[evaluation-homomorphism|대입 준동형]]의 (4)에 의해 모든 $c \in F[X]$에서 $c^{\iota} = c$이고 $\iota(F) = F$이다. [[roots-of-cyclic-code|근으로 정한 순환 부호]]를 "근 항목", [[bch-code|BCH 부호]]를 "BCH 항목"으로 줄여 부른다.

**(1).** [[finite-multiplicative-subgroup-is-cyclic|유한체의 곱셈군은 순환군]]의 (4)에 의해 $F^{\times} = \langle a \rangle$인 $a$가 있고 $\operatorname{ord}(a) = q - 1 = n$이므로 $a$는 위수가 $n$인 원소이다. 같은 (4)에 의해 $F^{\times} = \langle \omega \rangle$이면 $\omega$는 위수가 $n$인 원소이다. 거꾸로 $\omega$가 위수가 $n$인 원소이면 [[element-of-order-n-in-extension-of-finite-field|유한체의 확대에서 위수가 n인 원소]]의 (2)의 (ii)에 의해 $\langle \omega \rangle$는 원소가 정확히 $n$개인 $F^{\times}$의 부분군이다. $F^{\times} = F - \{0\}$은 원소가 $q - 1 = n$개이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\langle \omega \rangle = F^{\times}$이다.

**(2).** $b \le i < j \le b + \delta - 2$이면 $0 < j - i \le \delta - 2 \le n - 2 < n$이므로 $j - i$는 $n$의 배수가 아니고, 유한체의 확대에서 위수가 n인 원소의 (2)의 (i)에 의해 $\omega^i \ne \omega^j$이다. 따라서 $i$에 $\omega^i$를 대응시키는 함수는 원소가 $\delta - 1$개인 집합 $A = \{i \in \mathbb{Z} : b \le i \le b + \delta - 2\}$에서 $W$로 가는 전단사이고, [[finite-set|유한집합]]의 (F4)에 의해 $W$는 원소가 정확히 $\delta - 1$개이다.

근 항목의 (1)의 (v)를 $a = \omega^i$에 쓰면 $m_{\omega^i} = X - \omega^i$이다. 따라서 BCH 부호의 정의의 집합 $\{m_{\omega^i} : b \le i \le b + \delta - 2\}$는 $T = \{X - \gamma : \gamma \in W\}$이고, $T$의 원소는 모두 모닉 기약 다항식이다(근 항목의 (1)의 (ii)). [[least-common-multiple-of-polynomials|다항식의 최소공배수]]의 (5)에 의해 $g = \prod_{f \in T} f$이다. $\gamma$에 $X - \gamma$를 대응시키는 함수 $W \to T$는 전사이고, $X - \gamma = X - \gamma'$이면 상수항을 비교해 $\gamma = \gamma'$이므로 전단사이다. [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (3)에 의해 $\prod_{f \in T} f = \prod_{\gamma \in W} (X - \gamma)$이고, 같은 항목의 (2)의 (i)를 위의 전단사 $A \to W$로 쓰면 이것은 둘째 줄의 열의 곱과 같다. 같은 항목의 (10)의 (i)에 의해 이 곱은 모닉이고 차수가 $|W| = \delta - 1$이다. BCH 항목의 (2)의 (i)에 의해 $k = n - \deg g = n - \delta + 1$이고, $\delta \le n$이므로 $k \ge 1$이다.

**(3).** $k \ge 1$이므로 [[linear-code|선형 부호]]의 (1)의 (iv)에 의해 $C \ne \{0\}$이다. [[designed-distance-of-bch-code|BCH 부호의 최소 거리와 차원]]의 (1)에 의해 $d_{\min}(C) \ge \delta$이고, [[singleton-bound|싱글턴 한계]]의 (2)에 의해 $d_{\min}(C) \le n - k + 1 = \delta$이다. 따라서 $d_{\min}(C) = \delta = n - k + 1$이고, [[mds-code|MDS 부호]]의 정의에 의해 $C$는 MDS 부호이다. [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (1)에 의해 $c \ne 0$이고 $\operatorname{wt}(c) = d_{\min}(C) = \delta$인 $c \in C$가 있다.

**(4).** $b = 1$이므로 $k = n - \delta + 1$이고, BCH 항목의 (2)의 (ii)에 의해 $x \in F^n$이 $C$에 속하는 것은 정확히 $1 \le i \le \delta - 1$인 모든 $i$에서
$$
\varphi_i(x) = \sum_{m=1}^{n} x_m\, (\omega^i)^{m-1} = 0
$$
일 때이다. $\varphi_i : F^n \to F$는 덧셈을 지키고 $\varphi_i(a x) = a\,\varphi_i(x)$($a \in F$)이다. [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $\operatorname{ev}(P + P') = \operatorname{ev}(P) + \operatorname{ev}(P')$이고, 상수 $a$에 대하여 $\operatorname{ev}(aP) = a\operatorname{ev}(P)$이다.

*$X^j$의 값의 열은 부호어이다.* $0 \le j \le k - 1$이고 $1 \le i \le \delta - 1$이라 하자. 대입 준동형의 (1)에 의해 $\operatorname{ev}(X^j)$의 $m$번째 성분은 $(\omega^{m-1})^j$이고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (ii), (iii)과 곱의 교환법칙에 의해 $(\omega^{m-1})^j (\omega^i)^{m-1} = (\omega^s)^{m-1}$이다($s = i + j$). 따라서 $\varphi_i(\operatorname{ev}(X^j)) = \sum_{m=0}^{n-1} (\omega^s)^m$이다. $1 \le s \le (\delta - 1) + (k - 1) = n - 1$이므로 유한체의 확대에서 위수가 n인 원소의 (2)의 (i)에 의해 $\omega^s \ne \omega^0 = 1$이다. 가환환의 유한 곱과 거듭제곱의 (11)의 (i)와 (6)의 (iii)에 의해
$$
\begin{aligned}
(\omega^s - 1) \sum_{m=0}^{n-1} (\omega^s)^m &= (\omega^s)^n - 1 \\
&= (\omega^n)^s - 1 = 0
\end{aligned}
$$
이고 $\omega^s - 1 \ne 0$이므로 $\varphi_i(\operatorname{ev}(X^j)) = 0$이다. 곧 $\operatorname{ev}(X^j) \in C$이다.

*$\operatorname{ev}(L_k) \subseteq C$.* $P \in L_k$이면 [[degree-of-a-polynomial|다항식의 차수]]의 (1)과 [[polynomial-ring|다항식환]]의 (5)의 (ii)에 의해 $P = \sum_{j=0}^{k-1} a_j X^j$($a_j = \operatorname{coef}_j(P)$)이고, 위의 덧셈과 상수배의 성질에 의해 $\operatorname{ev}(P) = \sum_{j=0}^{k-1} a_j \operatorname{ev}(X^j)$이다. 선형 부호의 (1)의 (i)에 의해 이것은 $C$에 속한다.

*단사.* $P, P' \in L_k$이고 $\operatorname{ev}(P) = \operatorname{ev}(P')$이면 $Q = P - P'$은 $0$이거나 차수가 $k - 1$ 이하이고([[degree-of-a-polynomial|다항식의 차수]]의 (3)), $\omega^0, \dots, \omega^{n-1}$이 모두 $Q$의 근이다. 이 $n$개는 서로 다르고 $k - 1 < n$이므로 [[factor-theorem-for-polynomials|인수 정리]]의 (4)에 의해 $Q \ne 0$일 수 없다. 따라서 $P = P'$이다.

*전사.* $F$의 원소의 길이 $k$인 열 $a$에 $\Psi(a) = \operatorname{ev}\bigl(\sum_{j=0}^{k-1} a(j + 1) X^j\bigr)$를 대응시키자. 다항식 $\sum_{j=0}^{k-1} a(j+1) X^j$는 다항식환의 (5)의 (i)에 의해 그 계수가 $a$를 정하고 다항식의 차수의 (1)에 의해 $L_k$에 속하므로, 단사에 의해 $\Psi$는 단사이다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 이런 열은 $q^k$개이므로, 유한집합의 (F4)에 의해 $\Psi$의 상은 원소가 $q^k$개이다. 그 상은 $\operatorname{ev}(L_k) \subseteq C$에 들고, 선형 부호의 (1)의 (iii)에 의해 $|C| = q^k$이므로 유한집합의 부분집합의 (2)에 의해 $\Psi$의 상은 $C$이다. 따라서 $C \subseteq \operatorname{ev}(L_k)$이고, 앞의 포함과 함께 $C = \operatorname{ev}(L_k)$이며 $P$에 $\operatorname{ev}(P)$를 대응시키는 함수 $L_k \to C$는 전단사이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[a]$를 $a$로 줄여 씁니다.

:::example[원소가 일곱인 체 위의 리드–솔로몬 부호]
$F = \mathbb{Z}_7$, $n = 6$, $\omega = 3$이라 합시다. $3$의 거듭제곱 $3^0, \dots, 3^5$는 $1, 3, 2, 6, 4, 5$로 $0$이 아닌 원소를 모두 지나므로 $\mathbb{Z}_7^{\times} = \langle 3 \rangle$이고, (1)에 의해 $3$은 위수가 $6$인 원소입니다. $b = 1$, $\delta = 3$으로 잡으면 (2)에 의해
$$
\begin{aligned}
g &= (X - 3)(X - 2) \\
&= X^2 - 5X + 6 = X^2 + 2X + 6
\end{aligned}
$$
이고 차원은 $k = 6 - 3 + 1 = 4$, (3)에 의해 최소 거리는 $3$입니다. 이 리드–솔로몬 부호는 원소가 $7^4 = 2401$개이고 오류를 하나까지 정정합니다.

(4)에 의해 부호어는 차수가 $3$ 이하인 다항식의 값의 열입니다. 예를 들어 상수 $1$의 값의 열 $(1, 1, 1, 1, 1, 1)$과, $X$의 값의 열 $(1, 3, 2, 6, 4, 5)$가 부호어입니다. 뒤의 것을 판정으로 확인하면 $i = 1$에서 $\sum_m x_m 3^{m-1} = 1 + 9 + 18 + 162 + 324 + 1215$이고, 각 항을 $7$로 줄이면 $1 + 2 + 4 + 1 + 2 + 4 = 14 = 0$입니다. $i = 2$에서는 $(\omega^2)^{m-1} = 2^{m-1}$이어서 같은 방식으로 $1 + 6 + 1 + 6 + 1 + 6 = 21 = 0$입니다.
:::

:::counterexample[b = 0이면 값을 매기는 꼴이 아닌 리드–솔로몬 부호]
같은 $\mathbb{Z}_7$, $\omega = 3$, $\delta = 3$에서 $b = 0$으로 잡으면 (2)에 의해
$$
\begin{aligned}
g &= (X - 1)(X - 3) \\
&= X^2 - 4X + 3 = X^2 + 3X + 3
\end{aligned}
$$
이고 차원은 역시 $4$, 최소 거리는 $3$입니다. 그러나 이 리드–솔로몬 부호에는 $(1, 1, 1, 1, 1, 1)$이 들어 있지 않습니다. [[bch-code|BCH 부호]]의 (2)의 (ii)의 판정에서 $i = 0$이면 $\sum_m x_m (\omega^0)^{m-1} = 1 + 1 + 1 + 1 + 1 + 1 = 6 \ne 0$이기 때문입니다. 상수 $1$은 차수가 $3$ 이하인 다항식이므로, 이 리드–솔로몬 부호는 $\{\operatorname{ev}(P) : P \in L_4\}$와 다릅니다. (4)는 $b = 1$을 요구합니다.
:::

## 확인 질문

:::check[원소가 셋인 체 위의 리드–솔로몬 부호는 무엇인가?]
$F = \mathbb{Z}_3$이면 $n = 2$이고 $\delta = 2$뿐이다. $2^2 = 4 = 1$이고 $2 \ne 1$이므로 $\omega = 2$는 위수가 $2$인 원소이다. $b = 1$이면 $g = X - 2 = X + 1$이고 차원은 $1$, 최소 거리는 $2$이다. (4)에 의해 부호어는 상수 $a$의 값의 열 $(a, a)$이므로 $C = \{00, 11, 22\}$이다.
:::

:::check[$b = 1$이고 $\delta = n$이면 리드–솔로몬 부호는 무엇인가?]
$k = n - n + 1 = 1$이므로 (4)에 의해 부호어는 상수 $a$의 값의 열 $(a, a, \dots, a)$이다. 곧 길이 $n$인 반복 부호이고, 최소 거리는 $n$이다.
:::
