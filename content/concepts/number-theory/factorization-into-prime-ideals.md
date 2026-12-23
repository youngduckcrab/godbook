---
title: 수체의 정수환에서 아이디얼의 유일 인수분해
title_en: Unique Factorization of Ideals in a Ring of Integers
aliases: [아이디얼의 유일 인수분해, 소 아이디얼 분해, 데데킨트의 정리, unique factorization of ideals, prime ideal factorization, fundamental theorem of ideal theory]
kind: theorem
field: number-theory
msc: ["11R04", "11R27"]
level: undergrad
summary: "수체의 정수환의 영이 아닌 아이디얼은 모두 소 아이디얼의 곱이고, 그 분해는 곱하는 차례를 빼면 하나뿐이다. 소 아이디얼 P 가 I 의 분해에 나오는 횟수는 I 를 품는 P 의 거듭제곱 가운데 지수가 가장 큰 것으로 정해진다. 포함, 합, 교집합, 서로소, 거듭제곱인지를 모두 이 횟수로 읽을 수 있다."
requires: [number-field, ring-of-integers-of-a-number-field, norm-of-an-ideal, cancellation-of-ideals, ideal, product-of-ideals, product-of-finitely-many-ideals, comaximal-ideals, maximal-and-prime-ideals, strong-induction, well-ordering-principle, injective-surjective-bijective, finite-set, quadratic-field, existence-of-prime-ideal-factorization, unique-prime-ideal-factorization, non-unique-factorization-z-sqrt-minus-5, ideal-norm-examples]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "9장 Ideals in a Number Ring, Theorem 50 p.52, Proposition 55 와 증명 pp.54–55, Proposition 56 과 증명·multiplicity 의 정의 p.55, N.B. pp.55–56; 10장 Some Structure Theory for Ideals in a Number Ring, Corollary 58 과 Proposition 59 p.58, Corollary 60 p.59; 13장 Ramification and Degree, Lemma 82 와 증명 p.76; 8장 The Problem of Unique Factorization in a Number Ring, Proposition 40 과 그 뒤의 문장 p.45"
    checked: original
    note: "Theorem 50 이 이 정리이고 출처는 'Fundamental Theorem of Ideal Theory' 라 부른다. Proposition 55 는 존재를 아이디얼에 포함되는 소 아이디얼의 곱의 길이에 대한 귀납으로, Proposition 56 은 유일성을 소 아이디얼의 역을 곱해 하나씩 지우는 것으로 보인다. 이 항목은 존재를 노름에 대한 귀납으로, 유일성을 (2)의 횟수의 특징으로 보인다. multiplicity 는 (2)의 '나오는 횟수'이다. Proposition 59 의 (ii)는 두 아이디얼의 최대공약수를 지수의 작은 쪽으로 쓴 것으로, (4)의 합에 해당한다. Corollary 60 은 (5)와 같은 종류의 진술이다. 출처는 영이 아닌 진아이디얼만 분해하고, 이 항목은 𝒪_K 를 빈 곱으로 넣는다. N.B. 는 I 를 포함하는 소 아이디얼이 정확히 I 의 분해에 나오는 것들이라는 내용으로 (3)의 (iii), (iv)이다. Lemma 82 는 곱에서의 multiplicity 가 합이라는 것으로 (3)의 (i)이다. p.45 는 같은 환에서 21 이 두 가지로 분해된다는 것을 보인다. '√−5 를 붙인 체에서 6 의 분해'와 같은 발상이다."
  - ref: stein-algebraic-number-theory
    loc: "3.1절 Dedekind Domains, Theorem 3.1.11 과 증명 pp.46–47, Example 3.1.13 p.47; 20장 Exercises, 16 p.203"
    checked: original
    note: "출처는 소 아이디얼의 곱으로 쓸 수 없는 아이디얼 가운데 극대인 것을 잡고 분수 아이디얼의 역을 써서 존재를 보인다. Example 3.1.13 은 √−6 을 붙인 체에서 6 이 생성한 아이디얼을 분해한다. '√−5 를 붙인 체에서 6 의 분해'와 같은 종류의 예이다. 연습문제 16 은 √−6 을 붙인 체의 정수환에서 원소의 분해는 둘이고 아이디얼의 분해는 하나인 예를 찾으라고 한다. 같은 발상이다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Theorem [Prime factorization works] alg-NT/dedekind.tex:318–326, 그 뒤의 설명 :330–355; Motivation 절 :31–43; The factoring algorithm 절, example [Factoring 6 in the integers of ℚ(√−5)] :404–417"
    checked: original
    note: "정리는 분해의 존재와 유일성, 그리고 나누는 것을 지수로 비교하는 (3)의 (ii)를 함께 적는다. 완전한 증명은 적지 않고 방법을 설명한다. 31–43행과 404–417행은 √−5 를 붙인 체에서 6 이 생성한 아이디얼을 소 아이디얼 셋으로 분해하고, 2, 3, 1 + √−5, 1 − √−5 가 생성한 아이디얼의 분해도 적는다. '√−5 를 붙인 체에서 6 의 분해'와 같은 예이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/RingTheory/DedekindDomain/Ideal/Lemmas.lean: sup_mul_inf :307, isCoprime_iff_gcd :347, sup_eq_prod_inf_factors :396"
    checked: original
    note: "차례로 합과 교집합의 곱, 서로소의 판정, 합의 분해에 관한 것으로, (4)와 (5)에 해당하는 것을 데데킨트 정역에서 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체는 [[number-field|수체]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 것이다. 아이디얼, 합 $I + J$, 교집합은 [[ideal|아이디얼]], 유한 곱과 거듭제곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]], 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]], 서로소인 아이디얼은 [[comaximal-ideals|서로소인 아이디얼]]의 것이다. 아이디얼이 아이디얼을 나눈다는 것은 [[cancellation-of-ideals|수체의 정수환에서 아이디얼의 소거와 나눔]]의 것이다.

