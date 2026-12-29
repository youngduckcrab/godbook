---
title: 분배 순서격자
title_en: Distributive Lattices
aliases: [분배 순서격자, 분배격자, 순서격자의 분배법칙, distributive lattice]
kind: definition
field: combinatorics
msc: ["06D05"]
level: undergrad
summary: 하한을 잡는 연산이 상한을 잡는 연산 위로 분배되는 순서격자를 분배 순서격자라 한다. 두 연산의 역할을 바꾼 분배법칙과 같은 조건이고, 같은 원소와의 상한과 하한이 모두 같으면 두 원소가 같다. 합집합과 교집합으로 닫힌 집합족, 전순서집합, 자연수의 나눔은 분배이고, 원소 다섯 개인 M₃과 N₅는 분배가 아니다.
requires: [set, subset, set-operations, family-of-sets, injective-surjective-bijective, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, divisibility, greatest-common-divisor, least-common-multiple, prime-factorization-exists, prime-power-divisors, sum-of-two-squares-theorem, exponent-of-a-prime-is-additive, divisor-pairs, partial-order, order-preserving-map, stable-matching-lattice, order-lattice, order-lattice-examples]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.2 Lattices, (16), Example 4.2.2, p. 64; 4.1 Basic definitions and examples, 그림 4.1, p. 63"
    checked: original
    note: "(16)의 두 등식이 모든 x, y, z 에서 성립하는 lattice 를 distributive 라 하고, 둘 가운데 하나만 확인하면 된다고 적는다. 이 항목은 한 등식으로 정의하고 둘째가 같은 조건임을 (1)의 (ii)로 증명한다. Example 4.2.2 는 사슬, 부분집합 전체, 약수의 lattice 가 분배라는 것이 (최솟값, 최댓값), (최대공약수, 최소공배수), (교집합, 합집합)이 분배법칙을 만족하는 데서 나온다고 적고, 원소가 셋인 집합의 분할의 lattice 는 분배가 아니라고 든다. (3)의 (i)–(iii)과 같은 예이다. 그 분할의 lattice 는 원소가 다섯이고 M_3 과 같은 모양이다(그림 4.1)."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
