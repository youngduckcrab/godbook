---
title: 유한 아벨군의 기본정리와의 관계
title_en: Relation to the Fundamental Theorem of Finite Abelian Groups
aliases: [유한 아벨군과 ℤ-가군, 셈 불변량의 일치, finite abelian groups as Z-modules, counting invariants agree]
kind: theorem
field: ring-theory
msc: ["20K25", "13C05"]
level: undergrad
summary: 유한 아벨군은 자유 계수가 0 인 유한생성 ℤ-가군이다. 군론 2 의 유한 아벨군의 기본정리가 말하는 불변 인자의 열은 정확히 모든 항이 2 이상인 ℤ-가군의 불변 인자의 열이고, 기본 인자의 열도 같은 것이다. 가군의 셈 불변량 β_{p,k} 는 군론 2 의 셈 불변량 ν_{p,k} 와 같은 수이다. 그래서 유한 아벨군의 동형 판정은 가군의 불변 인자의 유일성의 특수한 경우이다.
requires: [counting-invariants-of-finite-abelian-groups, counting-invariants-of-modules, divisibility-in-integral-domains, elementary-divisors-of-modules, finite-products-in-a-commutative-ring, finitely-generated-abelian-group, fundamental-theorem-of-finite-abelian-groups, fundamental-theorem-of-finitely-generated-abelian-groups, group, group-isomorphism, module-homomorphism, modules-vector-spaces-and-abelian-groups, number-groups, prime-number, torsion-free-finitely-generated-module-is-free, torsion-subsets-of-abelian-groups, uniqueness-of-invariant-factors-of-modules]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Theorem 13.4 (p.159), Theorem 13.10 (p.162); 3.5 Exercises, 연습문제 34 (p.42)"
    checked: original
    note: "출처는 유한 아벨군의 기본정리(Theorem 13.4)를 Lemma 13.9 로 따로 증명하고, 유한생성 아벨군의 기본정리(Theorem 13.10)는 증명 없이 진술하며, 둘의 관계를 따로 진술하지 않는다. 이 항목은 유한 아벨군을 ℤ-가군으로 보아 두 정리를 잇는다. 셈 불변량 ν_{p,k} 와 β_{p,k} 는 두 출처 모두 다루지 않는다. 확인 질문 '원소가 9개인 두 아벨군 ℤ₉ 와 ℤ₃ × ℤ₃ 을 (5)로 가르려면 어떤 셈 불변량을 보면 되는가?'는 연습문제 3.5.34 가 ℤ₃ × ℤ₃ 의 부분군을 모두 찾아 ℤ₉ 와 같은 군이 아님을 보이라는 것과 같은 두 군을 다룬다."
  - ref: macdonald-modern-algebra
    loc: "Group Products 장, Finitely Generated Abelian Groups 절: 'Abelian Groups of Order 75'(번호 없는 example), source/main.ptx:9885–9915"
    checked: original
    note: "출처는 원소가 75개인 아벨군 G 에 대하여 'Since G is finite the rank of G is r = 0' 이라 하고(9892), 유한생성 아벨군의 기본정리의 유일성으로 두 군 ℤ/25 × ℤ/3 과 ℤ/5 × ℤ/5 × ℤ/3 이 동형이 아님을 보인다(9913). (1)과 (5)가 이 두 단계와 같은 말이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$(G, +)$가 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 유한 [[group|아벨군]]이라 하고, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)에 의해 $\mathbb{Z}$-가군으로 본다. 유한생성 아벨군은 [[finitely-generated-abelian-group|유한생성 아벨군]]의 것이고, $\mathcal{Z}(d; r)$과 (i), (ii)는 [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)의 것이며, 자유 계수는 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)의 것이다. 가군의 불변 인자의 열과 기본 인자의 열은 [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (4)와 [[elementary-divisors-of-modules|가군의 기본 인자]]의 (3)의 것이고, $\beta_{p,k}$는 [[counting-invariants-of-modules|가군의 셈 불변량]]의 것이다. 군론 2 의 불변 인자의 열, 기본 인자의 열, $\prod_{i=1}^{t} \mathbb{Z}_{d_i}$는 [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 것이고, $\nu_{p,k}$는 [[counting-invariants-of-finite-abelian-groups|유한 아벨군의 셈 불변량]]의 것이다. 군론 2 의 이 항목들은 곱셈 표기로 진술되어 있으므로 $G$에서는 $x^m$을 $m \cdot x$로, $e$를 $0$으로 읽는다. 아래에서 $p$는 [[prime-number|소수]]이고 $k$는 자연수이다. 동형과 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다.

