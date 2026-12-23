---
title: 수체의 아이디얼의 노름의 곱셈성
title_en: Multiplicativity of the Norm of Ideals
aliases: [아이디얼 노름의 곱셈성, 류수가 1 일 조건, multiplicativity of the ideal norm, class number one, norm of a product of ideals]
kind: theorem
field: number-theory
msc: ["11R04", "11R29"]
level: undergrad
summary: "수체의 정수환에서 두 아이디얼의 곱의 노름은 노름의 곱이다. 따라서 아이디얼의 노름은 소 아이디얼 분해에 나오는 소 아이디얼의 노름을 횟수만큼 곱한 것이다. 정수환이 주 아이디얼 정역인 것, 유일 인수분해 정역인 것, 류수가 1 인 것은 모두 같은 말이다."
requires: [number-field, ring-of-integers-of-a-number-field, units-of-a-number-field, norm-of-an-ideal, cancellation-of-ideals, class-group-of-a-number-field, factorization-into-prime-ideals, ideal, product-of-ideals, product-of-finitely-many-ideals, maximal-and-prime-ideals, comaximal-ideals, quotient-ring, first-isomorphism-theorem, group-homomorphism, divisibility-in-integral-domains, polynomial-ring-over-ufd-is-ufd, principal-ideal-domain, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, factorization-into-irreducibles, finite-products-in-a-commutative-ring, finite-product, greatest-common-divisor, norm-and-trace-in-a-number-field, quadratic-field, multiplicativity-of-ideal-norm, class-number-one-iff-pid-iff-ufd]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "6.3절 Norms of Ideals, Proposition 6.3.4 와 증명 p.75; 20장 Exercises, 22 p.204"
    checked: original
    note: "출처는 분수 아이디얼에서 곱셈성을 진술하고, 서로소인 경우를 중국인의 나머지 정리로, 소 아이디얼의 거듭제곱을 이웃한 거듭제곱의 몫이 𝒪_K/𝔭 와 동형이라는 것으로 보인다. (1)은 그 뒤의 것과 같은 논법을 아무 아이디얼 I 와 IP 에 쓴 것이고, 중국인의 나머지 정리를 쓰지 않는다. 연습문제 22 는 2 의 세제곱근을 붙인 체에서 2, 3, 5 가 생성한 아이디얼을 분해하라고 한다. '세제곱근 2 를 붙인 체에서 6 의 노름'이 앞의 두 수의 분해를 쓴다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "9장 Ideals in a Number Ring, Theorem 45 p.48; 10장 Some Structure Theory for Ideals in a Number Ring, Proof of Theorem 45 p.57; 12장 Ideal-Class Group and the Class Number, p.69; 13장 Ramification and Degree, Lemma 81 p.74 와 증명 pp.75–76; 16장 Computing the Ideal-Class Group in Quadratic Fields, Lemma 95 (i) p.91"
    checked: original
    note: "Lemma 95 의 (i)이 곱셈성이다. Lemma 81 의 증명은 P 의 이웃한 두 거듭제곱의 차에서 원소 α 를 잡고 α 를 곱하는 사상의 핵이 P 임을 보인다. (1)의 증명과 같은 논법이다. Theorem 45 는 수체의 정수환이 유일 인수분해 정역인 것과 주 아이디얼 정역인 것이 같다는 것이고, (5)의 증명에서 소 아이디얼이 소원으로 생성됨을 보이는 부분은 이 증명과 같은 길이다. p.69 는 유일 인수분해 정역인 것과 류수가 1 인 것이 같다고 적는다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/RingTheory/Ideal/Norm/AbsNorm.lean: cardQuot_pow_of_prime :161–191, cardQuot_mul :195–207"
    checked: original
    note: "cardQuot_pow_of_prime 은 소 아이디얼의 거듭제곱의 노름이고 cardQuot_mul 이 (2)에 해당한다. 출처는 서로소인 경우와 소 아이디얼의 거듭제곱의 경우를 합쳐서 곱셈성을 얻는다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, The ideal norm 절, Lemma [Properties of the absolute norm] (b) alg-NT/dedekind.tex:664–674, Unique factorization works 절의 끝 문단 :378–386; Minkowski bound and class groups 장, remark alg-NT/classgrp.tex:665–667"
    checked: original
    note: "Lemma 의 (b)가 곱셈성이고 증명하지 않는다. remark 는 류군이 자명하면 정수환이 주 아이디얼 정역이고 따라서 유일 인수분해 정역이라는 것으로, (5)의 한 방향이다. 378–386행은 데데킨트 정역이 주 아이디얼 정역이면 유일 인수분해 정역임을 보이고 역도 참이라고 적는다. 역시 (5)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체는 [[number-field|수체]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 것이다. 아이디얼의 노름 $[\mathcal{O}_K : I]$는 [[norm-of-an-ideal|정수환의 아이디얼과 노름]], 아이디얼의 유한 곱과 거듭제곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]], 소 아이디얼 분해와 나오는 횟수는 [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]], 서로소인 아이디얼은 [[comaximal-ideals|서로소인 아이디얼]]의 것이다. 류수 $|\operatorname{Cl}_K|$는 [[class-group-of-a-number-field|수체의 아이디얼 류군]], 주 아이디얼 정역은 [[principal-ideal-domain|주 아이디얼 정역]], 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]], 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다.

