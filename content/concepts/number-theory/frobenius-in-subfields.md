---
title: 부분체의 소 아이디얼과 프로베니우스 원소의 제한
title_en: Primes in Subfields and Restriction of Frobenius Elements
aliases: [프로베니우스 원소의 제한, 부분체에서 소수의 분해, restriction of Frobenius elements, primes lying over in a subfield]
kind: theorem
field: number-theory
msc: ["11R32", "11S15"]
level: undergrad
summary: "큰 수체의 소 아이디얼을 부분체와 교차하면 부분체의 소 아이디얼이 되고, 부분체의 소 아이디얼은 모두 이렇게 나온다. 프로베니우스 원소를 부분체로 제한하면 부분체의 프로베니우스 원소이므로, 소수가 부분체에서 완전히 갈라지는지를 큰 체의 프로베니우스 원소로 알 수 있다."
requires: [galois-number-field, galois-group-permutes-primes, decomposition-group-maps-onto-residue-galois-group, frobenius-element, number-field, norm-and-trace-in-a-number-field, ring-of-integers-of-a-number-field, norm-of-an-ideal, norm-of-a-product-of-ideals, factorization-into-prime-ideals, primes-above-a-rational-prime, ramified-primes-and-discriminant, homomorphism-through-a-quotient-ring, chinese-remainder-theorem-for-rings, order-of-a-finite-field, prime-number, quadratic-field, splitting-of-primes, legendre-symbol]
proof: full
sources:
  - ref: chen-napkin
    loc: "The Frobenius element 장, Frobenius elements behave well with restriction 절, alg-NT/frobenius.tex:331–377; 같은 장의 이차 상호법칙의 증명 가운데 460–473행; Frobenius elements control factorization 절 :498–601"
    checked: original
    note: "355–362행의 정리와 363–373행의 증명이 (3)이다. 460–473행은 (4)를 원분체와 그 이차 부분체에 쓴 것이다. (1)의 (ii)의 잔류체 사이의 준동형은 367–372행의 증명에 나온다. 498–601행은 갈루아가 아닌 부분체까지 포함하는 더 강한 정리로, 부분체에서 소수의 분해의 꼴이 왼쪽 잉여류 위에서 프로베니우스 원소가 갖는 순환 구조와 같다는 것이다. (4)는 이 가운데 갈루아 수체인 부분체에서 완전히 갈라지는 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체의 부분체와 차수 $[K : M]$은 [[number-field|수체]], 정수환은 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 것이다. 아래의 소수, 잔류체, 분기 지수, 잔류 차수, "분기한다", "완전히 갈라진다"는 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 것이다. 갈루아 수체와 갈루아 군은 [[galois-number-field|갈루아 수체]], $p$ 위의 소 아이디얼은 [[galois-group-permutes-primes|갈루아 군은 한 소수 위의 소 아이디얼을 서로 옮긴다]], $\operatorname{Frob}_Q$와 $\operatorname{Frob}_p$는 [[frobenius-element|프로베니우스 원소]]의 것이다. "$p$ 위의 소 아이디얼"은 갈루아 수체가 아닌 수체에서도 아래의 소수가 $p$인 $\{0\}$이 아닌 소 아이디얼을 뜻한다.

$K$와 $M$은 수체이고 $M \subseteq K$이며 $p$는 [[prime-number|소수]]이다.

1. (소 아이디얼을 부분체로 내리기) $Q$가 $\{0\}$이 아닌 $\mathcal{O}_K$의 소 아이디얼이고 $P = Q \cap M$이라 하자.
   - (i) $P = Q \cap \mathcal{O}_M$이고, $P$는 $\{0\}$이 아닌 $\mathcal{O}_M$의 소 아이디얼이며, $P$ 아래의 소수는 $Q$ 아래의 소수와 같다.
   - (ii) $x \in \mathcal{O}_M$마다 $x + P$를 $x + Q$로 보내는 함수 $\mathcal{O}_M/P \to \mathcal{O}_K/Q$가 정확히 하나 있고, 그것은 $1$을 $1$로 보내는 단사인 환 준동형이다. $f_P$는 $f_Q$를 나눈다.
   - (iii) $\{0\}$이 아닌 $\mathcal{O}_M$의 소 아이디얼은 모두, $\{0\}$이 아닌 $\mathcal{O}_K$의 어떤 소 아이디얼 $Q$에 대한 $Q \cap M$이다.
