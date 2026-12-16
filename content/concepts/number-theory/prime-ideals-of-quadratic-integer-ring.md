---
title: 이차 수체의 정수환의 소 아이디얼
title_en: Prime Ideals of the Ring of Integers of a Quadratic Field
aliases: [P 아래의 소수, 소 아이디얼 아래의 소수, prime below a prime ideal, prime ideals lie over rational primes]
kind: theorem
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 의 영이 아닌 소 아이디얼 P 마다 P ∩ ι(ℤ) = ι(pℤ) 인 소수 p 가 꼭 하나 있고, 이 p 를 P 아래의 소수라 한다. P 는 ι(p)𝒪_d 를 품고, P 의 노름은 p 또는 p² 이며, p² 인 것은 정확히 P = ι(p)𝒪_d 일 때이다. 노름이 p 이면 ι(p)𝒪_d = P σ_d(P) 이다. 노름이 소수 q 인 아이디얼은 q 아래의 소 아이디얼이다.
requires: [divisibility, prime-number, ring, integral-domain, ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, maximal-and-prime-ideals, complex-field, algebraic-integer, squarefree-integer-for-quadratic-fields, conjugation-on-quadratic-field, ring-of-integers-of-quadratic-field, quadratic-integer-ring-as-lattice, ideals-of-quadratic-integer-ring-are-lattices, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, ideal-generated-by-two-elements-in-quadratic-ring, ideal-norm-of-principal-ideal, finite-quotient-of-quadratic-ring, product-with-conjugate-ideal, cancellation-and-divisibility-of-ideals]
proof: full
sources:
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, Dedekind domains 절, Theorem [Important: prime ideals divide rational primes] alg-NT/dedekind.tex:234–240, 그 뒤 문단 :241–244, 증명 :251–275; The factoring algorithm 절, Example [Factoring $6$ in the integers of $\\QQ(\\sqrt{-5})$] :404–417"
    checked: original
    note: "234–240행의 정리는 정수환의 영이 아닌 소 아이디얼 𝔭 가 유리 소수 p 를 품고 극대라고 진술한다. 증명은 𝔭 의 0 이 아닌 원소 α 의 노름 N(α) 가 𝔭 에 든다는 것에서 𝔭 가 정수를 품는다고 하고, 𝔭 에 드는 가장 작은 양의 정수 p 가 소수라는 것을 'p = xy 이면 x, y 가운데 하나가 𝔭 에 든다'로 보인다. 이 항목의 (1)의 증명이 같은 논법이다(가장 작은 양의 정수는 아이디얼의 ℤ-기저의 (2)의 (ii)의 a 이다). 증명의 둘째 부분은 O_K/(p) 에서 O_K/𝔭 로 가는 전사로 |O_K/𝔭| ≤ p^n 을 얻는다. 이차 수체(n = 2)에서 이 항목의 (3)은 그 개수를 p 나 p² 으로 정한다. 241–244행은 ℤ[i] 의 (2+i) 가 5 를 품는 예를 든다. 404–417행의 예는 ℤ[√−5] 에서 (2) = 𝔭², 𝔭 = (1 + √−5, 2) = (1 − √−5, 2) 라고 적고, 예시 'd = −5 에서 2 아래의 소 아이디얼'이 같은 등식 2𝒪₋₅ = P σ₋₅(P) = P² 에 이른다."
  - ref: stein-algebraic-number-theory
    loc: "7.3절 More About Computing Class Groups, 첫 문단과 Lemma 7.3.1 의 증명, p.84, Example 7.3.2, p.84, Example 7.3.4, p.85; 3.1절, Proposition 3.1.5 의 증명, p.43; 20장 Exercises, 연습문제 18, p.203, 연습문제 28, p.205"
    checked: original
    note: "7.3절 첫 문단은 O_K 의 소 아이디얼 p 에 대하여 p ∩ ℤ = pℤ 가 ℤ 의 소 아이디얼이라 하고 이때 p 가 p ∈ ℤ 위에 놓인다(lies over)고 하며, 그것은 p 가 pO_K 의 소인수분해에 나오는 소 아이디얼 가운데 하나라는 것과 같다고 적는다. 이 항목의 'P 아래의 소수'가 이 p 이다. Lemma 7.3.1 의 증명은 p_i ∩ ℤ = pℤ 이면 p 가 Norm(p_i) 를 나눈다고 쓴다. 이 항목의 (3)이 이차 수체에서 그 노름을 p 와 p² 로 정한다. Proposition 3.1.5 의 증명은 0 이 아닌 α ∈ p 의 최소다항식의 상수항 a_0 이 p 에 드는 0 이 아닌 정수라는 것으로 O_K/p 가 유한하다고 한다. 연습문제 18 은 O_K/(p) 의 원소의 개수를 p 와 [K : ℚ] 로 나타내라고 하고, 이차 수체에서 그 답 p² 은 주 아이디얼의 노름의 (3)이다. 연습문제 28 은 O_K/p 가 표수 p 인 유한체이면 p = (p, α) 인 α 가 있음을 보이라고 한다. Example 7.3.2 는 ℚ(i) 에서 2O_K = (1 + i)² 이라 하고 (1 + i) 를 소 아이디얼이라 부르며, 반례 'd = −1 에서 2 가 생성하는 주 아이디얼'은 같은 2𝒪₋₁ 이 소 아이디얼이 아니고 (1 + i) 가 2 아래의 소 아이디얼임을 보인다. Example 7.3.4 는 ℚ(√−6) 에서 p₂ = (2, √−6) 에 대하여 p₂² = 2O_K 라고 적고, 예시 'd = −5 에서 2 아래의 소 아이디얼'의 2𝒪₋₅ = P² 와 같은 꼴이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 켤레 아이디얼과의 곱의 증명을 통독하고 출처 인용을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
