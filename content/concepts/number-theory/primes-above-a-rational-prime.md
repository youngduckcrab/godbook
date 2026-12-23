---
title: 수체의 정수환에서 소수의 분해
title_en: Decomposition of a Rational Prime in a Number Field
aliases: [분기 지수, 잔류 차수, 잔류체, 완전히 갈라지는 소수, 분기하는 소수, ramification index, residue degree, inertial degree, ramified prime, completely split prime]
kind: theorem
field: number-theory
msc: ["11R04", "11S15"]
level: undergrad
summary: "수체 K 의 정수환의 영이 아닌 소 아이디얼 P 마다 그 아래의 소수 p 가 하나 정해지고, P 로 나눈 몫환은 원소가 p 의 거듭제곱 개인 체이다. 소수 p 가 생성하는 아이디얼의 분해에 P 가 나오는 횟수가 분기 지수, 몫환의 원소의 개수에서 p 의 지수가 잔류 차수이고, 분기 지수와 잔류 차수의 곱을 모두 더하면 K 의 차수가 된다."
requires: [number-field, embeddings-of-a-number-field, ring-of-integers-of-a-number-field, norm-of-an-ideal, factorization-into-prime-ideals, norm-of-a-product-of-ideals, ideal, quotient-ring, product-of-finitely-many-ideals, maximal-and-prime-ideals, order-of-a-finite-field, extension-field, prime-number, algebraic-integer, quadratic-field, prime-ideals-of-quadratic-integer-ring, splitting-of-primes, integral-basis-of-cubic-fields]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "13장 Ramification and Degree, Proposition 75 와 증명, 그 뒤의 정의 p.71, Lemma 77, Lemma 78 과 degree 의 정의 p.73, Theorem 79 p.74 와 증명 pp.74–75; Lemma 81 p.74, 그 증명 pp.75–76; 갈루아 체에서 소수의 분기와 갈라짐의 정의 p.79; 15장 Ramification in Quadratic Number Fields 의 첫머리 p.86"
    checked: original
    note: "Theorem 79 가 (4)의 등식이고 출처는 'the ramification equation' 이라 부른다. 출처의 증명은 몫환 R/(p) 의 원소의 개수를 중국인의 나머지 정리와 소 아이디얼의 거듭제곱의 몫의 개수로 센다. 이 항목은 앞 단원의 아이디얼의 노름의 곱셈성을 쓴다. p.73 의 degree 가 이 항목의 잔류 차수이다. p.71 의 'ramified' 는 소 아이디얼 P 에 대한 말이고(분기 지수가 1 보다 클 때), 소수에 대한 'ramified', 'split', 'inertial' 은 p.79 에서 갈루아 체에 대해서만 정한다. 이 항목의 '분기한다'와 '완전히 갈라진다'는 아무 수체에서 소수 p 에 대한 말이다. 15장의 첫머리는 이차 수체의 세 경우를 e, f, g 의 값으로 적으며, (7)과 같은 표이다."
  - ref: stein-algebraic-number-theory
    loc: "9.2절 Decomposition of Primes: efg = n, Definition 9.2.1, Theorem 9.2.2 p.101 과 증명 pp.101–102; 9.2.1소절 Quadratic Extensions, pp.102–103; 9.2.2소절 The Cube Root of Two, p.103; 20장 Exercises, 연습문제 18 p.203, 연습문제 22 p.204"
    checked: original
    note: "출처는 갈루아 확대에서 efg = n 을 진술하고, 그 증명의 끝에서 Σ eᵢfᵢ = n 을 중국인의 나머지 정리로 얻는다. 9.2.1소절은 이차 수체의 세 경우를 e, f, g 의 값으로 적는다. 이 항목의 (7)의 표가 그것이다. 9.2.2소절은 갈루아가 아닌 체에서도 Σ eᵢfᵢ = n 이 성립한다고 적고 2 와 5 의 분해를 든다. 예시 '세제곱근 2를 붙인 체에서 2의 분해'가 그 가운데 2 의 분해이고, 반례 '아래의 소수가 같아도 노름이 다른 두 소 아이디얼'이 5 의 분해이다. 연습문제 18 은 𝒪_K/(p) 의 원소의 개수를 묻고, 그 값은 (4)의 증명이 쓰는 노름이다. 연습문제 22 는 같은 체에서 2, 3, 5 를 분해하라는 문제이다."
  - ref: chen-napkin
    loc: "Ramification theory 장, Ramified / inert / split primes 절 alg-NT/ramification.tex:29–36, Inertial degrees 절 :91–101, Example [Examples of inertial degrees] :102–119, Example [Factoring 5 in a Galois/non-Galois extension] 의 (a) :257–267; Unique factorization (finally!) 장의 문제 절 alg-NT/dedekind.tex:718–722"
    checked: original
    note: "91–101행이 (4)의 등식을 아이디얼의 노름으로 얻는 것으로, 이 항목의 증명과 같은 길이다. 'inertial degree' 가 잔류 차수이다. 29–36행은 g > 1 인 소수를 'split', g = 1 이고 e = 1 인 소수를 'inert' 라 부른다. 이 항목은 이차 수체가 아닌 수체에서 그 두 말을 쓰지 않고, g = n 일 때의 '완전히 갈라진다'만 정의한다. 102–119행의 예는 가우스 정수에서 7 과 5 위의 소 아이디얼의 잔류 차수를 구한다. 257–267행과 dedekind.tex 의 문제는 세제곱근 2 를 붙인 체에서 5 를 분해하며(앞의 것은 잔류 차수 1 과 2 를 적는다), 반례 '아래의 소수가 같아도 노름이 다른 두 소 아이디얼'이 같은 분해를 다룬다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/RamificationInertia/Basic.lean: sum_ramification_inertia :618, inertiaDeg_le_finrank :640, card_primesOverFinset_le_finrank :662"
    checked: original
    note: "차례로 (4)의 등식, e·f ≤ n 에서 나오는 f ≤ n, g ≤ n 에 해당한다. 출처는 데데킨트 정역의 확대에서 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수는 [[number-field|수체]]의 것이고, $\operatorname{Emb}(K)$는 [[embeddings-of-a-number-field|수체의 매장]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 아이디얼의 노름 $[\mathcal{O}_K : I]$와 $\sigma(I)$는 [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 것이다. 소 아이디얼 분해와 나오는 횟수는 [[factorization-into-prime-ideals|수체의 정수환에서 아이디얼의 유일 인수분해]], 아이디얼의 거듭제곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]], 주 아이디얼과 $n\mathbb{Z}$는 [[ideal|아이디얼]], 몫환은 [[quotient-ring|몫환]]의 것이다. 유한체와 그 소체, 표수가 $p$라는 것은 [[order-of-a-finite-field|유한체의 원소 개수]]의 뜻이고, $[E : F]$는 [[extension-field|확대체]]의 차수이다. $\iota$와 $\iota(\mathbb{Z})$는 [[algebraic-integer|대수적 정수]]의 것이다.

