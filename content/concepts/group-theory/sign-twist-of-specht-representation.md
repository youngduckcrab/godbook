---
title: 부호를 곱한 슈페히트 표현과 켤레 분할
title_en: Sign twist of Specht representations and conjugate partitions
aliases: [슈페히트 표현의 부호 비틀기, 켤레 분할의 지표, 세로 띠를 붙이는 규칙, sign twist of a Specht module, vertical strip, dual Pieri rule]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 슈페히트 표현에 부호를 곱하면 켤레 분할의 슈페히트 표현이 된다. 따라서 자기켤레 분할의 지표는 홀치환에서 0 이고, 이 성질이 자기켤레 분할을 가려낸다. 가로 띠를 붙이고 떼는 피에리 규칙에 부호를 곱하면 세로 띠의 규칙이 나온다.
requires: [integer-partition, young-diagram, semistandard-young-tableau, standard-young-tableau, sign-of-a-permutation, product-of-transpositions, representation-examples, intertwining-map, direct-sum-of-representations, irreducible-representation, character-of-a-representation, character-determines-representation, linear-characters, twisting-by-a-linear-character, induced-representation, character-of-induced-representation, external-tensor-product-of-representations, irreducible-representations-of-direct-product, column-sign-operator, specht-representation, irreducible-representations-of-symmetric-group, standard-basis-theorem, youngs-rule, branching-rule-for-symmetric-groups, pieri-rule-for-symmetric-groups, row-and-column-characterization-of-specht, character-table-of-s4, specht-representation-examples, complex-field]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.18. The sign-twist of an Sn-representation, Definition 5.18.2 (p.549), Example 5.18.4 (p.550); 5.18.2. The sign-twist of a Specht module, Theorem 5.18.13 과 그 뒤의 예 (p.557), Lemma 5.18.15 (pp.559–560)"
    checked: original
    note: "Theorem 5.18.13 은 n!/f^λ 가 가역인 가환환 위에서 S^λ 의 sign-twist 가 켤레 분할의 슈페히트 표현과 동형이라는 것이다. ℂ 위에서는 (1)이다. 출처의 증명은 행 쪽의 합과 열 쪽의 부호 붙은 합을 곱한 원소가 만드는 왼쪽 아이디얼을 쓰고, 이 항목은 행과 열의 두 조건으로 알아보는 판정을 쓴다. 정리 바로 뒤에 드는 (3, 1)과 (2, 1, 1)의 짝은 '$S_4$의 지표표에서 짝 찾기'의 것과 같다. Example 5.18.4 는 자명한 표현에 부호를 곱하면 부호 표현이라는 것으로, '순열 표현 $M^{(3)}$에 부호를 곱하기'의 첫 문장과 겹친다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "3. Pieri's rule and Young's rule, Theorem 3.1 (p.9), Lemma 3.2 와 다음 문단 (p.10)"
    checked: original
    note: "Theorem 3.1 은 부분군으로 제한한 χ^λ 와 χ^μ × sgn 의 내적이 λ/μ 가 세로 띠이면 1, 아니면 0 이라는 것이고 (6)에 해당한다. Lemma 3.2 다음 문단의 유도 공식이 (5)이다. 출처는 세로 띠 꼴을 먼저 증명하고 부호 지표를 곱해 가로 띠 꼴을 얻는데, 이 항목은 거꾸로 간다. 같은 문단이 (1)의 지표 등식을 'the basic result' 라 부르며 다른 책에서 인용한다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.4. The antipode, the involution ω, and algebra generators 의 Remark 2.4.5, (2.4.15) (p.56); 2.7. The Pieri and Assaf-McNamara skew Pieri rule, Theorem 2.7.1 의 (2.7.2) (p.72), Exercise 2.7.5 (b) (p.74), Exercise 2.7.11 (p.75); 4.4. Symmetric groups, Theorem 4.4.1 (b) (p.125), Exercise 4.4.4 (p.127)"
    checked: original
    note: "Theorem 4.4.1 (b)는 부호 지표를 곱하는 것이 대칭함수의 대합 ω 에 대응한다는 것이고, (2.4.15)는 ω 가 슈어 함수의 분할을 켤레로 바꾼다는 것이다. 둘을 합치면 (1)의 지표 등식이다. Exercise 4.4.4 는 그 대합이 표현의 지표를 부호 표현과의 텐서곱의 지표로 보낸다는 것을 묻는다. (2.7.2)는 (5)를 슈어 함수로 적은 것이다. Exercise 2.7.5 (b)는 (4)의 (i)에 있는 항의 부등식으로 세로 띠를 알아보는 것이고, Exercise 2.7.11 은 피에리 규칙에서 (2.4.15)를 얻으라는 것이다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "6. Pieri's rule, Theorem 6.1 의 둘째 등식 (p.6)"
    checked: original
    note: "슈어 다항식에 기본 대칭다항식 e_k 를 곱한 것을 세로 띠로 전개한다. (5)에 대응하는 등식이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3. Examples 의 S₄ (p.36); 3.8. Character tables, examples, Example 3.15 (pp.41–42); 4.12. Representations of Sn, Example 4.37 (pp.58–59)"
    checked: original
    note: "3.3절은 S₄ 의 마지막 3차원 기약 표현 C³₋ 를 C³₊ 와 부호 표현의 곱으로 적고, Example 4.37 은 C³₋ 가 λ = (3, 1), C³₊ 가 λ = (2, 1, 1), 2차원 표현이 λ = (2, 2) 라고 적는다. '$S_4$의 지표표에서 짝 찾기'의 짝과 같다. 그 예시의 지표값은 Example 3.15 의 S₄ 의 표에 있고, 출처도 한 줄을 다른 줄에 부호 지표를 곱해 얻는다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "12장 Examples, 12.2절 Character Table of Some Groups, Example 12.10 (S4) (pp.59–60); 13장 Character Table of S5 (pp.63–64)"
    checked: original
    note: "S₄ 의 지표표에서 3차원 지표 하나를 다른 3차원 지표에 부호 지표를 곱해 얻는다. '$S_4$의 지표표에서 짝 찾기'의 짝이다. S₅ 에서도 4차원 지표와 5차원 지표의 짝을 같은 방법으로 얻는다. 4차원 지표의 값은 '$(1\\ 2\\ 3\\ 4)$에서 $0$인 $\\chi^{(4, 1)}$'에 쓰인 값과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수의 분할은 [[integer-partition|수의 분할과 합성열]], 영 그림 $[\lambda]$, 켤레 분할 $\lambda'$, 자기켤레 분할은 [[young-diagram|영 그림과 켤레 분할]]의 것이다. $f^\lambda$는 [[standard-young-tableau|표준 영 타블로와 그 개수]], 가로 띠와 코스트카 수 $K_{\lambda, \mu}$는 [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 것이다. 슈페히트 표현 $S^\lambda$와 그 지표 $\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이고, $S^\lambda$의 준동형을 $\rho_\lambda$로 쓴다. 열 부호 합 $\varkappa_t$는 [[column-sign-operator|행 안정자와 열 안정자, 열 부호 합]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 직합은 [[direct-sum-of-representations|표현의 직합]], 유도 표현은 [[induced-representation|유도 표현]], 외부 텐서곱은 [[external-tensor-product-of-representations|직곱 위의 외부 텐서곱]]의 것이다. 준동형 $\varphi$로 끌어올린 표현 $\varphi^{*}V$는 [[branching-rule-for-symmetric-groups|대칭군의 분기 규칙]]의 표기이다.