1. (유한생성) $G$는 유한생성 아벨군이고, 그 자유 계수는 $0$이다. 유한생성 아벨군의 기본정리의 (3)의 $s$, $r$, $d$에서 $r = 0$이고 $|G| = d_1 \cdots d_s$이다.
2. (불변 인자) $t$가 $0$ 이상인 정수이고 $d_1, \dots, d_t$가 정수의 열이라 하자. 다음 셋은 서로 동치이다.
   - (a) $d_1, \dots, d_t$는 유한 아벨군의 기본정리의 뜻에서 $G$의 불변 인자의 열이다.
   - (b) $d_1, \dots, d_t$는 가군의 뜻에서 $G$의 불변 인자의 열이고, 모든 항이 $2$ 이상이다.
   - (c) $d_1, \dots, d_t$와 $r = 0$이 유한생성 아벨군의 기본정리의 (3)의 (i), (ii)를 만족한다.

   따라서 유한 아벨군의 기본정리의 뜻에서 $G$의 불변 인자의 열은 정확히 하나이고, 그것은 유한생성 아벨군의 기본정리의 (3)의 $d$이다.
3. (기본 인자) $m$이 $0$ 이상인 정수이고 $q_1, \dots, q_m$이 자연수의 열이라 하자. $q_1, \dots, q_m$이 유한 아벨군의 기본정리의 뜻에서 $G$의 기본 인자의 열인 것은 정확히 소수의 열 $p_1, \dots, p_m$과 자연수의 열 $e_1, \dots, e_m$이 있어 모든 $i$에서 $q_i = p_i^{e_i}$이고 $\mathbb{Z}$-가군으로 $G \cong \mathcal{Z}(q; 0)$일 때이다. 이때 $q_1, \dots, q_m$은 가군의 뜻에서 $G$의 기본 인자의 열이다.
4. (셈 불변량) 모든 소수 $p$와 자연수 $k$에서 $\beta_{p,k}(G) = \nu_{p,k}(G)$이다.
5. (동형 판정) $(G', +)$도 유한 아벨군이라 하자. $G \cong G'$인 것은 정확히 모든 소수 $p$와 자연수 $k$에서 $\beta_{p,k}(G) = \beta_{p,k}(G')$일 때이다.
:::

:::english
Let $(G, +)$ be a finite abelian group written additively as in the entry on groups of numbers, regarded as a $\mathbb{Z}$-module by (2) of the entry on modules, vector spaces and abelian groups. Finitely generated abelian groups are those of the entry on finitely generated abelian groups, $\mathcal{Z}(d; r)$ and (i), (ii) are those of (3) of the entry on the fundamental theorem of finitely generated abelian groups, and free rank is that of (2) of the entry on finitely generated torsion-free modules. Sequences of invariant factors and of elementary divisors of modules are those of (4) of the entry on uniqueness of invariant factors and (3) of the entry on elementary divisors, and $\beta_{p,k}$ is that of the entry on counting invariants of modules. The sequences of invariant factors and of elementary divisors in the sense of group theory and $\prod_{i=1}^{t} \mathbb{Z}_{d_i}$ are those of the entry on the fundamental theorem of finite abelian groups, and $\nu_{p,k}$ is that of the entry on counting invariants of finite abelian groups. Those group-theory entries are stated multiplicatively, so in $G$ we read $x^m$ as $m \cdot x$ and $e$ as $0$. Below $p$ is a prime and $k$ a natural number. Isomorphism and $\cong$ are those of the entry on isomorphisms of groups.

1. (Finite generation) $G$ is a finitely generated abelian group of free rank $0$. For $s$, $r$, $d$ of (3) of the fundamental theorem of finitely generated abelian groups, $r = 0$ and $|G| = d_1 \cdots d_s$.
2. (Invariant factors) Let $t$ be an integer $\ge 0$ and $d_1, \dots, d_t$ a sequence of integers. The following three are equivalent.
   - (a) $d_1, \dots, d_t$ is a sequence of invariant factors of $G$ in the sense of the fundamental theorem of finite abelian groups.
   - (b) $d_1, \dots, d_t$ is a sequence of invariant factors of $G$ in the sense of modules, and all its terms are $\ge 2$.
   - (c) $d_1, \dots, d_t$ and $r = 0$ satisfy (i) and (ii) of (3) of the fundamental theorem of finitely generated abelian groups.

   Hence $G$ has exactly one sequence of invariant factors in the sense of the fundamental theorem of finite abelian groups, namely the $d$ of (3) of the fundamental theorem of finitely generated abelian groups.
3. (Elementary divisors) Let $m$ be an integer $\ge 0$ and $q_1, \dots, q_m$ a sequence of natural numbers. $q_1, \dots, q_m$ is a sequence of elementary divisors of $G$ in the sense of the fundamental theorem of finite abelian groups exactly when there are a sequence of primes $p_1, \dots, p_m$ and a sequence of natural numbers $e_1, \dots, e_m$ with $q_i = p_i^{e_i}$ for all $i$ and $G \cong \mathcal{Z}(q; 0)$ as $\mathbb{Z}$-modules. In that case $q_1, \dots, q_m$ is a sequence of elementary divisors of $G$ in the sense of modules.
4. (Counting invariants) $\beta_{p,k}(G) = \nu_{p,k}(G)$ for every prime $p$ and natural number $k$.
5. (Isomorphism test) Let $(G', +)$ also be a finite abelian group. $G \cong G'$ exactly when $\beta_{p,k}(G) = \beta_{p,k}(G')$ for every prime $p$ and natural number $k$.
:::

## 직관

군론 2 에서는 유한 아벨군을 군의 도구만으로 쪼갰고, 그 유일성을 셈 불변량 $\nu_{p,k}$로 보였습니다. 이 강의는 같은 군을 $\mathbb{Z}$-가군으로 보고 스미스 표준형으로 쪼갰고, 그 유일성을 다른 셈 불변량 $\beta_{p,k}$로 보였습니다. 두 길이 같은 답을 내는지 묻는 것이 이 항목입니다.

두 셈을 직접 잇지는 않습니다. $\nu_{p,k}$는 $T_p$의 원소의 개수에서, $\beta_{p,k}$는 몫 벡터공간의 차원에서 나오므로 정의가 다릅니다. 대신 $G \cong \prod \mathbb{Z}_{d_i}$ 하나를 잡고 두 셈을 각자의 공식으로 계산합니다. 군론 2 의 공식은 $\nu_{p,k}(\prod \mathbb{Z}_{d_i})$가 $p^k \mid d_i$인 $i$의 개수라 하고, 6단원의 공식도 $\beta_{p,k}$가 같은 개수라 합니다. 그래서 두 수가 같습니다. 이 논법에서 $G$가 유한이라는 가정은 $\mathbb{Z}$ 쪽 성분이 없다($r = 0$)는 데에만 쓰입니다. $\mathbb{Z}$ 성분이 있으면 $\beta$에는 $r$가 더해지고, $\nu$의 식은 $\mathbb{Z}$ 성분을 보지 못합니다(아래 반례).

## 증명

:::proof
아래에서 쓰는 정수의 사실: [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (i)에 의해 환 $\mathbb{Z}$의 나누어떨어짐은 정수의 나누어떨어짐과 같고, (9)의 (iii)에 의해 소수는 $\mathbb{Z}$의 기약원이며, [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (10)의 (i)에 의해 환 $\mathbb{Z}$의 거듭제곱 $p^k$는 정수의 거듭제곱 $p^k$와 같다. [[module-homomorphism|가군 준동형]]의 (7)의 (i)에 의해 $\mathbb{Z}$-가군으로 동형인 것은 정확히 덧셈군으로 동형일 때이다.

**(1)의 증명.** [[finitely-generated-abelian-group|유한생성 아벨군]]의 (3)의 (i)에 의해 $G$는 유한생성 아벨군이다. [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (5)에 의해 $G$가 유한이므로 $r = 0$이고 $|G| = d_1 \cdots d_s$이며, 같은 정리의 (3)에 의해 $r$는 $G$의 자유 계수이다.

**(2)의 증명.** (a)에서 (c): [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 불변 인자의 열의 정의에 의해 모든 $d_i \ge 2$이고 $d_i \mid d_{i+1}$이며 군으로 $G \cong \prod_{i=1}^{t} \mathbb{Z}_{d_i}$이다. 유한생성 아벨군의 기본정리의 (1)에 의해 $\prod_{i=1}^{t} \mathbb{Z}_{d_i}$는 $\mathcal{Z}(d; 0)$의 덧셈군이므로 $\mathbb{Z}$-가군으로 $G \cong \mathcal{Z}(d; 0)$이다. 그래서 (3)의 (i), (ii)가 $r = 0$으로 성립한다.

(c)에서 (b): 유한생성 아벨군의 기본정리의 (3)의 마지막 문장이다.

(b)에서 (a): (b)이면 [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (4)의 정의에 의해 $d$는 구조 정리의 조건을 만족하고 어떤 $r' \ge 0$에서 $G \cong \mathcal{Z}(d; r')$이다. 구조 정리의 조건에 의해 $d_i \mid d_{i+1}$이고 모든 항이 $2$ 이상이므로 $d$와 $r'$은 유한생성 아벨군의 기본정리의 (3)의 (i), (ii)를 만족하고, 그 유일성과 (1)에 의해 $r' = 0$이다. 유한생성 아벨군의 기본정리의 (1)에 의해 $\mathcal{Z}(d; 0)$의 덧셈군은 $\prod_{i=1}^{t} \mathbb{Z}_{d_i}$이므로 군으로 $G \cong \prod_{i=1}^{t} \mathbb{Z}_{d_i}$이다. 그래서 $d$는 유한 아벨군의 기본정리의 뜻에서 불변 인자의 열이다.

마지막 문장: (a)를 만족하는 열은 (c)를 만족하고, 유한생성 아벨군의 기본정리의 (3)의 유일성에 의해 (c)를 만족하는 열은 그 정리의 $d$ 하나뿐이다.

**(3)의 증명.** 유한 아벨군의 기본정리의 기본 인자의 열의 정의는 "모든 $i$에서 $q_i = p^k$인 소수 $p$와 자연수 $k$가 있고 군으로 $G \cong \prod_{i=1}^{m} \mathbb{Z}_{q_i}$"이다. 각 $i$에서 그런 $p$, $k$를 $p_i$, $e_i$로 쓰면 말한 소수의 열과 자연수의 열이 된다. 유한생성 아벨군의 기본정리의 (1)에 의해 $\prod_{i=1}^{m} \mathbb{Z}_{q_i}$는 $\mathcal{Z}(q; 0)$의 덧셈군이므로, 군으로 $G \cong \prod_{i=1}^{m} \mathbb{Z}_{q_i}$인 것은 정확히 $\mathbb{Z}$-가군으로 $G \cong \mathcal{Z}(q; 0)$일 때이다. 이것으로 동치가 나온다. 이때 각 $p_i$는 $\mathbb{Z}$의 기약원이고 $q_i$는 그 거듭제곱이므로, [[elementary-divisors-of-modules|가군의 기본 인자]]의 (3)의 정의에 의해 $q_1, \dots, q_m$은 가군의 뜻에서 기본 인자의 열이다.

**(4)의 증명.** 유한생성 아벨군의 기본정리의 (3)의 $d_1, \dots, d_s$를 잡자. (1)에 의해 $r = 0$이므로 $\mathbb{Z}$-가군으로 $G \cong \mathcal{Z}(d; 0)$이고, 그 (1)에 의해 군으로 $G \cong \prod_{i=1}^{s} \mathbb{Z}_{d_i}$이다.

군론 2 쪽: [[counting-invariants-of-finite-abelian-groups|유한 아벨군의 셈 불변량]]의 (2)와 (5)에 의해
$$
\begin{aligned}
\nu_{p,k}(G) &= \nu_{p,k}\Bigl(\prod_{i=1}^{s} \mathbb{Z}_{d_i}\Bigr) \\
&= |\{i \le s : p^k \mid d_i\}|
\end{aligned}
$$
이다. 여기서 $i$는 $1$ 이상인 정수이다.

가군 쪽: $p$는 $\mathbb{Z}$의 기약원이고 $\mathcal{Z}(d; 0)$은 유한생성 가군이므로, [[counting-invariants-of-modules|가군의 셈 불변량]]의 (3)과 (7)에 의해
$$
\begin{aligned}
\beta_{p,k}(G) &= \beta_{p,k}\bigl(\mathcal{Z}(d; 0)\bigr) \\
&= 0 + |\{i \le s : p^k \mid d_i\}|
\end{aligned}
$$
이다. 여기서 $p^k$와 $\mid$는 환 $\mathbb{Z}$의 것이지만 처음 문단에 의해 정수의 것과 같다. 두 식의 오른쪽이 같으므로 $\beta_{p,k}(G) = \nu_{p,k}(G)$이다.

**(5)의 증명.** (1)에 의해 $G$와 $G'$은 유한생성 아벨군이고 자유 계수가 둘 다 $0$이다. 가군의 불변 인자의 유일성의 (6)의 (i)과 (iii)의 동치에 의해, $G \cong G'$인 것은 정확히 $\mathbb{Z}$의 모든 기약원 $q$와 자연수 $k$에서 $\beta_{q,k}(G) = \beta_{q,k}(G')$일 때이다. 정역의 나누어떨어짐과 기약원의 (9)의 (iii)에 의해 $\mathbb{Z}$의 기약원 $q$는 소수 $p$에 대하여 $q = p$이거나 $q = -p$이고, $q = -p$이면 (9)의 (ii)에 의해 $q$와 $p$는 연관원이므로 가군의 셈 불변량의 (8)에 의해 $\beta_{q,k} = \beta_{p,k}$이다. 그래서 이 조건은 "모든 소수 $p$와 자연수 $k$에서 $\beta_{p,k}(G) = \beta_{p,k}(G')$"와 같다.
:::

## 예시와 반례

:::example[ℤ₁₀ × ℤ₄ 에서 β 와 ν 를 따로 세기]
$G = \mathbb{Z}_{10} \times \mathbb{Z}_4$라 합시다. 유한생성 아벨군의 기본정리의 (1)에 의해 $G \cong \mathcal{Z}(10, 4; 0)$이고, [[counting-invariants-of-modules|가군의 셈 불변량]]의 (7)은 열이 구조 정리의 조건을 만족하지 않아도 쓸 수 있으므로 $\beta_{2,1}(G) = 2$($2 \mid 10$, $2 \mid 4$), $\beta_{2,2}(G) = 1$($4 \mid 4$, $4 \nmid 10$), $\beta_{2,3}(G) = 0$, $\beta_{5,1}(G) = 1$입니다.

$\nu$는 [[counting-invariants-of-finite-abelian-groups|유한 아벨군의 셈 불변량]]의 (1)의 정의대로, [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 $T_p$와 $P_{p^{k-1}}$을 덧셈 표기로 읽어 셉니다. $k = 1$이면 $P_1(G) = G$이고 $T_2(G)$는 $2 \cdot x = 0$인 원소 $([0], [0])$, $([5], [0])$, $([0], [2])$, $([5], [2])$의 $4 = 2^2$개이므로 $\nu_{2,1}(G) = 2$입니다. $k = 2$이면 $P_2(G) = \{([2a], [2b])\}$는 $5 \cdot 2 = 10$개이고, 그 가운데 $2$를 곱해 $0$이 되는 것은 $([0], [0])$과 $([0], [2])$의 $2 = 2^1$개이므로 $\nu_{2,2}(G) = 1$입니다. (4)와 맞습니다.
:::

:::counterexample[ℤ 에서는 두 셈의 식이 다르다]
유한이라는 가정을 빼면 두 셈의 식이 같은 수를 내지 않습니다. 셈 불변량의 (5)에 의해 $\beta_{p,k}(\mathbb{Z}) = 1$입니다. 그러나 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 표기로 $\mathbb{Z}$에서 $T_p(P_{p^{k-1}}(\mathbb{Z}))$는 $p \cdot x = 0$인 정수 $x$, 곧 $0$ 하나뿐이어서 원소가 $1 = p^0$개입니다. 군론 2 의 식대로 지수를 읽으면 $0$이 나옵니다. $\mathbb{Z}$ 성분은 $\beta$에는 $1$씩 더해지지만 $T_p$에는 원소를 보태지 않기 때문입니다. 군론 2 는 $\nu_{p,k}$를 유한 아벨군에만 정의합니다.
:::

## 확인 질문

:::check[G = ℤ₂ × ℤ₈ 이면 β_{2,1}(G), β_{2,2}(G), β_{2,3}(G), β_{2,4}(G) 는 무엇인가?]
$G \cong \mathcal{Z}(2, 8; 0)$이고 $2 \mid 8$이므로 불변 인자의 열은 $2, 8$입니다. $2$는 둘 다, $4$와 $8$은 $8$만, $16$은 어느 것도 나누지 않으므로 차례로 $2, 1, 1, 0$입니다. (4)에 의해 이것은 $\nu_{2,k}(G)$와 같습니다.
:::

:::check[원소가 9개인 두 아벨군 ℤ₉ 와 ℤ₃ × ℤ₃ 을 (5)로 가르려면 어떤 셈 불변량을 보면 되는가?]
$\beta_{3,1}$입니다. $\beta_{3,1}(\mathbb{Z}_9) = 1$이고 $\beta_{3,1}(\mathbb{Z}_3 \times \mathbb{Z}_3) = 2$이므로 (5)에 의해 두 군은 동형이 아닙니다. $\beta_{3,2}$는 각각 $1$, $0$이어서 이것으로도 가를 수 있습니다.
:::