$K$는 수체이다. $I$와 $J$는 $\{0\}$이 아닌 $\mathcal{O}_K$의 아이디얼이고, $P$는 $\{0\}$이 아닌 $\mathcal{O}_K$의 소 아이디얼이다.

**정의.** $r$이 $0$ 이상인 정수이고 $P_1, \dots, P_r$이 $\{0\}$이 아닌 $\mathcal{O}_K$의 소 아이디얼의 열이며 $I = P_1 \cdots P_r$일 때, 이 열을 $I$의 **소 아이디얼 분해**(prime ideal factorization)라 한다. $r = 0$이면 $I = \mathcal{O}_K$이다. $P_k = P$인 $k \in \{1, \dots, r\}$의 개수를 $P$가 이 분해에 **나오는 횟수**라 한다.

1. (존재) $I$는 소 아이디얼 분해를 갖는다.
2. (유일성) $I$의 소 아이디얼 분해에 $P$가 나오는 횟수는 $I \subseteq P^e$인 $0$ 이상인 정수 $e$ 가운데 가장 큰 것이다. 따라서 이 횟수는 분해를 어떻게 잡아도 같고, 이것을 **$P$가 $I$의 분해에 나오는 횟수**라 한다. $P_1, \dots, P_r$과 $Q_1, \dots, Q_s$가 모두 $I$의 소 아이디얼 분해이면 $r = s$이고, 모든 $k$에서 $Q_{\tau(k)} = P_k$인 전단사 $\tau : \{1, \dots, r\} \to \{1, \dots, r\}$이 있다.
3. (횟수로 읽기)
   - (i) $P$가 $IJ$의 분해에 나오는 횟수는 $I$와 $J$의 분해에 나오는 횟수의 합이다. $k$가 $0$ 이상인 정수이면 $I^k$의 분해에 나오는 횟수는 $I$의 분해에 나오는 횟수의 $k$배이다.
   - (ii) $I \subseteq J$인 것은 정확히 모든 $P$에서 $P$가 $J$의 분해에 나오는 횟수가 $I$의 분해에 나오는 횟수 이하일 때이다. 특히 모든 $P$에서 두 횟수가 같으면 $I = J$이다.
   - (iii) $I \subseteq P$인 것은 정확히 $P$가 $I$의 분해에 나올 때, 곧 나오는 횟수가 $1$ 이상일 때이다. 그런 $P$는 유한 개이다.
   - (iv) 서로 다른 $P_1, \dots, P_g$와 자연수 $e_1, \dots, e_g$로 $I = P_1^{e_1} \cdots P_g^{e_g}$로 쓸 수 있다($g = 0$이면 $I = \mathcal{O}_K$). $I$를 이런 꼴로 쓰면 $P_1, \dots, P_g$는 $I$를 포함하는 $\{0\}$이 아닌 소 아이디얼 전체이고 $e_i$는 $P_i$가 나오는 횟수이다.