$\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]이고, [[linear-characters|1차원 지표]]의 (6)에 따라 $S_n$의 1차원 지표로도 본다. 표현 $(V, \rho)$에 $\operatorname{sgn}$을 곱한 표현 $(V, \operatorname{sgn}\rho)$는 [[twisting-by-a-linear-character|1차원 지표를 곱한 표현]]의 것이다. 곧 공간은 $V$ 그대로이고 $\sigma \in S_n$에서의 값이 $\operatorname{sgn}(\sigma)\rho(\sigma)$이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

$n$은 자연수이고 $\lambda$는 $n$의 분할이다. 다음이 성립한다.

1. (부호를 곱하면 켤레 분할) $(S^\lambda, \operatorname{sgn}\rho_\lambda) \cong S^{\lambda'}$이다. 따라서 $\chi^{\lambda'} = \operatorname{sgn}\chi^\lambda$, 곧 모든 $\sigma \in S_n$에서 $\chi^{\lambda'}(\sigma) = \operatorname{sgn}(\sigma)\chi^\lambda(\sigma)$이다.
2. (자기켤레 분할) 다음 셋은 서로 같다.
   - (i) $\lambda = \lambda'$이다.
   - (ii) $\operatorname{sgn}\chi^\lambda = \chi^\lambda$이다.
   - (iii) $S_n$의 모든 홀치환 $\sigma$에서 $\chi^\lambda(\sigma) = 0$이다.
3. (차원) $f^{\lambda'} = f^\lambda$이다. 더 일반적으로 $\mu$가 $n$의 분할이고 $t$가 $\mu$-타블로이면
   $$
   \dim_{\mathbb{C}} \{\varkappa_t v : v \in S^\lambda\} = K_{\lambda', \mu'}
   $$
   이다.

(4)–(6)에서 $m$, $k$는 자연수이고 $n = m + k$이며 $\nu$는 $m$의 분할이다. $[\nu] \subseteq [\lambda]$이고 $[\lambda] - [\nu]$의 서로 다른 두 칸이 같은 행에 있는 일이 없으면 $[\lambda] - [\nu]$를 **세로 띠**(vertical strip)라 한다. 이때 세로 띠의 칸은 $k$개이다. $A$, $B$, $H$, $r_1$, $r_2$, $\varphi = (r_1, r_2)$, $a_\pi$는 [[pieri-rule-for-symmetric-groups|대칭군의 피에리 규칙]]의 것이다. 곧 $H$는 $\{1, \dots, m\}$을 자신으로 보내는 $\sigma \in S_n$ 전체의 부분군, $B$는 $1, \dots, m$을 모두 고정하는 치환 전체의 부분군이고, $\varphi : H \to S_m \times S_k$는 동형사상이며, $a_\pi$는 $\pi \in S_m$을 $m$보다 큰 수에서 항등함수로 늘린 치환이다.

4. (세로 띠와 부호)
   - (i) $[\lambda] - [\nu]$가 세로 띠인 것은 정확히 $[\lambda'] - [\nu']$이 가로 띠일 때이고, 또 정확히 모든 자연수 $i$에서 $\nu_i \le \lambda_i \le \nu_i + 1$일 때이다.
   - (ii) $\pi \in S_m$, $b \in B$이면 $\operatorname{sgn} a_\pi = \operatorname{sgn} \pi$이고 $\operatorname{sgn} b = \operatorname{sgn} r_2(b)$이다. $\sigma \in H$이면 $\operatorname{sgn} \sigma = \operatorname{sgn} r_1(\sigma) \cdot \operatorname{sgn} r_2(\sigma)$이다.
5. (세로 띠를 붙이는 유도) $U^{-}_\nu$를 $S^\nu$와 $S_k$의 [[representation-examples|부호 표현]]의 외부 텐서곱을 $\varphi$로 끌어올린 $H$의 표현이라 하자. $U^{-}_\nu$는 기약 표현이다. $[\lambda] - [\nu]$가 세로 띠인 $n$의 분할 $\lambda$를 겹치지 않게 모두 늘어놓은 열을 $\lambda_1, \dots, \lambda_q$라 하면
   $$
   \operatorname{Ind}_H^{S_n} U^{-}_\nu \cong \bigoplus_{i=1}^{q} S^{\lambda_i}
   $$
   이다.
6. (세로 띠를 떼는 제한)
   $$
   \begin{aligned}
   W^{-} = \{&v \in S^\lambda : \\
   &\text{모든 } b \in B \text{에서} \\
   &\rho_\lambda(b)v = \operatorname{sgn}(b)v\}
   \end{aligned}
   $$
   라 하자. $\pi \in S_m$이면 $W^{-}$는 $\rho_\lambda(a_\pi)$-불변이고, $\pi$에 $\rho_\lambda(a_\pi)$를 $W^{-}$로 제한한 것을 대응시키면 $W^{-}$는 $S_m$의 표현이다. $[\lambda] - [\nu]$가 세로 띠인 $m$의 분할 $\nu$를 겹치지 않게 모두 늘어놓은 열을 $\nu_1, \dots, \nu_p$라 하면
   $$
   W^{-} \cong \bigoplus_{i=1}^{p} S^{\nu_i}
   $$
   이고, 모든 $\pi \in S_m$에서
   $$
   \begin{aligned}
   &\frac{1}{k!} \sum_{b \in B} \operatorname{sgn}(b)\,\chi^\lambda(a_\pi b) \\
   &\quad = \sum_{i=1}^{p} \chi^{\nu_i}(\pi)
   \end{aligned}
   $$
   이다. $p = 0$이면 $W^{-} = \{0\}$이다.

이름 $U^{-}_\nu$, $W^{-}$는 이 항목에서만 쓴다.
:::

:::english
Partitions, Young diagrams, conjugate and self-conjugate partitions, $f^\lambda$, horizontal strips, Kostka numbers, the Specht representation $S^\lambda$ with homomorphism $\rho_\lambda$ and character $\chi^\lambda$, signed column sums $\varkappa_t$, isomorphism $\cong$, direct sums, induced representations, external tensor products and the pulled back representation $\varphi^{*}V$ are as in their entries. The sign $\operatorname{sgn}$ is also regarded as a one-dimensional character of $S_n$, and $(V, \operatorname{sgn}\rho)$ is the representation on $V$ in which $\sigma$ acts by $\operatorname{sgn}(\sigma)\rho(\sigma)$. Real numbers in place of complex numbers are read by the convention (3) of the entry on the field of complex numbers.

Let $n$ be a natural number and $\lambda$ a partition of $n$. The following hold.

1. (Sign and the conjugate partition) $(S^\lambda, \operatorname{sgn}\rho_\lambda) \cong S^{\lambda'}$. Hence $\chi^{\lambda'} = \operatorname{sgn}\chi^\lambda$, that is, $\chi^{\lambda'}(\sigma) = \operatorname{sgn}(\sigma)\chi^\lambda(\sigma)$ for all $\sigma \in S_n$.
2. (Self-conjugate partitions) The following are equivalent.
   - (i) $\lambda = \lambda'$.
   - (ii) $\operatorname{sgn}\chi^\lambda = \chi^\lambda$.
   - (iii) $\chi^\lambda(\sigma) = 0$ for every odd permutation $\sigma$ in $S_n$.
3. (Dimensions) $f^{\lambda'} = f^\lambda$. More generally, if $\mu$ is a partition of $n$ and $t$ is a $\mu$-tableau, then
   $$
   \dim_{\mathbb{C}} \{\varkappa_t v : v \in S^\lambda\} = K_{\lambda', \mu'}.
   $$

In (4)–(6), $m$, $k$ are natural numbers, $n = m + k$ and $\nu$ is a partition of $m$. If $[\nu] \subseteq [\lambda]$ and no two distinct cells of $[\lambda] - [\nu]$ lie in the same row, then $[\lambda] - [\nu]$ is called a **vertical strip**; it then has $k$ cells. The notation $A$, $B$, $H$, $r_1$, $r_2$, $\varphi = (r_1, r_2)$, $a_\pi$ is that of the entry on the Pieri rule: $H$ is the subgroup of all $\sigma \in S_n$ mapping $\{1, \dots, m\}$ to itself, $B$ is the subgroup of permutations fixing each of $1, \dots, m$, the map $\varphi : H \to S_m \times S_k$ is an isomorphism, and $a_\pi$ extends $\pi \in S_m$ by the identity on the numbers greater than $m$.

4. (Vertical strips and signs)
   - (i) $[\lambda] - [\nu]$ is a vertical strip if and only if $[\lambda'] - [\nu']$ is a horizontal strip, and if and only if $\nu_i \le \lambda_i \le \nu_i + 1$ for all natural numbers $i$.
   - (ii) If $\pi \in S_m$ and $b \in B$, then $\operatorname{sgn} a_\pi = \operatorname{sgn} \pi$ and $\operatorname{sgn} b = \operatorname{sgn} r_2(b)$. If $\sigma \in H$, then $\operatorname{sgn} \sigma = \operatorname{sgn} r_1(\sigma) \cdot \operatorname{sgn} r_2(\sigma)$.
5. (Induction adding a vertical strip) Let $U^{-}_\nu$ be the representation of $H$ obtained by pulling back along $\varphi$ the external tensor product of $S^\nu$ and the sign representation of $S_k$. It is irreducible. If $\lambda_1, \dots, \lambda_q$ lists without repetition all partitions $\lambda$ of $n$ such that $[\lambda] - [\nu]$ is a vertical strip, then
   $$
   \operatorname{Ind}_H^{S_n} U^{-}_\nu \cong \bigoplus_{i=1}^{q} S^{\lambda_i}.
   $$
6. (Restriction removing a vertical strip) Let
   $$
   \begin{aligned}
   W^{-} = \{&v \in S^\lambda : \rho_\lambda(b)v = \operatorname{sgn}(b)v \\
   &\text{for all } b \in B\}.
   \end{aligned}
   $$
   For $\pi \in S_m$ the space $W^{-}$ is $\rho_\lambda(a_\pi)$-invariant, and sending $\pi$ to the restriction of $\rho_\lambda(a_\pi)$ to $W^{-}$ makes $W^{-}$ a representation of $S_m$. If $\nu_1, \dots, \nu_p$ lists without repetition all partitions $\nu$ of $m$ such that $[\lambda] - [\nu]$ is a vertical strip, then
   $$
   W^{-} \cong \bigoplus_{i=1}^{p} S^{\nu_i},
   $$
   and for all $\pi \in S_m$
   $$
   \begin{aligned}
   &\frac{1}{k!} \sum_{b \in B} \operatorname{sgn}(b)\,\chi^\lambda(a_\pi b) \\
   &\quad = \sum_{i=1}^{p} \chi^{\nu_i}(\pi).
   \end{aligned}
   $$
   If $p = 0$, then $W^{-} = \{0\}$.

The names $U^{-}_\nu$ and $W^{-}$ are used only in this entry.
:::

## 직관

$S^\lambda$를 만들 때 행과 열은 다른 대접을 받았습니다. 행 안에서는 글자를 섞어도 같은 것으로 보았고, 열 안에서는 섞을 때마다 부호를 붙였습니다. 모든 치환의 작용에 부호를 한 번 더 곱하면 이 대접이 뒤바뀝니다. 부호만큼 바뀌던 벡터는 변하지 않게 되고, 변하지 않던 벡터는 부호만큼 바뀌게 됩니다. 행과 열이 역할을 바꾸었으니 영 그림을 전치한 $\lambda'$의 표현이 나오리라고 짐작할 수 있습니다.

짐작을 증명으로 바꾸어 주는 것이 [[row-and-column-characterization-of-specht|행과 열로 슈페히트 표현을 알아보기]]입니다. $S^\lambda$와 $S^{\lambda'}$ 사이의 동형사상을 직접 적지 않아도, 부호를 곱한 표현이 $\lambda'$의 행의 조건과 열의 조건을 만족하는지만 보면 됩니다.

(2)는 지표표에서 바로 눈에 띄는 무늬입니다. 전치해도 그대로인 모양의 줄에는 홀치환의 자리마다 $0$이 적힙니다. (5)와 (6)은 피에리 규칙을 전치한 것입니다. 붙이는 $k$개를 변하지 않게 두는 대신 부호만큼 바뀌게 하면, 붙인 칸이 한 열에 둘 있으면 안 되던 조건이 한 행에 둘 있으면 안 된다는 조건으로 바뀝니다.

## 증명

:::idea
부호를 곱한 표현에서 $C_t$가 고정하는 벡터를 찾으면 본래 표현의 $\varkappa_t$의 상이고, 전치한 타블로의 열 부호 합을 계산하면 $R_t$ 위의 부호 없는 합이다. 둘 다 $0$이 아니므로 행과 열의 판정이 $\lambda'$을 가리킨다. (5)와 (6)은 피에리 규칙을 $\nu'$과 $\lambda'$에 쓰고 부호를 곱해 얻는다.
:::

:::hint
$t$의 전치를 $t'$이라 하면 $R_{t'} = C_t$이고 $C_{t'} = R_t$이다. $\operatorname{sgn}(\pi) \cdot \operatorname{sgn}(\pi) = 1$을 어디에 쓸 수 있는가?
:::

:::proof
**(1)의 증명.** $V = (S^\lambda, \operatorname{sgn}\rho_\lambda)$라 하자. [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (1)과 1차원 지표를 곱한 표현의 (3)에 의해 $V$는 기약 표현이다. $\lambda$-타블로 $t$를 하나 잡고 그 전치를 $t'$이라 하자. 행 안정자와 열 안정자, 열 부호 합의 (8)에 의해 $t'$은 $\lambda'$-타블로이고 $R_{t'} = C_t$, $C_{t'} = R_t$이다. 행과 열로 슈페히트 표현을 알아보기의 두 조건을 $V$와 $t'$에서 확인한다.

행의 조건을 본다. $v \in S^\lambda$가 $V$에서 $R_{t'} = C_t$의 원소에 모두 고정된다는 것은 모든 $\pi \in C_t$에서 $\operatorname{sgn}(\pi)\rho_\lambda(\pi)v = v$라는 것이고, $\operatorname{sgn}(\pi)^2 = 1$이므로 이것은 $\rho_\lambda(\pi)v = \operatorname{sgn}(\pi)v$와 같다. 따라서 행 안정자와 열 안정자, 열 부호 합의 (7)에 의해
$$
V^{R_{t'}} = \{\varkappa_t v : v \in S^\lambda\}
$$
이다. 오른쪽의 $\varkappa_t$는 $S^\lambda$ 위의 것이다. 이 공간은 폴리타블로이드와 슈페히트 표현의 (1), (4)에 의해 $\{0\}$이 아니다.

열의 조건을 본다. $V$ 위의 $\varkappa_{t'}$은
$$
\begin{aligned}
&\sum_{\pi \in R_t} \operatorname{sgn}(\pi)\operatorname{sgn}(\pi)\rho_\lambda(\pi) \\
&\quad = \sum_{\pi \in R_t} \rho_\lambda(\pi)
\end{aligned}
$$
이다. [[youngs-rule|영의 규칙]]의 (4)에 의해 $S^\lambda$에는 $R_t$의 원소에 모두 고정되는 $0$이 아닌 벡터 $u$가 있고, 이 사상은 $u$를 $|R_t|u \ne 0$으로 보낸다. 따라서 $V$ 위의 $\varkappa_{t'}$은 영사상이 아니다.

두 조건이 모두 성립하므로, 행과 열로 슈페히트 표현을 알아보기의 (3)을 $\lambda'$과 $t'$에 쓰면 $V \cong S^{\lambda'}$이다. 1차원 지표를 곱한 표현의 (2)에 의해 $V$의 지표는 $\operatorname{sgn}\chi^\lambda$이고, 동형인 표현의 지표는 같으므로([[character-of-a-representation|표현의 지표]]의 (3)) $\chi^{\lambda'} = \operatorname{sgn}\chi^\lambda$이다.

**(2)의 증명.** (1)에 의해 (ii)는 $\chi^{\lambda'} = \chi^\lambda$라는 것이고, 대칭군의 기약 표현의 분류의 (4)에 의해 이것은 $\lambda' = \lambda$와 같다. (ii)는 모든 $\sigma \in S_n$에서 $\operatorname{sgn}(\sigma)\chi^\lambda(\sigma) = \chi^\lambda(\sigma)$라는 것이다. 짝치환에서는 늘 성립하고, 홀치환에서는 $-\chi^\lambda(\sigma) = \chi^\lambda(\sigma)$, 곧 $\chi^\lambda(\sigma) = 0$과 같다. 따라서 (ii)와 (iii)은 같다.

**(3)의 증명.** (1)의 두 표현은 차원이 같으므로 [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (2)에 의해 $f^{\lambda'} = f^\lambda$이다. $t$가 $\mu$-타블로이고 $t'$이 그 전치이면 $t'$은 $\mu'$-타블로이고, (1)의 증명에서 $V^{R_{t'}} = \{\varkappa_t v : v \in S^\lambda\}$를 얻은 계산은 $t$의 모양이 $\lambda$라는 것을 쓰지 않으므로 이 $t$에서도 성립한다. $V \cong S^{\lambda'}$이고 얽힘 사상과 표현의 동형의 (2)의 (iv)를 $R_{t'}$으로 제한한 표현에 쓰면 동형사상과 그 역함수는 $R_{t'}$이 고정하는 벡터를 그런 벡터로 보내므로, $\dim_{\mathbb{C}} V^{R_{t'}} = \dim_{\mathbb{C}} (S^{\lambda'})^{R_{t'}}$이다. 영의 규칙의 (4)에 의해 이 수는 $K_{\lambda', \mu'}$이다.

**(4)의 증명.** (i) 영 그림과 켤레 분할의 (7)에 의해 $[\nu] \subseteq [\lambda]$인 것과 $[\nu'] \subseteq [\lambda']$인 것은 같다. 이때 같은 항목의 (3)의 (i)에 의해 칸의 행과 열을 맞바꾸는 함수는 $[\lambda] - [\nu]$를 $[\lambda'] - [\nu']$으로 보내는 전단사이고, 같은 행의 두 칸을 같은 열의 두 칸으로 보낸다. 그 역함수도 행과 열을 맞바꾸는 함수이므로 첫째 동치가 나온다. 또 (7)에 의해 $[\nu] \subseteq [\lambda]$인 것은 모든 $i$에서 $\nu_i \le \lambda_i$인 것이고, 이때 $[\lambda] - [\nu]$의 $i$행의 칸은 $\lambda_i - \nu_i$개이다. 이것이 모든 $i$에서 $1$ 이하인 것이 세로 띠의 조건이다.

(ii) $\pi$에 $\operatorname{sgn} a_\pi$를 대응시키는 함수는 $a_{\pi\pi'} = a_\pi a_{\pi'}$이고 부호가 준동형이므로 $S_m$에서 $\{1, -1\}$로의 준동형이다. $\pi$가 호환 $(x\ y)$이면 $a_\pi$도 $S_n$의 호환 $(x\ y)$이므로 값은 $-1$이다. 모든 $\pi$는 호환의 열의 곱이므로([[product-of-transpositions|호환의 곱으로 나타내기]]의 (2)) 호환에서의 값이 $-1$인 준동형은 $\operatorname{sgn}$ 하나이고, $\operatorname{sgn} a_\pi = \operatorname{sgn} \pi$이다. $\kappa \in S_k$에 $r_2(b) = \kappa$인 $b \in B$의 부호를 대응시키는 함수도 같다. $\kappa$가 호환 $(x\ y)$이면 $b$는 호환 $(m + x\ \ m + y)$이기 때문이다. 따라서 $\operatorname{sgn} b = \operatorname{sgn} r_2(b)$이다. $\sigma \in H$는 $\sigma = a_\pi b$($\pi = r_1(\sigma)$, $r_2(b) = r_2(\sigma)$)로 적히므로(대칭군의 피에리 규칙의 (1)) 셋째 등식이 나온다.

**(5)의 증명.** $1$차원 표현은 기약이고([[irreducible-representation|기약 표현]]의 (1)) $S^\nu$도 기약이므로 [[irreducible-representations-of-direct-product|직곱의 기약 표현]]의 (2)와 대칭군의 분기 규칙의 (1)의 (iii)에 의해 $U^{-}_\nu$는 $H$의 기약 표현이다. 직곱 위의 외부 텐서곱의 (2)와 대칭군의 분기 규칙의 (1)의 (i)에 의해 $\sigma \in H$에서 $U^{-}_\nu$의 지표의 값은 $\chi^\nu(r_1(\sigma))\operatorname{sgn} r_2(\sigma)$이다. (4)의 (ii)와 (1)에 의해
$$
\begin{aligned}
&\chi^\nu(r_1(\sigma))\operatorname{sgn} r_2(\sigma) \\
&\quad = \operatorname{sgn}(\sigma) \operatorname{sgn}(r_1(\sigma))\,\chi^\nu(r_1(\sigma)) \\
&\quad = \operatorname{sgn}(\sigma)\,\chi^{\nu'}(r_1(\sigma))
\end{aligned}
$$
이다. $\nu'$의 피에리 규칙에 나오는 $H$의 표현 $U_{\nu'}$은 $r_1^{*}S^{\nu'}$과 동형이고 그 지표는 $\chi^{\nu'} \circ r_1$이다. 이제 $g \in S_n$이라 하자. $x \in S_n$이면 $\operatorname{sgn}(x^{-1}gx) = \operatorname{sgn} g$이므로, [[character-of-induced-representation|유도 표현의 지표]]의 (5)의 식에서 $\operatorname{sgn} g$를 합 밖으로 내면
$$
\begin{aligned}
&\chi_{\operatorname{Ind}_H^{S_n} U^{-}_\nu}(g) \\
&\quad = \operatorname{sgn}(g)\,\chi_{\operatorname{Ind}_H^{S_n} U_{\nu'}}(g)
\end{aligned}
$$
이다. 대칭군의 피에리 규칙의 (3)에 의해 $\operatorname{Ind}_H^{S_n} U_{\nu'}$의 지표는 $[\gamma] - [\nu']$이 가로 띠인 $n$의 분할 $\gamma$ 전체에 걸친 $\chi^\gamma$의 합이다. (4)의 (i)과 $(\nu')' = \nu$, $(\gamma')' = \gamma$에 의해, 이런 $\gamma$에 $\gamma'$을 대응시키면 $[\lambda] - [\nu]$가 세로 띠인 $\lambda$ 전체로 가는 전단사이다. $\operatorname{sgn}\chi^\gamma = \chi^{\gamma'}$이므로 $\operatorname{Ind}_H^{S_n} U^{-}_\nu$의 지표는 $\chi^{\lambda_1} + \cdots + \chi^{\lambda_q}$이고, 이것은 $\bigoplus_{i=1}^{q} S^{\lambda_i}$의 지표이다. [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 두 표현은 동형이다.

**(6)의 증명.** $V = (S^\lambda, \operatorname{sgn}\rho_\lambda)$라 하면 (1)의 행의 조건에서 한 계산과 같이 $W^{-} = V^B$이다. $\psi : S^{\lambda'} \to V$를 표현의 동형사상이라 하자. $\psi$와 $\psi^{-1}$은 $B$가 고정하는 벡터를 그런 벡터로 보내므로 $\psi$는 $(S^{\lambda'})^B$에서 $W^{-}$로의 전단사를 준다. 대칭군의 피에리 규칙의 (2)에 의해 $(S^{\lambda'})^B$는 모든 $\rho_{\lambda'}(a_\pi)$에 대하여 불변이고 $\psi \circ \rho_{\lambda'}(a_\pi) = \operatorname{sgn}(a_\pi)\rho_\lambda(a_\pi) \circ \psi$이므로, $W^{-}$는 $\rho_\lambda(a_\pi)$-불변이다. $a_{\pi\pi'} = a_\pi a_{\pi'}$이므로 $\pi$에 $\rho_\lambda(a_\pi)|_{W^{-}}$를 대응시킨 $\tau$는 $S_m$의 표현이다. $\operatorname{sgn} a_\pi = \operatorname{sgn} \pi$이므로 $\psi$는 $S_m$의 표현 $(S^{\lambda'})^B$에서 $(W^{-}, \operatorname{sgn}\tau)$로의 동형사상을 준다.

대칭군의 피에리 규칙의 (2)와 (4)의 (i)에 의해 $(S^{\lambda'})^B$의 지표는 $[\lambda] - [\nu]$가 세로 띠인 $\nu$ 전체에 걸친 $\chi^{\nu'}$의 합이고, 이것이 $\operatorname{sgn}\chi_\tau$이다. $\operatorname{sgn}$을 곱하면 (1)에 의해 $\chi_\tau = \chi^{\nu_1} + \cdots + \chi^{\nu_p}$이고, 지표가 표현을 정한다의 (1)에 의해 첫째 동형이 나온다. $p = 0$이면 $\chi_\tau$의 값이 모두 $0$이므로 같은 항목의 (2)에 의해 $W^{-} = \{0\}$이다.

피에리 규칙의 (2)의 지표 등식을 $\lambda'$에 쓰면 왼쪽은
$$
\begin{aligned}
&\frac{1}{k!}\sum_{b \in B} \chi^{\lambda'}(a_\pi b) \\
&\quad = \frac{\operatorname{sgn} \pi}{k!}\sum_{b \in B} \operatorname{sgn}(b)\,\chi^\lambda(a_\pi b)
\end{aligned}
$$
이고 오른쪽은 $\operatorname{sgn}(\pi)(\chi^{\nu_1}(\pi) + \cdots + \chi^{\nu_p}(\pi))$이다. 양쪽에 $\operatorname{sgn} \pi$를 곱하면 (6)의 등식이다.
:::

## 예시와 반례

:::example[$S_4$의 지표표에서 짝 찾기]
$(3, 1)' = (2, 1, 1)$이고 $(2, 2)' = (2, 2)$입니다. $e$, $(1\ 2)$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$에서의 값은 [[character-table-of-s4|S₄ 의 지표표]]에서 다음과 같습니다.
$$
\begin{array}{l|rrrrr}
\operatorname{sgn} & 1 & -1 & 1 & 1 & -1 \\ \hline
\chi^{(3, 1)} & 3 & 1 & -1 & 0 & -1 \\
\chi^{(2, 1, 1)} & 3 & -1 & -1 & 0 & 1 \\
\chi^{(2, 2)} & 2 & 0 & 2 & -1 & 0
\end{array}
$$
둘째 줄에 부호를 곱하면 셋째 줄입니다. 마지막 줄은 홀치환인 $(1\ 2)$와 $(1\ 2\ 3\ 4)$에서 $0$입니다.
:::

:::example[$S^{(2, 1)}$에 칸이 둘인 세로 띠 붙이기]
$m = 3$, $k = 2$, $\nu = (2, 1)$이라 합시다. (4)의 (i)에 의해 $\lambda$는 $\nu$의 서로 다른 두 행에 칸을 하나씩 더한 분할입니다. 셋째 행과 넷째 행도 후보입니다. 그래서 $(3, 2)$, $(3, 1, 1)$, $(2, 2, 1)$, $(2, 1, 1, 1)$의 넷이 나옵니다. $(4, 1)$은 첫째 행에 칸을 둘 붙여야 해서 빠집니다. 왼쪽의 차원은 $[S_5 : H] \cdot 2 = 10 \cdot 2 = 20$이고 오른쪽은 $5 + 6 + 5 + 4 = 20$입니다.
:::

:::counterexample[순열 표현 $M^{(3)}$에 부호를 곱하기]
$M^{(3)}$은 $S_3$의 $1$차원 자명한 표현이므로 부호를 곱하면 $1$차원 부호 표현입니다. 그러나 $M^{(1^3)}$은 $6$차원입니다. 부호를 곱하는 일이 분할을 켤레로 바꾸는 것은 $S^\lambda$에서의 일이고, $S^\lambda$를 품은 $M^\lambda$에서는 그렇지 않습니다.
:::

:::counterexample[$(1\ 2\ 3\ 4)$에서 $0$인 $\chi^{(4, 1)}$]
$\chi^{(4, 1)}(\sigma)$는 $\sigma$가 고정하는 수의 개수에서 $1$을 뺀 것입니다([[specht-representation-examples|슈페히트 표현의 예]]의 (3)). 홀치환 $(1\ 2\ 3\ 4) \in S_5$는 $5$만 고정하므로 값이 $0$입니다. 그런데 $(4, 1)' = (2, 1, 1, 1)$이므로 $(4, 1)$은 자기켤레가 아닙니다. 다른 홀치환 $(1\ 2)$에서 값이 $2$이기 때문에 (2)와 어긋나지 않습니다. (2)의 (iii)은 홀치환 전부를 보아야 하는 조건입니다.
:::

## 확인 질문

:::check[$n = 1$이면 이 정리는 무엇을 말하는가?]
$1$의 분할은 $(1)$뿐이고 $(1)' = (1)$입니다. $S_1$에는 홀치환이 없으므로 $\operatorname{sgn}$은 값이 $1$인 함수입니다. 따라서 (1)은 $S^{(1)} \cong S^{(1)}$이고, (2)의 세 조건은 모두 성립합니다. $m$, $k$가 자연수이면 $n \ge 2$이므로 (4)–(6)은 $n = 1$에서 말하는 것이 없습니다.
:::

:::check[$n \ge 2$이고 $\lambda = \lambda'$이면 $f^\lambda$가 짝수인 까닭은 무엇인가?]
$\tau = (1\ 2)$라 합시다. $\rho_\lambda(\tau)$를 두 번 합성하면 항등사상이므로 $S^\lambda$는 $\rho_\lambda(\tau)$가 $1$배 하는 벡터의 공간과 $-1$배 하는 벡터의 공간의 직합입니다. $\chi^\lambda(\tau)$는 두 공간의 차원의 차이고, $\tau$가 홀치환이므로 (2)에 의해 $0$입니다. 두 차원이 같으므로 그 합 $f^\lambda$는 짝수입니다. 예를 들어 $f^{(2, 1)} = 2$, $f^{(2, 2)} = 2$, $f^{(3, 1, 1)} = 6$입니다.
:::

:::check[$S^{(3, 2)}$에서 $(1\ 2)$가 $-1$배 하는 벡터의 공간은 몇 차원인가?]
첫째 열에 $1$과 $2$가 있는 $(4, 1)$-타블로 $t$를 잡으면 $C_t = \{e, (1\ 2)\}$이고, 묻는 공간은 $\varkappa_t$의 상입니다. (3)에 의해 그 차원은 $K_{(2, 2, 1), (2, 1, 1, 1)}$입니다. 준표준 타블로에서 두 개의 $1$은 첫째 행을 채우고, 남은 칸에 $2, 3, 4$를 행과 열을 따라 커지게 넣는 방법은 $2$가지입니다. 따라서 $2$차원입니다. $\chi^{(3, 2)}((1\ 2)) = 1$로 확인하면 $\frac{1}{2}(5 - 1) = 2$입니다.
:::

:::check[$k = 1$이면 (5)와 피에리 규칙은 왜 같은 답을 주는가?]
$S_1$의 부호 표현은 자명한 표현이므로 유도하는 표현이 같습니다. 답의 모양도 같습니다. 칸이 하나이면 한 행에 둘 있을 수도, 한 열에 둘 있을 수도 없으므로 가로 띠의 조건과 세로 띠의 조건이 모두 저절로 성립합니다.
:::
