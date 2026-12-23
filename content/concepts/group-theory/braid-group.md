---
title: 땋임군
title_en: The Braid Group
aliases: [브레이드군, 땋임 관계, 땋임의 지수 합, 땋임의 치환, braid group, braid groups, braid relation, braid relations, Artin braid group, exponent sum of a braid, permutation of a braid]
kind: definition
field: group-theory
msc: ["20"]
level: undergrad
summary: 땋임군 B_n 을 이웃한 두 생성원의 땋임 관계와 떨어진 생성원의 교환 관계를 갖는 표시로 정의한다. n 이 3 이하일 때의 모양, 지수 합과 아벨화, 대칭군으로 가는 전사 준동형, 생성원이 서로 켤레라는 것, 가닥을 더하는 준동형, 낱말을 거꾸로 읽는 전단사와 두 자기동형, 생성원을 차례로 곱한 원소의 n제곱이 중심에 있다는 것을 증명한다.
requires: [function, inverse-function, function-composition, injective-surjective-bijective, prime-number, well-ordering-principle, mathematical-induction, group, group-basic-properties, power-in-a-group, laws-of-exponents, finite-product-in-a-group, order-of-an-element, number-groups, subgroup, subgroup-examples, subgroup-generated-by-a-subset, group-homomorphism, group-isomorphism, commutator-subgroup, symmetric-group, cycle-permutation, disjoint-cycles-commute, conjugate-of-a-cycle, product-of-transpositions, group-presentation, abelianization-of-a-presentation, presentations-of-abelian-group-examples, two-generator-one-relator-torus-groups]
sources:
  - ref: abad-braid-group-representations
    loc: "2절 The braid groups, Definition 2.1–2.2, p. 3, Theorem 2.3, pp. 3–4; 2.4절 Pure braids, p. 6; 3.3절 Braids, knots and the Alexander Conway polynomial 의 가닥을 더하는 준동형 ι_n, p. 11 과 지수를 세는 준동형, p. 12"
    checked: original
    note: "출처는 원판 안의 길 n 개의 모임을 끝점을 고정한 아이소토피로 묶은 류를 땋임이라 하고 이어 붙이기를 곱으로 하여 땋임군을 정의하며(Def 2.1–2.2), 이 항목의 표시와 동형이라는 것(Thm 2.3)에서 단사 부분의 증명은 다른 책에 맡긴다. 이 항목은 표시를 정의로 삼았고 공간의 땋임과 같다는 것은 증명하지 않는다. σ_i 를 (i, i + 1) 로 보내는 준동형(p.6)은 (4)이고, σ_i 를 1 로 보내는 준동형(p.12)은 (3)이며, ι_n(p.11)은 (7)이다. 출처는 ι_n 을 inclusion 이라 부른다. 이 항목은 (7)의 준동형이 단사라고 진술하지 않는다."
  - ref: birman-brendle-braids-survey
    loc: "1.1절의 식 (1), p. 4; 1.2절 Bn and Pn via generators and relations, 식 (2), p. 4; 4.1절 A brief look at representations of Σn, p. 45; 5.1절의 성질 (G7), p. 65; 4.6절의 전체 꼬임 C 에 관한 문단, p. 57; 5.1절의 성질 (G2), p. 62; 5.3절 The new presentation and multiple Garside structures, p. 69"
    checked: original
    note: "출처는 식 (2)로 이 항목의 표시를 적고, 아벨화 사상 e : B_n → ℤ 의 값이 지수 합이라고 적는다(p.65). (9)의 δ 의 순서를 거꾸로 한 (σ_{n−1}⋯σ_1)^n 을 전체 꼬임이라 하고(p.57), 반 꼬임 Δ_n 의 제곱인 전체 꼬임이 땋임군의 중심을 생성한다고 적는다(p.62). 이 항목은 (9)에서 δ^n 이 중심에 있다는 것만 증명한다. σ_i 를 (i, i + 1) 로 보내는 전사 준동형 B_n → Σ_n(p.45)은 (4)이고, 식 (1)은 그 핵이 순수 땋임군이라는 짧은 완전열이다. (G2)는 Δ_n 에 의한 켤레가 σ_i 를 σ_{n−i} 로 보내는 자기동형이라고 적는다. 이것은 (8)의 (i)의 둘째 동형사상이고, 이 항목은 Δ_n 을 쓰지 않고 보편 성질에서 얻는다. 5.3절의 δ_n = σ_{n−1,n}⋯σ_{1,2} 는 (9)의 δ 를 거꾸로 적은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