$K$는 수체이고, $I$와 $J$는 $\{0\}$이 아닌 $\mathcal{O}_K$의 아이디얼이다.

1. (소 아이디얼 하나를 곱하기) $P$가 $\{0\}$이 아닌 소 아이디얼이고 $I/IP = \{x + IP : x \in I\}$라 하자. $IP \ne I$이고, $\alpha \in I$이고 $\alpha \notin IP$이면 $I = \alpha\mathcal{O}_K + IP$이며, $x + P$에 $\alpha x + IP$를 대응시키는 함수는 $\mathcal{O}_K/P$에서 $I/IP$로의 전단사이고 덧셈을 지킨다. 특히 $|I/IP| = [\mathcal{O}_K : P]$이다.
2. (곱셈성)
   $$
   [\mathcal{O}_K : IJ] = [\mathcal{O}_K : I]\,[\mathcal{O}_K : J]
   $$
   이다. $r$이 $0$ 이상인 정수이고 $I_1, \dots, I_r$이 $\{0\}$이 아닌 아이디얼의 열이면 $[\mathcal{O}_K : I_1 \cdots I_r]$은 $[\mathcal{O}_K : I_1], \dots, [\mathcal{O}_K : I_r]$의 곱이다($r = 0$이면 $1$). 특히 $0$ 이상인 정수 $k$에서 $[\mathcal{O}_K : I^k] = [\mathcal{O}_K : I]^k$이다.
3. (분해로 구한 노름) $P_1, \dots, P_g$가 서로 다른 $\{0\}$이 아닌 소 아이디얼이고 $e_1, \dots, e_g$가 자연수이며 $I = P_1^{e_1} \cdots P_g^{e_g}$이면
   $$
   \begin{aligned}
   &[\mathcal{O}_K : I] \\
   &\quad = [\mathcal{O}_K : P_1]^{e_1} \cdots [\mathcal{O}_K : P_g]^{e_g}
   \end{aligned}
   $$
   이다.
4. (노름이 서로소) $[\mathcal{O}_K : I]$와 $[\mathcal{O}_K : J]$가 서로소인 자연수이면 $I$와 $J$는 서로소이다.
5. (류수가 $1$일 조건) 다음 세 조건은 서로 동치이다.
   - (가) $|\operatorname{Cl}_K| = 1$이다.
   - (나) $\mathcal{O}_K$는 주 아이디얼 정역이다.
   - (다) $\mathcal{O}_K$는 유일 인수분해 정역이다.
6. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, (2)와 (5)는 [[multiplicativity-of-ideal-norm|아이디얼의 노름의 곱셈성]]과 [[class-number-one-iff-pid-iff-ufd|류수가 1 일 조건]]의 같은 진술과 같은 말이다.
:::

:::english
Number fields, $\mathcal{O}_K$, the norm $[\mathcal{O}_K : I]$, finite products and powers of ideals, prime ideal factorizations, comaximal ideals, the class number $|\operatorname{Cl}_K|$, principal ideal domains, unique factorization domains, and prime elements are as in the corresponding entries.

Let $K$ be a number field and let $I$ and $J$ be nonzero ideals of $\mathcal{O}_K$.

