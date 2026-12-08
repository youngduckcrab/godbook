---
title: 유한생성 아벨군의 기본정리
title_en: Fundamental Theorem of Finitely Generated Abelian Groups
aliases: [유한생성 아벨군의 구조 정리, 유한생성 아벨군의 분류, fundamental theorem of finitely generated abelian groups, structure theorem for finitely generated abelian groups]
kind: theorem
field: ring-theory
msc: ["20K25"]
level: undergrad
summary: 유한생성 아벨군 G 는 2 이상이고 차례로 나누어떨어지는 정수 d₁, …, d_s 와 0 이상인 정수 r 에 대하여 ℤ_{d₁}, …, ℤ_{d_s} 와 r 개의 ℤ 의 직곱과 동형이고, s, r, d_i 는 G 로 정해진다. 소수의 거듭제곱으로 쪼갠 기본 인자 꼴도 있다. G 가 유한인 것은 정확히 r = 0 일 때, 곧 모든 원소의 위수가 유한할 때이고, 그때 |G| = d₁⋯d_s 이다. 위수가 유한한 원소 전체는 원소가 d₁⋯d_s 개인 부분군이고 G 는 그것과 ℤʳ 의 직곱과 동형이다.
requires: [counting-invariants-of-modules, direct-sum-of-modules, divisibility-in-integral-domains, elementary-divisors-of-modules, euclidean-domain, external-direct-product, finite-direct-product, finite-products-in-a-commutative-ring, finite-set, finitely-generated-abelian-group, fundamental-theorem-of-finite-abelian-groups, group, group-isomorphism, internal-direct-product, internal-direct-sum-of-submodules, module-homomorphism, modules-vector-spaces-and-abelian-groups, natural-numbers-are-infinite, number-groups, number-of-elements-is-unique, prime-number, quotient-module, rank-of-free-module-over-a-domain, structure-theorem-invariant-factor-form, submodule, subset-of-finite-set, torsion-free-finitely-generated-module-is-free, torsion-submodule, uniqueness-of-invariant-factors-of-modules]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Theorem 13.10 (p.162); 13.4 Exercises, 연습문제 5, 7 (p.166)"
    checked: original
    note: "출처의 Theorem 13.10 은 유한생성 아벨군이 ℤ_{p_1^{α_1}} × ⋯ × ℤ_{p_n^{α_n}} × ℤ × ⋯ × ℤ(p_i 는 서로 다르지 않아도 되는 소수)와 동형이라는 존재만 진술하고, 증명은 'can be found in any of the references at the end of this chapter' 라며 싣지 않는다. 이 항목은 존재를 6단원의 구조 정리로 증명하고, 출처가 진술하지 않는 유일성과 불변 인자 꼴을 함께 둔다. 연습문제 13.4.7 은 유한생성 꼬임 아벨군(모든 원소의 위수가 유한한 군)이 유한임을 보이라 한다((5)의 (c)에서 (a)와 같은 주장이다). 반례 '모든 원소의 위수가 유한한 무한 아벨군'은 연습문제 13.4.5 가 유한생성이 아님을 보이라는 무한 직곱 ℤ₂ × ℤ₂ × ⋯ 과 같은 발상이다. 이 반례의 군은 그 직곱에서 [0] 이 아닌 값이 유한 개인 원소만 모은 것이다."
  - ref: macdonald-modern-algebra
    loc: "Group Products 장, Finitely Generated Abelian Groups 절(sec-ftfgag): 'Fundamental Theorem of Finitely Generated Abelian Groups (FTFGAG)'(thm-ftfgag), source/main.ptx:9751–9819; 'Rank, Invariant Factors, Elementary Divisors'(def-eds-and-ifs), 9827–9842. Finitely Generated Modules over PIDs 장, Classifications 절의 Invariant Factors 소절: 'Classification of Finitely Generated Modules over a PID using Invariant Factors'(thm-ftfgmopidiff), 17383–17412; remark, 17429–17433; Example 'Elementary Divisor Form to Invariant Factor Form'(ex-if-to-ed), 9845–9866; Elementary Divisors 소절의 Example 'Direct Sums and $\\Z$', 17578–17586"
    checked: original
    note: "출처의 FTFGAG 는 기본 인자 꼴(9761–9776)과, 2 이상인 n_i 로 G ≅ ℤ^r × ℤ/n_1 × ⋯ × ℤ/n_t 이고 n_{i+1} | n_i 인 불변 인자 꼴(9782)을 진술하고 'The integers r, s, n_1, …, n_t are uniquely determined by G' 라고 한다(9788). 출처는 이 정리를 'without proving it for now' 라며 증명 없이 두고(9747), 두 꼴이 같다는 것만 'a bit hand-wavey' 라며 보인다(9797–9817). 그 증명의 끝(9815)은 d_1 | d_2 | ⋯ | d_n 의 오름차순을 쓰지만 진술(9782)은 n_{i+1} | n_i, 그 증명의 앞(9807)은 d_{i+1} | d_i 의 내림차순을 쓴다. 이 항목은 오름차순(d_i | d_{i+1})으로 진술한다. 출처는 r 을 G 의 rank 라 부른다(9830, 9838). 가군판 분류 정리(17383)를 ℤ 에 쓴 것이 (3)이고, remark(17431)의 '자유 부분가군 R^r 과 꼬임 부분가군으로 나뉜다'가 (6)과 같은 말이다. 예시 'ℤ₂ × ℤ₃ × ℤ 의 불변 인자 꼴'과 확인 질문 '유한생성 아벨군 G 의 기본 인자의 열이 4, 4, 5 이고 자유 계수가 0 이면 |G| 와 불변 인자의 열은 무엇인가?'는 예 'Elementary Divisor Form to Invariant Factor Form'(9845–9866)과 'Direct Sums and $\\Z$'(17578–17586)가 서로소인 위수의 순환군을 Sunzi Remainder Theorem 으로 하나로 모아 불변 인자 꼴을 얻는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$(G, +)$가 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 [[group|아벨군]]이고, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)에 의해 $\mathbb{Z}$-가군으로 본다고 하자. 유한생성 아벨군과 위수가 유한한 원소 전체 $G_{\mathrm{tor}}$는 [[finitely-generated-abelian-group|유한생성 아벨군]]의 것이다. [[euclidean-domain|유클리드 정역]]의 (2)에 의해 $\mathbb{Z}$는 유클리드 정역이고, $D = \mathbb{Z}$로 둔 $\mathcal{Z}(d; r)$은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것, 자유 계수는 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)의 것, $\beta_{p,k}$는 [[counting-invariants-of-modules|가군의 셈 불변량]]의 것, 불변 인자의 열은 [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (4)의 것, 기본 인자의 열은 [[elementary-divisors-of-modules|가군의 기본 인자]]의 (3)의 것이다. 직곱은 [[finite-direct-product|여러 군의 직곱]]과 [[external-direct-product|두 군의 직곱]]의 것, 동형과 $\cong$은 [[group-isomorphism|군의 동형]]의 것, 내부 직곱은 [[internal-direct-product|내부 직곱]]의 것이다. 소수는 [[prime-number|소수]]의 것이고, 정수의 곱 $d_1 \cdots d_s$와 거듭제곱 $p^e$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것이다($s = 0$이면 빈 곱 $1$). 유한집합의 원소의 개수 $|\cdot|$는 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이고, $\mathbb{Z}^r$은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다.