4. (합과 교집합) $P$가 $I + J$의 분해에 나오는 횟수는 $I$와 $J$의 분해에 나오는 두 횟수 가운데 크지 않은 쪽이고, $I \cap J$의 분해에 나오는 횟수는 작지 않은 쪽이다.
5. (서로소) $I$와 $J$가 서로소인 것은 정확히 $I \subseteq P$이고 $J \subseteq P$인 $P$가 없을 때이다. 특히 $P$와 $Q$가 서로 다른 $\{0\}$이 아닌 소 아이디얼이고 $a$, $b$가 $0$ 이상인 정수이면 $P^a$와 $Q^b$는 서로소이다.
6. (곱이 거듭제곱일 때) $k$와 $r$이 자연수이고 $I_1, \dots, I_r$이 어느 두 항도 서로소인 $\{0\}$이 아닌 아이디얼의 열이라 하자. $I_1 \cdots I_r = J^k$이면 모든 $i$에서 $I_i = L_i^k$인 아이디얼 $L_i$가 정확히 하나 있다.
7. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면, 위의 소 아이디얼 분해와 나오는 횟수는 [[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]와 [[unique-prime-ideal-factorization|소 아이디얼 분해의 유일성]]의 것과 같다.
:::

:::english
Number fields, $\mathcal{O}_K$, ideals, sums, intersections, finite products and powers of ideals, prime ideals, comaximal ideals, and divisibility of ideals are as in the corresponding entries.

Let $K$ be a number field, let $I$ and $J$ be nonzero ideals of $\mathcal{O}_K$, and let $P$ be a nonzero prime ideal of $\mathcal{O}_K$.

**Definition.** If $r \ge 0$ is an integer and $P_1, \dots, P_r$ is a sequence of nonzero prime ideals of $\mathcal{O}_K$ with $I = P_1 \cdots P_r$, this sequence is a **prime ideal factorization** of $I$. For $r = 0$ this means $I = \mathcal{O}_K$. The number of $k \in \{1, \dots, r\}$ with $P_k = P$ is the **number of times** $P$ occurs in the factorization.

1. (Existence) $I$ has a prime ideal factorization.
2. (Uniqueness) The number of times $P$ occurs in a prime ideal factorization of $I$ is the largest integer $e \ge 0$ with $I \subseteq P^e$. Hence it is the same for every factorization of $I$. If $P_1, \dots, P_r$ and $Q_1, \dots, Q_s$ are prime ideal factorizations of $I$, then $r = s$ and there is a bijection $\tau : \{1, \dots, r\} \to \{1, \dots, r\}$ with $Q_{\tau(k)} = P_k$ for all $k$.
3. (Reading off multiplicities)
   - (i) The number of times $P$ occurs in $IJ$ is the sum of the numbers for $I$ and for $J$. For an integer $k \ge 0$ the number for $I^k$ is $k$ times the number for $I$.
   - (ii) $I \subseteq J$ exactly when, for every $P$, the number of times $P$ occurs in $J$ is at most the number for $I$. In particular, if the two numbers agree for every $P$, then $I = J$.
   - (iii) $I \subseteq P$ exactly when $P$ occurs in the factorization of $I$, that is, at least once. There are finitely many such $P$.
   - (iv) $I$ can be written as $I = P_1^{e_1} \cdots P_g^{e_g}$ with distinct $P_1, \dots, P_g$ and positive integers $e_1, \dots, e_g$ (if $g = 0$, then $I = \mathcal{O}_K$). Whenever $I$ is written in this form, $P_1, \dots, P_g$ are all the nonzero prime ideals containing $I$, and $e_i$ is the number of times $P_i$ occurs.
4. (Sum and intersection) The number of times $P$ occurs in $I + J$ is the smaller of the numbers for $I$ and $J$, and the number for $I \cap J$ is the larger.
5. (Comaximal ideals) $I$ and $J$ are comaximal exactly when there is no $P$ with $I \subseteq P$ and $J \subseteq P$. In particular, if $P$ and $Q$ are distinct nonzero prime ideals and $a, b \ge 0$ are integers, then $P^a$ and $Q^b$ are comaximal.
6. (When a product is a power) Let $k$ and $r$ be positive integers and $I_1, \dots, I_r$ a sequence of nonzero ideals any two of whose terms are comaximal. If $I_1 \cdots I_r = J^k$, then for every $i$ there is exactly one ideal $L_i$ with $I_i = L_i^k$.
7. (Quadratic fields) If $d$ is a squarefree integer other than $1$ and $K = \iota(\mathbb{Q})(\sqrt{d})$, then prime ideal factorizations and the number of times a prime ideal occurs are the same as for the quadratic ring of integers.
:::

## 직관

정수환에서는 원소의 인수분해가 하나로 정해지지 않을 수 있습니다. $\sqrt{-5}$를 붙인 체에서 $6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})$가 그런 예입니다. 원소 대신 아이디얼을 곱하면 이 혼란이 사라집니다. $2$, $3$, $1 \pm \sqrt{-5}$는 더 쪼갤 수 없는 원소이지만, 이들이 생성한 아이디얼은 더 쪼개집니다. 끝까지 쪼개면 어느 쪽에서 출발해도 같은 조각에 이릅니다.