$\iota$, $\iota(\mathbb{Z})$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 아이디얼, 주 아이디얼 $\alpha\mathcal{O}_d$, 정수 $n$에 대한 $n\mathbb{Z}$는 [[ideal|아이디얼]]의 것, 두 아이디얼의 곱은 [[product-of-ideals|아이디얼의 곱]]의 것이며, 소 아이디얼과 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 뜻이다. 아이디얼의 표준 기저 $(a, b, c)$와 정수의 집합 $T$에 대한 $\iota(T)$는 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 것, 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것, 켤레 아이디얼 $\sigma_d(I)$는 [[conjugate-ideal|켤레 아이디얼]]의 것이고, "아이디얼이 아이디얼을 나눈다"는 [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 것이다. 소수는 [[prime-number|소수]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고, $P$는 $\{0\}$이 아닌 $\mathcal{O}_d$의 소 아이디얼이다. [[finite-quotient-of-quadratic-ring|유한 몫환]]의 (3)에 의해 $P$는 극대 아이디얼이기도 하다.

1. (아래의 소수) $P$의 표준 기저의 첫째 수 $a$는 소수이고, $P \cap \iota(\mathbb{Z}) = \iota(a\mathbb{Z})$이다. $P \cap \iota(\mathbb{Z}) = \iota(p\mathbb{Z})$인 소수 $p$는 이 $a$ 하나뿐이다. 이 소수 $p$를 **$P$ 아래의 소수**(the prime below $P$)라 한다. 정수 $m$에 대하여 $\iota(m) \in P$인 것은 정확히 $p \mid m$일 때이고, 특히 $p$는 $\iota(p) \in P$인 하나뿐인 소수이다.
2. (품는다, 나눈다) $p$가 $P$ 아래의 소수이면 $\iota(p)\mathcal{O}_d \subseteq P$이고, $P$는 $\iota(p)\mathcal{O}_d$를 나눈다.
3. (노름) $p$가 $P$ 아래의 소수이면 $[\mathcal{O}_d : P]$는 $p$이거나 $p^2$이다.
   - (i) $[\mathcal{O}_d : P] = p$인 것은 정확히 $P$의 표준 기저의 $c$가 $1$일 때이다.
   - (ii) $[\mathcal{O}_d : P] = p^2$인 것은 정확히 $P = \iota(p)\mathcal{O}_d$일 때이다.
4. (켤레) $\sigma_d(P)$는 $\{0\}$이 아닌 소 아이디얼이고, $\sigma_d(P)$ 아래의 소수는 $P$ 아래의 소수와 같으며, $[\mathcal{O}_d : \sigma_d(P)] = [\mathcal{O}_d : P]$이다.
5. (아래 소수가 생성하는 주 아이디얼) $p$가 $P$ 아래의 소수라 하자.
   - (i) $[\mathcal{O}_d : P] = p$이면 $\iota(p)\mathcal{O}_d = P\,\sigma_d(P)$이다.
   - (ii) $[\mathcal{O}_d : P] = p^2$이면 $P = \sigma_d(P) = \iota(p)\mathcal{O}_d$이다.
6. (노름이 소수인 아이디얼) $I$가 $\{0\}$이 아닌 아이디얼이고 $[\mathcal{O}_d : I]$가 소수 $q$이면 $I$는 극대 아이디얼이고 소 아이디얼이며, $I$ 아래의 소수는 $q$이다.
:::

:::english
Notation is as in the entries on the ring of integers $\mathcal{O}_d$, ideals and their products, maximal and prime ideals, the standard basis $(a, b, c)$ of an ideal, the norm $[\mathcal{O}_d : I]$, conjugate ideals, and divisibility of ideals.

**Setting.** $P$ is a nonzero prime ideal of $\mathcal{O}_d$; it is also maximal.

1. (The prime below) The first number $a$ of the standard basis of $P$ is a prime and $P \cap \iota(\mathbb{Z}) = \iota(a\mathbb{Z})$; it is the only prime $p$ with $P \cap \iota(\mathbb{Z}) = \iota(p\mathbb{Z})$, called **the prime below $P$**. For an integer $m$, $\iota(m) \in P$ exactly when $p \mid m$.
2. $\iota(p)\mathcal{O}_d \subseteq P$, and $P$ divides $\iota(p)\mathcal{O}_d$.
3. $[\mathcal{O}_d : P]$ is $p$ or $p^2$; it is $p$ exactly when $c = 1$, and $p^2$ exactly when $P = \iota(p)\mathcal{O}_d$.
4. $\sigma_d(P)$ is a nonzero prime ideal with the same prime below it and the same norm.
5. If $[\mathcal{O}_d : P] = p$, then $\iota(p)\mathcal{O}_d = P\sigma_d(P)$. If $[\mathcal{O}_d : P] = p^2$, then $P = \sigma_d(P) = \iota(p)\mathcal{O}_d$.
6. A nonzero ideal whose norm is a prime $q$ is maximal and prime, and $q$ is the prime below it.
:::

## 직관

정수의 소수 $p$는 $\mathcal{O}_d$에서 더 쪼개질 수 있지만, 거꾸로 $\mathcal{O}_d$의 $\{0\}$이 아닌 소 아이디얼은 늘 소수 하나 위에 놓여 있습니다. $P$에 드는 정수는 가장 작은 자연수 $a$의 배수뿐이고, $a$가 두 수의 곱 $rs$로 쪼개지면 소 아이디얼의 성질 때문에 $r$이나 $s$가 $P$에 들어 $a$가 가장 작다는 것과 어긋납니다. 그래서 $a$는 소수입니다.

노름은 표준 기저로 $ac$이고 $c$는 $a = p$를 나누므로 $c$는 $1$이나 $p$, 노름은 $p$나 $p^2$입니다. $c = p$이면 표준 기저가 $\iota(p)\mathcal{O}_d$의 것과 같아져 $P = \iota(p)\mathcal{O}_d$이고, $c = 1$이면 [[product-with-conjugate-ideal|아이디얼과 그 켤레 아이디얼의 곱]]이 $P\,\sigma_d(P) = \iota(p)\mathcal{O}_d$를 줍니다. 이 둘은 소수 $p$가 $\mathcal{O}_d$에서 어떻게 쪼개지는지의 두 갈래입니다. 노름이 $p$인 경우에는 $\sigma_d(P)$가 $P$와 같을 수도 다를 수도 있습니다.

## 증명

:::idea
(1)은 $P$에 드는 가장 작은 자연수 $a$가 소수임을 소 아이디얼의 정의로 보인다. (3)은 노름 $ac$에서 $c \mid a = p$를 쓰고, $c = p$이면 표준 기저가 $(p, 0, p)$가 되어 $\iota(p)\mathcal{O}_d$와 같다는 것을 표준 기저의 유일성으로 본다. (5)의 (i)은 켤레와의 곱의 (1)이다.
:::

:::hint
$a = rs$이고 $1 < r < a$, $1 < s < a$이면 $\iota(r)\iota(s) = \iota(a) \in P$이다.
:::

:::proof
**쓰는 사실.** "격자의 (n)"은 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (n), "노름의 (n)"은 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (n), "켤레 아이디얼의 (n)"은 [[conjugate-ideal|켤레 아이디얼]]의 (n), "주 아이디얼의 노름의 (n)"은 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (n), "몫환의 (n)"은 [[finite-quotient-of-quadratic-ring|유한 몫환]]의 (n)이다. 소 아이디얼과 극대 아이디얼은 정의에 의해 진아이디얼이다. $\iota$가 정수의 곱을 지키고 단사라는 것은 [[complex-field|복소수체]]의 (2)이다.

**1의 증명.** 격자의 (3)에 의해 $P$의 표준 기저 $(a, b, c)$가 있고, 그 $a$는 격자의 (2)의 (ii)의 $a$, 곧 $\iota(n) \in P$인 가장 작은 자연수이며 $P \cap \iota(\mathbb{Z}) = \iota(a\mathbb{Z})$이다. $P \ne \mathcal{O}_d$이므로 격자의 (6)의 (i)에 의해 $a \ne 1$, 곧 $a \ge 2$이다.

$a$가 소수가 아니라 하자. [[prime-number|소수]]의 정의에 의해 $a$에는 $1$과 $a$가 아닌 양의 약수 $r$이 있고, $a = rs$인 정수 $s$를 두면 $s$도 $a$의 양의 약수이다($s \le 0$이면 $rs \le 0$). $s = 1$이면 $r = a$이고 $s = a$이면 $r = 1$이므로 $s$도 $1$과 $a$가 아니다. 양의 약수는 $a$ 이하이므로 $1 < r < a$, $1 < s < a$이다. $\iota(r)\iota(s) = \iota(a) \in P$이고 $P$는 소 아이디얼이므로 $\iota(r) \in P$이거나 $\iota(s) \in P$인데, 이것은 $a$가 가장 작다는 것과 어긋난다. 따라서 $a$는 소수이다.

정수 $m$에 대하여 $\iota(m) \in P$인 것은 격자의 (2)의 (ii)에 의해 정확히 $a \mid m$일 때이다. $q$가 소수이고 $\iota(q) \in P$이면 $a \mid q$이고 $a \ge 2$이므로 소수의 정의에 의해 $a = q$이다. 또 소수 $q$에 대하여 $P \cap \iota(\mathbb{Z}) = \iota(q\mathbb{Z})$이면 $\iota(q) \in P$이므로 $q = a$이다. 따라서 $p = a$로 정해지는 소수가 하나뿐이다.

**2의 증명.** (1)에 의해 $\iota(p) \in P$이므로 [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $\iota(p)\mathcal{O}_d \subseteq P$이다. $P \ne \{0\}$이므로 [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 (2)에 의해 $P$는 $\iota(p)\mathcal{O}_d$를 나눈다.

**3의 증명.** 노름의 (2)에 의해 $[\mathcal{O}_d : P] = ac = pc$이다. 격자의 (3)의 (i)에 의해 $c \mid a = p$이고 $c > 0$이므로, 소수의 정의에 의해 $c = 1$이거나 $c = p$이다. 따라서 노름은 $p$이거나 $p^2$이고, $p \ne p^2$이므로 (i)이 성립한다.

(ii) 노름이 $p^2$이면 $c = p$이다. 격자의 (3)의 (i)에 의해 $p \mid b$이고 $0 \le b < p$이므로 $b = 0$이다. 곧 $P$의 표준 기저는 $(p, 0, p)$이고, 격자의 (6)의 (ii)에 의해 이것은 $\iota(p)\mathcal{O}_d$의 표준 기저이다. 격자의 (4)에 의해 $\{0\}$이 아닌 아이디얼은 그 표준 기저로 하나로 정해지므로 $P = \iota(p)\mathcal{O}_d$이다. 거꾸로 $P = \iota(p)\mathcal{O}_d$이면 주 아이디얼의 노름의 (3)에 의해 노름은 $p^2$이다.

**4의 증명.** 켤레 아이디얼의 (1)과 (5)에 의해 $\sigma_d(P)$는 $\{0\}$이 아닌 소 아이디얼이다. 켤레 아이디얼의 (4)에 의해 $\sigma_d(P) \cap \iota(\mathbb{Z}) = P \cap \iota(\mathbb{Z}) = \iota(p\mathbb{Z})$이고 $[\mathcal{O}_d : \sigma_d(P)] = [\mathcal{O}_d : P]$이다. 따라서 (1)에 의해 $\sigma_d(P)$ 아래의 소수는 $p$이다.

**5의 증명.** (i) [[product-with-conjugate-ideal|아이디얼과 그 켤레 아이디얼의 곱]]의 (1)에 의해 $P\,\sigma_d(P) = \iota(p)\mathcal{O}_d$이다. (ii) (3)의 (ii)에 의해 $P = \iota(p)\mathcal{O}_d$이고, 켤레 아이디얼의 (2)에 의해 $\sigma_d(P) = \iota(p)\mathcal{O}_d$이다.

**6의 증명.** 몫환의 (5)에 의해 $I$의 표준 기저는 $(q, b, 1)$이고 $I$는 극대 아이디얼이다. [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (4)에 의해 $I$는 소 아이디얼이다. $I$의 표준 기저의 첫째 수가 $q$이므로 (1)에 의해 $I$ 아래의 소수는 $q$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −5 에서 2 아래의 소 아이디얼]
$d = -5$에서 $P$를 아이디얼 $(2, 1 + \sqrt{-5})$라 합시다. 표준 기저는 $(2, 1, 1)$이고 노름은 $2$이므로 (6)에 의해 $P$는 소 아이디얼이고 $P$ 아래의 소수는 $2$입니다. 켤레 아이디얼의 (4)로 $\sigma_{-5}(P)$의 표준 기저를 구하면 $b^*$는 $-1$을 $2$로 나눈 나머지 $1$이므로 $\sigma_{-5}(P) = P$이고, (5)의 (i)에 의해 $2\mathcal{O}_{-5} = P\,\sigma_{-5}(P) = P^2$입니다.
:::

:::example[d = −1 에서 3 이 생성하는 주 아이디얼]
$d = -1$에서 $\mathcal{E}_{-1}$은 $1, i$입니다. 노름이 $3$인 아이디얼이 있다면 표준 기저가 $(3, b, 1)$이고 아이디얼의 ℤ-기저의 (4)에 의해 $3 \mid \operatorname{Nm}_{-1}(b + i) = b^2 + 1$이어야 하는데, $b = 0, 1, 2$에서 $b^2 + 1$은 $1, 2, 5$로 어느 것도 $3$의 배수가 아닙니다. 이제 $J$가 $3\mathcal{O}_{-1} \subseteq J \ne \mathcal{O}_{-1}$인 아이디얼이면 주 아이디얼의 노름의 (3)에 의해 $[\mathcal{O}_{-1} : 3\mathcal{O}_{-1}] = 9$이므로 아이디얼의 노름의 (4)에 의해 $[\mathcal{O}_{-1} : J]$는 $9$의 약수이고 $1$이 아니며 $3$일 수 없으므로 $9$이고, 다시 (4)에 의해 $J = 3\mathcal{O}_{-1}$입니다. 따라서 $3\mathcal{O}_{-1}$은 극대 아이디얼이고, 극대 아이디얼과 소 아이디얼의 (4)에 의해 소 아이디얼이며, (3)의 (ii)의 경우입니다.
:::

:::counterexample[d = −1 에서 2 가 생성하는 주 아이디얼]
(3)의 (ii)는 $P$가 소 아이디얼일 때의 말이고, "$\iota(p)\mathcal{O}_d$는 언제나 소 아이디얼이다"는 성립하지 않습니다. $d = -1$이면 $2\mathcal{O}_{-1}$의 표준 기저는 $(2, 0, 2)$이고 노름은 $4 = 2^2$입니다. 그런데 $(1 + i)(1 - i) = 2 \in 2\mathcal{O}_{-1}$이고, $1 + i$와 $1 - i$는 둘째 좌표가 $\pm 1$이라 $2$의 배수가 아니므로 아이디얼의 ℤ-기저의 (3)의 (ii)에 의해 $2\mathcal{O}_{-1}$에 들지 않습니다. 그래서 $2\mathcal{O}_{-1}$은 소 아이디얼이 아닙니다. 한편 아이디얼 $(1 + i)$는 표준 기저가 $(2, 1, 1)$이고 노름이 $2$이므로, (6)에 의해 $2$ 아래의 소 아이디얼입니다.
:::

## 확인 질문

:::check[$d = -5$에서 $6\mathcal{O}_{-5}$를 품는 소 아이디얼 아래의 소수는 무엇일 수 있는가?]
$2$나 $3$입니다. 소 아이디얼 $P$가 $\iota(6)$을 품으면 (1)에 의해 $P$ 아래의 소수 $p$는 $6$을 나누는 소수입니다.
:::

:::check[(1)의 $a$가 소수라는 증명에서 $P$가 소 아이디얼이라는 가정은 어디에 쓰였는가?]
$\iota(r)\iota(s) = \iota(a) \in P$에서 $\iota(r)$이나 $\iota(s)$가 $P$에 든다고 결론지은 곳입니다. 소 아이디얼이 아닌 $2\mathcal{O}_{-1}$의 표준 기저는 $(2, 0, 2)$라 $a = 2$가 소수이지만, $6\mathcal{O}_{-1}$의 표준 기저의 $a$는 $6$이고 소수가 아닙니다.
:::