표시 $\langle S \mid R \rangle$, 류, 관계 "$u = v$", "관계를 지킨다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다. 대칭군 $S_n$은 [[symmetric-group|대칭군]]의 것이고 그 곱 $\mu\nu$는 합성 $\mu \circ \nu$, 곧 $\nu$를 먼저 하는 것이다. 호환 $(i\ j)$는 [[cycle-permutation|순환치환]]의 것이다. 위수는 [[order-of-an-element|원소의 위수]], 중심은 [[subgroup-examples|부분군의 예와 교집합]]의 (5), 아벨화는 [[abelianization-of-a-presentation|표시의 아벨화]], 동형사상은 [[group-isomorphism|군의 동형]]의 것이고, $\mathbb{Z}$는 [[number-groups|수로 이루어진 군]]의 덧셈군이다.

**땋임군.** $n$이 자연수라 하자. 생성원의 집합을 $\{1, \dots, n - 1\}$($n = 1$이면 공집합)로 하고 생성원 $i$를 $\sigma_i$로 쓴다. 다음 두 종류의 관계로 정한 표시의 군을 **$n$가닥 땋임군**(braid group on $n$ strands)이라 하고 $\mathfrak{B}_n$으로 쓴다.

- (이웃한 생성원) $1 \le i \le n - 2$인 모든 $i$에서 $\sigma_i \sigma_{i+1} \sigma_i = \sigma_{i+1} \sigma_i \sigma_{i+1}$
- (떨어진 생성원) $|i - j| \ge 2$인 모든 $i, j \in \{1, \dots, n - 1\}$에서 $\sigma_i \sigma_j = \sigma_j \sigma_i$

첫째 관계를 **땋임 관계**(braid relation)라 한다. $\mathfrak{B}_n$에서의 $\sigma_i$의 류도 윗줄 없이 $\sigma_i$로 쓰고, $\mathfrak{B}_n$의 항등원을 $e$로 쓴다. $\mathfrak{B}_n$의 원소를 **땋임**(braid)이라 한다. 모든 땋임은 $r \ge 0$과 $i_k \in \{1, \dots, n - 1\}$, $\varepsilon_k \in \{1, -1\}$에 대한 곱 $\sigma_{i_1}^{\varepsilon_1} \cdots \sigma_{i_r}^{\varepsilon_r}$이다.

다음이 성립한다.

1. (보편 성질) $G$가 군이고 $g_1, \dots, g_{n-1} \in G$라 하자. 모든 $i$에서 $f(\sigma_i) = g_i$인 준동형 $f : \mathfrak{B}_n \to G$가 있는 것은 정확히, $1 \le i \le n - 2$에서 $g_i g_{i+1} g_i = g_{i+1} g_i g_{i+1}$이고 $|i - j| \ge 2$이면 $g_i g_j = g_j g_i$일 때이다. 그때 $f$는 하나뿐이다.
2. (가닥이 적은 경우)
   - (i) $\mathfrak{B}_1$은 자명군이다.
   - (ii) $\sigma_1$을 $1$로 보내는 동형사상 $\mathfrak{B}_2 \to \mathbb{Z}$가 있다.
   - (iii) $\mathfrak{B}_3$은 [[two-generator-one-relator-torus-groups|관계 a^p = b^q 하나로 정한 군]]의 $G_{2,3} = \langle a, b \mid a^2 = b^3 \rangle$과 동형이고, 그 중심은 $(\sigma_1 \sigma_2)^3$이 생성하는 무한 순환군이다.