1. (군의 직곱으로 읽기) $s$, $r$가 $0$ 이상인 정수이고 $d_1, \dots, d_s$가 자연수의 열이라 하자. $\mathbb{Z}$-가군 $\mathcal{Z}(d; r)$의 덧셈군은, $1 \le i \le s$이면 $i$번째 항이 덧셈군 $(\mathbb{Z}_{d_i}, +)$이고 $1 \le j \le r$이면 $(s + j)$번째 항이 덧셈군 $(\mathbb{Z}, +)$인 군의 열의 직곱과 같은 군이다. 특히 $r = 0$이면 그것은 $\prod_{i=1}^{s} \mathbb{Z}_{d_i}$이고, $s = 0$이면 $\mathcal{Z}(d; r) = \mathbb{Z}^r$이다. $s + r = 2$이면 그 직곱은 두 항의 직곱과 동형이다. 예컨대 $\mathcal{Z}(d_1, d_2; 0) \cong \mathbb{Z}_{d_1} \times \mathbb{Z}_{d_2}$이고 $\mathcal{Z}(d_1; 1) \cong \mathbb{Z}_{d_1} \times \mathbb{Z}$이다.
2. (유한성과 원소의 개수) (1)의 $s$, $r$, $d_1, \dots, d_s$에 대하여 $\mathcal{Z}(d; r)$이 유한집합인 것은 정확히 $r = 0$일 때이다. $r = 0$이면 $|\mathcal{Z}(d; 0)| = d_1 \cdots d_s$이다.
3. (기본정리, 불변 인자 꼴) $G$가 유한생성 아벨군이면, $0$ 이상인 정수 $s$, $r$와 정수의 열 $d_1, \dots, d_s$로서
   - (i) 모든 $i$에서 $d_i \ge 2$이고, $1 \le i < s$인 모든 $i$에서 $d_i \mid d_{i+1}$이며,
   - (ii) $\mathbb{Z}$-가군으로(같은 말로 군으로) $G \cong \mathcal{Z}(d; r)$인

   것이 있다. 곧 $G$는 $\mathbb{Z}_{d_1}, \dots, \mathbb{Z}_{d_s}$와 $r$개의 $\mathbb{Z}$를 차례로 늘어놓은 군의 열의 직곱과 동형이다. 또 $s'$, $r'$, $d'_1, \dots, d'_{s'}$도 (i), (ii)를 만족하면 $s = s'$, $r = r'$이고 모든 $i$에서 $d_i = d'_i$이다. 이때 $r$는 $G$의 자유 계수이고, $d_1, \dots, d_s$는 모든 항이 $2$ 이상인 $G$의 불변 인자의 열이다.
4. (기본 인자 꼴) $G$가 유한생성 아벨군이면, $0$ 이상인 정수 $m$, $r$와 소수의 열 $p_1, \dots, p_m$(같은 소수가 여러 번 나와도 된다)과 자연수의 열 $e_1, \dots, e_m$으로서 $c_i = p_i^{e_i}$로 둔 열에 대하여 $G \cong \mathcal{Z}(c; r)$인 것이 있다. 이런 열 $c_1, \dots, c_m$은 $G$의 기본 인자의 열이다. 이때 $r$는 $G$의 자유 계수이고, 모든 소수 $p$와 자연수 $k$에서
   $$
   \begin{aligned}
   &|\{i \le m : p_i = p,\ e_i \ge k\}| \\
   &\quad = \beta_{p,k}(G) - r
   \end{aligned}
   $$
   이다. 여기서 $i$는 $1$ 이상인 정수이다. 따라서 $p_i = p$이고 $e_i = k$인 $i$의 개수는 $\beta_{p,k}(G) - \beta_{p,k+1}(G)$이고 $G$로 정해진다.
5. (유한인 경우) $G$가 유한생성 아벨군이고 $s$, $r$, $d_1, \dots, d_s$가 (3)의 것이라 하자. 다음 셋은 서로 동치이다. (a) $G$는 유한군이다. (b) $r = 0$이다. (c) $G$의 모든 원소의 위수가 유한하다. 이때 $|G| = d_1 \cdots d_s$이다. 특히 모든 원소의 위수가 유한한 유한생성 아벨군은 유한군이다.
6. (꼬임 부분과 자유 부분) $G$가 유한생성 아벨군이고 $s$, $r$, $d_1, \dots, d_s$가 (3)의 것이라 하자. $G_{\mathrm{tor}}$는 원소가 $d_1 \cdots d_s$개인 $G$의 부분군이고, $G_{\mathrm{tor}} \cong \mathcal{Z}(d; 0)$, $G/G_{\mathrm{tor}} \cong \mathbb{Z}^r$이다. 또 $G$의 부분군 $F$로서 $F \cong \mathbb{Z}^r$이고 $G$가 $G_{\mathrm{tor}}$와 $F$의 내부 직곱인 것이 있다. 따라서 $G \cong G_{\mathrm{tor}} \times \mathbb{Z}^r$이다.
7. (꼬임 없는 경우) $G$가 유한생성 아벨군이고 $s$, $r$가 (3)의 것이라 하자. 다음 셋은 서로 동치이다. (a) $0$이 아닌 $G$의 모든 원소의 위수가 무한하다. (b) $s = 0$이다. (c) 어떤 $0$ 이상인 정수 $n$에서 $G \cong \mathbb{Z}^n$이다. 이때 $G \cong \mathbb{Z}^n$인 $n$은 $r$ 하나뿐이다.
:::

:::english
Let $(G, +)$ be an abelian group written additively as in the entry on groups of numbers, regarded as a $\mathbb{Z}$-module by (2) of the entry on modules, vector spaces and abelian groups. Finitely generated abelian groups and the set $G_{\mathrm{tor}}$ of elements of finite order are those of the entry on finitely generated abelian groups. By (2) of the entry on Euclidean domains, $\mathbb{Z}$ is a Euclidean domain; $\mathcal{Z}(d; r)$ with $D = \mathbb{Z}$ is that of the entry on the structure theorem (invariant factor form), free rank is that of (2) of the entry on finitely generated torsion-free modules, $\beta_{p,k}$ is that of the entry on counting invariants of modules, sequences of invariant factors are those of (4) of the entry on uniqueness of invariant factors, and sequences of elementary divisors are those of (3) of the entry on elementary divisors. Direct products are those of the entries on direct products of several groups and of two groups, isomorphism and $\cong$ that of the entry on isomorphisms of groups, and internal direct products that of the entry on internal direct products. Primes are those of the entry on prime numbers, and the integer product $d_1 \cdots d_s$ and powers $p^e$ are those of the entry on finite products in a commutative ring (the empty product $1$ if $s = 0$). The number of elements $|\cdot|$ of a finite set is that of the entry on uniqueness of the number of elements, and $\mathbb{Z}^r$ is that of the entry on finite direct sums of modules.

1. (Reading as direct products of groups) Let $s$, $r$ be integers $\ge 0$ and $d_1, \dots, d_s$ a sequence of natural numbers. The additive group of the $\mathbb{Z}$-module $\mathcal{Z}(d; r)$ is the same group as the direct product of the sequence of groups whose $i$th term is $(\mathbb{Z}_{d_i}, +)$ for $1 \le i \le s$ and whose $(s + j)$th term is $(\mathbb{Z}, +)$ for $1 \le j \le r$. In particular, if $r = 0$ it is $\prod_{i=1}^{s} \mathbb{Z}_{d_i}$, and if $s = 0$ then $\mathcal{Z}(d; r) = \mathbb{Z}^r$. If $s + r = 2$, that direct product is isomorphic to the direct product of the two terms; for example $\mathcal{Z}(d_1, d_2; 0) \cong \mathbb{Z}_{d_1} \times \mathbb{Z}_{d_2}$ and $\mathcal{Z}(d_1; 1) \cong \mathbb{Z}_{d_1} \times \mathbb{Z}$.
2. (Finiteness and number of elements) For $s$, $r$, $d_1, \dots, d_s$ as in (1), $\mathcal{Z}(d; r)$ is a finite set exactly when $r = 0$. If $r = 0$, then $|\mathcal{Z}(d; 0)| = d_1 \cdots d_s$.
3. (Fundamental theorem, invariant factor form) If $G$ is a finitely generated abelian group, there are integers $s$, $r \ge 0$ and a sequence of integers $d_1, \dots, d_s$ such that
   - (i) $d_i \ge 2$ for all $i$ and $d_i \mid d_{i+1}$ for all $1 \le i < s$, and
   - (ii) $G \cong \mathcal{Z}(d; r)$ as $\mathbb{Z}$-modules (equivalently, as groups).

   That is, $G$ is isomorphic to the direct product of the sequence of groups $\mathbb{Z}_{d_1}, \dots, \mathbb{Z}_{d_s}$ followed by $r$ copies of $\mathbb{Z}$. Moreover, if $s'$, $r'$, $d'_1, \dots, d'_{s'}$ also satisfy (i) and (ii), then $s = s'$, $r = r'$ and $d_i = d'_i$ for all $i$. Here $r$ is the free rank of $G$, and $d_1, \dots, d_s$ is the sequence of invariant factors of $G$ all of whose terms are $\ge 2$.
4. (Elementary divisor form) If $G$ is a finitely generated abelian group, there are integers $m$, $r \ge 0$, a sequence of primes $p_1, \dots, p_m$ (the same prime may occur several times) and a sequence of natural numbers $e_1, \dots, e_m$ such that, with $c_i = p_i^{e_i}$, $G \cong \mathcal{Z}(c; r)$. Such a sequence $c_1, \dots, c_m$ is a sequence of elementary divisors of $G$. Here $r$ is the free rank of $G$, and for every prime $p$ and natural number $k$,
   $$
   \begin{aligned}
   &|\{i \le m : p_i = p,\ e_i \ge k\}| \\
   &\quad = \beta_{p,k}(G) - r,
   \end{aligned}
   $$
   where $i$ ranges over integers $\ge 1$. Hence the number of $i$ with $p_i = p$ and $e_i = k$ is $\beta_{p,k}(G) - \beta_{p,k+1}(G)$ and is determined by $G$.
5. (The finite case) Let $G$ be a finitely generated abelian group and $s$, $r$, $d_1, \dots, d_s$ as in (3). The following three are equivalent. (a) $G$ is a finite group. (b) $r = 0$. (c) Every element of $G$ has finite order. In that case $|G| = d_1 \cdots d_s$. In particular, a finitely generated abelian group all of whose elements have finite order is finite.
6. (Torsion part and free part) Let $G$ be a finitely generated abelian group and $s$, $r$, $d_1, \dots, d_s$ as in (3). $G_{\mathrm{tor}}$ is a subgroup of $G$ with $d_1 \cdots d_s$ elements, $G_{\mathrm{tor}} \cong \mathcal{Z}(d; 0)$ and $G/G_{\mathrm{tor}} \cong \mathbb{Z}^r$. Moreover there is a subgroup $F$ of $G$ with $F \cong \mathbb{Z}^r$ such that $G$ is the internal direct product of $G_{\mathrm{tor}}$ and $F$. Hence $G \cong G_{\mathrm{tor}} \times \mathbb{Z}^r$.
7. (The torsion-free case) Let $G$ be a finitely generated abelian group and $s$, $r$ as in (3). The following three are equivalent. (a) Every nonzero element of $G$ has infinite order. (b) $s = 0$. (c) $G \cong \mathbb{Z}^n$ for some integer $n \ge 0$. In that case $r$ is the only $n$ with $G \cong \mathbb{Z}^n$.
:::

## 직관

6단원의 구조 정리는 유클리드 정역 $D$ 위의 유한생성 가군을 $D/d_1D, \dots, D/d_sD$와 $r$개의 $D$로 쪼갭니다. 앞 항목에 의해 아벨군은 곧 $\mathbb{Z}$-가군이므로, $D = \mathbb{Z}$로 두기만 하면 유한생성 아벨군이 유한 순환군 $\mathbb{Z}_{d_i}$ 몇 개와 $\mathbb{Z}$ 몇 개로 쪼개진다는 이 정리가 됩니다. 새로 할 일은 두 가지뿐입니다. 정수의 가역원은 $\pm 1$뿐이어서 "가역원이 아니고 $0$이 아니다"가 "절댓값이 $2$ 이상"이 되고, 부호를 양수로 맞추면 "연관원을 빼면 하나뿐"이던 유일성이 "정확히 하나뿐"이 됩니다.

이렇게 쪼개 놓으면 군의 성질을 읽는 일이 쉬워집니다. $\mathbb{Z}_{d_i}$ 쪽은 원소가 $d_i$개인 유한한 부분이고 $\mathbb{Z}$ 쪽은 무한한 부분입니다. 그래서 $G$가 유한인 것은 $\mathbb{Z}$가 하나도 없을 때이고, 그때 원소의 개수는 $d_1 \cdots d_s$입니다. 위수가 유한한 원소는 $\mathbb{Z}$ 쪽 성분이 모두 $0$인 원소이므로 이것들이 유한한 부분군 $G_{\mathrm{tor}}$를 이룹니다. 유한생성이라는 가정이 없으면 이 그림이 깨집니다. 모든 원소의 위수가 유한한데도 무한한 아벨군이 있습니다(아래 반례).

## 증명

:::proof
아래에서 $\mathbb{Z}$의 가역원에 관한 사실을 자주 쓴다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (ii)에 의해 $\mathbb{Z}^{\times} = \{1, -1\}$이므로, $2$ 이상인 정수는 $0$이 아니고 가역원이 아니다. 또 같은 항목의 (9)의 (i)에 의해 환 $\mathbb{Z}$의 나누어떨어짐은 정수의 나누어떨어짐과 같다.

**(1)의 증명.** 구조 정리의 꼴의 정의에 의해 $\mathcal{Z}(d; r) = \bigoplus_{k=1}^{s+r} Z_k$이고 $1 \le i \le s$이면 $Z_i = \mathbb{Z}/d_i\mathbb{Z}$, $1 \le j \le r$이면 $Z_{s+j} = \mathbb{Z}$이다. [[direct-sum-of-modules|가군의 유한 직합]]의 (1)에 의해 이 직합의 덧셈군은 덧셈군 $(Z_1, +), \dots, (Z_{s+r}, +)$의 직곱과 같은 군이다. [[quotient-module|몫가군]]의 (7)의 (ii)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}/d_i\mathbb{Z}$는 $\mathbb{Z}$-가군 $\mathbb{Z}_{d_i}$와 같고, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해 이것은 덧셈군 $(\mathbb{Z}_{d_i}, +)$를 $\mathbb{Z}$-가군으로 본 것이므로 그 덧셈군은 $(\mathbb{Z}_{d_i}, +)$이다. 같은 (2)의 (iv)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}$의 덧셈은 정수의 덧셈이다. $r = 0$이면 이 직곱은 [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 표기로 $\prod_{i=1}^{s} \mathbb{Z}_{d_i}$이다. $s = 0$이면 구조 정리의 꼴의 정의에 의해 $\mathcal{Z}(d; r) = \mathbb{Z}^r$이다. $s + r = 2$이면 [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 길이 $2$인 열의 직곱은 두 항의 직곱 $\times$와 동형이다.

**(2)의 증명.** $r = 0$이라 하자. (1)에 의해 $\mathcal{Z}(d; 0)$의 덧셈군은 $\prod_{i=1}^{s} \mathbb{Z}_{d_i}$이다. 수로 이루어진 군의 (4)에 의해 각 $(\mathbb{Z}_{d_i}, +)$는 원소가 $d_i$개인 유한군이므로, 여러 군의 직곱의 (5)에 의해 이 직곱은 유한군이고 원소의 개수는 환 $\mathbb{Z}$에서의 곱 $d_1 \cdots d_s$이다. 가환환의 유한 곱의 (10)의 (i)에 의해 이것은 정수의 곱이다.

$r \ge 1$이라 하자. $k = s + 1$로 두면 $Z_k = \mathbb{Z}$이고, 가군의 유한 직합의 (4)에 의해 $\iota_k : \mathbb{Z} \to \mathcal{Z}(d; r)$는 단사이다. $\mathcal{Z}(d; r)$이 유한집합이라고 하자. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\iota_k(\mathbb{Z})$는 유한집합이다. 공역을 $\iota_k(\mathbb{Z})$로 둔 $\iota_k$는 전단사이므로 [[finite-set|유한집합]]의 (F3)에 의해 그 역은 $\iota_k(\mathbb{Z})$에서 $\mathbb{Z}$로의 전단사이고, (F4)에 의해 $\mathbb{Z}$는 유한집합이다. 이것은 [[natural-numbers-are-infinite|자연수 전체는 무한집합이다]]의 (2)에 어긋난다. 그래서 $\mathcal{Z}(d; r)$은 유한집합이 아니다.

**(3)의 증명.** *존재.* [[finitely-generated-abelian-group|유한생성 아벨군]]의 (1)의 (ii)에 의해 $\mathbb{Z}$-가군 $G$는 유한생성 가군이다. [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 (2)와 (7)에 의해, 구조 정리의 조건을 만족하고 모든 항이 $2$ 이상인 정수의 열 $d_1, \dots, d_s$와 $r \ge 0$으로 $G \cong \mathcal{Z}(d; r)$인 것이 있다. 구조 정리의 조건에 의해 $d_i \mid d_{i+1}$이므로 (i), (ii)가 성립한다. [[module-homomorphism|가군 준동형]]의 (7)의 (i)에 의해 $\mathbb{Z}$-가군으로 동형인 것은 정확히 덧셈군으로 동형일 때이므로, (1)에 의해 $G$는 말한 직곱과 동형이다.

*유일성.* (i)을 만족하는 열은 구조 정리의 조건을 만족한다. 항이 모두 $2$ 이상이라 $0$이 아니고 가역원이 아니며, $d_i \mid d_{i+1}$이기 때문이다. 그래서 (i), (ii)를 만족하는 $d$는 [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (4)의 뜻에서 $G$의 불변 인자의 열이고, 모든 항이 $2$ 이상이다. 같은 항목의 (5)에 의해 그런 열은 정확히 하나이므로 $s = s'$이고 모든 $i$에서 $d_i = d'_i$이다. [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)에 의해 $r$와 $r'$은 둘 다 $G$의 자유 계수이므로 $r = r'$이다.

**(4)의 증명.** [[elementary-divisors-of-modules|가군의 기본 인자]]의 (3)과 (6)에 의해, $\mathbb{Z}$의 기약원으로서 양수인 것, 곧 정역의 나누어떨어짐과 기약원의 (9)의 (iii)에 의해 소수인 $p_1, \dots, p_m$과 자연수 $e_1, \dots, e_m$, $r \ge 0$으로 $G \cong \mathcal{Z}(c; r)$인 것이 있고, 그 열 $c_1, \dots, c_m$은 $G$의 기본 인자의 열이다. 여기서 $p_i^{e_i}$는 환 $\mathbb{Z}$의 거듭제곱이고, 가환환의 유한 곱의 (10)의 (i)에 의해 정수의 거듭제곱과 같다.

이제 소수의 열 $p_1, \dots, p_m$과 자연수의 열 $e_1, \dots, e_m$, $r \ge 0$으로 $G \cong \mathcal{Z}(c; r)$이라 하자. 각 $p_i$는 기약원이므로 이것은 기본 인자의 (3)의 꼴이고, 기본 인자의 (4)에 의해 $r$는 $G$의 자유 계수이며 모든 기약원 $p$와 자연수 $k$에서 $p_i$가 $p$와 연관원이고 $e_i \ge k$인 $i$의 개수가 $\beta_{p,k}(G) - r$이다. $p$가 소수이면 정역의 나누어떨어짐과 기약원의 (9)의 (ii)에 의해 $p_i$가 $p$와 연관원인 것은 $p_i = p$이거나 $p_i = -p$일 때이고, 둘 다 양수이므로 정확히 $p_i = p$일 때이다. 이것이 말한 등식이다. 마지막 문장은 기본 인자의 (4)의 마지막 부분에 같은 바꿔 읽기를 한 것이다.

**(5)의 증명.** (3)의 동형사상 $\varphi : G \to \mathcal{Z}(d; r)$은 전단사이다. (a)와 (b): [[finite-set|유한집합]]의 (F3), (F4)에 의해 $G$가 유한집합인 것은 정확히 $\mathcal{Z}(d; r)$이 유한집합일 때이고, (2)에 의해 이것은 정확히 $r = 0$일 때이다. 이때 (F4)와 (2)에 의해 $|G| = |\mathcal{Z}(d; 0)| = d_1 \cdots d_s$이다.

(b)와 (c): 꼬임 없는 유한생성 가군은 자유의 (4)에 의해 $G$가 꼬임 가군인 것은 정확히 $G$의 자유 계수가 $0$일 때이고, (3)에 의해 자유 계수는 $r$이다. 유한생성 아벨군의 (2)에 의해 $G$가 꼬임 가군인 것은 정확히 모든 원소의 위수가 유한할 때이다.

**(6)의 증명.** 유한생성 아벨군의 (2)에 의해 $G_{\mathrm{tor}}$는 $G$의 부분군이고, $\mathbb{Z}$-가군 $G$의 꼬임 부분가군이다. (3)의 $d$의 항은 모두 $0$이 아니므로 유한생성 가군의 구조 정리의 (5)에 의해 $G_{\mathrm{tor}} \cong \mathcal{Z}(d; 0)$이고 $G/G_{\mathrm{tor}} \cong \mathbb{Z}^r$이다. (2)와 (F4)에 의해 $G_{\mathrm{tor}}$는 원소가 $d_1 \cdots d_s$개이다. 몫가군의 (7)의 (ii)에 의해 $\mathbb{Z}$-가군 $G/G_{\mathrm{tor}}$는 몫군이다. $r$는 $G$의 자유 계수이므로 꼬임 없는 유한생성 가군은 자유의 (3)에 의해 $G$의 부분가군 $F$로서 $F \cong \mathbb{Z}^r$이고 $G$가 $G_{\mathrm{tor}}$와 $F$의 내부 직합인 것이 있다. [[submodule|부분가군]]의 (8)에 의해 $F$는 부분군이고, [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (9)에 의해 $G$는 $G_{\mathrm{tor}}$와 $F$의 내부 직곱이다. 같은 (3)에 의해 $\mathbb{Z}$-가군으로 $G \cong G_{\mathrm{tor}} \oplus \mathbb{Z}^r$이고, 유한생성 아벨군의 (5)에 의해 $G_{\mathrm{tor}} \oplus \mathbb{Z}^r \cong G_{\mathrm{tor}} \times \mathbb{Z}^r$이다. 가군 준동형의 (7)의 (i)에 의해 이 동형들은 군의 동형이고, [[group-isomorphism|군의 동형]]의 추이에 의해 $G \cong G_{\mathrm{tor}} \times \mathbb{Z}^r$이다.

**(7)의 증명.** 유한생성 아벨군의 (2)에 의해 (a)는 $G$가 꼬임 없는 가군이라는 말이다. (a)와 (b): $d$의 항은 모두 $2$ 이상이라 가역원이 아니므로 구조 정리의 (4)의 (iv)에 의해 $\mathcal{Z}(d; r)$이 꼬임 없는 것은 정확히 $s = 0$일 때이고, [[torsion-submodule|꼬임 부분가군]]의 (3)의 (iii)에 의해 $G$가 꼬임 없는 것은 정확히 $\mathcal{Z}(d; r)$이 꼬임 없을 때이다. (b)에서 (c): $s = 0$이면 (1)에 의해 $G \cong \mathcal{Z}(d; r) = \mathbb{Z}^r$이다. (c)에서 (a): 꼬임 부분가군의 (6)의 (ii)에 의해 $\mathbb{Z}^n$은 꼬임 없고, 그 (3)의 (iii)에 의해 $G$도 꼬임 없다. 마지막으로 $G \cong \mathbb{Z}^n$이면 $\mathbb{Z}^r \cong G \cong \mathbb{Z}^n$이므로 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (3)에 의해 $n = r$이다.
:::

## 예시와 반례

:::example[ℤ₂ × ℤ₃ × ℤ 의 불변 인자 꼴]
$G = \mathbb{Z}_2 \times \mathbb{Z}_3 \times \mathbb{Z}$를 군의 열 $\mathbb{Z}_2, \mathbb{Z}_3, \mathbb{Z}$의 직곱으로 봅시다. (1)에 의해 이것은 $\mathcal{Z}(2, 3; 1)$의 덧셈군인데, $2 \nmid 3$이므로 열 $2, 3$은 (3)의 (i)을 만족하지 않습니다. [[elementary-divisors-of-modules|가군의 기본 인자]]의 (1)에 의해 $2 \cdot (-1) + 3 \cdot 1 = 1$에서 $\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/3\mathbb{Z}$이므로 $G \cong \mathcal{Z}(6; 1)$, 곧 $G \cong \mathbb{Z}_6 \times \mathbb{Z}$입니다. (3)의 $s$, $r$, $d$는 $s = 1$, $r = 1$, $d_1 = 6$이고, (4)의 기본 인자의 열은 $2, 3$입니다. (6)에 의해 위수가 유한한 원소는 $6$개이고, 그것은 셋째 성분이 $0$인 원소들입니다.
:::

:::counterexample[모든 원소의 위수가 유한한 무한 아벨군]
자연수 전체에서 $\mathbb{Z}_2$로의 함수 $f$로서 $f(n) \ne [0]$인 $n$이 유한 개뿐인 것 전체의 집합을 $G$라 하고, 덧셈을 $(f + g)(n) = f(n) + g(n)$으로 둡시다. $G$는 아벨군이고, $f(n) = [a]$이면 $(f + f)(n) = [a] + [a] = [2a] = [0]$이므로 $f + f$는 모든 값이 $[0]$인 영원입니다. 그래서 $0$이 아닌 원소의 위수는 $2$입니다. 그런데 자연수 $k$마다 $k$에서만 값이 $[1]$인 함수 $\delta_k$가 서로 다르므로 $G$는 무한집합입니다. (5)에 의해 이런 $G$는 유한생성 아벨군일 수 없습니다. (5)의 "유한생성"이라는 가정은 빼면 안 됩니다.
:::

## 확인 질문

:::check[G ≅ ℤ₃ × ℤ₉ × ℤ × ℤ 이면 G 의 자유 계수, 불변 인자의 열, 위수가 유한한 원소의 개수는 무엇인가?]
(1)에 의해 $G \cong \mathcal{Z}(3, 9; 2)$이고, $3 \ge 2$, $9 \ge 2$, $3 \mid 9$이므로 (3)의 (i)을 만족합니다. 그래서 자유 계수는 $2$, 불변 인자의 열은 $3, 9$이고, (6)에 의해 위수가 유한한 원소는 $3 \cdot 9 = 27$개입니다.
:::

:::check[유한생성 아벨군 G 의 기본 인자의 열이 4, 4, 5 이고 자유 계수가 0 이면 |G| 와 불변 인자의 열은 무엇인가?]
$G \cong \mathcal{Z}(4, 4, 5; 0)$이므로 (2)에 의해 $|G| = 4 \cdot 4 \cdot 5 = 80$입니다. 둘째 $4$와 $5$를 모으면 $4 \cdot (-1) + 5 \cdot 1 = 1$이므로 [[elementary-divisors-of-modules|가군의 기본 인자]]의 (1)에 의해 $\mathbb{Z}/20\mathbb{Z} \cong \mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/5\mathbb{Z}$이고, $G \cong \mathcal{Z}(4, 20; 0)$입니다. $4 \mid 20$이므로 불변 인자의 열은 $4, 20$이고, $4 \cdot 20 = 80$으로 (5)와 맞습니다.
:::
