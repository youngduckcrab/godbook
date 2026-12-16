---
title: 아이디얼 류군의 유한성
title_en: Finiteness of the Ideal Class Group
aliases: [류수, 류군의 유한성, class number, finiteness of the class group]
kind: theorem
field: number-theory
msc: ["11R29", "11R11"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 의 아이디얼 류군 Cl_d 는 유한군이고, 그 원소의 개수(류수)는 노름이 B_d 이하인 {0} 이 아닌 아이디얼의 개수 이하이다. 모든 아이디얼 류는 노름이 B_d 이하인 소 아이디얼들의 류의 곱이므로, B_d 이하인 소수마다 그 위의 소 아이디얼이 주 아이디얼임을 보이면 류수가 1 이다. 소수 p 가 관성인지는 0 ≤ r ≤ p − 1 인 r 만 살펴 판정할 수 있다.
requires: [function, injective-surjective-bijective, image-of-finite-set, group, power-in-a-group, finite-product-in-a-group, floor-function, prime-number, division-theorem, ideal, principal-ideal-domain, maximal-and-prime-ideals, product-of-finitely-many-ideals, ring-of-integers-of-quadratic-field, norm-of-an-ideal-in-quadratic-ring, ideal-norm-of-principal-ideal, ideal-generated-by-two-elements-in-quadratic-ring, cancellation-and-divisibility-of-ideals, multiplicativity-of-ideal-norm, prime-ideals-of-quadratic-integer-ring, existence-of-prime-ideal-factorization, splitting-of-primes, prime-ideals-are-factors-of-primes, primes-of-form-norm, ideal-class-relation, ideal-class-group, class-group-bound, norm-and-trace-in-quadratic-field, norm-euclidean-quadratic-rings]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "6.3절, Proposition 6.3.6, p.76; 7.1절, Theorem 7.1.2, p.78; 7.3절, Lemma 7.3.1, p.84; Example 7.3.2, p.84; Example 7.3.4, p.85"
    checked: original
    note: "Proposition 6.3.6 은 노름이 정수 B 이하인 정수 아이디얼이 유한 개라고 진술하고, Theorem 7.1.2 는 그것과 모든 류에 노름이 C_{r,s}·√|d_K| 이하인 정수 아이디얼이 있다는 것으로 류군 C_K 가 유한하다고 적는다. 이 항목의 (1)은 같은 길을 이차 수체에서 상수 B_d 로 간 것이고, 실수인 B_d 를 정수에 대한 명제에 넘기려고 바닥 ⌊B_d⌋ 를 쓴다. Lemma 7.3.1 은 Cl(K) 가 p ≤ B_K 인 소수 p 위에 놓인 소 아이디얼들로 생성된다고 진술하고, 증명에서 노름이 B_K 이하인 아이디얼을 소 아이디얼로 분해해 각 인수의 노름도 B_K 이하라고 적는다. 이 항목의 (2)는 같은 내용을 류의 곱으로 진술한 것이다. 예시 'd = −23 에서 류군을 만드는 소 아이디얼'은 Example 7.3.4 가 ℚ(√−6) 에서 상수 아래의 소수 2, 3 위의 소 아이디얼이 류군을 생성한다고 보이는 것과 같은 발상이다. 반례 'd = −1 에서 노름이 B_d 이하인 아이디얼의 개수와 류수'는 Example 7.3.2 가 ℚ(i) 에서 상수 8/π 아래에 노름이 2 인 (1 + i) 가 있지만 그것이 주 아이디얼이어서 류군이 자명하다고 보이는 것과 같은 대상이다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The class group is finite 절, Corollary [Finiteness of class group] alg-NT/classgrp.tex:628–659; Computation of class numbers 절, definition :662–664, theorem :709–724, proposition :773–819"
    checked: original
    note: "628–630행의 Corollary 는 류군이 늘 유한하다고 진술하고, 631–659행의 증명은 노름이 M_K 이하인 정수 아이디얼을 소 아이디얼의 곱으로 짓는다고 보고, 소수 (p) 위의 소 아이디얼의 노름이 p 이상이므로 그런 아이디얼이 유한 개라고 적는다. 662–664행은 Cl_K 의 위수를 class number 라 부른다. 이 항목의 이름 '류수'는 이것을 옮긴 것이다. 773–819행의 proposition 과 그 증명은 ℚ(√−17) 에서 M_K < 6 으로 두고 2, 3, 5 를 인수분해해 류군을 만드는 소 아이디얼을 찾는다. 예시 'd = −23 에서 류군을 만드는 소 아이디얼'은 같은 발상이다. 709–724행의 theorem 은 ℚ(i) 에서 M_K < 2 이므로 노름 1 인 아이디얼만 보면 된다고 적는다. 반례 'd = −1 에서 노름이 B_d 이하인 아이디얼의 개수와 류수'는 같은 체를 상수 B_{−1} = 2 로 본 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 열다섯 d 의 어림과 증인 원소를 다시 따졌다"
updated: 2026-12-16
---

:::statement
$\iota$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 아이디얼과 주 아이디얼 $\alpha\mathcal{O}_d$는 [[ideal|아이디얼]]의 것, 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻이다. 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것, "$P$ 아래의 소수"는 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 것이며, $\eta_r$과 "갈라진다, 분기한다, 관성이다"는 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 것이다. $\mathcal{I}_d$는 [[ideal-class-relation|아이디얼의 동치]]의 것, $\operatorname{Cl}_d$와 류 $[I]$는 [[ideal-class-group|아이디얼 류군]]의 것, 상수 $B_d$는 [[class-group-bound|아이디얼 류의 비둘기집 어림]]의 것이다. 유한군과 그 원소의 개수 $|G|$는 [[group|군]]의 것이고, 군의 원소의 열의 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 것이다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고, 아이디얼은 모두 $\mathcal{O}_d$의 아이디얼이다.

다음이 성립한다.

1. (유한성) $\{0\}$이 아닌 아이디얼 가운데 노름이 $B_d$ 이하인 것 전체의 집합은, 아이디얼의 노름의 (5)의 집합에서 $B = \lfloor B_d \rfloor$로 둔 것과 같고, 유한집합이다. $\operatorname{Cl}_d$는 유한군이고, $|\operatorname{Cl}_d|$는 이 집합의 원소의 개수 이하이다.
2. (소 아이디얼의 류의 곱) 모든 $I \in \mathcal{I}_d$에 대하여, $0$ 이상인 정수 $r$과 $\{0\}$이 아닌 소 아이디얼의 열 $P_1, \dots, P_r$로서 모든 $k \in \{1, \dots, r\}$에서 $[\mathcal{O}_d : P_k] \le B_d$이고 $\operatorname{Cl}_d$에서
   $$
   [I] = [P_1]\,[P_2] \cdots [P_r]
   $$
   인 것이 있다($r = 0$이면 오른쪽은 빈 곱 $[\mathcal{O}_d]$이다). 이때 각 $P_k$ 아래의 소수는 $B_d$ 이하이다.
3. (류수가 $1$일 판정) 노름이 $B_d$ 이하인 $\{0\}$이 아닌 소 아이디얼이 모두 주 아이디얼이면 $|\operatorname{Cl}_d| = 1$이고, $\mathcal{O}_d$는 [[principal-ideal-domain|주 아이디얼 정역]]이다.
4. (소수로 따지는 판정) $p$가 [[prime-number|소수]]라 하자.
   - (i) $0 \le r \le p - 1$인 정수 $r$ 가운데 $p \mid \operatorname{Nm}_d(\eta_r)$인 것이 없으면 $p$는 관성이다.
   - (ii) $B_d$ 이하인 모든 소수 $p$에서 "$p$가 관성이다"와 "$|\operatorname{Nm}_d(\alpha)| = p$인 $\alpha \in \mathcal{O}_d$가 있다" 가운데 적어도 하나가 성립하면 $|\operatorname{Cl}_d| = 1$이다.

**류수.** (1)의 유한군 $\operatorname{Cl}_d$의 원소의 개수 $|\operatorname{Cl}_d|$를 $\mathcal{O}_d$의 **류수**(class number)라 한다. 류수에는 새 글자를 두지 않고 늘 $|\operatorname{Cl}_d|$로 쓴다.
:::

:::english
$\iota$, the convention of writing rationals in complex position, $\sigma_d$, $\operatorname{Nm}_d$ and the ring of integers $\mathcal{O}_d$ are as in the entry on the ring of integers of a quadratic field. Ideals and principal ideals $\alpha\mathcal{O}_d$ are as in the entry on ideals, and prime ideals have their meaning from the entry on maximal and prime ideals. The norm $[\mathcal{O}_d : I]$ of an ideal is as in the entry on the norm of an ideal, "the prime below $P$" is as in the entry on prime ideals of the ring of integers, and $\eta_r$ together with "splits, ramifies, is inert" are as in the entry on splitting of primes. $\mathcal{I}_d$ is as in the entry on equivalence of ideals, $\operatorname{Cl}_d$ and classes $[I]$ are as in the entry on the ideal class group, and the constant $B_d$ is as in the entry on the pigeonhole bound for ideal classes. Finite groups and their number of elements $|G|$ are as in the entry on groups, and products of sequences of group elements as in the entry on finite products in a group. The floor $\lfloor x \rfloor$ is as in the entry on the floor function.

**Setting.** $d$ is a squarefree integer different from $1$, and all ideals are ideals of $\mathcal{O}_d$.

The following hold.

1. (Finiteness) The set of all nonzero ideals of norm at most $B_d$ equals the set in (5) of the entry on the norm of an ideal with $B = \lfloor B_d \rfloor$, and it is a finite set. $\operatorname{Cl}_d$ is a finite group, and $|\operatorname{Cl}_d|$ is at most the number of elements of this set.
2. (Products of classes of prime ideals) For every $I \in \mathcal{I}_d$ there are an integer $r \ge 0$ and a sequence $P_1, \dots, P_r$ of nonzero prime ideals with $[\mathcal{O}_d : P_k] \le B_d$ for all $k \in \{1, \dots, r\}$ and
   $$
   [I] = [P_1]\,[P_2] \cdots [P_r]
   $$
   in $\operatorname{Cl}_d$ (for $r = 0$ the right side is the empty product $[\mathcal{O}_d]$). The prime below each $P_k$ is at most $B_d$.
3. (Criterion for class number one) If every nonzero prime ideal of norm at most $B_d$ is principal, then $|\operatorname{Cl}_d| = 1$ and $\mathcal{O}_d$ is a principal ideal domain.
4. (Criterion by primes) Let $p$ be a prime.
   - (i) If no integer $r$ with $0 \le r \le p - 1$ satisfies $p \mid \operatorname{Nm}_d(\eta_r)$, then $p$ is inert.
   - (ii) If for every prime $p \le B_d$ at least one of "$p$ is inert" and "there is $\alpha \in \mathcal{O}_d$ with $|\operatorname{Nm}_d(\alpha)| = p$" holds, then $|\operatorname{Cl}_d| = 1$.

**Class number.** The number of elements $|\operatorname{Cl}_d|$ of the finite group $\operatorname{Cl}_d$ of (1) is called the **class number** of $\mathcal{O}_d$. No new letter is introduced for it; it is always written $|\operatorname{Cl}_d|$.
:::

## 직관

[[class-group-bound|비둘기집 어림]]은 모든 류에 노름이 $B_d$ 이하인 아이디얼이 있다고 말합니다. 노름이 정해진 수 이하인 아이디얼은 유한 개이므로, 류도 그 개수보다 많을 수 없습니다. 이것이 (1)입니다. 노름이 $B_d$ 이하인 서로 다른 아이디얼이 같은 류에 들 수도 있으므로 (1)은 부등식일 뿐입니다.

(2)는 그 대표를 소 아이디얼로 쪼갭니다. 인수의 노름은 곱의 노름을 나누므로 인수들도 노름이 $B_d$ 이하이고, 소 아이디얼의 노름은 그 아래의 소수 이상이므로 살펴볼 소수는 $B_d$ 이하인 것뿐입니다. 그래서 류군을 알려면 $B_d$ 이하인 몇 개의 소수가 어떻게 갈라지는지와, 그 위의 소 아이디얼이 주 아이디얼인지만 보면 됩니다. 관성인 소수 위의 소 아이디얼은 $\iota(p)\mathcal{O}_d$ 하나뿐이어서 늘 주 아이디얼이고, 갈라지거나 분기하는 소수 위의 소 아이디얼은 노름이 $p$이므로 노름의 절댓값이 $p$인 원소가 있는지로 판정됩니다. (4)는 이 두 경우를 모은 것입니다.

(4)의 (i)은 법 $p$ 근을 찾을 때 모든 정수를 볼 필요가 없다는 것입니다. $\operatorname{Nm}_d(\eta_r)$를 $p$로 나눈 나머지는 $r$을 $p$로 나눈 나머지에만 달려 있으므로, $r = 0, 1, \dots, p - 1$에서 $p$의 배수가 나오지 않으면 어디에서도 나오지 않습니다.

## 증명

:::idea
(1)은 노름이 $\lfloor B_d \rfloor$ 이하인 아이디얼의 유한집합에서 $\operatorname{Cl}_d$로 가는 전사 함수에 유한집합의 상을 쓴다. (2)는 비둘기집 어림의 대표를 소 아이디얼로 분해하고 류의 곱으로 옮긴다. (3)은 (2)의 모든 인수의 류가 항등원이라는 것이고, (4)는 소 아이디얼을 그 아래의 소수가 관성인지로 나눠 (3)에 넣는다.
:::

:::hint
$J = P_k L$이면 노름의 곱셈성에 의해 $[\mathcal{O}_d : P_k] \le [\mathcal{O}_d : J]$이다. (4)의 (i)에서는 법 $p$ 근 $r$이 있다고 하고 $r$을 $p$로 나눈 나머지를 보라.
:::

:::proof
**쓰는 사실.** 줄여서 "어림의 (5)"는 [[class-group-bound|아이디얼 류의 비둘기집 어림]]의 (5), "류군의 (n)"은 [[ideal-class-group|아이디얼 류군]]의 (n), "노름의 (n)"은 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (n), "분해의 존재의 (n)"은 [[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]의 (n), "소수의 분해의 (n)"은 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (n), "분해의 항의 (n)"은 [[prime-ideals-are-factors-of-primes|소 아이디얼은 소수의 분해에서 나온다]]의 (n)이다. 아이디얼의 노름은 자연수이다(노름의 정의).

**(1)** 노름이 $B_d$ 이하인 $\{0\}$이 아닌 아이디얼 전체의 집합을 $S$라 하자. $\{0\}$이 아닌 아이디얼 $J$의 노름은 정수이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $[\mathcal{O}_d : J] \le B_d$인 것은 정확히 $[\mathcal{O}_d : J] \le \lfloor B_d \rfloor$일 때이다. 따라서 $S$는 노름의 (5)의 집합에서 $B = \lfloor B_d \rfloor$로 둔 것과 같고, 노름의 (5)에 의해 유한집합이다.

$S$의 원소는 $\{0\}$이 아닌 아이디얼이므로 $\mathcal{I}_d$에 든다. 따라서 $J \in S$에서의 값이 $[J]$인 [[function|함수]] $f : S \to \operatorname{Cl}_d$가 있다. $\operatorname{Cl}_d$의 원소는 어떤 $I \in \mathcal{I}_d$의 류 $[I]$이고, 어림의 (5)에 의해 $[\mathcal{O}_d : J] \le B_d$이고 $[J] = [I]$인 $J \in \mathcal{I}_d$가 있다. 이 $J$는 $S$에 들고 $f(J) = [I]$이므로 $f$는 [[injective-surjective-bijective|전사]]이다. [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $\operatorname{Cl}_d$는 유한집합이고 $|\operatorname{Cl}_d| \le |S|$이다. 류군의 (1)에 의해 $\operatorname{Cl}_d$는 군이므로 유한군이다.

**(2)** $I \in \mathcal{I}_d$라 하자. 어림의 (5)에 의해 $[\mathcal{O}_d : J] \le B_d$이고 $[J] = [I]$인 $J \in \mathcal{I}_d$가 있다. 분해의 존재의 (1)에 의해 $J$는 소 아이디얼 분해 $P_1, \dots, P_r$을 갖는다. 곧 $r \ge 0$이고 각 $P_k$는 $\{0\}$이 아닌 소 아이디얼이며 $J = P_1 \cdots P_r$이다.

$k \in \{1, \dots, r\}$이라 하자. 분해의 존재의 (2)의 (ii)에 의해 $P_k$는 $J$를 나누므로 $J = P_k L$인 아이디얼 $L$이 있다. $J \ne \{0\}$이므로 [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 (2)의 (i)에 의해 $L \ne \{0\}$이고, [[multiplicativity-of-ideal-norm|아이디얼의 노름의 곱셈성]]의 (2)에 의해
$$
[\mathcal{O}_d : J] = [\mathcal{O}_d : P_k]\,[\mathcal{O}_d : L]
$$
이다. $[\mathcal{O}_d : L] \ge 1$이므로 $[\mathcal{O}_d : P_k] \le [\mathcal{O}_d : J] \le B_d$이다.

류군의 (4)에 의해 $\operatorname{Cl}_d$에서 $[J] = [P_1 \cdots P_r] = [P_1] \cdots [P_r]$이고($r = 0$이면 둘 다 $[\mathcal{O}_d]$이다), $[I] = [J]$이므로 원하는 등식이 나온다. 마지막으로 $p_k$가 $P_k$ 아래의 소수이면 분해의 항의 (3)의 (iii)에 의해 $p_k \le [\mathcal{O}_d : P_k] \le B_d$이다.

**(3)** $\operatorname{Cl}_d$의 원소는 어떤 $I \in \mathcal{I}_d$의 류 $[I]$이다. (2)의 열 $P_1, \dots, P_r$의 각 항은 노름이 $B_d$ 이하인 $\{0\}$이 아닌 소 아이디얼이므로 가정에 의해 주 아이디얼이고, 류군의 (2)에 의해 $[P_k] = [\mathcal{O}_d]$이다. 그러면 $[I]$는 모든 항이 항등원 $[\mathcal{O}_d]$인 길이 $r$인 열의 곱이므로, [[finite-product-in-a-group|군의 유한 곱]]의 (6)과 [[power-in-a-group|군의 거듭제곱]]의 (3)에 의해 $[I] = [\mathcal{O}_d]^r = [\mathcal{O}_d]$이다. 따라서 $\operatorname{Cl}_d = \{[\mathcal{O}_d]\}$이고 $|\operatorname{Cl}_d| = 1$이며, 류군의 (2)에 의해 $\mathcal{O}_d$는 주 아이디얼 정역이다.

**(4)의 (i)** 법 $p$ 근 $r$이 있다고 하자. $r$을 $p$로 나눈 [[division-theorem|나눗셈 정리]]의 나머지를 $r_0$이라 하면 $0 \le r_0 \le p - 1$이고 $r_0 \equiv r \pmod p$이다. 소수의 분해의 (2)에 의해 $r_0$도 법 $p$ 근이므로 $p \mid \operatorname{Nm}_d(\eta_{r_0})$인데, 이것은 가정에 어긋난다. 따라서 법 $p$ 근이 없고, 소수의 분해의 (4)의 (iii)에 의해 $p$는 관성이다.

**(4)의 (ii)** (3)을 쓰기 위해, 노름이 $B_d$ 이하인 $\{0\}$이 아닌 소 아이디얼 $Q$가 주 아이디얼임을 보인다. $p$를 $Q$ 아래의 소수라 하면 분해의 항의 (3)의 (iii)에 의해 $p \le [\mathcal{O}_d : Q] \le B_d$이다.

- $p$가 관성이면 분해의 항의 (1)의 (iii)에 의해 $Q = \iota(p)\mathcal{O}_d$이고, 이것은 주 아이디얼이다.
- $|\operatorname{Nm}_d(\alpha)| = p$인 $\alpha \in \mathcal{O}_d$가 있으면 [[primes-of-form-norm|노름의 절댓값이 소수인 원소]]의 (1)의 (i)이 성립하므로 (iii)도 성립한다. 곧 $p$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼은 모두 주 아이디얼이고, $Q$도 그렇다.

가정에 의해 둘 가운데 하나가 성립하므로 $Q$는 주 아이디얼이다. (3)에 의해 $|\operatorname{Cl}_d| = 1$이다.
:::

## 예시와 반례

:::example[d = −23 에서 류군을 만드는 소 아이디얼]
$d = -23 = 4 \cdot (-6) + 1$이므로 $B_{-23} = 1 + \sqrt{24}$이고, $24 < 25$이므로 $B_{-23} < 6$입니다. 따라서 (2)에서 살펴볼 소수는 $2$, $3$, $5$입니다. [[splitting-of-primes|소수의 분해]]의 (1)에 의해 $\operatorname{Nm}_{-23}(\eta_r) = r^2 - r + 6$이고, $t_{-23} = 1$입니다.

- $p = 2$: $r = 0$에서 값 $6$은 $2$의 배수이므로 $0$은 법 $2$ 근이고, $0 \not\equiv 1 - 0 \pmod 2$입니다. 소수의 분해의 (4)의 (i)에 의해 $2$는 갈라지고, $P_2$를 아이디얼 $(2, \eta_0)$라 하면 $2$ 위의 소 아이디얼은 $P_2$와 $\sigma_{-23}(P_2)$입니다.
- $p = 3$: $r = 0$에서 값 $6$은 $3$의 배수이고 $0 \not\equiv 1 - 0 \pmod 3$이므로, 같은 방식으로 $3$은 갈라지고 $P_3$을 아이디얼 $(3, \eta_0)$라 하면 $3$ 위의 소 아이디얼은 $P_3$과 $\sigma_{-23}(P_3)$입니다.
- $p = 5$: $r = 0, 1, 2, 3, 4$에서 값은 $6, 6, 8, 12, 18$이고 어느 것도 $5$의 배수가 아니므로 (4)의 (i)에 의해 $5$는 관성입니다. [[prime-ideals-are-factors-of-primes|소 아이디얼은 소수의 분해에서 나온다]]의 (3)의 (ii)에 의해 $5$ 위의 소 아이디얼은 노름이 $25 > B_{-23}$이므로 (2)의 열에 나오지 않습니다.

$2$와 $3$ 위의 소 아이디얼이 위의 넷뿐이라는 것은 소 아이디얼은 소수의 분해에서 나온다의 (2)입니다. [[ideal-class-group|아이디얼 류군]]의 (1)에 의해 $[\sigma_{-23}(P_2)] = [P_2]^{-1}$이고 $[\sigma_{-23}(P_3)] = [P_3]^{-1}$입니다. 따라서 (2)에 의해 $\operatorname{Cl}_{-23}$의 모든 원소는 각 항이 $[P_2]$, $[P_2]^{-1}$, $[P_3]$, $[P_3]^{-1}$ 가운데 하나인 열의 곱입니다. 곧 류군을 알려면 두 류 $[P_2]$와 $[P_3]$만 따지면 됩니다.
:::

:::counterexample[d = −1 에서 노름이 B_d 이하인 아이디얼의 개수와 류수]
(1)의 부등식은 등식이 아닐 수 있습니다. $B_{-1} = 2\sqrt{1} = 2$이고, $\mathcal{O}_{-1}$과 $(1 + \sqrt{-1})\mathcal{O}_{-1}$은 노름이 $B_{-1}$ 이하인 $\{0\}$이 아닌 아이디얼입니다. [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)과 [[norm-and-trace-in-quadratic-field|노름과 대각합]]의 (1)에 의해 뒤의 것의 노름은 $|1^2 - (-1) \cdot 1^2| = 2$이고 앞의 것의 노름은 $1$이므로 두 아이디얼은 다릅니다. 곧 (1)의 집합은 원소를 둘 이상 갖습니다. 그런데 [[norm-euclidean-quadratic-rings|노름 유클리드인 이차 정수환]]의 (4)에 의해 $\mathcal{O}_{-1}$은 주 아이디얼 정역이므로 [[ideal-class-group|아이디얼 류군]]의 (2)에 의해 $|\operatorname{Cl}_{-1}| = 1$입니다. 두 아이디얼은 모두 주 아이디얼이어서 같은 류에 듭니다.
:::

:::check[d = 3 이면 (2)의 열 P₁, …, P_r 은 무엇인가?]
빈 열입니다. $B_3 = \sqrt{3} < 2$이고, $\{0\}$이 아닌 소 아이디얼의 노름은 그 아래의 소수 이상이어서 $2$ 이상이므로 노름이 $B_3$ 이하인 소 아이디얼은 없습니다. 따라서 $r = 0$이고 모든 류는 $[\mathcal{O}_3]$입니다. (3)의 가정이 저절로 성립해 $|\operatorname{Cl}_3| = 1$입니다.
:::

:::check[(4)의 (i)에서 r = 0 하나만 살펴보면 충분한가?]
충분하지 않습니다. $d = -1$, $p = 2$이면 $\operatorname{Nm}_{-1}(\eta_r) = r^2 + 1$이고, $r = 0$에서 $1$은 $2$의 배수가 아니지만 $r = 1$에서 $2$는 $2$의 배수입니다. 실제로 [[splitting-of-primes|소수의 분해]]의 (6)에 의해 $2$는 $\mathcal{O}_{-1}$에서 분기하고 관성이 아닙니다. $0$부터 $p - 1$까지의 $r$을 모두 보아야 합니다.
:::
