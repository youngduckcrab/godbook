---
title: 대칭군의 피에리 규칙
title_en: Pieri rule for symmetric groups
aliases: [피에리 규칙, 가로 띠를 붙이는 규칙, Pieri rule, induction product with the trivial representation]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: S_m × S_k 를 두 부분군의 원소의 곱으로 S_n 안에 놓는다. 슈페히트 표현에서 S_k 쪽이 고정하는 벡터의 공간은 영 그림에서 크기가 k 인 가로 띠를 뗀 모양들로 나뉘고, 슈페히트 표현과 S_k 의 자명한 표현을 함께 유도하면 크기가 k 인 가로 띠를 붙인 모양들이 하나씩 나온다. k = 1 이면 분기 규칙과 그 유도 꼴이다.
requires: [integer-partition, young-diagram, standard-young-tableau, semistandard-young-tableau, sum-over-a-finite-set-in-an-abelian-group, factorial, subgroup, symmetric-group, order-of-symmetric-group, group-isomorphism, external-direct-product, lagrange-theorem, trace-of-linear-map-over-a-field, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, direct-sum-of-representations, irreducible-representation, averaging-over-a-group, character-of-a-representation, character-determines-representation, class-function, complex-conjugate, multiplicity-of-irreducible-representation, characters-span-class-functions, induced-representation, dimension-of-induced-representation, frobenius-reciprocity, external-tensor-product-of-representations, irreducible-representations-of-direct-product, young-permutation-representation, specht-representation, irreducible-representations-of-symmetric-group, standard-basis-theorem, youngs-rule, representations-determined-by-young-subgroups, branching-rule-for-symmetric-groups, induction-of-specht-representations, two-row-specht-representations, complex-field, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "3. Pieri's rule and Young's rule, Theorem 3.1 과 그 증명 (pp.9–10), Lemma 3.2 와 다음 문단, Remark 3.3 (p.10)"
    checked: original
    note: "Theorem 3.1 은 S_m × S_n 으로 제한한 χ^λ 와 χ^μ × sgn 의 내적을 세로 띠로 적은 것이고, Lemma 3.2 다음 문단이 부호 지표를 곱해 가로 띠 꼴의 유도 공식을 얻는다. 그 공식이 (3)이다. 출처는 가로 띠 꼴을 Young's rule, 세로 띠 꼴을 Pieri's rule 이라 부른다. 이 사이트에서 영의 규칙은 순열 표현 M^α 의 분해를 가리키므로 (3)을 피에리 규칙이라 한다. 출처의 증명은 기운 모양(skew)의 슈페히트 표현을 쓰고, 이 항목은 영 부분군의 불변 벡터의 차원을 쓴다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.7. The Pieri and Assaf-McNamara skew Pieri rule, Theorem 2.7.1 의 (2.7.1) (p.72), Exercise 2.7.5 (a) (p.74), Exercise 2.7.6 (pp.74–75); 4.4. Symmetric groups, Theorem 4.4.1 (a) (p.125)"
    checked: original
    note: "(2.7.1)은 슈어 함수에 완전 동차 대칭함수 h_n 을 곱한 것을 가로 띠로 전개한다. Theorem 4.4.1 (a)의 대응에서 χ^λ 는 슈어 함수로, S_n 의 자명한 지표는 h_n 으로 간다. Exercise 2.7.5 (a)는 가로 띠의 조건을 항의 부등식으로 적는다. Exercise 2.7.6 은 h_n 과 기운 슈어 함수의 내적이 가로 띠이면 1, 아니면 0 임을 보이고 거기서 (2.7.1)을 다시 얻으라는 것이다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "6. Pieri's rule, Theorem 6.1 (p.6); 7. Schur to Complete and Elementary via Tableaux, Exercise 7.4 (p.10)"
    checked: original
    note: "Theorem 6.1 은 부정원이 유한 개인 슈어 다항식에 대한 같은 규칙이다. Exercise 7.4 는 준표준 타블로를 가로 띠로 이어지는 분할의 사슬과 짝짓는다. (2)의 증명에서 쓰는 코스트카 수의 점화식은 이 사슬의 마지막 단계를 떼는 것이다."
  - ref: rhoades-increasing-subsequences-viennot-shadows
    loc: "4. Module structure, Theorem 4.2 의 증명, 식 (4.18), (4.19)와 다음 문장 (p.18)"
    checked: original
    note: "S^λ 를 S_{n-k} 로 제한한 것에 자명한 성분이 있는 것은 정확히 λ_1 ≥ n − k 일 때라고 한다. 출처의 n − k 를 이 항목의 k 로 읽으면 '$S^\\lambda$에 $B$가 고정하는 $0$이 아닌 벡터가 있는 것은 언제인가?'의 답이다. 출처에서는 앞의 글자들이, 이 항목에서는 뒤의 글자들이 섞이지만 두 부분군은 켤레이다. 출처는 분기 규칙에서, 이 항목은 (2)에서 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수의 분할은 [[integer-partition|수의 분할과 합성열]], 영 그림 $[\lambda]$는 [[young-diagram|영 그림과 켤레 분할]], $f^\lambda$는 [[standard-young-tableau|표준 영 타블로와 그 개수]], 가로 띠는 [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 것이다. 슈페히트 표현 $S^\lambda$와 그 지표 $\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이고, $S^\lambda$의 준동형을 $\rho_\lambda$로 쓴다. 영 부분군과 기호 $V^H$는 [[young-permutation-representation|영 부분군과 순열 표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 직합은 [[direct-sum-of-representations|표현의 직합]], 유도 표현은 [[induced-representation|유도 표현]], 직곱은 [[external-direct-product|두 군의 직곱]], 외부 텐서곱은 [[external-tensor-product-of-representations|직곱 위의 외부 텐서곱]]의 것이다. 준동형 $\varphi$로 끌어올린 표현 $\varphi^{*}V$는 [[branching-rule-for-symmetric-groups|대칭군의 분기 규칙]]의 표기이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

$m$, $k$는 자연수이고 $n = m + k$이다.
$$
\begin{aligned}
A = \{&\sigma \in S_n : m < x \le n \\
&\text{이면 } \sigma(x) = x\}, \\
B = \{&\sigma \in S_n : 1 \le x \le m \\
&\text{이면 } \sigma(x) = x\}, \\
H = \{&\sigma \in S_n : \\
&\sigma(\{1, \dots, m\}) = \{1, \dots, m\}\}
\end{aligned}
$$
로 둔다. $\sigma \in H$에 대하여 $r_1(\sigma) \in S_m$은 $\sigma$를 $\{1, \dots, m\}$으로 제한한 치환이고, $r_2(\sigma) \in S_k$는 $1 \le j \le k$에서 $r_2(\sigma)(j) = \sigma(m + j) - m$인 치환이다. $\varphi(\sigma) = (r_1(\sigma), r_2(\sigma))$로 둔다. $\pi \in S_m$에 대하여 $a_\pi \in A$는 $r_1(a_\pi) = \pi$인 원소, 곧 $\pi$를 $m$보다 큰 수에서 항등함수로 늘린 치환이다.

$n$의 분할 $\lambda$와 $m$의 분할 $\nu$에 대하여, $[\nu] \subseteq [\lambda]$이고 $[\lambda] - [\nu]$가 가로 띠이면 $\nu \prec \lambda$로 쓴다. 이때 가로 띠의 크기는 $k$이다. 이 기호는 두 분할의 관계를 줄여 쓴 것이고 순서가 아니다.

다음이 성립한다. $\lambda$는 $n$의 분할이고 $\nu$는 $m$의 분할이다.

1. ($S_n$ 안의 $S_m \times S_k$) $H$는 영 부분군 $S_{(m, k)}$이고 $A$, $B$는 $H$의 부분군이다. $\varphi : H \to S_m \times S_k$는 군의 동형사상이다. $a \in A$, $b \in B$이면 $ab = ba$이고, $H$의 모든 원소는 $a \in A$, $b \in B$의 곱 $ab$로 정확히 한 가지로 적힌다. $|B| = k!$이고 $|H| = m!\,k!$이다.
2. ($B$가 고정하는 벡터) $W = (S^\lambda)^B$는 모든 $h \in H$에서 $\rho_\lambda(h)$-불변이다. $\pi \in S_m$에 $\rho_\lambda(a_\pi)$를 $W$로 제한한 것을 대응시키면 $W$는 $S_m$의 표현이고, $\nu \prec \lambda$인 $\nu$를 겹치지 않게 모두 늘어놓은 열을 $\nu_1, \dots, \nu_p$라 하면
   $$
   W \cong \bigoplus_{i=1}^{p} S^{\nu_i}
   $$
   이다. $p = 0$이면 $W = \{0\}$이다. 지표로 쓰면 모든 $\pi \in S_m$에서
   $$
   \frac{1}{k!} \sum_{b \in B} \chi^\lambda(a_\pi b) = \sum_{\nu \prec \lambda} \chi^\nu(\pi)
   $$
   이다.
3. (피에리 규칙) $U_\nu$를 $S^\nu$와 $\mathbb{C}^1$ 위의 $S_k$의 자명한 표현의 외부 텐서곱을 $\varphi$로 끌어올린 $H$의 표현이라 하자. $U_\nu$는 기약 표현이고 $r_1^{*}S^\nu$와 동형이다. $\nu \prec \lambda$인 $n$의 분할 $\lambda$를 겹치지 않게 모두 늘어놓은 열을 $\lambda_1, \dots, \lambda_q$라 하면
   $$
   \operatorname{Ind}_H^{S_n} U_\nu \cong \bigoplus_{i=1}^{q} S^{\lambda_i}
   $$
   이다. 곧 $\operatorname{Ind}_H^{S_n} U_\nu$에서 $S^\lambda$의 기약 성분의 개수는 $\nu \prec \lambda$이면 $1$이고 아니면 $0$이다.
4. (차원)
   $$
   \begin{gathered}
   \dim_{\mathbb{C}} (S^\lambda)^B = \sum_{\nu \prec \lambda} f^\nu, \\
   n!\, f^\nu = m!\,k! \sum_{\lambda : \nu \prec \lambda} f^\lambda
   \end{gathered}
   $$
   이다.
5. (한 칸) $k = 1$이면 $\nu \prec \lambda$인 것은 정확히 $\nu = \lambda - c$인 떼어 낼 수 있는 칸 $c$가 있을 때이다. 이때 $H = A$, $B = \{e\}$이고 (2)는 대칭군의 분기 규칙의 (3)을, (3)은 [[induction-of-specht-representations|슈페히트 표현의 유도]]의 (1)을 준다.

합 $\sum_{\nu \prec \lambda}$와 $\sum_{\lambda : \nu \prec \lambda}$는 각각 $\lambda$와 $\nu$를 정하고 $\nu \prec \lambda$인 $m$의 분할 $\nu$ 전체, $n$의 분할 $\lambda$ 전체에 걸친 것이다. 표기 $\nu \prec \lambda$는 이 항목에서만 쓰고, 이름 $A$, $B$, $H$, $r_1$, $r_2$, $a_\pi$, $U_\nu$는 이 항목을 인용할 때 그 자리에서 밝히고 쓴다. 증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을 쓴다.
:::

:::english
Partitions, Young diagrams $[\lambda]$, the number $f^\lambda$, horizontal strips, the Specht representation $S^\lambda$ with character $\chi^\lambda$ and homomorphism $\rho_\lambda$, Young subgroups and the notation $V^H$, isomorphism $\cong$, direct sums, induced representations, direct products and external tensor products are as in their entries. The pulled back representation $\varphi^{*}V$ is as in the entry on the branching rule. Real numbers in place of complex numbers are read by the convention (3) of the entry on the field of complex numbers.

Let $m$, $k$ be natural numbers and $n = m + k$. Let
$$
\begin{aligned}
A = \{&\sigma \in S_n : \sigma(x) = x \\
&\text{for } m < x \le n\}, \\
B = \{&\sigma \in S_n : \sigma(x) = x \\
&\text{for } 1 \le x \le m\}, \\
H = \{&\sigma \in S_n : \\
&\sigma(\{1, \dots, m\}) = \{1, \dots, m\}\}.
\end{aligned}
$$
For $\sigma \in H$, let $r_1(\sigma) \in S_m$ be the restriction of $\sigma$ to $\{1, \dots, m\}$ and let $r_2(\sigma) \in S_k$ be given by $r_2(\sigma)(j) = \sigma(m + j) - m$ for $1 \le j \le k$. Put $\varphi(\sigma) = (r_1(\sigma), r_2(\sigma))$. For $\pi \in S_m$, let $a_\pi \in A$ be the element with $r_1(a_\pi) = \pi$.

For partitions $\lambda$ of $n$ and $\nu$ of $m$ we write $\nu \prec \lambda$ if $[\nu] \subseteq [\lambda]$ and $[\lambda] - [\nu]$ is a horizontal strip; its size is then $k$. This is only shorthand for the relation and is not an order.

The following hold, where $\lambda$ is a partition of $n$ and $\nu$ a partition of $m$.

1. ($S_m \times S_k$ inside $S_n$) $H$ is the Young subgroup $S_{(m, k)}$, and $A$, $B$ are subgroups of $H$. The map $\varphi : H \to S_m \times S_k$ is an isomorphism of groups. If $a \in A$ and $b \in B$, then $ab = ba$, and every element of $H$ is written in exactly one way as $ab$ with $a \in A$, $b \in B$. Moreover $|B| = k!$ and $|H| = m!\,k!$.
2. (Vectors fixed by $B$) $W = (S^\lambda)^B$ is $\rho_\lambda(h)$-invariant for all $h \in H$. Sending $\pi \in S_m$ to the restriction of $\rho_\lambda(a_\pi)$ to $W$ makes $W$ a representation of $S_m$, and if $\nu_1, \dots, \nu_p$ lists all $\nu \prec \lambda$ without repetition, then
   $$
   W \cong \bigoplus_{i=1}^{p} S^{\nu_i}.
   $$
   If $p = 0$, then $W = \{0\}$. In terms of characters, for all $\pi \in S_m$,
   $$
   \frac{1}{k!} \sum_{b \in B} \chi^\lambda(a_\pi b) = \sum_{\nu \prec \lambda} \chi^\nu(\pi).
   $$
3. (Pieri rule) Let $U_\nu$ be the representation of $H$ obtained by pulling back along $\varphi$ the external tensor product of $S^\nu$ and the trivial representation of $S_k$ on $\mathbb{C}^1$. It is irreducible and isomorphic to $r_1^{*}S^\nu$. If $\lambda_1, \dots, \lambda_q$ lists all partitions $\lambda$ of $n$ with $\nu \prec \lambda$ without repetition, then
   $$
   \operatorname{Ind}_H^{S_n} U_\nu \cong \bigoplus_{i=1}^{q} S^{\lambda_i}.
   $$
   That is, the multiplicity of $S^\lambda$ in $\operatorname{Ind}_H^{S_n} U_\nu$ is $1$ if $\nu \prec \lambda$ and $0$ otherwise.
4. (Dimensions)
   $$
   \begin{gathered}
   \dim_{\mathbb{C}} (S^\lambda)^B = \sum_{\nu \prec \lambda} f^\nu, \\
   n!\, f^\nu = m!\,k! \sum_{\lambda : \nu \prec \lambda} f^\lambda.
   \end{gathered}
   $$
5. (One cell) If $k = 1$, then $\nu \prec \lambda$ exactly when $\nu = \lambda - c$ for some removable cell $c$. In this case $H = A$ and $B = \{e\}$, (2) gives statement (3) of the branching rule, and (3) gives statement (1) of the entry on induction of Specht representations.

The sums $\sum_{\nu \prec \lambda}$ and $\sum_{\lambda : \nu \prec \lambda}$ run over the partitions $\nu$ of $m$, respectively $\lambda$ of $n$, with $\nu \prec \lambda$, the other partition being fixed. The notation $\nu \prec \lambda$ is used only in this entry; the names $A$, $B$, $H$, $r_1$, $r_2$, $a_\pi$, $U_\nu$ are recalled where this entry is cited. For computations and inequalities with integers the proof uses (Z1) of the entry on prime numbers and the rules of computation accepted in the statement of the well-ordering principle.
:::

## 직관

분기 규칙에서는 수 하나를 고정한 채 남은 수들을 움직였습니다. 이번에는 $n$개의 수를 앞의 $m$개와 뒤의 $k$개로 나눕니다. 뒤의 $k$개를 저희끼리 어떻게 섞어도 변하지 않는 벡터만 모으면, 그 위에서는 앞의 $m$개를 섞는 일만 남으므로 $S_m$의 표현이 됩니다.

그 표현에 어떤 모양이 나오는지는 준표준 타블로가 알려 줍니다. 뒤의 $k$개를 구별하지 않는다는 것은 가장 큰 글자를 $k$번 똑같이 쓰는 것에 해당합니다. 준표준 타블로의 한 열에는 같은 글자가 두 번 들어갈 수 없으므로, 가장 큰 글자들의 칸은 열마다 많아야 하나입니다. 이것이 가로 띠의 조건입니다.

(3)은 같은 사실을 거꾸로 읽은 것입니다. $\nu$에 칸 $k$개를 붙이는데, 붙인 칸이 한 열에 둘 있으면 안 됩니다. 칸을 하나씩 $k$번 붙이는 것과는 다릅니다. 하나씩 붙이면 붙인 순서까지 남지만, $S_k$의 자명한 표현과 함께 유도하면 붙인 칸들을 구별하지 않으므로 $k \ge 2$일 때 결과가 더 작습니다.

## 증명

:::idea
(2)는 분기 규칙과 같은 방법으로 증명한다. $S_\mu$와 $B$가 함께 고정하는 벡터는 영 부분군 $S_{(\mu_1, \dots, \mu_\ell, k)}$의 불변 벡터이고, 그 차원의 코스트카 수를 마지막 글자의 가로 띠로 전개한다. (3)은 프로베니우스 상호법칙으로 (2)에 옮긴다.
:::

:::hint
$B$에 대한 평균 $P = \frac{1}{k!}\sum_{b \in B} \rho_\lambda(b)$는 $W$로의 사영이다. $\rho_\lambda(a_\pi) \circ P$의 대각합은 무엇인가?
:::

:::proof
**(1)의 증명.** 합성열 $(m, k)$의 조각은 $D_1 = \{1, \dots, m\}$, $D_2 = \{m+1, \dots, n\}$이다. 영 부분군과 순열 표현의 (2)에 의해 $S_{(m, k)}$는 두 조각을 각각 자신으로 보내는 치환 전체이고, $\sigma$가 전단사이므로 $\sigma(D_1) = D_1$이면 $\sigma(D_2) = D_2$이다. 따라서 $H = S_{(m, k)}$이고 $|H| = m!\,k!$이다.

$\sigma \in H$이면 $\sigma$는 $D_1$과 $D_2$를 각각 자신으로 보내므로 $r_1(\sigma) \in S_m$, $r_2(\sigma) \in S_k$이다. $\sigma, \tau \in H$이면 $x \le m$에서 $\sigma(\tau(x)) = r_1(\sigma)(r_1(\tau)(x))$이고, $j \le k$에서 $\sigma(\tau(m + j)) = \sigma(m + r_2(\tau)(j)) = m + r_2(\sigma)(r_2(\tau)(j))$이므로 $\varphi$는 준동형이다. $(\pi, \kappa) \in S_m \times S_k$이면 $x \le m$에서 $\pi(x)$, $j \le k$에서 $m + j$를 $m + \kappa(j)$로 보내는 치환이 $\varphi$의 값이 $(\pi, \kappa)$인 하나뿐인 $H$의 원소이다. 따라서 $\varphi$는 동형사상이다.

$A = \{\sigma \in H : r_2(\sigma) = e\}$이고 $B = \{\sigma \in H : r_1(\sigma) = e\}$이다. 전단사인 $\sigma$가 $m$보다 큰 수를 모두 고정하면 $D_1$을 자신으로 보내고, $D_1$의 수를 모두 고정해도 그러하기 때문이다. 곧 $\varphi$는 $A$를 $S_m \times \{e\}$로, $B$를 $\{e\} \times S_k$로 보낸다. 직곱에서 $(\pi, e)(e, \kappa) = (\pi, \kappa) = (e, \kappa)(\pi, e)$이고 $(\pi, \kappa)$를 이런 곱으로 적는 방법은 하나이므로 나머지가 나온다. $|B| = |S_k| = k!$이다([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)).

**(2)의 증명.** $\rho = \rho_\lambda$로 쓴다. $w \in W$, $h \in H$, $b \in B$라 하자. $r_1(h^{-1}bh) = e$이므로 $h^{-1}bh \in B$이고 $\rho(b)\rho(h)w = \rho(h)\rho(h^{-1}bh)w = \rho(h)w$이다. 따라서 $\rho(h)w \in W$이다. $a_\pi a_{\pi'} = a_{\pi\pi'}$이므로 $\pi$에 $\rho(a_\pi)|_W$를 대응시킨 것은 $S_m$의 표현이다.

$\mu = (\mu_1, \dots, \mu_\ell)$을 $m$의 분할이라 하고 $\alpha = (\mu_1, \dots, \mu_\ell, k)$라 하자. $\alpha$의 조각은 $\mu$의 조각 $\ell$개와 $D_2$이므로, 영 부분군과 순열 표현의 (2)에 의해
$$
\begin{aligned}
S_\alpha &= \{\sigma \in H : r_1(\sigma) \in S_\mu\} \\
&= \{a_\pi b : \pi \in S_\mu,\ b \in B\}
\end{aligned}
$$
이다. $v \in S^\lambda$가 이 원소들로 모두 고정되는 것은 정확히 모든 $b \in B$와 $\pi \in S_\mu$에서 $\rho(b)v = v$, $\rho(a_\pi)v = v$일 때이다($\pi = e$로 두거나 $b = e$로 둔다). 곧 $W^{S_\mu} = (S^\lambda)^{S_\alpha}$이다. [[youngs-rule|영의 규칙]]의 (1)과 준표준 영 타블로와 코스트카 수의 (5)의 (i), (ii)에 의해
$$
\dim_{\mathbb{C}} W^{S_\mu} = K_{\lambda, \alpha} = \sum_{\nu \prec \lambda} K_{\nu, \mu}
$$
이다. $\nu \prec \lambda$이면 [[young-diagram|영 그림과 켤레 분할]]의 (7)에 의해 $[\lambda] - [\nu]$의 칸은 $n - m = k$개이다.

$W' = \bigoplus_{i=1}^{p} S^{\nu_i}$라 하자. $\nu_i$들이 서로 다르므로 $W'$에서 $S^\nu$의 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]는 $\nu \prec \lambda$이면 $1$, 아니면 $0$이다. [[representations-determined-by-young-subgroups|영 부분군의 불변 벡터가 표현을 정한다]]의 (1)을 $S_m$에 쓰면 $\dim_{\mathbb{C}} W'^{S_\mu} = \sum_{\nu \prec \lambda} K_{\nu, \mu}$이다. 이것이 $m$의 모든 분할 $\mu$에서 성립하므로 같은 항목의 (2)에 의해 $W \cong W'$이다. $p = 0$이면 $W'$은 영표현이다.