$K$는 차수가 $n$인 수체이고, $P$는 $\{0\}$이 아닌 $\mathcal{O}_K$의 소 아이디얼이며, $p$는 [[prime-number|소수]]이다.

1. (아래의 소수) $P \cap \iota(\mathbb{Z}) = \iota(q\mathbb{Z})$인 소수 $q$가 정확히 하나 있다. 이 $q$를 **$P$ 아래의 소수**(the prime below $P$)라 한다. $q$가 $P$ 아래의 소수이면, 정수 $m$에 대하여 $\iota(m) \in P$인 것은 정확히 $q \mid m$일 때이고, $q$는 $\iota(q) \in P$인 하나뿐인 소수이다.
2. (잔류 차수) $q$가 $P$ 아래의 소수라 하자. 몫환 $\mathcal{O}_K / P$는 표수가 $q$인 유한체이다. 이것을 $P$의 **잔류체**(residue field)라 하고, 그 소체 위의 차수를 $P$의 **잔류 차수**(residue degree)라 하여 $f_P$로 쓴다. $f_P$는 자연수이고
   $$
   [\mathcal{O}_K : P] = q^{f_P}
   $$
   이다. 다음 세 조건은 서로 동치이다: $f_P = 1$이다, $[\mathcal{O}_K : P] = q$이다, 모든 $x \in \mathcal{O}_K$에 대하여 $x - \iota(m) \in P$인 정수 $m$이 있다.