1. (Multiplying by one prime ideal) Let $P$ be a nonzero prime ideal and $I/IP = \{x + IP : x \in I\}$. Then $IP \ne I$. If $\alpha \in I$ and $\alpha \notin IP$, then $I = \alpha\mathcal{O}_K + IP$, and the map sending $x + P$ to $\alpha x + IP$ is a bijection from $\mathcal{O}_K/P$ to $I/IP$ that preserves addition. In particular $|I/IP| = [\mathcal{O}_K : P]$.
2. (Multiplicativity)
   $$
   [\mathcal{O}_K : IJ] = [\mathcal{O}_K : I]\,[\mathcal{O}_K : J] .
   $$
   If $r \ge 0$ is an integer and $I_1, \dots, I_r$ is a sequence of nonzero ideals, then $[\mathcal{O}_K : I_1 \cdots I_r]$ is the product of $[\mathcal{O}_K : I_1], \dots, [\mathcal{O}_K : I_r]$, which is $1$ for $r = 0$. In particular $[\mathcal{O}_K : I^k] = [\mathcal{O}_K : I]^k$ for every integer $k \ge 0$.
3. (The norm from the factorization) If $P_1, \dots, P_g$ are distinct nonzero prime ideals, $e_1, \dots, e_g$ are positive integers and $I = P_1^{e_1} \cdots P_g^{e_g}$, then
   $$
   \begin{aligned}
   &[\mathcal{O}_K : I] \\
   &\quad = [\mathcal{O}_K : P_1]^{e_1} \cdots [\mathcal{O}_K : P_g]^{e_g} .
   \end{aligned}
   $$
4. (Coprime norms) If $[\mathcal{O}_K : I]$ and $[\mathcal{O}_K : J]$ are coprime positive integers, then $I$ and $J$ are comaximal.
5. (Class number one) The following three conditions are equivalent.
   - (a) $|\operatorname{Cl}_K| = 1$.
   - (b) $\mathcal{O}_K$ is a principal ideal domain.
   - (c) $\mathcal{O}_K$ is a unique factorization domain.
6. (Quadratic fields) If $d$ is a squarefree integer other than $1$ and $K = \iota(\mathbb{Q})(\sqrt{d})$, then (2) and (5) say the same as the corresponding statements for the quadratic ring of integers.
:::

## 직관

노름은 $I$를 옮긴 조각이 정수환을 덮는 데 몇 개나 필요한지 세는 수입니다. $IP$는 $I$보다 더 성깁니다. 정수환을 $I$의 조각으로 먼저 나누고, 각 조각을 다시 $IP$의 조각으로 나눈다고 생각해 보세요. 그러면 $[\mathcal{O}_K : IP]$는 $[\mathcal{O}_K : I]$에 "$I$ 하나에 든 $IP$의 조각 수"를 곱한 것입니다.

그 조각 수가 $[\mathcal{O}_K : P]$와 같다는 것이 핵심입니다. $I$에는 들고 $IP$에는 들지 않는 원소 $\alpha$를 잡아 $\alpha$를 곱하면, 정수환 안의 $P$의 모습이 $I$ 안의 $IP$의 모습으로 그대로 옮겨집니다. $I$가 주 아이디얼 $\alpha\mathcal{O}_K$이면 당연한 일입니다. 주 아이디얼이 아니어도 $IP$만큼의 차이를 무시하면 $I$는 $\alpha\mathcal{O}_K$와 구별되지 않습니다. $I$와 $IP$ 사이에 다른 아이디얼이 들어갈 틈이 없기 때문입니다.

(5)는 원소의 세계와 아이디얼의 세계를 잇습니다. 주 아이디얼 정역이면 유일 인수분해 정역인 것은 놀랍지 않습니다. 그 역은 아무 정역에서나 성립하는 사실이 아닙니다. 수체의 정수환에서는 $\{0\}$이 아닌 소 아이디얼이 모두 극대라서, 소원이 하나라도 들어 있는 소 아이디얼은 그 소원이 통째로 생성합니다.

## 증명

:::idea
(1)에서는 $\alpha\mathcal{O}_K + IP$가 $IP$와 $I$ 사이에 있는 아이디얼이라는 것을 "품으면 나눈다"로 읽습니다. 그런 아이디얼은 $IL$ 꼴이고 $P \subseteq L$이므로 $L$은 $P$이거나 정수환입니다. (2)는 $J$의 소 아이디얼 분해의 길이에 대한 귀납입니다. (5)에서 어려운 쪽은 유일 인수분해 정역이면 주 아이디얼 정역이라는 것이고, 소 아이디얼마다 그 안의 소원을 찾습니다.
:::