2. (분기와 갈라짐을 물려받는다) $p$가 $K$에서 분기하지 않으면 $M$에서도 분기하지 않는다. $p$가 $K$에서 완전히 갈라지면 $M$에서도 완전히 갈라진다.
3. (프로베니우스 원소의 제한) $K$와 $M$이 모두 갈루아 수체이고 $p$가 $K$에서 분기하지 않는다고 하자. $Q$가 $p$ 위의 $\mathcal{O}_K$의 소 아이디얼이고 $P = Q \cap M$이면
   $$
   \operatorname{Frob}_Q|_M = \operatorname{Frob}_P
   $$
   이다. $K$의 갈루아 군이 아벨군이면 $M$의 갈루아 군도 아벨군이고, $K$의 $\operatorname{Frob}_p$를 $M$으로 제한한 것은 $M$의 $\operatorname{Frob}_p$이다.
4. (부분체에서 완전히 갈라질 조건) (3)의 가정에서, $p$가 $M$에서 완전히 갈라지는 것은 정확히 $\operatorname{Frob}_Q \in \operatorname{Aut}(K/M)$일 때이다.
5. (이차 부분체) $K$가 갈루아 수체이고 $p$가 $K$에서 분기하지 않으며, $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $\sqrt{d} \in K$라 하자. $Q$가 $p$ 위의 $\mathcal{O}_K$의 소 아이디얼이라 하자. "갈라진다"와 "관성이다"는 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 것이다.
   - (i) $\operatorname{Frob}_Q(\sqrt{d}) = \sqrt{d}$인 것은 정확히 $p$가 $\mathcal{O}_d$에서 갈라질 때이고, $\operatorname{Frob}_Q(\sqrt{d}) = -\sqrt{d}$인 것은 정확히 $p$가 $\mathcal{O}_d$에서 관성일 때이다.
   - (ii) $p$가 홀수이면 $p \nmid d$이고, [[legendre-symbol|르장드르 기호]]로
     $$
     \operatorname{Frob}_Q(\sqrt{d}) = \iota\!\left(\left(\tfrac{d}{p}\right)\right)\sqrt{d}
     $$
     이다.
:::

:::english
Subfields of number fields and the degree $[K : M]$, rings of integers, the prime below a prime ideal, residue fields, ramification indices, residue degrees, ramification, complete splitting, Galois number fields and Galois groups, prime ideals above $p$, $\operatorname{Frob}_Q$, and $\operatorname{Frob}_p$ are as in the corresponding entries. The phrase "prime ideal above $p$" is also used in number fields that are not Galois, for a nonzero prime ideal such that $p$ is the prime below it.

$K$ and $M$ are number fields with $M \subseteq K$, and $p$ is a prime number.

1. (Taking prime ideals down to a subfield) Let $Q$ be a nonzero prime ideal of $\mathcal{O}_K$ and let $P = Q \cap M$.
   - (i) We have $P = Q \cap \mathcal{O}_M$, $P$ is a nonzero prime ideal of $\mathcal{O}_M$, and the prime below $P$ is the prime below $Q$.
   - (ii) There is exactly one function $\mathcal{O}_M/P \to \mathcal{O}_K/Q$ sending $x + P$ to $x + Q$ for every $x \in \mathcal{O}_M$, and it is an injective ring homomorphism sending $1$ to $1$. The number $f_P$ divides $f_Q$.
   - (iii) Every nonzero prime ideal of $\mathcal{O}_M$ is $Q \cap M$ for some nonzero prime ideal $Q$ of $\mathcal{O}_K$.