존재는 정수의 경우와 같은 길로 갑니다. 정수환이 아닌 $I$를 포함하는 아이디얼 가운데 소 아이디얼 $P$가 있고, 품으면 나누므로 $I = PL$입니다. $L$은 $I$보다 크고 노름이 더 작으니 되풀이하면 끝이 납니다.

유일성은 조금 다르게 봅니다. $P$가 몇 번 나오는지를 분해를 보지 않고 $I$만 보고 알아낼 수 있으면 됩니다. $I$를 품는 $P$의 거듭제곱을 $P, P^2, P^3, \dots$ 차례로 살펴 어디까지 $I$를 품는지 보는 것입니다. 정수 $72$가 $2^3$으로는 나누어떨어지고 $2^4$으로는 나누어떨어지지 않는 것을 보고 $2$가 세 번 나온다고 말하는 것과 같습니다.

일단 횟수를 셀 수 있으면 아이디얼에 관한 물음은 $0$ 이상인 정수에 관한 물음이 됩니다. 곱은 더하기, 포함은 대소 비교, 합과 교집합은 작은 쪽과 큰 쪽입니다.

## 증명

:::idea
존재는 노름에 대한 강한 귀납입니다. 유일성은 "나오는 횟수는 $I \subseteq P^e$인 가장 큰 $e$"라는 등식 하나로 보입니다. $I = P^c M$이고 $M$이 $P$와 다른 소 아이디얼의 곱일 때 $I \subseteq P^{c+1}$이라면, 소거로 $M \subseteq P$를 얻고 이것은 $M$의 인수 하나가 $P$라는 뜻이 되어 어긋납니다. (3)부터는 횟수의 계산입니다.
:::