:::hint
$\alpha x \in IP$인 $x \in \mathcal{O}_K$ 전체는 아이디얼입니다. $P$를 포함할까요? $1$을 품을까요?
:::

:::hint
(5)에서 $P$에 드는 $0$이 아닌 원소를 기약원의 곱으로 쓰면, $P$가 소 아이디얼이므로 그 기약원 가운데 하나가 $P$에 듭니다.
:::

:::proof
$\mathcal{O} = \mathcal{O}_K$로 쓰고, "소거의 항목"은 [[cancellation-of-ideals|수체의 정수환에서 아이디얼의 소거와 나눔]], "노름의 항목"은 정수환의 아이디얼과 노름, "분해의 항목"은 수체의 정수환에서 아이디얼의 유일 인수분해를 뜻한다. 노름의 항목의 (6)의 (i)에 의해 $\{0\}$이 아닌 소 아이디얼은 극대 아이디얼이다.

**(1)** $IP = I$이면 소거의 항목의 (1)에 의해 $P = \mathcal{O}$인데 $P$는 진아이디얼이다. 따라서 $IP \ne I$이고, $IP \subseteq I$이므로 $\alpha \in I$, $\alpha \notin IP$인 $\alpha$가 있다. 그런 $\alpha$를 하나 잡자.

$A = \alpha\mathcal{O} + IP$는 $IP \subseteq A \subseteq I$인 아이디얼이다. $A \ne \{0\}$이고 소거의 항목의 (6)에 의해 $A = IL$인 아이디얼 $L$이 있다. $IP \subseteq IL$이므로 소거의 항목의 (5)에 의해 $P \subseteq L$이다. $P$가 극대 아이디얼이므로 $L = P$이거나 $L = \mathcal{O}$이다. $L = P$이면 $\alpha \in A = IP$가 되어 어긋난다. 따라서 $L = \mathcal{O}$이고 $A = I$이다.

$x \in \mathcal{O}$에 $\alpha x + IP$를 대응시키는 함수 $\varphi : \mathcal{O} \to \mathcal{O}/IP$는 덧셈군의 준동형이다. $I = \alpha\mathcal{O} + IP$이므로 그 상은 $\{y + IP : y \in I\} = I/IP$이다. 그 핵 $\{x \in \mathcal{O} : \alpha x \in IP\}$는 아이디얼이고, $\alpha \in I$이므로 $P$를 포함하며, $\alpha \notin IP$이므로 $1$을 품지 않는다. $P$가 극대 아이디얼이므로 핵은 $P$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (1)에 의해 $x + P$에 $\alpha x + IP$를 대응시키는 함수는 $\mathcal{O}/P$에서 $I/IP$로의 군 동형사상이다. 따라서 $|I/IP| = |\mathcal{O}/P| = [\mathcal{O} : P]$이다.

**(2)** 먼저 $P$가 $\{0\}$이 아닌 소 아이디얼이면, 노름의 항목의 (3)의 (i)을 $IP \subseteq I$에 쓰고 (1)을 써서
$$
\begin{aligned}
[\mathcal{O} : IP] &= [\mathcal{O} : I] \cdot |I/IP| \\
&= [\mathcal{O} : I]\,[\mathcal{O} : P]
\end{aligned}
$$
를 얻는다. 분해의 항목의 (1)에 의해 $J = P_1 \cdots P_r$인 소 아이디얼의 열이 있다. $r$에 대한 귀납으로, 길이 $r$인 모든 소 아이디얼의 열에 대하여
$$
\begin{aligned}
&[\mathcal{O} : I P_1 \cdots P_r] \\
&\quad = [\mathcal{O} : I]\,[\mathcal{O} : P_1] \cdots [\mathcal{O} : P_r]
\end{aligned}
$$
이다. $r = 0$이면 분명하고, $r$에서 성립하면 위의 등식을 $I P_1 \cdots P_r$과 $P_{r+1}$에 써서 $r + 1$에서도 성립한다. $I = \mathcal{O}$로 두면 $[\mathcal{O} : J] = [\mathcal{O} : P_1] \cdots [\mathcal{O} : P_r]$이므로 $[\mathcal{O} : IJ] = [\mathcal{O} : I]\,[\mathcal{O} : J]$이다. 열의 곱에 대한 것은 다시 $r$에 대한 귀납이고, 모든 항이 $I$이면 거듭제곱에 대한 것이다.

**(3)** (2)에서 바로 나온다.