2. (Inheriting ramification and splitting) If $p$ does not ramify in $K$, it does not ramify in $M$. If $p$ splits completely in $K$, it splits completely in $M$.
3. (Restriction of Frobenius elements) Suppose that $K$ and $M$ are both Galois number fields and that $p$ does not ramify in $K$. If $Q$ is a prime ideal of $\mathcal{O}_K$ above $p$ and $P = Q \cap M$, then $\operatorname{Frob}_Q|_M = \operatorname{Frob}_P$. If the Galois group of $K$ is abelian, so is that of $M$, and the restriction to $M$ of $\operatorname{Frob}_p$ of $K$ is $\operatorname{Frob}_p$ of $M$.
4. (When a prime splits completely in the subfield) Under the assumptions of (3), $p$ splits completely in $M$ exactly when $\operatorname{Frob}_Q \in \operatorname{Aut}(K/M)$.
5. (Quadratic subfields) Let $K$ be a Galois number field in which $p$ does not ramify, and let $d$ be a squarefree integer other than $1$ with $\sqrt{d} \in K$. Let $Q$ be a prime ideal of $\mathcal{O}_K$ above $p$. Splitting and inertness in $\mathcal{O}_d$ are as in the entry on primes in quadratic rings of integers.
   - (i) $\operatorname{Frob}_Q(\sqrt{d}) = \sqrt{d}$ exactly when $p$ splits in $\mathcal{O}_d$, and $\operatorname{Frob}_Q(\sqrt{d}) = -\sqrt{d}$ exactly when $p$ is inert in $\mathcal{O}_d$.
   - (ii) If $p$ is odd, then $p \nmid d$ and, with the Legendre symbol, $\operatorname{Frob}_Q(\sqrt{d}) = \iota\!\left(\left(\tfrac{d}{p}\right)\right)\sqrt{d}$.
:::

## 직관

$K$의 정수환에서 소 아이디얼 $Q$로 계산하는 사람이 $M$의 원소만 다룬다면, 그 사람이 보는 것은 $Q \cap M$으로 하는 계산입니다. $Q$를 법으로 $0$인지 아닌지가 그대로 $Q \cap M$을 법으로 $0$인지 아닌지이기 때문입니다. 그래서 큰 체의 소 아이디얼은 부분체에 소 아이디얼을 하나씩 남기고, 잔류체는 잔류체 안에 들어갑니다.

프로베니우스 원소도 똑같이 내려옵니다. $\operatorname{Frob}_Q$는 $Q$를 법으로 $p$제곱과 같으므로 $M$의 원소에서만 보면 $Q \cap M$을 법으로 $p$제곱과 같습니다. 그런 원소는 하나뿐이므로 그것이 $M$의 프로베니우스 원소입니다.

이 사실은 큰 체에서 한 번 계산한 것을 여러 부분체에 나누어 쓰게 해 줍니다. 큰 체에서 프로베니우스 원소를 알면, 그것이 어떤 부분체의 원소를 모두 고정하는지만 보고 그 부분체에서 $p$가 완전히 갈라지는지 알 수 있습니다. 이차 부분체에서는 $\sqrt{d}$의 부호 하나로 정해지고, $p$가 홀수이면 그것이 르장드르 기호입니다.

## 증명

:::idea
(1)의 (iii)만 품이 듭니다. $P$가 어느 $Q \cap M$도 아니라면, $P$에는 속하고 $Q \cap M$들을 법으로는 $1$인 원소를 잡아 노름을 $M$과 $K$에서 견줍니다. (3)은 합동식을 만족하는 원소가 하나뿐이라는 것에서 나오고, (4)와 (5)는 (3)을 읽은 것입니다.
:::

:::hint
(1)의 (iii)에서 $x \in P$이면 $p$는 $\operatorname{Nm}_M(x)$를 나누고, 그 거듭제곱인 $\operatorname{Nm}_K(x)$도 나눕니다. 그러면 $x\mathcal{O}_K$의 분해에 $p$ 위의 소 아이디얼이 나옵니다.
:::