:::hint
$I \ne \mathcal{O}_K$일 때, $I$를 포함하는 진아이디얼 가운데 노름이 가장 작은 것을 보세요. 그것은 극대 아이디얼일까요?
:::

:::hint
(6)에서 $P$가 $I_1$의 분해에 나온다면 $I_2, \dots, I_r$의 분해에는 몇 번 나올까요? $J^k$의 분해에 나오는 횟수와 비교해 보세요.
:::

:::proof
$\mathcal{O} = \mathcal{O}_K$로 쓴다. 소거와 나눔의 항목을 "소거의 항목", 정수환의 아이디얼과 노름([[norm-of-an-ideal|정수환의 아이디얼과 노름]])을 "노름의 항목"이라 부른다. 이 증명에서 "소 아이디얼"은 $\{0\}$이 아닌 것만 뜻한다. 노름의 항목의 (6)의 (i)에 의해 이것은 모두 극대 아이디얼이다. 따라서 소 아이디얼 $P$, $Q$가 $Q \subseteq P$이면 $Q = P$이다.

**(1)** $N = [\mathcal{O} : I]$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $N = 1$이면 노름의 항목의 (3)의 (ii)에 의해 $I = \mathcal{O}$이고, 빈 열이 분해이다. $N > 1$이라 하고 노름이 $N$보다 작은 아이디얼은 모두 분해를 갖는다고 하자.