**(4)** $I + J = \mathcal{O}$가 아니라고 하자. $I + J$의 노름 $N$은 노름의 항목의 (3)의 (ii)에 의해 $1$보다 크고, $I \subseteq I + J$, $J \subseteq I + J$이므로 같은 항목의 (3)의 (i)에 의해 $I$의 노름과 $J$의 노름을 모두 나눈다. 두 노름은 서로소이므로 그럴 수 없다.

**(5)** (가)와 (나)가 동치라는 것은 수체의 아이디얼 류군의 (5)이다.

(나)이면 (다)이다: $a \in \mathcal{O}$가 $0$이 아니고 가역원이 아니라 하자. 분해의 항목의 (1)에 의해 $a\mathcal{O} = P_1 \cdots P_r$이고, $a\mathcal{O} \ne \mathcal{O}$이므로 $r \ge 1$이다. (나)에 의해 $P_k = \pi_k\mathcal{O}$인 $\pi_k \ne 0$이 있고, 정역의 나누어떨어짐과 기약원의 (7)과 (6)에 의해 $\pi_k$는 소원이고 기약원이다. 아이디얼의 유한 곱과 거듭제곱의 (7)에 의해 $a\mathcal{O} = (\pi_1 \cdots \pi_r)\mathcal{O}$이므로, 정역의 나누어떨어짐과 기약원의 (2)에 의해 $a = u\,\pi_1 \cdots \pi_r$인 가역원 $u$가 있다. [[factorization-into-irreducibles|기약원 분해]]의 (3)에 의해 $a$는 기약원 분해를 갖는다. 주 아이디얼 정역의 (6)에 의해 $\mathcal{O}$의 기약원은 모두 소원이다. [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (3)에 의해 $\mathcal{O}$는 유일 인수분해 정역이다.

(다)이면 (나)이다: 먼저 $P$가 $\{0\}$이 아닌 소 아이디얼이라 하자. $0$이 아닌 $z \in P$를 하나 잡자. $P$는 진아이디얼이므로 $z$는 가역원이 아니고, (다)에 의해 $z = \pi_1 \cdots \pi_r$인 기약원 $\pi_1, \dots, \pi_r$이 있다. $P$가 소 아이디얼이므로 어떤 $k$에서 $\pi_k \in P$이다. (아이디얼의 유한 곱과 거듭제곱의 (9)를 주 아이디얼들의 곱 $z\mathcal{O}$에 쓴다.) 기약원이 모두 소원이면 분해는 유일하다의 (2)에 의해 $\pi_k$는 소원이고, 정역의 나누어떨어짐과 기약원의 (7)에 의해 $\pi_k\mathcal{O}$는 $\{0\}$이 아닌 소 아이디얼이다. 이것은 극대 아이디얼이고 $\pi_k\mathcal{O} \subseteq P$이므로 $P = \pi_k\mathcal{O}$이다. 곧 $\{0\}$이 아닌 소 아이디얼은 모두 주 아이디얼이다.

$I$가 $\{0\}$이 아닌 아이디얼이면 분해의 항목의 (1)에 의해 $I$는 소 아이디얼의 유한 곱이고, 주 아이디얼의 유한 곱은 아이디얼의 유한 곱과 거듭제곱의 (7)에 의해 주 아이디얼이다. 빈 곱 $\mathcal{O} = 1\mathcal{O}$와 $\{0\} = 0\mathcal{O}$도 주 아이디얼이다. 따라서 $\mathcal{O}$는 주 아이디얼 정역이다.

**(6)** $\mathcal{O}_K = \mathcal{O}_d$이고, 노름의 항목의 (8)과 수체의 아이디얼 류군의 (7)에 의해 노름과 류수가 같다.
:::

## 예시와 반례

:::example[세제곱근 2 를 붙인 체에서 6 의 노름]
$\gamma = \iota(\sqrt[3]{2})$, $K = \iota(\mathbb{Q})(\gamma)$라 합시다. $\gamma^3 = 2$이므로 $\iota(2)\mathcal{O}_K = (\gamma\mathcal{O}_K)^3$이고, $\gamma\mathcal{O}_K$의 노름은 $2$이므로 (2)에서 $8 = 2^3$을 다시 얻습니다. 또 $(1 + \gamma)^3 = 3 + 3\gamma + 3\gamma^2 = 3(1 + \gamma + \gamma^2)$이고 $(\gamma - 1)(1 + \gamma + \gamma^2) = \gamma^3 - 1 = 1$이므로 $1 + \gamma + \gamma^2$은 가역원입니다. 따라서 $\iota(3)\mathcal{O}_K = ((1 + \gamma)\mathcal{O}_K)^3$이고 $(1 + \gamma)\mathcal{O}_K$의 노름은 $3$입니다. 두 노름이 소수이므로 $\gamma\mathcal{O}_K$와 $(1 + \gamma)\mathcal{O}_K$는 소 아이디얼이고
$$
\iota(6)\mathcal{O}_K = (\gamma\mathcal{O}_K)^3 ((1 + \gamma)\mathcal{O}_K)^3
$$
은 $\iota(6)\mathcal{O}_K$의 소 아이디얼 분해입니다. 노름은 $2^3 \cdot 3^3 = 6^3$입니다.
:::

:::counterexample[노름이 서로소가 아닌 서로소인 두 아이디얼]
(4)의 역은 성립하지 않습니다. $K = \iota(\mathbb{Q})(i)$에서 $(2 + i)\mathcal{O}_K$와 $(2 - i)\mathcal{O}_K$는 노름이 모두 $5$이지만 서로소입니다. 두 아이디얼의 합은 $(2 + i) + (2 - i) = 4$와 $5$를 품으므로 $1$을 품습니다.
:::

:::counterexample[유일 인수분해 정역이지만 주 아이디얼 정역이 아닌 환]
(5)에서 (다)이면 (나)라는 것은 수체의 정수환이라서 성립합니다. 다항식환 $\mathbb{Z}[X]$는 유일 인수분해 정역이지만([[polynomial-ring-over-ufd-is-ufd|UFD 위의 다항식환은 UFD 이다]]의 (2)), $2$와 $X$로 생성한 아이디얼 $P$는 주 아이디얼이 아닙니다. 생성원이 있다면 $2$의 약수이므로 $\pm 1$이나 $\pm 2$인데, $\pm 2$는 $X$를 나누지 않고, $P$의 다항식은 상수항이 모두 짝수라 $\pm 1$은 $P$에 들지 않습니다. 소원 $X$는 $P$에 들지만 $X\mathbb{Z}[X]$는 $\{0\}$이 아닌 소 아이디얼이면서 극대 아이디얼이 아니므로, 위의 증명에서 $P = \pi_k\mathcal{O}$라고 한 단계가 깨집니다.
:::

## 확인 질문

:::check[(2)를 주 아이디얼에 쓰면 어떤 익숙한 등식이 될까요?]
$\alpha$와 $\beta$가 $0$이 아니면 $(\alpha\mathcal{O}_K)(\beta\mathcal{O}_K) = \alpha\beta\mathcal{O}_K$이고 주 아이디얼의 노름은 생성원의 노름의 절댓값이므로, $|\operatorname{Nm}_K(\alpha\beta)| = |\operatorname{Nm}_K(\alpha)|\,|\operatorname{Nm}_K(\beta)|$입니다. 원소의 노름의 곱셈성에 절댓값을 붙인 것입니다.
:::

:::check[노름이 12 인 아이디얼의 소 아이디얼 분해에는 소 아이디얼이 몇 번 나올 수 있을까요?]
분해에 나오는 소 아이디얼의 노름을 모두 곱하면 $12 = 2^2 \cdot 3$입니다. 소 아이디얼 $P$는 $\iota([\mathcal{O}_K : P])$를 품으므로 그 소인수 가운데 하나인 소수 $p$의 $\iota(p)$를 품고, $P$의 노름은 $p$의 거듭제곱입니다. $\iota(p)\mathcal{O}_K$의 노름이 $p$의 거듭제곱이고 $P$의 노름이 그것을 나누기 때문입니다. 그러니 노름의 곱은 $2 \cdot 2 \cdot 3$이거나 $4 \cdot 3$이고, 소 아이디얼은 세 번이나 두 번 나옵니다. 어느 쪽이 실제로 있는지는 수체와 아이디얼에 따라 다릅니다.
:::

:::check[(1)의 증명에서 P 가 소 아이디얼이라는 것은 어디에 쓰일까요?]
두 번 쓰입니다. $IP$와 $I$ 사이의 아이디얼이 둘 중 하나와 같다는 것과, $\alpha x \in IP$인 $x$ 전체가 $P$라는 것입니다. 두 곳 모두 $P$가 극대 아이디얼이라는 꼴로 쓰입니다.
:::