3. (지수 합) 모든 $i$에서 $\operatorname{es}(\sigma_i) = 1$인 준동형 $\operatorname{es} : \mathfrak{B}_n \to \mathbb{Z}$가 정확히 하나 있다. $\operatorname{es}(\sigma_{i_1}^{\varepsilon_1} \cdots \sigma_{i_r}^{\varepsilon_r}) = \varepsilon_1 + \cdots + \varepsilon_r$이고, 이 값을 땋임의 **지수 합**(exponent sum)이라 한다. $n \ge 2$이면 $\operatorname{es}$는 전사이고 핵은 [[commutator-subgroup|교환자 부분군]]이며, 따라서 $\mathfrak{B}_n$의 아벨화는 $\mathbb{Z}$와 동형이고, 모든 $\sigma_i$의 위수는 무한하다.
4. (치환) 모든 $i$에서 $\operatorname{perm}(\sigma_i) = (i\ \ i{+}1)$인 준동형 $\operatorname{perm} : \mathfrak{B}_n \to S_n$이 정확히 하나 있고, 이 준동형은 전사이다. $\operatorname{perm}(\beta)$를 땋임 $\beta$의 **치환**이라 한다. $\operatorname{perm}(\beta\gamma) = \operatorname{perm}(\beta) \circ \operatorname{perm}(\gamma)$이다.
5. (생성원은 서로 켤레) $1 \le i \le n - 2$이면
   $$
   \sigma_{i+1} = (\sigma_i \sigma_{i+1})\, \sigma_i\, (\sigma_i \sigma_{i+1})^{-1}
   $$
   이다. 따라서 $\sigma_1, \dots, \sigma_{n-1}$은 $\mathfrak{B}_n$에서 서로 켤레이다.
6. (아벨군이 아니다) $n \ge 3$이면 $\mathfrak{B}_n$은 아벨군이 아니다. $\mathfrak{B}_1$과 $\mathfrak{B}_2$는 아벨군이다.
7. (가닥 더하기) $m \ge n$이면 $1 \le i \le n - 1$인 모든 $i$에서 $\sigma_i$를 $\sigma_i$로 보내는 준동형 $\mathfrak{B}_n \to \mathfrak{B}_m$이 정확히 하나 있다. 이 준동형은 지수 합을 바꾸지 않고, 상의 치환은 $n$ 이하의 수에서 원래 치환과 같고 $n$보다 큰 수를 고정한다.
8. (거꾸로 읽기와 두 자기동형)
   - (i) 모든 $\sigma_i$를 $\sigma_i^{-1}$으로 보내는 동형사상 $\mathfrak{B}_n \to \mathfrak{B}_n$이 정확히 하나 있고, 모든 $\sigma_i$를 $\sigma_{n-i}$로 보내는 동형사상도 정확히 하나 있다. 둘 다 자기 자신이 역함수이다.
   - (ii) 모든 $\beta, \gamma \in \mathfrak{B}_n$에서 $\operatorname{rev}(\beta\gamma) = \operatorname{rev}(\gamma)\operatorname{rev}(\beta)$이고 모든 $i$에서 $\operatorname{rev}(\sigma_i) = \sigma_i$인 함수 $\operatorname{rev} : \mathfrak{B}_n \to \mathfrak{B}_n$이 정확히 하나 있다. $\operatorname{rev}(\sigma_{i_1}^{\varepsilon_1} \cdots \sigma_{i_r}^{\varepsilon_r}) = \sigma_{i_r}^{\varepsilon_r} \cdots \sigma_{i_1}^{\varepsilon_1}$이고 $\operatorname{rev}(\operatorname{rev}(\beta)) = \beta$이다.
9. (생성원을 차례로 곱한 원소) $n \ge 2$이고 $\delta = \sigma_1 \sigma_2 \cdots \sigma_{n-1}$이라 하자.
   - (i) $1 \le i \le n - 2$이면 $\delta \sigma_i \delta^{-1} = \sigma_{i+1}$이다.
   - (ii) $\delta^n$은 $\mathfrak{B}_n$의 중심에 속하고, 지수 합은 $n(n - 1)$이다.
   - (iii) $\operatorname{perm}(\delta) = (1\ 2\ \cdots\ n)$이다. 곧 $i < n$이면 $i$를 $i + 1$로, $n$을 $1$로 보낸다. 따라서 $\operatorname{perm}(\delta^n)$은 항등치환이다.
:::

:::english
Presentations $\langle S \mid R \rangle$, classes, the relation "$u = v$" and "respecting the relations" are as for groups defined by generators and relations. The product $\mu\nu$ in the symmetric group $S_n$ is the composition $\mu \circ \nu$, that is, $\nu$ is done first. A transposition is written $(i\ j)$. Orders, the center, the abelianization and isomorphisms are as in the corresponding entries, and $\mathbb{Z}$ is the additive group.

**The braid group.** Let $n$ be a natural number. Take $\{1, \dots, n - 1\}$ (the empty set if $n = 1$) as the set of generators and write $\sigma_i$ for the generator $i$. The group presented by the following two kinds of relations is called the **braid group on $n$ strands** and is written $\mathfrak{B}_n$.