3. (분기 지수) $P$ 아래의 소수가 $p$인 것, $\iota(p)\mathcal{O}_K \subseteq P$인 것, $P$가 $\iota(p)\mathcal{O}_K$의 분해에 나오는 것은 서로 같다. 이런 $P$는 적어도 하나 있고 유한 개이다. $P$ 아래의 소수가 $p$일 때 $P$가 $\iota(p)\mathcal{O}_K$의 분해에 나오는 횟수를 $P$의 **분기 지수**(ramification index)라 하고 $e_P$로 쓴다. $e_P$는 자연수이다. 아래의 소수가 $p$인 소 아이디얼을 겹치지 않게 모두 늘어놓은 열을 $P_1, \dots, P_g$라 하면 $g \ge 1$이고
   $$
   \iota(p)\mathcal{O}_K = P_1^{e_{P_1}} \cdots P_g^{e_{P_g}}
   $$
   이다.
4. (차수의 분해) (3)의 $P_1, \dots, P_g$에 대하여
   $$
   \sum_{i=1}^{g} e_{P_i} f_{P_i} = n
   $$
   이다. 따라서 $g \le n$이고, 모든 $i$에서 $e_{P_i} f_{P_i} \le n$이다.

**정의.** (3)의 $P_1, \dots, P_g$에 대하여 $e_{P_i} \ge 2$인 $i$가 있으면 **$p$가 $K$에서 분기한다**(ramifies in $K$)고 한다. $g = n$이면 **$p$가 $K$에서 완전히 갈라진다**(splits completely in $K$)고 한다.

5. (말의 관계)
   - (i) $p$가 $K$에서 분기하지 않는 것은 정확히 $\iota(p)\mathcal{O}_K = P_1 \cdots P_g$일 때이고, 정확히 $\iota(p)\mathcal{O}_K$가 서로 다른 소 아이디얼의 곱일 때이다.
   - (ii) $p$가 $K$에서 완전히 갈라지는 것은 정확히 모든 $i$에서 $e_{P_i} = f_{P_i} = 1$일 때이고, 정확히 $\iota(p)\mathcal{O}_K$가 서로 다른 $n$개의 소 아이디얼의 곱일 때이다. 이때 $p$는 $K$에서 분기하지 않는다.
   - (iii) $\iota(p)\mathcal{O}_K$가 소 아이디얼인 것은 정확히 $g = 1$이고 $e_{P_1} = 1$일 때이다. 이때 $f_{P_1} = n$이다.