지표의 등식을 증명한다. $P = \frac{1}{k!}\sum_{b \in B} \rho(b)$는 $S^\lambda$를 $B$로 제한한 표현의 불변 벡터로의 평균이다. [[averaging-over-a-group|군에 대한 평균]]의 (6)에 의해 $S^\lambda$는 $W$와 $\operatorname{Ker} P$의 내부 직합이고, $w \in W$이면 $Pw = w$이다. $T = \rho(a_\pi) \circ P$라 하자. $W$ 위에서 $T$는 $\rho(a_\pi)|_W$와 같아 $W$를 자신으로 보내고, $\operatorname{Ker} P$ 위에서 $T$는 $0$이다. 따라서 두 부분공간은 모두 $T$-불변이고, [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (5)의 (i)에 의해 $\operatorname{tr} T = \operatorname{tr}(\rho(a_\pi)|_W)$이다. 한편 같은 항목의 (3)의 (i)에 의해 $\operatorname{tr} T = \frac{1}{k!}\sum_{b \in B} \operatorname{tr}\rho(a_\pi b)$이다. 곧
$$
\frac{1}{k!}\sum_{b \in B} \chi^\lambda(a_\pi b) = \chi_W(\pi)
$$
이고, $W \cong W'$이므로 [[character-of-a-representation|표현의 지표]]의 (3), (4)에 의해 오른쪽은 $\sum_{\nu \prec \lambda} \chi^\nu(\pi)$이다.

**(3)의 증명.** $S^\nu$는 $S_m$의 기약 표현이고([[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (1)) $1$차원 표현은 기약이므로([[irreducible-representation|기약 표현]]의 (1)), [[irreducible-representations-of-direct-product|직곱의 기약 표현]]의 (2)에 의해 두 표현의 외부 텐서곱은 $S_m \times S_k$의 기약 표현이다. $\varphi$가 동형사상이므로 대칭군의 분기 규칙의 (1)의 (iii)에 의해 $U_\nu$는 $H$의 기약 표현이다. 외부 텐서곱의 지표는 $(\pi, \kappa)$에서 $\chi^\nu(\pi) \cdot 1$이므로(직곱 위의 외부 텐서곱의 (2)), 대칭군의 분기 규칙의 (1)의 (i)에 의해 $U_\nu$와 $r_1^{*}S^\nu$의 지표는 모두 $\chi^\nu \circ r_1$이고, [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 두 표현은 동형이다.

$N_\lambda$를 $\operatorname{Ind}_H^{S_n} U_\nu$에서 $S^\lambda$의 기약 성분의 개수라 하자. [[frobenius-reciprocity|프로베니우스 상호법칙]]의 (3)의 (iii)에 의해 $N_\lambda$는 $S^\lambda$를 $H$로 제한한 표현에서 $U_\nu$의 기약 성분의 개수이고, 기약 성분의 개수의 (2)에 의해 이것은 $\chi^\lambda|_H$와 $\chi^\nu \circ r_1$의 내적이다. (1)에 의해 $(\pi, b)$에 $a_\pi b$를 대응시키는 것은 $S_m \times B$에서 $H$로의 전단사이고 $r_1(a_\pi b) = \pi$이므로, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3), (9)와 (2)의 등식에 의해
$$
\begin{aligned}
N_\lambda &= \frac{1}{m!\,k!} \sum_{\pi \in S_m} \sum_{b \in B} \chi^\lambda(a_\pi b)\,\overline{\chi^\nu(\pi)} \\
&= \frac{1}{m!} \sum_{\pi \in S_m} \chi_W(\pi)\,\overline{\chi^\nu(\pi)} \\
&= \langle \chi_W, \chi^\nu \rangle_{S_m}
\end{aligned}
$$
이다. 이것은 $W$에서 $S^\nu$의 기약 성분의 개수이므로 (2)에 의해 $\nu \prec \lambda$이면 $1$이고 아니면 $0$이다. $\bigoplus_{i=1}^{q} S^{\lambda_i}$에서 $S^\lambda$의 기약 성분의 개수도 같다. $S_n$의 모든 기약 표현은 어느 $S^\lambda$와 동형이므로(대칭군의 기약 표현의 분류의 (5)), [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (5)에 의해 두 표현은 동형이다.

**(4)의 증명.** [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (2)에 의해 $\dim_{\mathbb{C}} S^\nu = f^\nu$이므로 첫째 등식은 (2)의 차원이다. 외부 텐서곱의 차원은 $f^\nu \cdot 1$이고, [[dimension-of-induced-representation|유도 표현의 차원]]의 (4)에 의해 (3)의 왼쪽의 차원은 $[S_n : H] f^\nu$이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $n! = [S_n : H] \cdot m!\,k!$이므로, (3)의 양쪽의 차원에 $m!\,k!$을 곱하면 둘째 등식이다.

**(5)의 증명.** $k = 1$이면 칸 하나로 된 집합은 서로 다른 두 칸을 갖지 않으므로, $\nu \prec \lambda$인 것은 $[\nu] \subseteq [\lambda]$인 것과 같다. 영 그림과 켤레 분할의 (7)에 의해 이것은 $\nu = \lambda - c$인 떼어 낼 수 있는 칸 $c$가 있는 것과 같다($\nu = \lambda - c$이면 $[\nu] \subseteq [\lambda]$이다). $m = n - 1$이고, $\{1, \dots, n-1\}$을 자신으로 보내는 치환은 $n$을 고정하므로 $H = A = \{\sigma \in S_n : \sigma(n) = n\}$이다. $\{1, \dots, n-1\}$의 수를 모두 고정하는 치환은 $n$도 고정하므로 $B = \{e\}$이다. $r_1$은 대칭군의 분기 규칙의 (2)의 $r$이고 $W = S^\lambda$이다. (2)의 동형을 $r$로 끌어올리면 분기 규칙의 (3)이고, $U_\nu \cong r^{*}S^\nu$이다. $\operatorname{Ind}_H^{S_n} U_\nu$와 $\operatorname{Ind}_H^{S_n} r^{*}S^\nu$의 기약 성분의 개수는 프로베니우스 상호법칙의 (3)의 (iii)에 의해 같으므로 (3)은 $n - 1$의 분할 $\nu$에 대한 슈페히트 표현의 유도의 (1)이다.
:::

## 예시와 반례

:::example[$S^{(2, 1)}$에 크기 $2$인 가로 띠 붙이기]
$m = 3$, $k = 2$, $\nu = (2, 1)$이라 합시다. 준표준 영 타블로와 코스트카 수의 (5)의 (i)에 의해 $\nu \prec \lambda$인 조건은
$$
\lambda_1 \ge 2 \ge \lambda_2 \ge 1 \ge \lambda_3
$$
이고 $\lambda_4 = 0$인 것입니다. 항의 합이 $5$인 것은 $(4, 1)$, $(3, 2)$, $(3, 1, 1)$, $(2, 2, 1)$의 넷입니다. $(2, 1, 1, 1)$은 붙인 두 칸이 첫째 열에 함께 있어서 빠집니다. (4)의 둘째 등식은 $120 \cdot 2 = 6 \cdot 2 \cdot (4 + 5 + 6 + 5)$이고, 양쪽 모두 $240$입니다.
:::

:::example[$S^{(3, 2)}$에서 $4$와 $5$를 맞바꾸어도 변하지 않는 벡터]
$n = 5$, $k = 2$이면 $B = \{e, (4\ 5)\}$입니다. $\lambda = (3, 2)$에서 크기 $2$인 가로 띠를 떼고 남는 $\nu$는 $3 \ge \nu_1 \ge 2 \ge \nu_2$이고 $\nu_1 + \nu_2 = 3$인 것, 곧 $(3)$과 $(2, 1)$입니다. 따라서 $5$차원 공간 $S^{(3, 2)}$에서 $(4\ 5)$가 고정하는 벡터의 공간은 $S_3$의 표현으로 $S^{(3)} \oplus S^{(2, 1)}$이고 $3$차원입니다.

지표로 확인해 봅시다. $\pi = e$이면 (2)의 왼쪽은 $\frac{1}{2}(\chi^{(3, 2)}(e) + \chi^{(3, 2)}((4\ 5))) = \frac{1}{2}(5 + 1) = 3$입니다.
:::

:::counterexample[$S_1$의 표현에 칸을 하나씩 두 번 붙인 것과 견주기]
$\nu = (1)$, $m = 1$, $k = 2$이면 $H$는 $S_3$에서 $1$을 고정하는 치환 두 개로 이루어진 부분군이고, 피에리 규칙은 $S^{(3)} \oplus S^{(2, 1)}$을 줍니다. 한편 $S_1$의 자명한 표현을 $S_2$로, 다시 $S_3$으로 유도하면 $S^{(3)}$, $S^{(1^3)}$이 하나씩, $S^{(2, 1)}$이 둘 나옵니다. 칸을 하나씩 붙일 때에는 붙인 두 칸이 한 열에 있어도 되고, 붙인 순서도 구별됩니다. 차원은 $3$과 $6$입니다.
:::

:::counterexample[$\lambda = (1^3)$이고 $k = 2$인 경우]
(2)의 $W$는 $\{0\}$일 수 있습니다. $(1^3)$은 한 열뿐이라 크기 $2$인 가로 띠를 뗄 수 없습니다. 실제로 $S^{(1^3)}$은 부호 표현이고 $B$의 호환 $(2\ 3)$은 모든 벡터를 $-1$배 하므로, $B$가 고정하는 벡터는 $0$뿐입니다.
:::

## 확인 질문

:::check[$\nu = (m)$이면 (3)은 어떤 표현의 분해인가?]
$S^{(m)}$은 자명한 표현이므로 $U_{(m)}$은 $H = S_{(m, k)}$의 자명한 표현과 동형이고, 유도하면 순열 표현 $M^{(m, k)}$입니다. $(m) \prec \lambda$인 조건은 $\lambda_1 \ge m \ge \lambda_2$이고 $\lambda_3 = 0$인 것입니다. $\lambda = (n - j, j)$로 쓰면 $j \le m$이고 $j \le k$이므로, $j$는 $0$부터 $m$과 $k$ 가운데 크지 않은 쪽까지입니다. 이것은 [[two-row-specht-representations|부분집합 위의 순열 표현]]의 분해와 같습니다.
:::

:::check[$S^\lambda$에 $B$가 고정하는 $0$이 아닌 벡터가 있는 것은 언제인가?]
$\lambda_1 \ge k$일 때입니다. $\nu \prec \lambda$인 조건은 모든 $i$에서 $\lambda_{i+1} \le \nu_i \le \lambda_i$인 것이고, 이런 $\nu$의 크기로 나올 수 있는 수는 가장 작은 $\lambda_2 + \lambda_3 + \cdots = n - \lambda_1$부터 가장 큰 $n$까지의 모든 정수입니다. 따라서 크기가 $m = n - k$인 $\nu$가 있는 것은 정확히 $n - k \ge n - \lambda_1$일 때입니다. 가로 띠의 칸은 열마다 많아야 하나이고 열은 $\lambda_1$개이므로, 필요한 조건이라는 것은 그림에서도 바로 보입니다.
:::

:::check[$S^{(2)}$에 크기 $2$인 가로 띠를 붙이면 무엇이 나오는가?]
$\lambda_1 \ge 2 \ge \lambda_2$이고 $\lambda_3 = 0$, 합이 $4$이므로 $(4)$, $(3, 1)$, $(2, 2)$입니다. (4)의 둘째 등식은 $24 \cdot 1 = 2 \cdot 2 \cdot (1 + 3 + 2)$입니다.
:::