- (Neighbouring generators) $\sigma_i \sigma_{i+1} \sigma_i = \sigma_{i+1} \sigma_i \sigma_{i+1}$ for every $i$ with $1 \le i \le n - 2$
- (Distant generators) $\sigma_i \sigma_j = \sigma_j \sigma_i$ for all $i, j \in \{1, \dots, n - 1\}$ with $|i - j| \ge 2$

The first relation is called the **braid relation**. The class of $\sigma_i$ in $\mathfrak{B}_n$ is also written $\sigma_i$, without a bar, and the identity of $\mathfrak{B}_n$ is written $e$. An element of $\mathfrak{B}_n$ is called a **braid**. Every braid is a product $\sigma_{i_1}^{\varepsilon_1} \cdots \sigma_{i_r}^{\varepsilon_r}$ with $r \ge 0$, $i_k \in \{1, \dots, n - 1\}$ and $\varepsilon_k \in \{1, -1\}$.

The following hold.

1. (Universal property) Let $G$ be a group and $g_1, \dots, g_{n-1} \in G$. There is a homomorphism $f : \mathfrak{B}_n \to G$ with $f(\sigma_i) = g_i$ for every $i$ exactly when $g_i g_{i+1} g_i = g_{i+1} g_i g_{i+1}$ for $1 \le i \le n - 2$ and $g_i g_j = g_j g_i$ whenever $|i - j| \ge 2$. In that case $f$ is unique.
2. (Few strands)
   - (i) $\mathfrak{B}_1$ is the trivial group.
   - (ii) There is an isomorphism $\mathfrak{B}_2 \to \mathbb{Z}$ sending $\sigma_1$ to $1$.
   - (iii) $\mathfrak{B}_3$ is isomorphic to the group $G_{2,3} = \langle a, b \mid a^2 = b^3 \rangle$, and its center is the infinite cyclic group generated by $(\sigma_1 \sigma_2)^3$.
3. (Exponent sum) There is exactly one homomorphism $\operatorname{es} : \mathfrak{B}_n \to \mathbb{Z}$ with $\operatorname{es}(\sigma_i) = 1$ for every $i$. We have $\operatorname{es}(\sigma_{i_1}^{\varepsilon_1} \cdots \sigma_{i_r}^{\varepsilon_r}) = \varepsilon_1 + \cdots + \varepsilon_r$, and this value is called the **exponent sum** of the braid. If $n \ge 2$, then $\operatorname{es}$ is surjective and its kernel is the commutator subgroup; hence the abelianization of $\mathfrak{B}_n$ is isomorphic to $\mathbb{Z}$, and every $\sigma_i$ has infinite order.
4. (Permutation) There is exactly one homomorphism $\operatorname{perm} : \mathfrak{B}_n \to S_n$ with $\operatorname{perm}(\sigma_i) = (i\ \ i{+}1)$ for every $i$, and it is surjective. $\operatorname{perm}(\beta)$ is called the **permutation** of the braid $\beta$. We have $\operatorname{perm}(\beta\gamma) = \operatorname{perm}(\beta) \circ \operatorname{perm}(\gamma)$.
5. (The generators are conjugate) If $1 \le i \le n - 2$, then
   $$
   \sigma_{i+1} = (\sigma_i \sigma_{i+1})\, \sigma_i\, (\sigma_i \sigma_{i+1})^{-1}.
   $$
   Hence $\sigma_1, \dots, \sigma_{n-1}$ are conjugate to each other in $\mathfrak{B}_n$.
6. (Not abelian) If $n \ge 3$, then $\mathfrak{B}_n$ is not abelian. $\mathfrak{B}_1$ and $\mathfrak{B}_2$ are abelian.
7. (Adding strands) If $m \ge n$, there is exactly one homomorphism $\mathfrak{B}_n \to \mathfrak{B}_m$ sending $\sigma_i$ to $\sigma_i$ for every $i$ with $1 \le i \le n - 1$. It does not change the exponent sum, and the permutation of the image agrees with the original permutation on the numbers up to $n$ and fixes the numbers greater than $n$.
8. (Reading backwards, and two automorphisms)
   - (i) There is exactly one isomorphism $\mathfrak{B}_n \to \mathfrak{B}_n$ sending every $\sigma_i$ to $\sigma_i^{-1}$, and exactly one sending every $\sigma_i$ to $\sigma_{n-i}$. Each of them is its own inverse.
   - (ii) There is exactly one function $\operatorname{rev} : \mathfrak{B}_n \to \mathfrak{B}_n$ with $\operatorname{rev}(\beta\gamma) = \operatorname{rev}(\gamma)\operatorname{rev}(\beta)$ for all $\beta, \gamma \in \mathfrak{B}_n$ and $\operatorname{rev}(\sigma_i) = \sigma_i$ for every $i$. We have $\operatorname{rev}(\sigma_{i_1}^{\varepsilon_1} \cdots \sigma_{i_r}^{\varepsilon_r}) = \sigma_{i_r}^{\varepsilon_r} \cdots \sigma_{i_1}^{\varepsilon_1}$ and $\operatorname{rev}(\operatorname{rev}(\beta)) = \beta$.