6. (매장의 상) $\sigma \in \operatorname{Emb}(K)$라 하자. $\sigma(P)$는 $\mathcal{O}_{\sigma(K)}$의 $\{0\}$이 아닌 소 아이디얼이고, 그 아래의 소수는 $P$ 아래의 소수와 같으며, $e_{\sigma(P)} = e_P$, $f_{\sigma(P)} = f_P$이다. $p$가 $\sigma(K)$에서 분기하는 것은 정확히 $K$에서 분기할 때이고, $\sigma(K)$에서 완전히 갈라지는 것은 정확히 $K$에서 완전히 갈라질 때이다.
7. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$라 하자. "$P$ 아래의 소수"는 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 것과 같다. [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 말로
   - (i) $p$가 $\mathcal{O}_d$에서 갈라지는 것은 정확히 $g = 2$일 때, 곧 $p$가 $K$에서 완전히 갈라질 때이고, 이때 $e_{P_1} = e_{P_2} = 1$, $f_{P_1} = f_{P_2} = 1$이다.
   - (ii) $p$가 $\mathcal{O}_d$에서 분기하는 것은 정확히 $p$가 $K$에서 분기할 때이고, 이때 $g = 1$, $e_{P_1} = 2$, $f_{P_1} = 1$이다.
   - (iii) $p$가 $\mathcal{O}_d$에서 관성인 것은 정확히 $g = 1$, $e_{P_1} = 1$, $f_{P_1} = 2$일 때이다.
:::

:::english
Number fields and their degrees, $\operatorname{Emb}(K)$, the ring of integers $\mathcal{O}_K$, the norm $[\mathcal{O}_K : I]$ and the image $\sigma(I)$ of an ideal, prime ideal factorizations and the number of times a prime ideal occurs in them, powers of ideals, quotient rings, finite fields and their prime fields, degrees of field extensions, and $\iota$ are as in the corresponding entries.

Let $K$ be a number field of degree $n$, let $P$ be a nonzero prime ideal of $\mathcal{O}_K$, and let $p$ be a prime number.

1. (The prime below) There is exactly one prime number $q$ with $P \cap \iota(\mathbb{Z}) = \iota(q\mathbb{Z})$. It is called **the prime below $P$**. If $q$ is the prime below $P$, then for an integer $m$ we have $\iota(m) \in P$ exactly when $q \mid m$, and $q$ is the only prime number with $\iota(q) \in P$.
2. (Residue degree) Let $q$ be the prime below $P$. The quotient ring $\mathcal{O}_K / P$ is a finite field of characteristic $q$. It is called the **residue field** of $P$, and its degree over its prime field is the **residue degree** of $P$, written $f_P$. It is a positive integer and
   $$
   [\mathcal{O}_K : P] = q^{f_P}.
   $$
   The following three conditions are equivalent: $f_P = 1$; $[\mathcal{O}_K : P] = q$; for every $x \in \mathcal{O}_K$ there is an integer $m$ with $x - \iota(m) \in P$.
3. (Ramification index) The prime below $P$ is $p$ exactly when $\iota(p)\mathcal{O}_K \subseteq P$, and exactly when $P$ occurs in the factorization of $\iota(p)\mathcal{O}_K$. There is at least one such $P$, and there are finitely many. If the prime below $P$ is $p$, the number of times $P$ occurs in the factorization of $\iota(p)\mathcal{O}_K$ is the **ramification index** of $P$, written $e_P$. It is a positive integer. If $P_1, \dots, P_g$ is a list without repetition of all the prime ideals whose prime below is $p$, then $g \ge 1$ and
   $$
   \iota(p)\mathcal{O}_K = P_1^{e_{P_1}} \cdots P_g^{e_{P_g}}.
   $$
4. (The degree equation) For $P_1, \dots, P_g$ as in (3),
   $$
   \sum_{i=1}^{g} e_{P_i} f_{P_i} = n.
   $$
   Hence $g \le n$, and $e_{P_i} f_{P_i} \le n$ for every $i$.

**Definition.** Let $P_1, \dots, P_g$ be as in (3). If $e_{P_i} \ge 2$ for some $i$, we say that **$p$ ramifies in $K$**. If $g = n$, we say that **$p$ splits completely in $K$**.

5. (Relations between the terms)
   - (i) $p$ does not ramify in $K$ exactly when $\iota(p)\mathcal{O}_K = P_1 \cdots P_g$, and exactly when $\iota(p)\mathcal{O}_K$ is a product of distinct prime ideals.
   - (ii) $p$ splits completely in $K$ exactly when $e_{P_i} = f_{P_i} = 1$ for every $i$, and exactly when $\iota(p)\mathcal{O}_K$ is a product of $n$ distinct prime ideals. In that case $p$ does not ramify in $K$.
   - (iii) $\iota(p)\mathcal{O}_K$ is a prime ideal exactly when $g = 1$ and $e_{P_1} = 1$. In that case $f_{P_1} = n$.
6. (Images under embeddings) Let $\sigma \in \operatorname{Emb}(K)$. Then $\sigma(P)$ is a nonzero prime ideal of $\mathcal{O}_{\sigma(K)}$, the prime below it is the prime below $P$, and $e_{\sigma(P)} = e_P$, $f_{\sigma(P)} = f_P$. The prime $p$ ramifies in $\sigma(K)$ exactly when it ramifies in $K$, and splits completely in $\sigma(K)$ exactly when it splits completely in $K$.
7. (Quadratic fields) Let $d$ be a squarefree integer other than $1$ and $K = \iota(\mathbb{Q})(\sqrt{d})$. Then "the prime below $P$" agrees with the notion for quadratic rings of integers. In the terms used for quadratic fields:
   - (i) $p$ splits in $\mathcal{O}_d$ exactly when $g = 2$, that is, when $p$ splits completely in $K$; then $e_{P_1} = e_{P_2} = 1$ and $f_{P_1} = f_{P_2} = 1$.
   - (ii) $p$ ramifies in $\mathcal{O}_d$ exactly when $p$ ramifies in $K$; then $g = 1$, $e_{P_1} = 2$, $f_{P_1} = 1$.
   - (iii) $p$ is inert in $\mathcal{O}_d$ exactly when $g = 1$, $e_{P_1} = 1$, $f_{P_1} = 2$.
:::

## 직관

소수 $p$를 큰 정수환으로 가져가면 더는 쪼개지지 않던 수가 아이디얼의 곱으로 쪼개질 수 있습니다. 쪼개진 조각을 두 가지 수로 잽니다. 같은 조각이 몇 번 되풀이되는지가 분기 지수 $e_P$이고, 조각 하나가 얼마나 큰지가 잔류 차수 $f_P$입니다. 조각의 크기는 $P$로 나눈 나머지가 몇 가지인지로 재는데, 그 수가 $p^{f_P}$입니다.

(4)는 이 두 수에 예산이 있다는 말입니다. $\iota(p)\mathcal{O}_K$의 노름은 언제나 $p^n$이므로, 조각이 많아지면 하나하나는 작아야 하고 큰 조각이 있으면 개수가 적어야 합니다. 예산 $n$을 가장 잘게 쓴 것이 크기 $1$인 서로 다른 조각 $n$개, 곧 완전히 갈라지는 경우입니다.

이차 수체에서는 예산이 $2$뿐이라 $1 + 1$, $2 \cdot 1$, $1 \cdot 2$의 세 가지밖에 없었고, 그것이 갈라진다, 분기한다, 관성이다였습니다. 차수가 $3$이 되면 $1 + 2$처럼 조각마다 사정이 다른 경우가 생깁니다. 그래서 일반 수체에서는 소수 하나에 이름 하나를 붙이는 대신 조각마다 $e_P$와 $f_P$를 적습니다.

## 증명

:::idea
$\iota(m) \in P$인 정수 $m$ 전체는 $\mathbb{Z}$의 소 아이디얼이다. $P$로 나눈 몫환은 유한체이므로 원소의 개수가 소수의 거듭제곱이다. (4)는 $\iota(p)\mathcal{O}_K$의 노름 $p^n$을 분해로 다시 셈한 것이다.
:::

:::hint
아이디얼에는 그 노름을 옮긴 정수가 들어 있다. (4)에서는 아이디얼의 노름의 곱셈성을 쓴다.
:::

:::proof
**(1)** $H = \{m \in \mathbb{Z} : \iota(m) \in P\}$로 두면 $P \cap \iota(\mathbb{Z}) = \iota(H)$이다. $\iota$는 덧셈과 곱셈을 지키고 $P$는 아이디얼이므로 $H$는 $\mathbb{Z}$의 아이디얼이다. $N = [\mathcal{O}_K : P]$라 하면 정수환의 아이디얼과 노름의 (4)의 (i)에 의해 $N \in H$이므로 $H \ne \{0\}$이고, $1 \notin P$이므로 $1 \notin H$이다. 아이디얼의 (7)에 의해 $H = q\mathbb{Z}$인 자연수 $q$가 있고 $q \ge 2$이다. $q = ab$이고 $a$, $b$가 자연수이면 $\iota(a)\iota(b) = \iota(q) \in P$이고 $P$가 소 아이디얼이므로 $a \in H$이거나 $b \in H$이다. 곧 $q \mid a$이거나 $q \mid b$이고, 따라서 $a$, $b$ 가운데 하나는 $q$이다. 그러므로 $q$는 소수이다. $\iota$는 단사이므로 $P \cap \iota(\mathbb{Z}) = \iota(q'\mathbb{Z})$이면 $q'\mathbb{Z} = H = q\mathbb{Z}$이고, 소수 $q'$은 $q$이다. $\iota(m) \in P$인 것은 정확히 $m \in H$일 때, 곧 $q \mid m$일 때이다. 소수 $q'$이 $\iota(q') \in P$이면 $q \mid q'$이므로 $q' = q$이다.

**(2)** 정수환의 아이디얼과 노름의 (6)의 (i)에 의해 $k = \mathcal{O}_K / P$는 원소가 $[\mathcal{O}_K : P]$개인 체이다. $k$에서 $q \cdot 1 = \iota(q) + P = 0$이므로 $k$의 표수는 $q$를 나누고, $1 \ne 0$이므로 $q$이다. $k$의 소체 $\mathbb{P}$는 원소가 $q$개이고, 유한체의 원소 개수의 (3)에 의해 $f_P = [k : \mathbb{P}]$는 자연수이며 $|k| = q^{f_P}$이다. 따라서 $f_P = 1$인 것과 $|k| = q$인 것은 같고, 이것은 $k = \mathbb{P}$인 것과 같다. $\mathbb{P} = \{m \cdot 1 : m \in \mathbb{Z}\} = \{\iota(m) + P : m \in \mathbb{Z}\}$이므로 $k = \mathbb{P}$라는 것이 셋째 조건이다.

**(3)** $\iota(p)\mathcal{O}_K \subseteq P$인 것은 정확히 $\iota(p) \in P$일 때이고, (1)에 의해 정확히 $p$가 $P$ 아래의 소수일 때이다. $\iota(p)\mathcal{O}_K \ne \{0\}$이므로 아이디얼의 유일 인수분해의 (3)의 (iii)에 의해 이것은 $P$가 $\iota(p)\mathcal{O}_K$의 분해에 나오는 것, 곧 나오는 횟수가 $1$ 이상인 것과 같고, 이런 $P$는 유한 개이다. 정수환의 아이디얼과 노름의 (2)의 (iii)에 의해 $\iota(p)\mathcal{O}_K$의 노름은 $p^n > 1$이므로 $\iota(p)\mathcal{O}_K \ne \mathcal{O}_K$이고, 그 분해의 길이는 $1$ 이상이다. 그러므로 $g \ge 1$이다. 마지막 등식은 유일 인수분해의 (3)의 (iv)이다.

**(4)** (3)의 등식의 두 쪽의 노름을 [[norm-of-a-product-of-ideals|수체의 아이디얼의 노름의 곱셈성]]의 (3)과 (2)로 셈하면
$$
\begin{aligned}
p^n &= \bigl(p^{f_{P_1}}\bigr)^{e_{P_1}} \cdots \bigl(p^{f_{P_g}}\bigr)^{e_{P_g}} \\
&= p^{\,e_{P_1} f_{P_1} + \cdots + e_{P_g} f_{P_g}}
\end{aligned}
$$
이다. $p \ge 2$이므로 지수가 같다. 각 $e_{P_i} f_{P_i}$는 자연수이므로 $g \le n$이고 $e_{P_i} f_{P_i} \le n$이다.

**(5)** (i) 모든 $e_{P_i}$가 $1$이면 (3)의 등식은 $\iota(p)\mathcal{O}_K = P_1 \cdots P_g$이다. 거꾸로 $\iota(p)\mathcal{O}_K$가 서로 다른 소 아이디얼의 곱이면, 분해의 유일성에 의해 각 $P_i$는 한 번 나오므로 $e_{P_i} = 1$이다.

(ii) (4)에서 $n$은 자연수 $e_{P_i} f_{P_i}$ $g$개의 합이므로 $g = n$인 것은 정확히 모든 $e_{P_i} f_{P_i}$가 $1$일 때, 곧 $e_{P_i} = f_{P_i} = 1$일 때이다. 이때 (i)에 의해 $\iota(p)\mathcal{O}_K$는 서로 다른 $n$개의 소 아이디얼의 곱이다. 거꾸로 $\iota(p)\mathcal{O}_K$가 서로 다른 $n$개의 소 아이디얼의 곱이면 그것들은 모두 (3)의 $P_i$이므로 $g \ge n$이고, (4)에 의해 $g = n$이다.

(iii) $\iota(p)\mathcal{O}_K$가 소 아이디얼이면 그것 하나로 된 길이 $1$인 열이 분해이므로 $g = 1$, $e_{P_1} = 1$이다. 거꾸로 $g = 1$, $e_{P_1} = 1$이면 $\iota(p)\mathcal{O}_K = P_1$이다. 이때 (4)에 의해 $f_{P_1} = n$이다.

**(6)** 정수환의 아이디얼과 노름의 (7)의 (i), (ii)에 의해 $\sigma(P)$는 $\{0\}$이 아닌 소 아이디얼이고 노름이 $P$와 같다. $q$가 $P$ 아래의 소수이면 $\sigma(\iota(q)) = \iota(q)$이므로 $\iota(q) \in \sigma(P)$이고, (1)에 의해 $q$가 $\sigma(P)$ 아래의 소수이다. 노름이 같으므로 $f_{\sigma(P)} = f_P$이다. $\sigma(\mathcal{O}_K) = \mathcal{O}_{\sigma(K)}$이므로([[ring-of-integers-of-a-number-field|수체의 정수환]]의 (6)) $\sigma(\iota(q)\mathcal{O}_K) = \iota(q)\mathcal{O}_{\sigma(K)}$이다. 같은 (7)의 (iii)에 의해 $0$ 이상인 정수 $e$에 대하여 $\sigma(P^e) = \sigma(P)^e$이고, $\iota(q)\mathcal{O}_K \subseteq P^e$인 것은 정확히 $\iota(q)\mathcal{O}_{\sigma(K)} \subseteq \sigma(P)^e$일 때이다. 나오는 횟수는 이런 $e$ 가운데 가장 큰 것이므로 $e_{\sigma(P)} = e_P$이다.

$\sigma(K)$는 차수가 $n$인 수체이다([[embeddings-of-a-number-field|수체의 매장]]의 (6)의 (i)). 같은 논의를 $\sigma$의 역함수 $\sigma(K) \to K$에 $K$의 포함을 이은 매장에 쓰면, $P$를 $\sigma(P)$로 보내는 것은 아래의 소수가 $p$인 $\mathcal{O}_K$의 소 아이디얼 전체와 $\mathcal{O}_{\sigma(K)}$의 그런 소 아이디얼 전체 사이의 전단사이다. 이 전단사는 $e_P$를 지키므로 분기에 관한 말이 나오고, 개수를 지키므로 완전히 갈라진다는 말이 나온다.

**(7)** $\mathcal{O}_K = \mathcal{O}_d$이고(수체의 정수환의 (9)) 이차 수체의 정수환의 소 아이디얼의 (1)은 이 항목의 (1)과 같은 등식 $P \cap \iota(\mathbb{Z}) = \iota(p\mathbb{Z})$로 "$P$ 아래의 소수"를 정하므로 두 말은 같다. 이차 수체의 정수환에서 소수의 분해의 정의와 (5)에 의해 $\iota(p)\mathcal{O}_d$의 분해는, $p$가 갈라지면 서로 다른 두 소 아이디얼의 곱, 분기하면 한 소 아이디얼의 제곱, 관성이면 소 아이디얼 하나이다. $n = 2$이므로 (4)에 의해 차례로 $e_{P_i} = f_{P_i} = 1$ ($i = 1, 2$), $e_{P_1} = 2$와 $f_{P_1} = 1$, $e_{P_1} = 1$과 $f_{P_1} = 2$이다. 모든 소수는 세 경우 가운데 정확히 하나에 들고 $(g, e_{P_1}, f_{P_1})$의 값이 셋 다 다르므로 역도 성립한다. $e_{P_i} \ge 2$인 $i$가 있는 것은 둘째 경우뿐이고 $g = 2 = n$인 것은 첫째 경우뿐이다.
:::

## 예시와 반례

:::example[차수가 1인 수체]
$K = \iota(\mathbb{Q})$이면 $\mathcal{O}_K = \iota(\mathbb{Z})$이고, 소수 $p$마다 $\iota(p)\mathcal{O}_K = \iota(p\mathbb{Z})$는 그 자신이 소 아이디얼입니다. $g = 1$, $e = f = 1$입니다. $g = n = 1$이므로 이 체에서는 모든 소수가 정의에 따라 완전히 갈라집니다. 소 아이디얼 하나가 그대로 남는 것도 $n = 1$일 때는 "완전히 갈라진다"에 들어갑니다.
:::

:::example[세제곱근 2를 붙인 체에서 2의 분해]
$\gamma = \iota(\sqrt[3]{2})$이고 $K = \iota(\mathbb{Q})(\gamma)$라 합시다. $n = 3$이고, $\operatorname{Nm}_K(\gamma) = 2$이므로 $\gamma\mathcal{O}_K$의 노름은 소수 $2$입니다. 그래서 $P = \gamma\mathcal{O}_K$는 소 아이디얼이고 $\gamma^3 = \iota(2)$에서 $\iota(2)\mathcal{O}_K = P^3$입니다. $e_P = 3$, $f_P = 1$이고 $g = 1$이며 $3 \cdot 1 = 3$입니다. 예산을 모두 되풀이에 쓴 경우입니다.
:::

:::example[차수가 3일 때 가능한 꼴]
$n = 3$이면 $\sum e_{P_i} f_{P_i} = 3$인 방법은 다음 다섯 가지입니다. $(e, f)$를 조각마다 적으면 $(1,1), (1,1), (1,1)$, $(1,1), (1,2)$, $(1,1), (2,1)$, $(1,3)$, $(3,1)$입니다. 가운데 둘은 한 소수 위의 조각들이 서로 다른 $f$나 서로 다른 $e$를 갖는 꼴입니다.
:::

:::counterexample[노름이 $p$의 거듭제곱인 아이디얼이 모두 소 아이디얼인 것은 아니다]
(2)에 의해 소 아이디얼의 노름은 소수의 거듭제곱입니다. 역은 성립하지 않습니다. 위의 $P = \iota(\sqrt[3]{2})\mathcal{O}_K$에서 $P^2$의 노름은 $4 = 2^2$이지만 $P^2$은 소 아이디얼이 아닙니다. $\iota(\sqrt[3]{2})$는 $P^2$에 속하지 않는데 그 제곱은 속하기 때문입니다.
:::

:::counterexample[아래의 소수가 같아도 노름이 다른 두 소 아이디얼]
이차 수체에서는 같은 소수 위의 두 소 아이디얼이 언제나 켤레여서 노름이 같았습니다. 차수가 $3$이면 그렇지 않을 수 있습니다. 위의 $K$에서 $\operatorname{Nm}_K(1 + \gamma^2) = 1 + 4 = 5$이므로 $Q = (1 + \gamma^2)\mathcal{O}_K$는 $5$ 위의 소 아이디얼이고 $f_Q = 1$입니다. 또 $(1 + \gamma^2)(1 + \iota(2)\gamma - \gamma^2) = \iota(5)$이므로 $\iota(5)\mathcal{O}_K = Q\,Q'$, $Q' = (1 + \iota(2)\gamma - \gamma^2)\mathcal{O}_K$입니다. $Q'$의 노름은 $125/5 = 25$입니다. $Q'$은 소 아이디얼이고 $f_{Q'} = 2$입니다. 만일 아니라면 $Q'$은 노름이 $5$인 두 소 아이디얼의 곱이고, (2)의 셋째 조건에 의해 그 하나에서 $\gamma$는 어떤 정수 $r$과 합동이어서 $r^3 \equiv 2 \pmod 5$입니다. 법 $5$로 이런 $r$은 $3$뿐입니다. [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (3)에 의해 $\mathcal{O}_K$의 원소는 정수 계수 다항식 $u$의 값 $u^{\iota}(\gamma)$이므로, 이런 소 아이디얼은 $5 \mid u(3)$인 $u^{\iota}(\gamma)$ 전체 하나뿐이고, $5 \mid 1 + 3^2$이므로 그것은 $Q$입니다. 그러면 $\iota(5)\mathcal{O}_K = Q^3$인데, $1 + \iota(2)\gamma - \gamma^2$은 $\gamma$에 $3$을 넣으면 $-2$가 되어 $Q$에 속하지 않으므로 모순입니다.
:::

## 확인 질문

:::check[$K$의 차수가 $5$이고 $p$ 위의 소 아이디얼이 넷이면 $e_P$와 $f_P$는 어떤 값인가?]
$e_{P_i} f_{P_i}$는 자연수 넷이고 합이 $5$이므로 셋은 $1$, 하나는 $2$입니다. 셋에서는 $e = f = 1$이고, 나머지 하나는 $(e, f) = (2, 1)$이거나 $(1, 2)$입니다. 앞의 경우에만 $p$가 $K$에서 분기합니다.
:::

:::check[$[\mathcal{O}_K : P] = 49$이면 $P$ 아래의 소수와 $f_P$는 무엇인가? $n = 3$일 때 $7$은 $K$에서 분기할 수 있는가?]
$49 = 7^2$이므로 아래의 소수는 $7$이고 $f_P = 2$입니다. $n = 3$이면 $e_P \cdot 2 \le 3$이므로 $e_P = 1$이고, 남은 예산은 $1$이어서 다른 소 아이디얼 하나가 $e = f = 1$로 있습니다. 따라서 $7$은 $K$에서 분기하지 않습니다.
:::