:::proof
**(1)** (i) $Q \subseteq \mathcal{O}_K$이고 수체의 정수환의 (5)에 의해 $\mathcal{O}_K \cap M = \mathcal{O}_M$이므로 $Q \cap M = Q \cap \mathcal{O}_M$이다. 이것은 $\mathcal{O}_M$의 아이디얼이고, $1 \notin Q$이므로 $\mathcal{O}_M$과 다르다. $x, y \in \mathcal{O}_M$이고 $xy \in P$이면 $xy \in Q$이므로 $x \in Q$이거나 $y \in Q$이고, 따라서 $x \in P$이거나 $y \in P$이다. $q$를 $Q$ 아래의 소수라 하면 $\iota(q) \in Q \cap \mathcal{O}_M = P$이므로 $P \ne \{0\}$이고, 수체의 정수환에서 소수의 분해의 (1)에 의해 $q$는 $P$ 아래의 소수이다.

(ii) 포함 함수 $\mathcal{O}_M \to \mathcal{O}_K$는 $P$를 $Q$ 안으로 보내므로 [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (4)에 의해 그런 함수가 정확히 하나 있고 환 준동형이다. $x \in \mathcal{O}_M$이고 $x + Q = 0$이면 $x \in Q \cap \mathcal{O}_M = P$이므로 단사이다. 그 상은 유한체 $\mathcal{O}_K/Q$의 부분체이고 원소가 $|\mathcal{O}_M/P| = q^{f_P}$개이다. $|\mathcal{O}_K/Q| = q^{f_Q}$이므로 [[order-of-a-finite-field|유한체의 원소 개수]]의 (5)에 의해 $f_P$는 $f_Q$를 나눈다.

(iii) $P$가 $\{0\}$이 아닌 $\mathcal{O}_M$의 소 아이디얼이고 그 아래의 소수가 $p$라 하자. $p$ 위의 $\mathcal{O}_K$의 소 아이디얼을 모두 늘어놓은 열을 $Q_1, \dots, Q_g$라 하면 $g \ge 1$이다. 모든 $j$에서 $Q_j \cap M \ne P$라고 하자. 집합 $\{Q_j \cap M : 1 \le j \le g\}$의 원소와 $P$를 겹치지 않게 늘어놓으면 (i)에 의해 서로 다른 $\{0\}$이 아닌 $\mathcal{O}_M$의 소 아이디얼의 열이고, [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]]의 (5)에 의해 쌍마다 서로소이다. [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해 $x \in P$이고 모든 $j$에서 $x - 1 \in Q_j \cap M$인 $x \in \mathcal{O}_M$이 있다. $x = 0$이면 $-1 \in Q_1$이 되므로 $x \ne 0$이다.

수체의 정수환의 (8)의 (ii)에 의해 $\iota(\operatorname{Nm}_M(x))$는 $x$에 $\mathcal{O}_M$의 원소를 곱한 것이므로 $P$에 속하고, 따라서 $p \mid \operatorname{Nm}_M(x)$이다. [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (4)의 (i)에 의해 $\operatorname{Nm}_K(x) = \operatorname{Nm}_M(x)^{[K : M]}$이고 $[K : M] \ge 1$이므로 $p \mid \operatorname{Nm}_K(x)$이다. [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (2)의 (ii)에 의해 $[\mathcal{O}_K : x\mathcal{O}_K] = |\operatorname{Nm}_K(x)|$이다. $x\mathcal{O}_K$를 소 아이디얼의 곱으로 쓰면 [[norm-of-a-product-of-ideals|수체의 아이디얼의 노름의 곱셈성]]의 (2)에 의해 이 수는 그 소 아이디얼들의 노름의 곱이므로, 노름이 $p$로 나누어떨어지는 소 아이디얼 $Q$가 그 가운데 있다. $Q$의 노름은 $Q$ 아래의 소수의 거듭제곱이므로 그 소수는 $p$이고, $Q = Q_j$인 $j$가 있다. $x \in x\mathcal{O}_K \subseteq Q_j$이고 $x - 1 \in Q_j$이므로 $1 \in Q_j$가 되어 모순이다.

**(2)** 첫 문장은 [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]의 (5)의 (iii)이다. $p$가 $K$에서 완전히 갈라진다고 하자. $p$는 $K$에서 분기하지 않으므로 $M$에서도 분기하지 않고, $p$ 위의 $\mathcal{O}_M$의 모든 소 아이디얼 $P$에서 $e_P = 1$이다. (1)의 (iii)에 의해 $P = Q \cap M$인 $\mathcal{O}_K$의 소 아이디얼 $Q$가 있고 (i)에 의해 $Q$는 $p$ 위에 있으므로 $f_Q = 1$이다. (1)의 (ii)에 의해 $f_P = 1$이다. 수체의 정수환에서 소수의 분해의 (5)의 (ii)에 의해 $p$는 $M$에서 완전히 갈라진다.

**(3)** (2)에 의해 $p$는 $M$에서 분기하지 않고, (1)의 (i)에 의해 $P$는 $p$ 위의 $\mathcal{O}_M$의 소 아이디얼이므로 $\operatorname{Frob}_P$가 있다. 갈루아 수체의 (4)에 의해 $\operatorname{Frob}_Q|_M$은 $M$의 갈루아 군의 원소이다. $x \in \mathcal{O}_M$이면 $\operatorname{Frob}_Q(x) - x^p$은 $Q$에 속하고 $M$에도 속하므로 $P$에 속한다. 프로베니우스 원소의 유일성에 의해 $\operatorname{Frob}_Q|_M = \operatorname{Frob}_P$이다.

$K$의 갈루아 군이 아벨군이면, 갈루아 수체의 (4)의 전사 준동형에 의해 $M$의 갈루아 군도 아벨군이다. 이때 $\operatorname{Frob}_Q$와 $\operatorname{Frob}_P$가 각각 $K$와 $M$의 $\operatorname{Frob}_p$이다.

**(4)** 프로베니우스 원소의 (3)에 의해 $p$가 $M$에서 완전히 갈라지는 것은 $\operatorname{Frob}_P$가 $M$의 항등함수인 것과 같고, (3)에 의해 이것은 $\operatorname{Frob}_Q$가 $M$의 원소를 모두 고정하는 것과 같다.

**(5)** [[quadratic-field|이차 수체]] $M = \iota(\mathbb{Q})(\sqrt{d})$는 $K$에 포함되는 갈루아 수체이다(갈루아 수체의 (7)의 (i)). (3)에 의해 $\operatorname{Frob}_Q(\sqrt{d})$는 $M$의 $\operatorname{Frob}_p$의 $\sqrt{d}$에서의 값이므로, 두 진술은 프로베니우스 원소의 (7)이다. $M$의 항등함수와 $\sigma_d$는 $\sqrt{d}$에서의 값 $\sqrt{d}$와 $-\sqrt{d}$로 구별된다.
:::

## 예시와 반례

:::example[$\iota(\mathbb{Q})(\sqrt{2}, \sqrt{5})$에서 소수의 분해]
$K = \iota(\mathbb{Q})(\sqrt{2}, \sqrt{5})$는 차수가 $4$인 갈루아 수체이고 갈루아 군은 아벨군이며, 자기동형은 $\sqrt{2}$와 $\sqrt{5}$에서의 부호로 정해집니다. $(X^2 - 2)(X^2 - 5)$의 서로 다른 두 근의 차는 부호를 빼면 $2\sqrt{2}$, $2\sqrt{5}$, $\sqrt{5} + \sqrt{2}$, $\sqrt{5} - \sqrt{2}$이고, 뒤의 둘의 곱은 $3$입니다. [[decomposition-group-maps-onto-residue-galois-group|분해군에서 잔류체의 자기동형군으로 가는 준동형]]의 (6)에 의해 $2$, $3$, $5$가 아닌 소수는 $K$에서 분기하지 않습니다. (5)로 프로베니우스 원소를 구합니다.

- $p = 7$: $\left(\frac{2}{7}\right) = 1$, $\left(\frac{5}{7}\right) = -1$이므로 $\operatorname{Frob}_7$은 $\sqrt{2}$를 고정하고 $\sqrt{5}$의 부호를 바꿉니다. 위수가 $2$이므로 $f = 2$, $g = 2$입니다.
- $p = 13$: 두 르장드르 기호가 모두 $-1$입니다. $\operatorname{Frob}_{13}$은 $\sqrt{10} = \sqrt{2}\sqrt{5}$를 고정하므로, $13$은 $\iota(\mathbb{Q})(\sqrt{10})$에서 완전히 갈라지고 다른 두 이차 부분체에서는 관성입니다.
- $p = 31$: 두 기호가 모두 $1$입니다. $\operatorname{Frob}_{31} = i_K$이고 $31$은 $K$에서 완전히 갈라집니다.
:::

:::example[$X^3 - 2$의 근을 모두 붙인 체의 이차 부분체]
$L$이 $X^3 - 2$의 근 전체를 붙인 체이고 서로 다른 두 근의 비를 $w$라 하면 $w^2 + w + 1 = 0$입니다. $(2w + 1)^2 = -3$이므로 $\sqrt{-3} \in L$입니다. 프로베니우스 원소의 예시에서 $5$ 위의 $\operatorname{Frob}_Q$는 근 둘을 맞바꾸고 $7$ 위의 것은 세 근을 돌렸습니다. (5)로 보면 $\left(\frac{-3}{5}\right) = -1$이므로 앞의 것은 $\sqrt{-3}$의 부호를 바꾸고, $\left(\frac{-3}{7}\right) = 1$이므로 뒤의 것은 $\sqrt{-3}$을 고정합니다.
:::

:::counterexample[부분체에서만 완전히 갈라지는 소수]
(2)의 역은 성립하지 않습니다. 위의 $K = \iota(\mathbb{Q})(\sqrt{2}, \sqrt{5})$에서 $7$은 부분체 $\iota(\mathbb{Q})(\sqrt{2})$에서 완전히 갈라지지만 $K$에서는 $f = 2$이므로 완전히 갈라지지 않습니다. $\operatorname{Frob}_7$이 $\sqrt{2}$는 고정하고 $\sqrt{5}$는 고정하지 않기 때문입니다.
:::

:::counterexample[갈루아 수체가 아닌 부분체로 제한하면 부분체를 벗어날 수 있다]
(3)에서 $M$이 갈루아 수체라는 가정은 뺄 수 없습니다. $L$이 $X^3 - 2$의 근 전체를 붙인 체이고 $Q$가 $5$ 위의 소 아이디얼이면 $\operatorname{Frob}_Q$는 어떤 두 근 $\gamma$, $\delta$를 맞바꿉니다. $M = \iota(\mathbb{Q})(\gamma)$에 속하는 $X^3 - 2$의 근은 $\gamma$뿐이므로 $\operatorname{Frob}_Q(\gamma) = \delta \notin M$이고, $\operatorname{Frob}_Q$의 $M$으로의 제한은 $M$의 자기동형이 아닙니다.
:::

## 확인 질문

:::check[$M = \iota(\mathbb{Q})$이면 (1)의 $P$는 무엇인가?]
$\mathcal{O}_M = \iota(\mathbb{Z})$이고, $q$가 $Q$ 아래의 소수이면 $P = Q \cap \iota(\mathbb{Z}) = \iota(q\mathbb{Z})$입니다. 곧 (1)의 (i)은 아래의 소수를 정하는 등식이고, (iii)은 모든 소수 $q$ 위에 소 아이디얼이 있다는 것입니다.
:::

:::check[$p$가 두 이차 부분체 $\iota(\mathbb{Q})(\sqrt{2})$와 $\iota(\mathbb{Q})(\sqrt{5})$에서 완전히 갈라지면 $\iota(\mathbb{Q})(\sqrt{2}, \sqrt{5})$에서도 완전히 갈라지는가?]
그렇습니다. 두 체에서 완전히 갈라지는 $p$는 $2$도 $5$도 아닙니다. $\left(\frac{2}{3}\right) = -1$이므로 $3$도 아닙니다. 따라서 $p$는 큰 체에서 분기하지 않고, (5)에 의해 $\operatorname{Frob}_p$는 $\sqrt{2}$와 $\sqrt{5}$를 모두 고정하므로 항등원입니다. 프로베니우스 원소의 (3)에 의해 $p$는 큰 체에서 완전히 갈라집니다.
:::