9. (The product of the generators in order) Let $n \ge 2$ and $\delta = \sigma_1 \sigma_2 \cdots \sigma_{n-1}$.
   - (i) If $1 \le i \le n - 2$, then $\delta \sigma_i \delta^{-1} = \sigma_{i+1}$.
   - (ii) $\delta^n$ belongs to the center of $\mathfrak{B}_n$, and its exponent sum is $n(n - 1)$.
   - (iii) $\operatorname{perm}(\delta) = (1\ 2\ \cdots\ n)$. That is, it sends $i$ to $i + 1$ if $i < n$, and $n$ to $1$. Hence $\operatorname{perm}(\delta^n)$ is the identity permutation.
:::

## 직관

세로로 늘어뜨린 끈 $n$개를 머릿속에 그려 봅시다. $\sigma_i$는 왼쪽에서 $i$번째 자리의 끈과 $i + 1$번째 자리의 끈을 한 번 엇갈리는 동작이고, $\sigma_i^{-1}$은 위아래를 바꾸어 엇갈리는 동작입니다. 두 땋임의 곱은 한 땋임 아래에 다른 땋임을 이어 붙이는 것입니다.

두 관계는 이 그림에서 눈에 보이는 사실입니다. 멀리 떨어진 두 곳의 엇갈림은 어느 것을 먼저 해도 같습니다. 이웃한 세 끈에서는, 나머지 두 끈이 엇갈린 곳의 앞이나 뒤로 셋째 끈을 밀어 옮길 수 있고, 이것을 식으로 적으면 땋임 관계입니다. 출처 두 곳은 공간의 끈으로 정의한 군이 이 표시를 갖는다고 적습니다. 이 사이트는 그 사실을 증명하지 않으므로 그림을 근거로 쓰지 않고, 관계만으로 군을 정합니다.

땋임을 치환으로 보내면 각 끈이 어느 자리로 가는지만 남고, 어느 쪽이 위로 지났는지는 잊습니다. 대칭군에서는 같은 엇갈림을 두 번 하면 제자리지만 땋임군에서는 끈이 한 바퀴 꼬일 뿐 풀리지 않습니다. (3)이 $\sigma_i$의 위수가 무한하다고 말하는 것이 이것입니다.

(9)의 $\delta$는 첫째 자리의 끈 하나를 다른 끈 모두와 차례로 엇갈려 반대쪽 끝으로 옮기는 땋임입니다. $n$번 되풀이하면 모든 끈이 한 번씩 옮겨져 다발 전체가 한 바퀴 돌아간 모양이 됩니다. 다발 전체를 돌리는 동작은 다른 땋임의 앞에서 하든 뒤에서 하든 같다는 것이 (9)의 (ii)입니다.

## 증명

:::idea
준동형은 모두 (1), 곧 표시의 보편 성질로 만들고, 할 일은 생성원의 상이 두 종류의 관계를 지키는지 확인하는 것이다. (9)는 $\delta$가 생성원의 번호를 하나 올린다는 등식 하나에서 나온다.
:::

:::hint
(4)에서 $(i\ \ i{+}1)$을 $s_i$라 하면 $s_i s_{i+1} s_i$는 $s_{i+1}$의 켤레입니다. 어떤 호환일까요?
:::

:::hint
(9)의 (ii)에서 $\delta^n$이 $\sigma_1$과 교환되는 것만 보이면 나머지는 (i)에서 나옵니다. $\delta^{n-2}\sigma_1$을 (i)로 고친 다음, $\delta \cdot \delta$를 $\delta(\sigma_1 \cdots \sigma_{n-2})\sigma_{n-1}$로 적어 봅니다.
:::

:::proof
"표시의 ($n$)"은 [[group-presentation|생성원과 관계로 정한 군]]의 번호이다. 정의의 끝 문장은 표시의 (2)이다.

