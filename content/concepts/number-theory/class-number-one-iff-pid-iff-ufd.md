---
title: 류수가 1 일 조건
title_en: When the Class Number Is One
aliases: [류수가 1 인 이차 수체, 류수 1 과 유일 인수분해, class number one, class number one iff PID iff UFD]
kind: theorem
field: number-theory
msc: ["11R29", "11R11"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 에서 류수가 1 인 것, 𝒪_d 가 주 아이디얼 정역인 것, 유일 인수분해 정역인 것, 모든 기약원이 소원인 것은 서로 동치이다. 유일 인수분해 정역이면 {0} 이 아닌 소 아이디얼은 모두 소원 하나가 생성한다. 류수가 1 이면 소수 p 가 어떤 원소의 노름의 절댓값인 것은 정확히 p 가 관성이 아닐 때이다.
requires: [integral-domain, ideal, maximal-and-prime-ideals, divisibility-in-integral-domains, factorization-into-irreducibles, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, principal-ideal-domain, product-of-finitely-many-ideals, prime-number, ring-of-integers-of-quadratic-field, norm-and-trace-in-quadratic-field, norm-and-divisibility-in-quadratic-ring, existence-of-factorization-in-quadratic-ring, non-unique-factorization-z-sqrt-minus-5, norm-euclidean-quadratic-rings, finite-quotient-of-quadratic-ring, prime-ideals-of-quadratic-integer-ring, existence-of-prime-ideal-factorization, splitting-of-primes, primes-of-form-norm, ideal-class-group, finiteness-of-class-group]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "7.2절 Class Number 1, 첫 문단, p.83"
    checked: original
    note: "7.2절의 첫 문장은 류수가 1 인 수체가 정확히 정수환이 주 아이디얼 정역인 수체라고 적는다. 이 항목의 (1)의 (i)과 (ii)의 동치는 그것을 이차 수체에서 진술한 것이다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, 첫머리 alg-NT/classgrp.tex:3–9, Computation of class numbers 절, remark :665–667; Unique factorization (finally!) 장, Unique factorization works 절, remark dedekind.tex:294–302, :378–386; The factoring algorithm 절, example :404–417, :451–462"
    checked: original
    note: "classgrp.tex 3–4행은 아이디얼의 유일 인수분해가 주 아이디얼 정역에서는 유일 인수분해 정역을 준다고 적고, 9행은 류군이 자명하면 정수환이 주 아이디얼 정역이라고 적는다. 665–667행의 remark 는 Cl_K = 1 이면 정수환이 주 아이디얼 정역이고 따라서 유일 인수분해 정역이라고 적는다. dedekind.tex 294–302행의 remark 는 정역에서 소원과 기약원이 같으면 원소의 유일 인수분해가 된다고 적는다. 이 항목의 (1)의 (iii)과 (iv)의 동치와 같은 생각이다. 378–386행은 주 아이디얼 정역인 데데킨트 정역에서 원소가 유일하게 분해된다고 적고, 386행에서 '(In fact, the converse of this is true.)'라고만 덧붙인다. 이 항목의 (1)의 (iii)에서 (ii)로 가는 방향이 그 역이고, 증명은 (2)의 소원으로 간다. 404–417행의 example 과 451–462행은 ℤ[√−5] 에서 (2) = 𝔭² 이고 a² + 5b² = 2 인 원소가 없어 𝔭 가 주 아이디얼이 아니라고 보인다. 반례 'd = −5 에서 관성이 아닌데 노름으로 나타나지 않는 소수 2'는 같은 대상의 같은 사실이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 열다섯 d 의 어림과 증인 원소를 다시 따졌다"
updated: 2026-12-16
---

:::statement
정수환 $\mathcal{O}_d$, $\iota$, $\operatorname{Nm}_d$은 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 아이디얼과 주 아이디얼 $\alpha\mathcal{O}_d$는 [[ideal|아이디얼]]의 것, 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻이다. 기약원과 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이고, 주 아이디얼 정역은 [[principal-ideal-domain|주 아이디얼 정역]]의 것, 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]]의 것이다. "$P$ 아래의 소수"는 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 것이고, "관성이다"는 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 것이다. $\operatorname{Cl}_d$는 [[ideal-class-group|아이디얼 류군]]의 것이고, 류수 $|\operatorname{Cl}_d|$는 [[finiteness-of-class-group|아이디얼 류군의 유한성]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고, 아이디얼은 모두 $\mathcal{O}_d$의 아이디얼이다.

다음이 성립한다.

1. (네 조건의 동치) 다음 넷은 서로 동치이다.
   - (i) $|\operatorname{Cl}_d| = 1$이다.
   - (ii) $\mathcal{O}_d$는 주 아이디얼 정역이다.
   - (iii) $\mathcal{O}_d$는 유일 인수분해 정역이다.
   - (iv) $\mathcal{O}_d$의 모든 기약원은 소원이다.
2. (소 아이디얼은 소원이 생성한다) $\mathcal{O}_d$가 유일 인수분해 정역이고 $P$가 $\{0\}$이 아닌 소 아이디얼이며 $p$가 $P$ 아래의 소수이면, $P = \pi\mathcal{O}_d$이고 $\mathcal{O}_d$에서 $\pi \mid \iota(p)$인 소원 $\pi \in \mathcal{O}_d$가 있다.
3. (노름으로 나타나는 소수) $|\operatorname{Cl}_d| = 1$이고 $p$가 [[prime-number|소수]]이면, $|\operatorname{Nm}_d(\alpha)| = p$인 $\alpha \in \mathcal{O}_d$가 있는 것은 정확히 $p$가 관성이 아닐 때이다. $d < 0$이면 이 조건은 $\operatorname{Nm}_d(\alpha) = p$인 $\alpha \in \mathcal{O}_d$가 있다는 것과 같다.
:::

:::english
The ring of integers $\mathcal{O}_d$, $\iota$ and $\operatorname{Nm}_d$ are as in the entry on the ring of integers of a quadratic field. Ideals and principal ideals $\alpha\mathcal{O}_d$ are as in the entry on ideals, and prime ideals have their meaning from the entry on maximal and prime ideals. Irreducible and prime elements are as in the entry on divisibility in integral domains, principal ideal domains as in the entry of that name, and unique factorization domains as in the entry of that name. "The prime below $P$" is as in the entry on prime ideals of the ring of integers, and "inert" is as in the entry on splitting of primes. $\operatorname{Cl}_d$ is as in the entry on the ideal class group, and the class number $|\operatorname{Cl}_d|$ is as in the entry on finiteness of the class group.

**Setting.** $d$ is a squarefree integer different from $1$, and all ideals are ideals of $\mathcal{O}_d$.

The following hold.

1. (Four equivalent conditions) The following four are equivalent.
   - (i) $|\operatorname{Cl}_d| = 1$.
   - (ii) $\mathcal{O}_d$ is a principal ideal domain.
   - (iii) $\mathcal{O}_d$ is a unique factorization domain.
   - (iv) Every irreducible element of $\mathcal{O}_d$ is prime.
2. (Prime ideals are generated by prime elements) If $\mathcal{O}_d$ is a unique factorization domain, $P$ is a nonzero prime ideal and $p$ is the prime below $P$, then there is a prime element $\pi \in \mathcal{O}_d$ with $P = \pi\mathcal{O}_d$ and $\pi \mid \iota(p)$ in $\mathcal{O}_d$.
3. (Primes represented by the norm) If $|\operatorname{Cl}_d| = 1$ and $p$ is a prime, then there is $\alpha \in \mathcal{O}_d$ with $|\operatorname{Nm}_d(\alpha)| = p$ exactly when $p$ is not inert. If $d < 0$, this condition is the same as the existence of $\alpha \in \mathcal{O}_d$ with $\operatorname{Nm}_d(\alpha) = p$.
:::

## 직관

정수환에서 유일 인수분해가 깨지는 것은 아이디얼로는 잘 쪼개지는데 그 조각이 원소 하나로 생성되지 않기 때문입니다. 류군은 "주 아이디얼이 아닌 정도"를 재므로, 류군이 자명하면 모든 아이디얼이 원소 하나로 생성되고, 아이디얼의 유일 인수분해가 그대로 원소의 유일 인수분해가 됩니다. 이것이 (i)에서 (iii)으로 가는 길입니다.

거꾸로 원소가 유일하게 분해되면, $\{0\}$이 아닌 소 아이디얼 $P$ 아래의 소수 $p$를 기약원으로 분해했을 때 그 인수 하나가 $P$에 들고, 그 인수는 소원이어서 $P$ 전체를 생성합니다((2)). 모든 아이디얼은 소 아이디얼의 곱이므로 모두 주 아이디얼이 됩니다.

(3)은 류수가 $1$일 때 "노름의 절댓값으로 나타나는 소수"를 소수의 분해만으로 가려낸다는 것입니다. 관성이 아닌 소수 위의 소 아이디얼은 노름이 $p$이므로, 그것을 생성하는 원소의 노름의 절댓값이 $p$입니다. 류수가 $1$이 아니면 관성이 아닌데도 노름으로 나타나지 않는 소수가 있을 수 있습니다(아래 반례).

## 증명

:::idea
(i)과 (ii)는 류군의 정의에서 바로 같다. (ii)에서 (iv)는 주 아이디얼 정역의 기약원이 소원이라는 것이고, (iv)와 (iii)은 기약원 분해가 늘 있다는 것으로 잇는다. (iii)에서 (ii)는 (2)를 거친다: 소 아이디얼 아래의 소수를 기약원으로 분해하면 그 인수 하나가 소 아이디얼에 들고, 그 인수가 생성하는 소 아이디얼은 극대이므로 원래의 소 아이디얼과 같다. 그다음 모든 아이디얼을 소 아이디얼로 분해한다. (3)은 노름의 절댓값이 소수인 원소의 판정에 (ii)를 넣는다.
:::

:::hint
소 아이디얼 $P$에 $\pi_1 \cdots \pi_s$가 들면 $(\pi_1\mathcal{O}_d) \cdots (\pi_s\mathcal{O}_d) \subseteq P$이다. $\{0\}$이 아닌 소 아이디얼은 극대 아이디얼이다.
:::

:::proof
**쓰는 사실.** 줄여서 "류군의 (n)"은 [[ideal-class-group|아이디얼 류군]]의 (n), "곱의 (n)"은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱]]의 (n), "노름 꼴의 (n)"은 [[primes-of-form-norm|노름의 절댓값이 소수인 원소]]의 (n)이다. [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (1)에 의해 $\mathcal{O}_d$는 [[integral-domain|정역]]이다.

**(1)의 (i)과 (ii)** $|\operatorname{Cl}_d| = 1$인 것은 $\operatorname{Cl}_d$의 원소가 하나뿐인 것이고, 류군의 (1)에 의해 $[\mathcal{O}_d] \in \operatorname{Cl}_d$이므로 곧 $\operatorname{Cl}_d = \{[\mathcal{O}_d]\}$인 것이다. 류군의 (2)에 의해 이것은 정확히 $\mathcal{O}_d$가 주 아이디얼 정역일 때이다.

**(1)의 (ii)에서 (iv)** [[principal-ideal-domain|주 아이디얼 정역]]의 (6)이다.

**(1)의 (iv)와 (iii)** [[existence-of-factorization-in-quadratic-ring|정수환의 기약원 분해의 존재]]의 (2)이다.

**(2)** $\mathcal{O}_d$가 유일 인수분해 정역이고 $P$가 $\{0\}$이 아닌 소 아이디얼이며 $p$가 $P$ 아래의 소수라 하자. [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (1)에 의해 $\iota(p) \in P$이다. [[norm-and-divisibility-in-quadratic-ring|정수환의 노름과 나누어떨어짐]]의 (8)의 (i)에 의해 $\iota(p)$는 $0$이 아니고 가역원이 아니므로, [[unique-factorization-domain|유일 인수분해 정역]]의 정의의 (i)에 의해 $\iota(p)$의 [[factorization-into-irreducibles|기약원 분해]] $\pi_1, \dots, \pi_s$가 있다. 기약원 분해의 정의에 의해 $s \ge 1$이고 $\iota(p) = \pi_1 \cdots \pi_s$이다.

곱의 (7)에 의해 $(\pi_1\mathcal{O}_d) \cdots (\pi_s\mathcal{O}_d) = \iota(p)\mathcal{O}_d$이고, $\iota(p) \in P$이며 $P$가 아이디얼이므로 $\iota(p)\mathcal{O}_d \subseteq P$이다. $P$는 소 아이디얼이고 $s \ge 1$이므로 곱의 (9)에 의해 $\pi_j\mathcal{O}_d \subseteq P$인 $j \in \{1, \dots, s\}$가 있다. $\pi = \pi_j$로 두자.

$\pi$는 기약원이고 $\mathcal{O}_d$는 유일 인수분해 정역이므로 [[uniqueness-when-irreducibles-are-prime|기약원이 소원이면 분해는 유일하다]]의 (2)에 의해 $\pi$는 소원이다. 노름 꼴의 (4)의 (i)에 의해 $\pi\mathcal{O}_d$는 $\{0\}$이 아닌 소 아이디얼이고, [[finite-quotient-of-quadratic-ring|정수환의 유한 몫환]]의 (3)에 의해 극대 아이디얼이다. $P$는 소 아이디얼이므로 진아이디얼, 곧 $P \ne \mathcal{O}_d$이다. 극대 아이디얼 $\pi\mathcal{O}_d$가 $\pi\mathcal{O}_d \subseteq P$이고 $P \ne \mathcal{O}_d$이므로 극대 아이디얼의 정의에 의해 $\pi\mathcal{O}_d = P$이다. 끝으로 노름 꼴의 (4)의 (i)에 의해 $\pi \mid \iota(q)$인 소수 $q$는 $\pi\mathcal{O}_d = P$ 아래의 소수 $p$뿐이고, 특히 $\pi \mid \iota(p)$이다.

**(1)의 (iii)에서 (ii)** $\mathcal{O}_d$가 유일 인수분해 정역이라 하고 $I$가 아이디얼이라 하자. $I = \{0\}$이면 $I = 0\mathcal{O}_d$이다. $I \ne \{0\}$이면 [[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]의 (1)에 의해 $r \ge 0$이고 각 $P_k$가 $\{0\}$이 아닌 소 아이디얼인 열로 $I = P_1 \cdots P_r$이다. (2)에 의해 각 $k$에서 $P_k = \pi_k\mathcal{O}_d$인 $\pi_k \in \mathcal{O}_d$가 있고, 곱의 (7)에 의해
$$
I = (\pi_1\mathcal{O}_d) \cdots (\pi_r\mathcal{O}_d) = (\pi_1 \cdots \pi_r)\mathcal{O}_d
$$
이다($r = 0$이면 양쪽은 빈 곱 $\mathcal{O}_d = 1\mathcal{O}_d$이다). 따라서 모든 아이디얼이 주 아이디얼이고, $\mathcal{O}_d$는 정역이므로 주 아이디얼 정역이다.

이로써 (i)과 (ii)가 동치이고, (ii)이면 (iv), (iv)와 (iii)이 동치, (iii)이면 (ii)이므로 넷은 서로 동치이다.

**(3)** $|\operatorname{Cl}_d| = 1$이고 $p$가 소수라 하자. $|\operatorname{Nm}_d(\alpha)| = p$인 $\alpha$가 있으면 노름 꼴의 (1)의 (i)에서 (iii)으로 가는 방향에 의해 $p$는 관성이 아니다. 거꾸로 $p$가 관성이 아니라 하자. (1)에 의해 $\mathcal{O}_d$는 주 아이디얼 정역이므로 $p$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼은 모두 주 아이디얼이다. 곧 노름 꼴의 (1)의 (iii)이 성립하고, 따라서 (i)이 성립한다. $d < 0$일 때의 말은 노름 꼴의 (2)이다.
:::

## 예시와 반례

:::example[d = 3 에서 노름의 절댓값으로 나타나는 소수 11 과 5]
[[norm-euclidean-quadratic-rings|노름 유클리드인 이차 정수환]]의 (4)에 의해 $\mathcal{O}_3$은 주 아이디얼 정역이므로 (1)에 의해 $|\operatorname{Cl}_3| = 1$입니다. $3 \equiv 3 \pmod 4$이므로 [[splitting-of-primes|소수의 분해]]의 (1)에 의해 $\operatorname{Nm}_3(\eta_r) = r^2 - 3$입니다.

- $p = 11$: $r = 5$에서 $r^2 - 3 = 22$는 $11$의 배수이므로 $5$는 법 $11$ 근이고, 소수의 분해의 (5)에 의해 $11$은 관성이 아닙니다. (3)에 의해 $|\operatorname{Nm}_3(\alpha)| = 11$인 $\alpha$가 있어야 하고, 실제로 [[norm-and-trace-in-quadratic-field|노름과 대각합]]의 (1)에 의해 $\operatorname{Nm}_3(1 + 2\sqrt{3}) = 1 - 3 \cdot 4 = -11$입니다.
- $p = 5$: $r = 0, 1, 2, 3, 4$에서 $r^2 - 3$은 $-3$, $-2$, $1$, $6$, $13$이고 어느 것도 $5$의 배수가 아니므로 [[finiteness-of-class-group|아이디얼 류군의 유한성]]의 (4)의 (i)에 의해 $5$는 관성입니다. (3)에 의해 $|\operatorname{Nm}_3(\alpha)| = 5$인 $\alpha \in \mathcal{O}_3$, 곧 $|m^2 - 3n^2| = 5$인 정수 $m$, $n$은 없습니다.

$d = 3 > 0$이므로 노름은 음수일 수도 있고, (3)은 노름의 절댓값에 대한 것입니다. $11$을 나타내는 원소 $1 + 2\sqrt{3}$의 노름은 $-11$입니다.
:::

:::counterexample[d = −5 에서 관성이 아닌데 노름으로 나타나지 않는 소수 2]
(3)에서 $|\operatorname{Cl}_d| = 1$이라는 가정을 뺄 수 없습니다. $d = -5 \equiv 3 \pmod 4$이므로 [[splitting-of-primes|소수의 분해]]의 (6)에 의해 $2$는 $\mathcal{O}_{-5}$에서 분기하고, 따라서 관성이 아닙니다. 그런데 [[non-unique-factorization-z-sqrt-minus-5|√−5 를 붙인 정수환에서 6 의 두 분해]]의 (2)에 의해 $\operatorname{Nm}_{-5}(\alpha) = 2$인 $\alpha \in \mathcal{O}_{-5}$는 없고, 같은 항목의 (2)에 의해 노름은 모두 $0$ 이상이므로 $|\operatorname{Nm}_{-5}(\alpha)| = 2$인 $\alpha$도 없습니다.

(3)의 결론이 깨졌으므로 $|\operatorname{Cl}_{-5}| \ne 1$이고, (1)에 의해 $\mathcal{O}_{-5}$는 주 아이디얼 정역도 유일 인수분해 정역도 아닙니다. 이것은 같은 항목의 (6)과 맞습니다.
:::

:::check[𝒪_d 가 유일 인수분해 정역이고 Nm_d(α) 의 절댓값이 소수이면 α 는 소원인가?]
그렇습니다. [[norm-and-divisibility-in-quadratic-ring|정수환의 노름과 나누어떨어짐]]의 (5)에 의해 $\alpha$는 기약원이고, (1)의 (iv)에 의해 유일 인수분해 정역인 $\mathcal{O}_d$의 기약원은 소원입니다.
:::

:::check[|Cl_d| = 1 이고 p 가 관성이면 ι(p) 는 소원인가?]
그렇습니다. 이것은 류수와 상관없이 [[primes-of-form-norm|노름의 절댓값이 소수인 원소]]의 (5)에 의해 늘 성립합니다. 류수가 $1$이면 (3)에 의해 이때 노름의 절댓값이 $p$인 원소는 없습니다.
:::