$I$를 포함하는 진아이디얼이 있다($I$ 자신이 그렇다). 그 노름은 모두 $1$보다 큰 자연수이므로 [[well-ordering-principle|정렬 원리]]의 2에 의해 가장 작은 값이 있다. 노름이 그 값인 진아이디얼 $P \supseteq I$를 하나 잡자. $P$는 극대 아이디얼이다. $P \subseteq J'$인 진아이디얼 $J'$이 있으면 $[\mathcal{O} : J']$은 $[\mathcal{O} : P]$를 나누므로 그 이하이고, 가장 작다는 것에서 두 노름은 같으며, 노름의 항목의 (3)의 (i)에 의해 $J' = P$이기 때문이다. 따라서 $P$는 소 아이디얼이다.

소거의 항목의 (6)에 의해 $I = PL$인 아이디얼 $L \ne \{0\}$이 있고 $I \subseteq L$이다. $L = I$라면 $IP = I$이므로 소거의 항목의 (1)에 의해 $P = \mathcal{O}$인데, $P$는 진아이디얼이므로 그렇지 않다. 따라서 $I \subseteq L$이고 $I \ne L$이다. 노름의 항목의 (3)의 (i)에 의해 $[\mathcal{O} : L]$은 $N$을 나누고 $N$과 다르므로 $N$보다 작다. 귀납 가정에 의해 $L = P_1 \cdots P_r$이고, $I = P_1 \cdots P_r P$이다.

**(2)** $P_1, \dots, P_r$이 $I$의 분해이고 $P$가 여기에 $c$번 나온다고 하자. 아이디얼의 유한 곱의 (5), (4)에 의해 $P$인 항을 앞으로 모으면 $I = P^c M$이고, $M$은 $P$와 다른 소 아이디얼의 열의 곱이다(그런 항이 없으면 $M = \mathcal{O}$이다).

$I = P^c M \subseteq P^c$이다. $I \subseteq P^{c+1}$이라고 하자. $P^c M \subseteq P^c P$이므로 소거의 항목의 (5)에 의해 $M \subseteq P$이다. $P \ne \mathcal{O}$이므로 $M$은 빈 곱이 아니다. 아이디얼의 유한 곱의 (9)에 의해 $M$의 어떤 항 $P_k$가 $P_k \subseteq P$이고, 그러면 $P_k = P$이므로 $M$의 항을 잡은 것과 어긋난다. 따라서 $I \not\subseteq P^{c+1}$이다. $e > c$이면 $P^e \subseteq P^{c+1}$이므로(아이디얼의 유한 곱의 (8)의 (v)) $I \not\subseteq P^e$이다. 곧 $c$는 $I \subseteq P^e$인 가장 큰 $e$이다. 이 조건은 분해를 말하지 않으므로 횟수는 분해에 따라 달라지지 않는다.

$P_1, \dots, P_r$과 $Q_1, \dots, Q_s$가 모두 $I$의 분해이면, 어느 소 아이디얼이든 두 열에 같은 횟수로 나온다. $k \in \{1, \dots, r\}$이고 $k$가 $P_l = P_k$인 번호 $l$ 가운데 작은 쪽부터 $m$번째이면, $Q_l = P_k$인 번호 $l$ 가운데 작은 쪽부터 $m$번째인 것을 $\tau(k)$라 하자. 횟수가 같으므로 $\tau$는 $\{1, \dots, r\}$에서 $\{1, \dots, s\}$로의 전단사이고 $Q_{\tau(k)} = P_k$이다. 따라서 $r = s$이다.

이제부터 $P$가 $I$의 분해에 나오는 횟수를 $c_P(I)$로 쓴다. 이 증명에서만 쓰는 기호이다.

**(3)** (i) $I$와 $J$의 분해를 이어 붙인 열은 $IJ$의 분해이다(아이디얼의 유한 곱의 (4)). 따라서 $c_P(IJ) = c_P(I) + c_P(J)$이다. $c_P(\mathcal{O}) = 0$이므로 $k$에 대한 귀납으로 $c_P(I^k) = k\,c_P(I)$이다.

(ii) $I \subseteq J$이면 소거의 항목의 (6)에 의해 $I = JL$인 $L \ne \{0\}$이 있고, (i)에 의해 $c_P(J) \le c_P(I)$이다. 거꾸로 모든 $P$에서 $c_P(J) \le c_P(I)$라 하자. $I$의 분해에 나오는 서로 다른 소 아이디얼을 $P_1, \dots, P_g$라 하면 (2)에서처럼 항을 모아
$$
\begin{aligned}
I &= P_1^{c_{P_1}(I)} \cdots P_g^{c_{P_g}(I)}, \\
J &= P_1^{c_{P_1}(J)} \cdots P_g^{c_{P_g}(J)}
\end{aligned}
$$
이다. $J$의 분해에 나오는 소 아이디얼은 가정에 의해 모두 $I$의 분해에도 나오기 때문이다. $L = P_1^{c_{P_1}(I) - c_{P_1}(J)} \cdots P_g^{c_{P_g}(I) - c_{P_g}(J)}$으로 두면 $I = JL \subseteq J$이다. 모든 $P$에서 횟수가 같으면 $I \subseteq J$이고 $J \subseteq I$이므로 $I = J$이다.

(iii) (2)에 의해 $I \subseteq P^1$인 것은 정확히 $1 \le c_P(I)$일 때이다. $I$의 분해 하나에 나오는 소 아이디얼은 유한 개이다.

(iv) (ii)에서 쓴 $I$의 꼴이 구하는 것이다. $I = P_1^{e_1} \cdots P_g^{e_g}$이고 $P_i$가 서로 다르며 $e_i \ge 1$이면, 거듭제곱을 풀어 쓴 열은 $I$의 분해이고 $P_i$가 정확히 $e_i$번 나오며 다른 소 아이디얼은 나오지 않는다. (iii)에 의해 $P_1, \dots, P_g$는 $I$를 포함하는 소 아이디얼 전체이다.

**(4)** $I$와 $J$의 분해에 나오는 소 아이디얼은 유한 개이므로, 각 $P$의 횟수가 $\min\{c_P(I), c_P(J)\}$인 아이디얼 $D$를 소 아이디얼의 거듭제곱의 곱으로 만들 수 있다. (3)의 (ii)에 의해 $I \subseteq D$이고 $J \subseteq D$이므로 [[ideal|아이디얼]]의 (8)의 (ii)에 의해 $I + J \subseteq D$이다. 거꾸로 $I \subseteq I + J$이고 $J \subseteq I + J$이므로 (3)의 (ii)에 의해 $c_P(I + J) \le \min\{c_P(I), c_P(J)\} = c_P(D)$이고, 다시 (3)의 (ii)에 의해 $D \subseteq I + J$이다. 따라서 $I + J = D$이다.

$IJ \subseteq I \cap J$이므로 $I \cap J \ne \{0\}$이다. 각 $P$의 횟수가 $\max\{c_P(I), c_P(J)\}$인 아이디얼을 $E$라 하면, (3)의 (ii)에 의해 $E \subseteq I$이고 $E \subseteq J$이므로 $E \subseteq I \cap J$이다. $I \cap J$는 $I$와 $J$에 포함되므로 $c_P(E) \le c_P(I \cap J)$이고 $I \cap J \subseteq E$이다. 따라서 $I \cap J = E$이다.

**(5)** $I$와 $J$가 서로소라는 것은 $I + J = \mathcal{O}$라는 것이고, (3)의 (ii)에 의해 모든 $P$에서 $c_P(I + J) = 0$이라는 것이다. (4)에 의해 이것은 모든 $P$에서 $c_P(I) = 0$이거나 $c_P(J) = 0$이라는 것이고, (3)의 (iii)에 의해 $I$와 $J$를 모두 포함하는 $P$가 없다는 것이다. $P^a$를 포함하는 소 아이디얼은 $P$뿐이고($a = 0$이면 없다) $Q^b$를 포함하는 것은 $Q$뿐이므로, $P \ne Q$이면 둘은 서로소이다.

**(6)** $I_i$를 하나 잡고 $P$를 소 아이디얼이라 하자. $c_P(I_i) \ge 1$이면 (5)에 의해 $l \ne i$인 모든 $l$에서 $c_P(I_l) = 0$이므로, (3)의 (i)에 의해
$$
c_P(I_i) = c_P(I_1 \cdots I_r) = k\,c_P(J)
$$
이다. $c_P(I_i) = 0$이면 $0 = k \cdot 0$이다. 어느 쪽이든 $c_P(I_i)$는 $k$의 배수이다. $I_i$를 포함하는 소 아이디얼 $P$마다 $P^{c_P(I_i)/k}$를 모두 곱한 아이디얼을 $L_i$라 하면 $c_P(L_i^k) = c_P(I_i)$이므로 (3)의 (ii)에 의해 $L_i^k = I_i$이다. $L^k = I_i$인 아이디얼 $L$은 $\{0\}$이 아니고 $k\,c_P(L) = c_P(I_i)$이므로 횟수가 모두 정해지고, (3)의 (ii)에 의해 하나뿐이다.

**(7)** 수체의 정수환의 (9)에 의해 $\mathcal{O}_K = \mathcal{O}_d$이고, 두 곳의 정의가 같다.
:::

## 예시와 반례

:::example[√−5 를 붙인 체에서 6 의 분해]
$K = \iota(\mathbb{Q})(\sqrt{-5})$에서 $P = \iota(2)\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$, $Q = \iota(3)\mathcal{O}_K + (1 + \sqrt{-5})\mathcal{O}_K$, $Q' = \iota(3)\mathcal{O}_K + (1 - \sqrt{-5})\mathcal{O}_K$라 합시다. [[ideal-norm-examples|아이디얼 노름의 예]]의 (1)과 (4)에 의해 셋은 소 아이디얼이고
$$
\begin{aligned}
\iota(2)\mathcal{O}_K &= P^2, \\
\iota(3)\mathcal{O}_K &= QQ', \\
(1 + \sqrt{-5})\mathcal{O}_K &= PQ, \\
(1 - \sqrt{-5})\mathcal{O}_K &= PQ'
\end{aligned}
$$
입니다. $6 = 2 \cdot 3$에서 출발하면 $\iota(6)\mathcal{O}_K = P^2 \cdot QQ'$이고, $6 = (1 + \sqrt{-5})(1 - \sqrt{-5})$에서 출발하면 $PQ \cdot PQ'$입니다. 원소의 분해는 둘이지만([[non-unique-factorization-z-sqrt-minus-5|√−5 를 붙인 정수환에서 6 의 두 분해]]) 아이디얼의 분해는 하나입니다.
:::

:::example[횟수로 합과 교집합 구하기]
위의 체에서 $I = \iota(2)\mathcal{O}_K = P^2$이고 $J = (1 + \sqrt{-5})\mathcal{O}_K = PQ$입니다. $P$의 횟수는 $2$와 $1$, $Q$의 횟수는 $0$과 $1$이므로 (4)에 의해 $I + J = P$이고 $I \cap J = P^2 Q$입니다. 앞의 것은 $P$의 정의와 맞고, 뒤의 것은 $\iota(2)Q$입니다.
:::

:::counterexample[서로소가 아닌 두 아이디얼의 곱이 제곱일 때]
(6)에서 서로소라는 가정을 빼면 결론이 성립하지 않을 수 있습니다. $I_1 = I_2 = P$이면 $I_1 I_2 = P^2$은 제곱이지만, $P$의 분해에 $P$가 한 번 나오므로 $P = L^2$인 $L$은 없습니다.
:::

:::counterexample[아이디얼의 거듭제곱이 원소의 거듭제곱을 뜻하지는 않는다]
$\alpha\mathcal{O}_K = L^k$이어도 $\alpha$가 어떤 원소의 $k$제곱과 가역원의 곱이라고 할 수는 없습니다. 위의 체에서 $\iota(2)\mathcal{O}_K = P^2$이지만 $P$가 주 아이디얼이 아니므로 $2 = u\beta^2$인 가역원 $u$와 $\beta \in \mathcal{O}_K$는 없습니다. 있다면 $P^2 = (\beta\mathcal{O}_K)^2$이고 (6)의 유일성에 의해 $P = \beta\mathcal{O}_K$가 됩니다.
:::

## 확인 질문

:::check[차수가 1 이면 이 정리는 무엇일까요?]
$\mathcal{O}_K = \iota(\mathbb{Z})$이고 $\{0\}$이 아닌 아이디얼은 자연수 $m$에 대한 $\iota(m\mathbb{Z})$, 소 아이디얼은 소수 $p$에 대한 $\iota(p\mathbb{Z})$입니다. 정리는 자연수를 소수의 곱으로 쓰는 방법이 차례를 빼면 하나라는 산술의 기본정리가 됩니다. $m = 1$이 빈 곱입니다. (4)는 최대공약수와 최소공배수를 지수로 구하는 방법입니다.
:::

:::check[I 가 J 를 포함할 때 나오는 횟수의 대소는 어느 쪽일까요?]
$J \subseteq I$이면 모든 $P$에서 $I$의 분해에 나오는 횟수가 $J$의 것 이하입니다. 큰 아이디얼의 횟수가 더 작습니다. 정수에서 $6\mathbb{Z} \subseteq 2\mathbb{Z}$이고 $2$가 $6$을 나누는 것과 같습니다.
:::

:::check[어느 두 항도 서로소인 소 아이디얼의 열이 있을 때, 그 곱을 포함하는 소 아이디얼은 무엇일까요?]
그 열의 항들뿐입니다. (3)의 (iv)에 의해 곱의 분해에 나오는 소 아이디얼이 바로 그 항들이고, 각각 한 번씩 나옵니다. 소 아이디얼은 자기 자신과 서로소가 아니므로, 서로소라는 가정에서 항들이 서로 다르다는 것이 따라 나옵니다.
:::