**(1)** 표시의 (3)을 두 종류의 관계에 쓴 것이다. $n \le 2$이면 관계가 없으므로 조건도 없다.

**(2)** $n = 1$이면 생성원이 없으므로 표시의 (7)에 의해 원소가 하나이다. $n = 2$이면 생성원이 하나이고 관계가 없으므로 [[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (1)의 (ii)이다. $n = 3$이면 관계는 $\sigma_1\sigma_2\sigma_1 = \sigma_2\sigma_1\sigma_2$ 하나이다. $x$, $y$를 $\sigma_1$, $\sigma_2$로 바꾸면 [[two-generator-one-relator-torus-groups|관계 a^p = b^q 하나로 정한 군]]의 (7)이 된다.

**(3)** $\mathbb{Z}$에서 $1 + 1 + 1 = 1 + 1 + 1$이고 $1 + 1 = 1 + 1$이므로 (1)에 의해 준동형 $\operatorname{es}$가 하나 있다. 값의 식은 준동형의 성질이다. $n \ge 2$라 하자. $\operatorname{es}(\sigma_1) = 1$이므로 전사이다. $N = \langle \operatorname{Comm}(\mathfrak{B}_n) \rangle$이라 하면 $\mathbb{Z}$가 아벨군이므로 $N \subseteq \operatorname{Ker} \operatorname{es}$이다. 아벨군 $\mathfrak{B}_n/N$에서 땋임 관계는 $\sigma_i\sigma_i\sigma_{i+1}N = \sigma_i\sigma_{i+1}\sigma_{i+1}N$이 되므로 $\sigma_iN = \sigma_{i+1}N$이고, 모든 $\sigma_iN$은 $\sigma_1N$과 같다. 따라서 $\beta \in \mathfrak{B}_n$이면 $\beta N = \sigma_1^{\operatorname{es}(\beta)}N$이고, $\operatorname{es}(\beta) = 0$이면 $\beta \in N$이다. 곧 $\operatorname{Ker} \operatorname{es} = N$이다. $k \ne 0$이면 $\operatorname{es}(\sigma_i^k) = k \ne 0$이므로 $\sigma_i^k \ne e$이다.

**(4)** $s_i = (i\ \ i{+}1) \in S_n$이라 하자. $s_i^{-1} = s_i$이므로 [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해
$$
\begin{aligned}
s_i s_{i+1} s_i &= (s_i(i{+}1)\ \ s_i(i{+}2)) \\
&= (i\ \ i{+}2), \\
s_{i+1} s_i s_{i+1} &= (s_{i+1}(i)\ \ s_{i+1}(i{+}1)) \\
&= (i\ \ i{+}2)
\end{aligned}
$$
이다. $|i - j| \ge 2$이면 두 호환의 네 수가 서로 다르므로 [[cycle-permutation|순환치환]]의 (6)과 [[disjoint-cycles-commute|서로소인 순환치환은 교환된다]]에 의해 $s_i s_j = s_j s_i$이다. (1)에 의해 준동형 $\operatorname{perm}$이 하나 있다.

전사임을 보이자. 상 $H$는 모든 $s_i$를 원소로 갖는 부분군이다. $1 \le i < j \le n$이면 $(i\ j) \in H$임을 $j - i$에 대한 귀납법으로 보인다. $j = i + 1$이면 $s_i$이다. $(i\ j) \in H$이고 $j < n$이면 $s_j$는 $i$를 고정하고 $j$를 $j + 1$로 보내므로 $s_j (i\ j) s_j^{-1} = (i\ \ j{+}1) \in H$이다. [[product-of-transpositions|호환의 곱으로 나타내기]]의 (2)에 의해 모든 치환은 호환들의 곱이므로 $H = S_n$이다.

**(5)** 땋임 관계는 $(\sigma_i\sigma_{i+1})\sigma_i = \sigma_{i+1}(\sigma_i\sigma_{i+1})$이다. 오른쪽에 $(\sigma_i\sigma_{i+1})^{-1}$을 곱한다. 켤레인 관계는 추이적이다.

**(6)** $n \ge 3$이면 [[symmetric-group|대칭군]]의 (4)에 의해 $S_n$은 아벨군이 아니고, $\operatorname{perm}$이 전사이므로 $\mathfrak{B}_n$도 아벨군이 아니다. 나머지는 (2)이다.

**(7)** $\mathfrak{B}_m$의 $\sigma_1, \dots, \sigma_{n-1}$은 $\mathfrak{B}_n$의 관계를 모두 지키므로 (1)을 쓴다. 지수 합과 치환에 관한 말은 생성원에서 성립하고, 양쪽이 모두 준동형이므로 모든 땋임에서 성립한다. 여기서 $S_n$의 치환을 $n$보다 큰 수를 고정하도록 늘린 것이 준동형 $S_n \to S_m$이라는 것을 썼다.

**(8)** (i) 땋임 관계의 양변의 역원은 $\sigma_i^{-1}\sigma_{i+1}^{-1}\sigma_i^{-1} = \sigma_{i+1}^{-1}\sigma_i^{-1}\sigma_{i+1}^{-1}$이고, 교환되는 두 원소의 역원도 교환된다. 따라서 $g_i = \sigma_i^{-1}$은 (1)의 조건을 만족한다. $g_i = \sigma_{n-i}$로 두면 $g_i g_{i+1} g_i = g_{i+1} g_i g_{i+1}$은 $\sigma_{n-i-1}$과 $\sigma_{n-i}$ 사이의 땋임 관계의 좌우를 바꾼 것이고, $|i - j| = |(n - i) - (n - j)|$이므로 교환 관계도 성립한다. 두 준동형은 두 번 하면 생성원을 제자리로 보내므로 항등함수이고, 따라서 전단사이며 자기 자신이 역함수이다.

(ii) (i)의 첫째 동형사상을 $\mu$라 하고 $\operatorname{rev}(\beta) = \mu(\beta^{-1})$로 정하면
$$
\begin{aligned}
\operatorname{rev}(\beta\gamma) &= \mu(\gamma^{-1}\beta^{-1}) \\
&= \operatorname{rev}(\gamma)\operatorname{rev}(\beta)
\end{aligned}
$$
이고 $\operatorname{rev}(\sigma_i) = \mu(\sigma_i^{-1}) = \sigma_i$이다. 두 조건을 만족하는 함수에서는 $\operatorname{rev}(e) = e$이고 $\operatorname{rev}(\sigma_i^{-1}) = \sigma_i^{-1}$이므로 값의 식이 따라 나오고, 유일성과 두 번 하면 제자리라는 것도 이 식에서 나온다.

**(9)** (i) $i$보다 작은 번호의 생성원 가운데 $\sigma_{i+1}$과 교환되지 않는 것은 없고, $i + 2$ 이상인 번호의 생성원은 $\sigma_i$와 교환된다. 따라서
$$
\begin{aligned}
\delta\sigma_i &= (\sigma_1 \cdots \sigma_{i-1})(\sigma_i\sigma_{i+1}\sigma_i) \\
&\qquad \cdot (\sigma_{i+2} \cdots \sigma_{n-1}) \\
&= (\sigma_1 \cdots \sigma_{i-1})(\sigma_{i+1}\sigma_i\sigma_{i+1}) \\
&\qquad \cdot (\sigma_{i+2} \cdots \sigma_{n-1}) \\
&= \sigma_{i+1}\delta
\end{aligned}
$$
이다. $i = 1$이면 앞의 곱이, $i = n - 2$이면 뒤의 곱이 빈 곱이다.

(ii) $n = 2$이면 $\mathfrak{B}_2$가 아벨군이므로 분명하다. $n \ge 3$이라 하자. (i)을 차례로 쓰면 $\delta(\sigma_1\sigma_2 \cdots \sigma_{n-2}) = (\sigma_2\sigma_3 \cdots \sigma_{n-1})\delta$이다. 따라서
$$
\begin{aligned}
\sigma_1\delta^2 &= \sigma_1\delta(\sigma_1 \cdots \sigma_{n-2})\sigma_{n-1} \\
&= \sigma_1(\sigma_2 \cdots \sigma_{n-1})\delta\sigma_{n-1} \\
&= \delta^2\sigma_{n-1}
\end{aligned}
$$
이다. (i)을 $n - 2$번 쓰면 $\delta^{n-2}\sigma_1 = \sigma_{n-1}\delta^{n-2}$이므로
$$
\begin{aligned}
\delta^n\sigma_1 &= \delta^2\sigma_{n-1}\delta^{n-2} \\
&= \sigma_1\delta^2\delta^{n-2} = \sigma_1\delta^n
\end{aligned}
$$
이다. (i)에 의해 $\sigma_i = \delta^{i-1}\sigma_1\delta^{-(i-1)}$이고 $\delta^n$은 $\delta$의 거듭제곱과 교환되므로 모든 $\sigma_i$와 교환된다. 생성원과 모두 교환되는 원소는 중심에 속한다. $\operatorname{es}(\delta) = n - 1$이므로 $\operatorname{es}(\delta^n) = n(n - 1)$이다.

(iii) $\operatorname{perm}(\delta) = s_1 s_2 \cdots s_{n-1}$이고 오른쪽 것부터 적용한다. $i < n$이면 $s_{i+1}, \dots, s_{n-1}$은 $i$를 고정하고, $s_i$는 $i$를 $i + 1$로 보내며, 그다음의 $s_{i-1}, \dots, s_1$은 $i + 1$을 고정한다. $n$은 $s_{n-1}, \dots, s_1$을 지나며 $n - 1, \dots, 1$로 차례로 간다. 이것은 $(1\ 2\ \cdots\ n)$이고, 순환치환의 (4)에 의해 $n$제곱은 항등치환이다.
:::

## 예시와 반례

:::example[$\mathfrak{B}_4$의 땋임 하나의 지수 합과 치환]
$\beta = \sigma_1\sigma_3^{-1}\sigma_2\sigma_1$이라 합시다. 지수 합은 $1 - 1 + 1 + 1 = 2$입니다. 치환은 $(1\ 2)(3\ 4)(2\ 3)(1\ 2)$이고 오른쪽 것부터 적용합니다. $1$은 $2$, $3$, $4$를 차례로 거쳐 $4$에서 멈추고, $2$는 $1$로 갔다가 마지막에 $2$로 돌아옵니다. $3$은 $2$로 갔다가 마지막에 $1$로 가고, $4$는 $3$으로 갑니다. 따라서 $\operatorname{perm}(\beta) = (1\ 4\ 3)$입니다.
:::

:::example[$\mathfrak{B}_3$에서 $\delta^3$이 $\sigma_1$과 교환되는 것]
$\delta = \sigma_1\sigma_2$이고 $\delta\sigma_1 = \sigma_1\sigma_2\sigma_1 = \sigma_2\sigma_1\sigma_2 = \sigma_2\delta$입니다. 한편 $\delta^2\sigma_2 = \sigma_1(\sigma_2\sigma_1\sigma_2)\sigma_2 = \sigma_1(\sigma_1\sigma_2\sigma_1)\sigma_2 = \sigma_1\delta^2$입니다. 그러므로 $\delta^3\sigma_1 = \delta^2\sigma_2\delta = \sigma_1\delta^3$입니다. (2)의 (iii)에서 중심을 생성한 원소가 이 $\delta^3$입니다.
:::

:::counterexample[치환이 같지만 다른 두 땋임]
$n \ge 2$에서 $\sigma_1^2$과 $e$의 치환은 둘 다 항등치환입니다. 그러나 지수 합이 $2$와 $0$이므로 $\sigma_1^2 \ne e$입니다. 따라서 $\operatorname{perm}$은 $n \ge 2$에서 단사가 아닙니다.
:::

:::counterexample[지수 합이 같지만 다른 두 땋임]
$\mathfrak{B}_3$에서 $\sigma_1\sigma_2^{-1}$과 $e$의 지수 합은 둘 다 $0$입니다. 그러나 $\sigma_1\sigma_2^{-1}$의 치환은 $(1\ 2)(2\ 3) = (1\ 2\ 3)$이고 항등치환이 아니므로 두 땋임은 다릅니다.
:::

## 확인 질문

:::check[$\mathfrak{B}_n$에서 $\mathbb{Z}_5$로 가는 준동형은 몇 개인가?]
$\mathbb{Z}_5$는 아벨군이므로 땋임 관계는 이웃한 두 생성원의 상이 같다는 조건이 됩니다. $n \ge 2$이면 모든 $\sigma_i$를 같은 원소로 보내야 하고, 그 원소는 마음대로 고를 수 있으므로 $5$개입니다. $n = 1$이면 자명군에서 가는 준동형 하나뿐입니다.
:::

:::check[$\delta$의 지수 합과 치환만으로 $\delta^k = e$인 정수 $k$를 정할 수 있는가?]
$n \ge 2$이면 지수 합만으로 됩니다. $\operatorname{es}(\delta^k) = k(n - 1)$이므로 $\delta^k = e$이면 $k = 0$입니다. 치환만 보면 $k$가 $n$의 배수라는 것까지만 알 수 있습니다.
:::