순서격자, $x \vee y$, $x \wedge y$는 [[order-lattice|순서격자]]의 것이고, 전순서집합은 [[partial-order|부분순서와 전순서]], $X$의 집합족은 [[family-of-sets|집합족의 합집합과 교집합]]의 것이다. $\operatorname{Div}(n)$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 것이고, "$n$에서 $p$의 지수"는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이다. $M_3$과 $N_5$는 [[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 것이다.

**분배 순서격자.** 순서격자 $L$이 **분배 순서격자**(distributive lattice)인 것은 정확히 모든 $x, y, z \in L$에 대하여
$$
\begin{aligned}
&x \wedge (y \vee z) \\
&\quad = (x \wedge y) \vee (x \wedge z)
\end{aligned}
$$
일 때이다. 이때 $L$이 **분배이다**라고도 한다.

다음이 성립한다. 아래에서 $L$은 순서격자이고, (3)의 (iii)을 빼면 $x, y, z, a \in L$이다.

1. (분배법칙의 두 꼴)
   - (i) $L$이 분배가 아니어도 $(x \wedge y) \vee (x \wedge z) \preceq x \wedge (y \vee z)$이다.
   - (ii) $L$이 분배인 것은 정확히 모든 $x, y, z \in L$에 대하여 $x \vee (y \wedge z) = (x \vee y) \wedge (x \vee z)$일 때이다. 따라서 $L$이 분배인 것은 정확히 거꾸로 된 순서 $(L, \succeq)$가 분배일 때이다.
   - (iii) $L$이 분배이고 $k \ge 1$이며 $y_1, \dots, y_k \in L$이면 $x \wedge (y_1 \vee \cdots \vee y_k) = (x \wedge y_1) \vee \cdots \vee (x \wedge y_k)$이다.
2. (소거) $L$이 분배이고 $x \wedge a = y \wedge a$이고 $x \vee a = y \vee a$이면 $x = y$이다.
3. (분배인 예)
   - (i) $X$가 집합이고 $\mathcal{R}$이 $X$의 공집합이 아닌 집합족으로서, $A, B \in \mathcal{R}$이면 $A \cup B \in \mathcal{R}$이고 $A \cap B \in \mathcal{R}$이라 하자. 그러면 $(\mathcal{R}, \subseteq)$는 분배 순서격자이고 $A \vee B = A \cup B$, $A \wedge B = A \cap B$이다. 특히 $(\mathscr{P}(X), \subseteq)$는 분배이다.
   - (ii) 공집합이 아닌 전순서집합은 분배 순서격자이다.
   - (iii) $(\mathbb{N}, \mid)$와, 자연수 $n$에 대한 $(\operatorname{Div}(n), \mid)$는 분배 순서격자이다. 소수 $p$와 자연수 $a$, $b$에 대하여 $a$, $b$에서 $p$의 지수를 $r$, $s$라 하면, $\gcd(a, b)$에서 $p$의 지수는 $r$과 $s$ 가운데 크지 않은 쪽이고 $\operatorname{lcm}(a, b)$에서 $p$의 지수는 작지 않은 쪽이다.
   - (iv) [[stable-matching-lattice|안정 매칭의 격자]]의 $(\mathcal{S}, \preceq)$는 분배 순서격자이다.
4. (분배가 아닌 예) $M_3$과 $N_5$는 분배가 아니다.
5. (옮기기)
   - (i) $L$이 분배이고 $L'$이 $L$과 순서동형인 부분순서집합이면 $L'$은 분배 순서격자이다.
   - (ii) $L$이 분배이고 $K$가 $L$의 공집합이 아닌 부분집합으로서 $\vee$와 $\wedge$로 닫혀 있으면 $(K, \preceq)$는 분배 순서격자이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Lattices, $x \vee y$ and $x \wedge y$ are as in the entry on lattices, totally ordered sets as in the entry on partial orders, and families of subsets of $X$ as in the entry on families of sets. $\operatorname{Div}(n)$ is as in the entry on divisor pairs, and "the exponent of $p$ in $n$" is that of the first paragraph of the entry on sums of two squares. $M_3$ and $N_5$ are as in the entry on examples and non-examples of lattices.

**Distributive lattice.** A lattice $L$ is a **distributive lattice** exactly when, for all $x, y, z \in L$,
$$
\begin{aligned}
&x \wedge (y \vee z) \\
&\quad = (x \wedge y) \vee (x \wedge z).
\end{aligned}
$$
We then also say that $L$ **is distributive**.

The following hold. Below, $L$ is a lattice and, except in (iii) of (3), $x, y, z, a \in L$.

1. (Two forms of the distributive law)
   - (i) Even if $L$ is not distributive, $(x \wedge y) \vee (x \wedge z) \preceq x \wedge (y \vee z)$.
   - (ii) $L$ is distributive exactly when $x \vee (y \wedge z) = (x \vee y) \wedge (x \vee z)$ for all $x, y, z \in L$. Hence $L$ is distributive exactly when the reversed order $(L, \succeq)$ is distributive.
   - (iii) If $L$ is distributive, $k \ge 1$ and $y_1, \dots, y_k \in L$, then $x \wedge (y_1 \vee \cdots \vee y_k) = (x \wedge y_1) \vee \cdots \vee (x \wedge y_k)$.
2. (Cancellation) If $L$ is distributive, $x \wedge a = y \wedge a$ and $x \vee a = y \vee a$, then $x = y$.
3. (Distributive examples)
   - (i) Let $X$ be a set and $\mathcal{R}$ a nonempty family of subsets of $X$ such that $A \cup B \in \mathcal{R}$ and $A \cap B \in \mathcal{R}$ whenever $A, B \in \mathcal{R}$. Then $(\mathcal{R}, \subseteq)$ is a distributive lattice with $A \vee B = A \cup B$ and $A \wedge B = A \cap B$. In particular $(\mathscr{P}(X), \subseteq)$ is distributive.
   - (ii) A nonempty totally ordered set is a distributive lattice.
   - (iii) $(\mathbb{N}, \mid)$ and, for a natural number $n$, $(\operatorname{Div}(n), \mid)$ are distributive lattices. For a prime $p$ and natural numbers $a$, $b$, let $r$, $s$ be the exponents of $p$ in $a$, $b$; then the exponent of $p$ in $\gcd(a, b)$ is whichever of $r$ and $s$ is not larger, and the exponent of $p$ in $\operatorname{lcm}(a, b)$ is whichever is not smaller.
   - (iv) $(\mathcal{S}, \preceq)$ of the entry on the lattice of stable matchings is a distributive lattice.
4. (Examples that are not distributive) $M_3$ and $N_5$ are not distributive.
5. (Transport)
   - (i) If $L$ is distributive and $L'$ is a partially ordered set order-isomorphic to $L$, then $L'$ is a distributive lattice.
   - (ii) If $L$ is distributive and $K$ is a nonempty subset of $L$ closed under $\vee$ and $\wedge$, then $(K, \preceq)$ is a distributive lattice.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7) and (L1)–(L3) of the entry on the well-ordering principle, and the fact accepted in the entry on even and odd numbers that sums and differences of integers are integers.
:::

## 직관

수의 계산에서 $x(y + z) = xy + xz$가 되는 것처럼, 집합의 계산에서는 $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$가 됩니다. 분배 순서격자는 이 법칙이 성립하는 순서격자입니다. 수의 계산과 다른 점은 두 연산이 대등하다는 것입니다. 수에서는 $x + yz$가 $(x + y)(x + z)$와 다를 수 있지만($x = y = z = 1$이면 $2$와 $4$), 순서격자에서는 한쪽 분배법칙이 성립하면 다른 쪽도 저절로 성립합니다((1)의 (ii)).

모든 순서격자에서 한쪽 부등식은 공짜입니다((1)의 (i)). 분배법칙이 깨지는 것은 $x \wedge (y \vee z)$가 너무 클 때입니다. $M_3$에서 $b$와 $c$를 합치면 전체가 되어 $a$를 품어 버리지만, $a$는 $b$와도 $c$와도 겹치는 것이 없습니다. 합치는 과정에서 $b$와 $c$ 어디에도 없던 것이 생긴 셈입니다. 집합의 합집합에서는 이런 일이 없습니다. $B \cup C$의 원소는 $B$나 $C$에 이미 있던 것입니다.

(2)는 "$a$와의 공통 부분과 $a$와 합친 것을 알면 $x$를 안다"는 말입니다. 집합이면 $x$에서 $a$ 안에 있는 부분과 $a$ 밖에 있는 부분을 모두 아는 셈입니다. $N_5$에서는 $a$와 $b$가 $c$에 대하여 같은 답을 주지만 서로 다릅니다.

## 증명

:::idea
둘째 분배법칙은 $(x \vee y) \wedge (x \vee z)$를 첫째 분배법칙으로 펼치고 흡수법칙으로 줄이면 나온다. 나누어떨어짐은 소수마다 지수를 보아 전순서집합의 경우로 돌린다. 그러려면 지수가 모두 작거나 같으면 나눈다는 것이 필요하다.
:::

:::hint
(3)의 (iii)에서 $d \nmid m$이라 하고 $d = \gcd(d, m) \cdot k$로 쓴다. $k$를 나누는 소수의 지수를 견주어 본다.
:::

:::proof
이 증명에서 계산 법칙의 번호는 [[order-lattice|순서격자]]의 것이다.

**(1)의 증명.** (i): $x \wedge y$와 $x \wedge z$는 둘 다 $x$ 이하이고, 각각 $y$, $z$ 이하이므로 $y \vee z$ 이하이다. (2)의 (i)에 의해 둘 다 $x \wedge (y \vee z)$ 이하이고, 다시 (2)의 (i)에 의해 둘의 상한도 그러하다.

(ii): $L$이 분배라 하자. $u = x \vee y$로 두고 정의의 등식과 (1)의 교환·결합·흡수 법칙을 쓰면
$$
\begin{aligned}
&(x \vee y) \wedge (x \vee z) \\
&\quad = u \wedge (x \vee z) \\
&\quad = (u \wedge x) \vee (u \wedge z) \\
&\quad = x \vee (z \wedge (x \vee y)) \\
&\quad = x \vee (z \wedge x) \vee (z \wedge y) \\
&\quad = x \vee (y \wedge z)
\end{aligned}
$$
이다. 셋째 등호에서는 $u \wedge x = x \wedge (x \vee y) = x$를, 마지막 등호에서는 $x \vee (z \wedge x) = x$를 썼다. 거꾸로 둘째 등식이 모든 $x, y, z$에서 성립한다고 하자. 순서격자의 (6)의 (i)에 의해 $(L, \succeq)$는 $\vee$와 $\wedge$가 바뀐 순서격자이므로, 가정은 $(L, \succeq)$가 분배라는 말이다. 방금 보인 것을 $(L, \succeq)$에 쓰면 그 순서격자에서 둘째 꼴의 등식이 성립하고, 이것은 $L$에서 정의의 등식이다. 마지막 문장은 이 동치를 다시 적은 것이다.

(iii): $k$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $k = 1$이면 분명하다. $k$에서 성립하면 $y = y_1 \vee \cdots \vee y_k$, $z = y_{k+1}$에 정의의 등식을 쓰고 귀납 가정을 쓴다.

**(2)의 증명.** 흡수법칙, 가정, 분배법칙을 차례로 쓰면
$$
\begin{aligned}
x &= x \wedge (x \vee a) \\
&= x \wedge (y \vee a) \\
&= (x \wedge y) \vee (x \wedge a) \\
&= (y \wedge x) \vee (y \wedge a) \\
&= y \wedge (x \vee a) \\
&= y \wedge (y \vee a) = y
\end{aligned}
$$
이다.

**(3)의 증명.** (i): [[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 (1)에 의해 $(\mathscr{P}(X), \subseteq)$는 두 연산이 $\cup$와 $\cap$인 순서격자이고, 순서격자의 (7)에 의해 $(\mathcal{R}, \subseteq)$도 그렇다. $A, B, C \in \mathcal{R}$이면 대상 $t$가 $A \cap (B \cup C)$에 속하는 것은 정확히 $t \in A$이고 $t$가 $B$나 $C$에 속할 때, 곧 $t$가 $A \cap B$나 $A \cap C$에 속할 때이다. 따라서 분배법칙이 성립한다.

(ii): 순서격자의 예와 순서격자가 아닌 예의 (4)에 의해 순서격자이다. $y \preceq z$라 해도 된다. 정의의 등식은 $y$와 $z$를 바꾸어도 같기 때문이다. 그러면 $x \wedge (y \vee z) = x \wedge z$이고, 순서격자의 (2)의 (iii)에 의해 $x \wedge y \preceq x \wedge z$이므로 $(x \wedge y) \vee (x \wedge z) = x \wedge z$이다.

(iii): 자연수 $c$에서 소수 $p$의 지수를 이 증명에서만 $e_p(c)$로 쓴다. 먼저 다음을 보인다.

(ㄱ) $d$, $m$이 자연수이고 모든 소수 $p$에서 $e_p(d) \le e_p(m)$이면 $d \mid m$이다. $g = \gcd(d, m)$이라 하고 $d = gk$($k \in \mathbb{N}$)로 쓰자. $k \ge 2$라 하면 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $k$를 나누는 소수 $p$가 있고 $e_p(k) \ge 1$이다. $t = e_p(d)$라 하면 $p^t \mid d$이고, $t \le e_p(m)$이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)에 의해 $p^t \mid m$이다. 따라서 $p^t \mid g$이고(공약수는 최대공약수를 나눈다는 것은 순서격자의 예와 순서격자가 아닌 예의 (3)이다) 같은 (5)에 의해 $e_p(g) \ge t$이다. [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (1)에 의해 $t = e_p(g) + e_p(k) \ge t + 1$이 되어 모순이다. 그러므로 $k = 1$이고 $d = g \mid m$이다.

이제 $a, b \in \mathbb{N}$, $p$가 소수, $r = e_p(a)$, $s = e_p(b)$이고 $r \le s$라 하자. $\gcd(a, b)$가 $a$를 나누므로 곱에서 소수의 지수의 (3)에 의해 $e_p(\gcd(a, b)) \le r$이다. $p^r$은 $a$와 $b$를 모두 나누므로 $\gcd(a, b)$를 나누고 $e_p(\gcd(a, b)) \ge r$이다. 따라서 $e_p(\gcd(a, b)) = r$이다. [[least-common-multiple|최소공배수]]의 (5)의 $\operatorname{lcm}(a, b) \cdot \gcd(a, b) = ab$에 곱에서 소수의 지수의 (1)을 쓰면 $e_p(\operatorname{lcm}(a, b)) = (r + s) - r = s$이다. $s \le r$이면 $a$와 $b$를 바꾼다.

$a, b, c \in \mathbb{N}$이고 $d = \gcd(a, \operatorname{lcm}(b, c))$, $m = \operatorname{lcm}(\gcd(a, b), \gcd(a, c))$라 하자. 소수 $p$마다 $e_p(a)$, $e_p(b)$, $e_p(c)$는 전순서집합 $(\{0\} \cup \mathbb{N}, \le)$의 원소이고, 방금 보인 것에 의해 $e_p(d)$와 $e_p(m)$은 그 순서격자에서 $e_p(a) \wedge (e_p(b) \vee e_p(c))$와 $(e_p(a) \wedge e_p(b)) \vee (e_p(a) \wedge e_p(c))$이다. (ii)에 의해 둘은 같다. (ㄱ)에 의해 $d \mid m$이고 $m \mid d$이므로 $d = m$이다. 따라서 $(\mathbb{N}, \mid)$는 분배이다. $\operatorname{Div}(n)$은 순서격자의 예와 순서격자가 아닌 예의 (3)에 의해 순서격자이고 두 연산이 $(\mathbb{N}, \mid)$의 것과 같으므로 분배이다.

(iv): 순서격자의 예와 순서격자가 아닌 예의 (6)에 의해 순서격자이고, 분배법칙은 [[stable-matching-lattice|안정 매칭의 격자]]의 (5)의 둘째 등식이다.

**(4)의 증명.** 순서격자의 예와 순서격자가 아닌 예의 (5)를 쓴다. $M_3$에서 $a \wedge (b \vee c) = a \wedge 1_{M_3} = a$이고 $(a \wedge b) \vee (a \wedge c) = 0_{M_3} \vee 0_{M_3} = 0_{M_3}$인데 $a \ne 0_{M_3}$이다. $N_5$에서 $b \wedge (a \vee c) = b \wedge 1_{N_5} = b$이고 $(b \wedge a) \vee (b \wedge c) = a \vee 0_{N_5} = a$인데 $a \ne b$이다.

**(5)의 증명.** (i): $f : L \to L'$이 순서동형사상이면 순서격자의 (6)의 (ii)에 의해 $L'$은 순서격자이고 $f$는 $\vee$와 $\wedge$를 지킨다. $L'$의 원소는 $f(x)$ 꼴이므로 $L$의 분배법칙에 $f$를 쓰면 된다. (ii): 순서격자의 (7)에 의해 $K$의 두 연산은 $L$의 것과 같으므로 $L$의 분배법칙이 $K$에서도 성립한다.
:::

## 예시와 반례

:::example[$12$의 약수로 분배법칙 확인하기]
$x = 4$, $y = 6$, $z = 3$이라 하면 $\gcd(4, \operatorname{lcm}(6, 3)) = \gcd(4, 6) = 2$이고 $\operatorname{lcm}(\gcd(4, 6), \gcd(4, 3)) = \operatorname{lcm}(2, 1) = 2$입니다. 소수 $2$의 지수만 보면 $4$, $6$, $3$에서 $2$, $1$, $0$이고, 왼쪽은 "$2$와 ($1$과 $0$ 가운데 큰 것) 가운데 작은 것", 오른쪽은 "($2$와 $1$ 가운데 작은 것)과 ($2$와 $0$ 가운데 작은 것) 가운데 큰 것"이어서 모두 $1$입니다.
:::

:::example[합집합과 교집합으로 닫힌 집합족]
$\{1, 2, 3\}$의 집합족 $\bigl\{\emptyset, \{1\}, \{2\}, \{1, 2\}, \{1, 2, 3\}\bigr\}$는 합집합과 교집합으로 닫혀 있으므로 분배 순서격자입니다. $M_3$, $N_5$처럼 원소가 다섯이지만 분배입니다. $M_3$은 $\{1\} \cup \{2\}$를 갖지 않고 $N_5$는 $\{1\} \cup \{3\}$을 갖지 않아 (3)의 (i)을 쓸 수 없습니다.
:::

:::counterexample[소거가 되지 않는 순서격자]
$N_5$에서 $a \wedge c = b \wedge c = 0_{N_5}$이고 $a \vee c = b \vee c = 1_{N_5}$이지만 $a \ne b$입니다. $M_3$에서도 $a \wedge c = b \wedge c$이고 $a \vee c = b \vee c$이지만 $a \ne b$입니다. (2)로도 두 순서격자가 분배가 아님을 알 수 있습니다.
:::

## 확인 질문

:::check[분배 순서격자에서 $x \wedge a = y \wedge a$만으로 $x = y$라 할 수 있는가?]
없습니다. $\{1, 2\}$의 부분집합 전체에서 $a = \emptyset$이면 모든 $x$에서 $x \wedge a = \emptyset$입니다. (2)는 하한과 상한이 모두 같을 때의 말입니다.
:::

:::check[원소가 네 개 이하인 순서격자는 모두 분배인가?]
그렇습니다. 유한한 순서격자에는 $0_L$과 $1_L$이 있으므로, 원소가 $4$개 이하이면 그 밖의 원소는 많아야 두 개입니다. 비교되지 않는 두 원소가 없으면 전순서집합이고, 있으면 $0_L$, $1_L$과 그 둘로 이루어져 원소가 둘인 집합의 부분집합 전체와 순서동형입니다. 두 경우 모두 (3)과 (5)에 의해 분배입니다.
:::
