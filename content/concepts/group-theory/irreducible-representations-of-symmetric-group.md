---
title: 대칭군의 기약 표현의 분류
title_en: Classification of the irreducible representations of the symmetric group
aliases: [슈페히트 표현의 기약성, 대칭군의 기약 표현, 대칭군의 기약 지표, irreducible representations of the symmetric group, irreducibility of Specht modules]
kind: theorem
field: group-theory
msc: ["20C30", "20C15"]
level: undergrad
summary: 슈페히트 표현은 모두 기약 표현이고, 다른 분할에서 나온 것은 동형이 아니며, 대칭군의 기약 표현은 모두 슈페히트 표현과 동형이다. 순열 표현 M^α 에 S^λ 가 들어 있으려면 λ 가 α 를 지배해야 하고, M^λ 에는 S^λ 가 정확히 한 번 들어 있다.
requires: [finite-set, injective-surjective-bijective, integer-partition, partitions-and-cycle-types, dominance-order, symmetric-group, young-permutation-representation, column-sign-operator, basic-lemma-for-tableaux, specht-representation, specht-subrepresentation-theorem, representation-of-a-group, subrepresentation, irreducible-representation, intertwining-map, schur-lemma, complex-orthogonal-complement, internal-direct-sum-of-submodules, character-of-a-representation, class-function, irreducible-characters, characters-span-class-functions, multiplicity-of-irreducible-representation, dimension-of-intertwining-maps, sum-over-a-finite-set-in-an-abelian-group, span-and-independence-over-a-field, complex-field]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.13. Irreducibility, non-isomorphism and completeness, Theorem 5.13.1 (p.440), 각주 105 (p.441); 5.13.1. Irreducibility, Corollary 5.13.3 (p.443), Proposition 5.13.4 (p.444); 5.13.2. Non-isomorphism, Lemma 5.13.5 (p.445), Corollary 5.13.6 과 두 증명 (pp.446–448); 5.13.3. Completeness, Corollary 5.13.8 (p.450), Corollary 5.13.9 (p.451)"
    checked: original
    note: "Theorem 5.13.1 (a), (b), (c)가 (1), (4), (5)의 표현에 관한 말이다. 출처는 표수가 0 인 체 위에서 군환의 영 대칭자로 증명한다. Corollary 5.13.6 의 둘째 증명은 폴리타블로이드의 상의 계수를 같은 열의 호환으로 비교하고 Theorem 5.10.1 (b)를 쓴다. (2)의 증명과 같은 생각이고, 거기서는 동형사상에만 쓴다. Corollary 5.13.9 는 유한차원 표현이 슈페히트 표현의 직합과 동형이라는 것으로 (6)에 해당한다. Proposition 5.13.4 는 표수가 2 이면 기약이 아닌 슈페히트 표현이 있다는 예이다. 모든 기약 표현이 나온다는 것을 켤레류의 개수가 분할의 개수라는 사실에서 얻는 길은 각주 105 가 적는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.12 Representations of Sn, Theorem 4.36 (p.58); 4.13 Proof of Theorem 4.36 (pp.59–60); 4.14 Induced representations for Sn, Proposition 4.44, Definition 4.45 (p.60); 4.15 The Frobenius character formula, Remark (p.63)"
    checked: original
    note: "Theorem 4.36 이 (1), (4), (5)의 표현에 관한 말이고, 모든 기약 표현이 나온다는 것을 분할의 개수와 켤레류의 개수를 견주어 얻는 것도 같다. Proposition 4.44 는 (3)에 해당하지만 분할을 사전식 순서로 견준다. 지배 순서로 고친 말은 4.15 의 끝의 Remark 에 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이다. $n$의 분할과 합성열은 [[integer-partition|수의 분할과 합성열]], $\lambda \trianglerighteq \alpha$는 [[dominance-order|지배 순서]], 표현 $M^\alpha$, 영 부분군 $S_\alpha$, 기호 $V^H$는 [[young-permutation-representation|영 부분군과 순열 표현]], 슈페히트 표현 $S^\lambda$와 그 지표 $\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이다. 기약 표현은 [[irreducible-representation|기약 표현]], 얽힘 사상과 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기약 성분의 개수는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], $\operatorname{Irr}(S_n)$은 [[irreducible-characters|기약 지표 전체]], 내적 $\langle \cdot, \cdot \rangle_{S_n}$은 [[class-function|류함수와 그 내적]]의 것이다. $n$의 분할 $\lambda$ 전체에 걸친 합 $\sum_{\lambda \vdash n}$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]이고, 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

$\lambda$, $\mu$는 $n$의 분할이고 $\alpha$는 $n$의 합성열이다.

1. (기약) $S^\lambda$는 $S_n$의 기약 표현이다.
2. (얽힘 사상과 지배) $S^\lambda$에서 $M^\alpha$로의 $0$이 아닌 얽힘 사상이 있으면 $\lambda \trianglerighteq \alpha$이다.
3. ($M^\alpha$에 들어 있는 $S^\lambda$) $M^\alpha$에서 $S^\lambda$의 기약 성분의 개수는 $\dim_{\mathbb{C}} (S^\lambda)^{S_\alpha}$이다. 이 수가 $0$이 아니면 $\lambda \trianglerighteq \alpha$이다. $M^\lambda$에서 $S^\lambda$의 기약 성분의 개수는 $1$이다.
4. (서로 다른 분할) $\lambda \ne \mu$이면 $S^\lambda$와 $S^\mu$는 동형이 아니고 $\chi^\lambda \ne \chi^\mu$이다.
5. (분류) $\lambda$에 $\chi^\lambda$를 대응시키는 것은 $n$의 분할 전체의 집합에서 $\operatorname{Irr}(S_n)$으로의 전단사이다. 곧
   $$
   \operatorname{Irr}(S_n) = \{\chi^\lambda : \lambda \text{는 } n \text{의 분할}\}
   $$
   이고 이 지표들은 서로 다르다. $(V, \rho)$가 $S_n$의 기약 표현이면 $V \cong S^\lambda$인 $n$의 분할 $\lambda$가 정확히 하나 있다.
6. (전개) $(V, \rho)$가 $S_n$의 표현이고 $m_\lambda$가 $V$에서 $S^\lambda$의 기약 성분의 개수이면
   $$
   \begin{gathered}
   \chi_V = \sum_{\lambda \vdash n} m_\lambda\, \chi^\lambda, \\
   m_\lambda = \langle \chi_V, \chi^\lambda \rangle_{S_n}
   \end{gathered}
   $$
   이다. 거꾸로 $c$가 $n$의 분할마다 복소수를 정하는 함수이고 $\chi_V = \sum_{\lambda \vdash n} c(\lambda)\chi^\lambda$이면 모든 $\lambda$에서 $c(\lambda) = m_\lambda$이다. 특히 $V = M^\mu$이면 $m_\mu = 1$이고, $\lambda \trianglerighteq \mu$가 아닌 $\lambda$에서 $m_\lambda = 0$이다.
:::

:::english
Let $n$ be a natural number. Partitions and weak compositions of $n$ and the dominance order $\lambda \trianglerighteq \alpha$ are as in their entries; the representation $M^\alpha$, the Young subgroup $S_\alpha$ and the notation $V^H$ are as in the entry on Young subgroups; the Specht representation $S^\lambda$ and its character $\chi^\lambda$ are as in the entry on Specht representations. Irreducible representations, intertwining maps and isomorphism $\cong$ of representations, multiplicities, characters $\chi_V$, $\operatorname{Irr}(S_n)$ and the inner product $\langle \cdot, \cdot \rangle_{S_n}$ are as in their entries. The sum $\sum_{\lambda \vdash n}$ over all partitions $\lambda$ of $n$ is a sum over a finite set, and real numbers written in place of complex numbers are read by the convention (3) of the entry on the field of complex numbers.

Let $\lambda$, $\mu$ be partitions of $n$ and $\alpha$ a weak composition of $n$.

1. (Irreducible) $S^\lambda$ is an irreducible representation of $S_n$.
2. (Intertwining maps and dominance) If there is a nonzero intertwining map from $S^\lambda$ to $M^\alpha$, then $\lambda \trianglerighteq \alpha$.
3. ($S^\lambda$ inside $M^\alpha$) The multiplicity of $S^\lambda$ in $M^\alpha$ is $\dim_{\mathbb{C}} (S^\lambda)^{S_\alpha}$. If this number is not $0$, then $\lambda \trianglerighteq \alpha$. The multiplicity of $S^\lambda$ in $M^\lambda$ is $1$.
4. (Distinct partitions) If $\lambda \ne \mu$, then $S^\lambda$ and $S^\mu$ are not isomorphic and $\chi^\lambda \ne \chi^\mu$.
5. (Classification) Sending $\lambda$ to $\chi^\lambda$ is a bijection from the set of all partitions of $n$ to $\operatorname{Irr}(S_n)$. That is,
   $$
   \begin{aligned}
   &\operatorname{Irr}(S_n) \\
   &\quad = \{\chi^\lambda : \lambda \text{ is a partition of } n\},
   \end{aligned}
   $$
   and these characters are distinct. If $(V, \rho)$ is an irreducible representation of $S_n$, there is exactly one partition $\lambda$ of $n$ with $V \cong S^\lambda$.
6. (Expansion) If $(V, \rho)$ is a representation of $S_n$ and $m_\lambda$ is the multiplicity of $S^\lambda$ in $V$, then
   $$
   \begin{gathered}
   \chi_V = \sum_{\lambda \vdash n} m_\lambda\, \chi^\lambda, \\
   m_\lambda = \langle \chi_V, \chi^\lambda \rangle_{S_n}.
   \end{gathered}
   $$
   Conversely, if $c$ is a function assigning a complex number to each partition of $n$ and $\chi_V = \sum_{\lambda \vdash n} c(\lambda)\chi^\lambda$, then $c(\lambda) = m_\lambda$ for every $\lambda$. In particular, for $V = M^\mu$ we have $m_\mu = 1$, and $m_\lambda = 0$ for every $\lambda$ for which $\lambda \trianglerighteq \mu$ does not hold.
:::

## 직관

유한군의 기약 지표는 켤레류와 개수가 같습니다. $S_n$의 켤레류는 $n$의 분할과 짝지어지므로, 분할마다 기약 표현을 하나씩 만들고 그것들이 서로 다르다는 것만 보이면 전부를 얻은 것입니다. 이 정리가 하는 일이 그것입니다.

기약이라는 것은 앞의 두 갈래 정리에서 바로 나옵니다. 서로 다르다는 것은 지배 순서로 봅니다. $S^\lambda$는 열 부호 합 $\varkappa_t$로 $0$이 되지 않는 벡터를 갖는데, 모양이 $\lambda$인 타블로의 $\varkappa_t$는 $\lambda \trianglerighteq \alpha$가 아닌 $M^\alpha$ 전체를 $0$으로 보냅니다. 그래서 $S^\lambda$는 그런 $M^\alpha$에 들어갈 수 없습니다. $S^\lambda$와 $S^\mu$가 동형이면 서로 상대의 $M$에 들어가므로 두 분할이 서로를 지배하고, 결국 같습니다.

(6)의 끝은 $M^\mu$의 성분을 큰 분할부터 차례로 알아낼 수 있게 합니다. $M^\mu$에는 $S^\mu$가 꼭 한 번 들어 있고, 나머지는 $\mu$를 지배하는 다른 분할에서 온 것뿐입니다.

## 증명

:::idea
(1)은 두 갈래 정리를 $S^\lambda$ 안의 불변 부분공간에 쓴다. (2)는 $S^\lambda$에서 정의된 얽힘 사상을 직교 여공간에서 $0$으로 두어 $M^\lambda$로 넓힌 뒤 $\varkappa_t$와 교환한다. 모든 기약 표현이 나온다는 것은 개수를 견주어 얻는다.
:::

:::hint
$\varphi : S^\lambda \to M^\alpha$를 $M^\lambda$ 전체의 얽힘 사상 $\hat\varphi$로 넓혔다고 하자. $\varphi(\mathbf{e}_t) = \hat\varphi(\varkappa_t e_{\operatorname{row}_t})$를 다르게 써 본다.
:::

:::hint
$S^\lambda \cong S^\mu$이면 $S^\lambda$에서 $M^\mu$로의 $0$이 아닌 얽힘 사상이 있다. (2)를 양쪽 방향으로 쓴다.
:::

:::hint
서로 다른 $\chi^\lambda$는 모두 몇 개인가? $S_n$의 켤레류의 개수와 견주어 본다.
:::

:::proof
$M^\lambda$에는 [[specht-subrepresentation-theorem|슈페히트 표현과 불변 부분공간의 두 갈래]]의 (1)의 $S_n$-불변 내적을 준다. 이 항목을 아래에서 "두 갈래 정리"라 줄여 쓴다. 직교 여공간은 이 내적에 관한 것이다. $\operatorname{row}_t$와 열 부호 합 $\varkappa_t$는 [[column-sign-operator|행 안정자와 열 안정자, 열 부호 합]]의 것이고, 폴리타블로이드는 $\mathbf{e}_t = \varkappa_t e_{\operatorname{row}_t}$이다.

**(1)의 증명.** 폴리타블로이드와 슈페히트 표현의 (2)에 의해 $S^\lambda \ne \{0\}$이다. $U$가 $S^\lambda$의 $S_n$-불변 부분공간이라 하자. $U$는 $M^\lambda$의 $S_n$-불변 부분공간이기도 하다([[subrepresentation|부분표현]]의 (6)). 두 갈래 정리의 (4)에 의해 $S^\lambda \subseteq U$이거나 $U \subseteq (S^\lambda)^\perp$이다. 앞의 경우에는 $U = S^\lambda$이다. 뒤의 경우에는 $U \subseteq S^\lambda \cap (S^\lambda)^\perp$이고, [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]]의 (2)에 의해 이 교집합은 $\{0\}$이므로 $U = \{0\}$이다. 따라서 $S^\lambda$는 기약 표현이다.

**넓히기.** $\varphi : S^\lambda \to M^\alpha$가 얽힘 사상이라 하자. 두 갈래 정리의 (3)에 의해 $M^\lambda$는 $S_n$-불변 부분공간 $S^\lambda$, $(S^\lambda)^\perp$의 내부 직합이므로, $v \in M^\lambda$마다 $v = a + b$인 $a \in S^\lambda$, $b \in (S^\lambda)^\perp$가 하나씩 있다. $\hat\varphi(v) = \varphi(a)$로 정한다. $v$를 $a$로 보내는 것은 선형이므로 $\hat\varphi$는 선형이다. $\rho$를 $M^\lambda$의, $\rho'$을 $M^\alpha$의 준동형이라 하자. $\sigma \in S_n$이면 $\rho(\sigma)v = \rho(\sigma)a + \rho(\sigma)b$에서 두 항은 차례로 $S^\lambda$, $(S^\lambda)^\perp$의 원소이므로 $\hat\varphi(\rho(\sigma)v) = \varphi(\rho(\sigma)a) = \rho'(\sigma)\hat\varphi(v)$이다. 곧 $\hat\varphi : M^\lambda \to M^\alpha$는 얽힘 사상이고 $S^\lambda$에서 $\varphi$와 같다. $t$가 $\lambda$-타블로이면 $\mathbf{e}_t \in S^\lambda$이고, 행 안정자와 열 안정자, 열 부호 합의 (4)에 의해
$$
\begin{aligned}
\varphi(\mathbf{e}_t) &= \hat\varphi(\varkappa_t e_{\operatorname{row}_t}) \\
&= \varkappa_t\, \hat\varphi(e_{\operatorname{row}_t})
\end{aligned}
$$
이다. 마지막의 $\varkappa_t$는 $M^\alpha$ 위의 것이다.

**(2)의 증명.** $\varphi$가 $0$이 아니면, 폴리타블로이드들이 $S^\lambda$를 생성하므로 $\varphi(\mathbf{e}_t) \ne 0$인 $\lambda$-타블로 $t$가 있다. 위의 등식에 의해 $M^\alpha$ 위의 $\varkappa_t$는 영사상이 아니고, [[basic-lemma-for-tableaux|타블로와 단어의 기본 보조정리]]의 (4)에 의해 $\lambda \trianglerighteq \alpha$이다.

**(3)의 증명.** (1)에 의해 $S^\lambda$는 기약 표현이므로 첫 문장은 영 부분군과 순열 표현의 (5)이다. [[dimension-of-intertwining-maps|얽힘 사상의 공간의 차원]]의 (3)에 의해 이 수는 $S^\lambda$에서 $M^\alpha$로의 얽힘 사상 전체의 공간의 차원과 같다. 그것이 $0$이 아니면 $0$이 아닌 얽힘 사상이 있으므로 (2)에 의해 $\lambda \trianglerighteq \alpha$이다. $\alpha = \lambda$라 하고 $\varphi : S^\lambda \to M^\lambda$가 얽힘 사상이라 하자. 위의 등식과 폴리타블로이드와 슈페히트 표현의 (4)에 의해 모든 $t$에서 $\varphi(\mathbf{e}_t) \in \operatorname{span}_{\mathbb{C}}(\mathbf{e}_t) \subseteq S^\lambda$이므로 $\varphi$의 상은 $S^\lambda$에 포함된다. 따라서 $\varphi$는 $S^\lambda$에서 자신으로의 얽힘 사상이고, [[schur-lemma|슈어 보조정리]]의 (3)에 의해 $v$를 $cv$로 보내는 사상이다($c \in \mathbb{C}$). 거꾸로 모든 $c \in \mathbb{C}$에서 이런 사상 $S^\lambda \to M^\lambda$는 얽힘 사상이고 $S^\lambda \ne \{0\}$이므로, 얽힘 사상 전체의 공간의 차원은 $1$이다.

**(4)의 증명.** $R : S^\lambda \to S^\mu$가 표현의 동형사상이라 하자. $R$의 값을 $M^\mu$의 원소로 보면 $S^\lambda$에서 $M^\mu$로의 얽힘 사상이고, $S^\lambda \ne \{0\}$이고 $R$이 단사이므로 $0$이 아니다. (2)에 의해 $\lambda \trianglerighteq \mu$이다. $R^{-1}$에 같은 말을 쓰면 $\mu \trianglerighteq \lambda$이다. 지배 순서는 부분순서이므로 $\lambda = \mu$이다. 따라서 $\lambda \ne \mu$이면 $S^\lambda$와 $S^\mu$는 동형이 아니고, 둘 다 기약 표현이므로 기약 지표 전체의 (2)에 의해 $\chi^\lambda \ne \chi^\mu$이다.

**(5)의 증명.** (1)에 의해 $A = \{\chi^\lambda : \lambda \text{는 } n \text{의 분할}\}$은 $\operatorname{Irr}(S_n)$의 부분집합이고, (4)에 의해 $|A|$는 $n$의 분할의 개수이다. [[partitions-and-cycle-types|순환형의 분할]]의 (3)에 의해 이것은 $S_n$의 켤레류의 개수와 같다. 따라서 [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (4)에 의해 $A = \operatorname{Irr}(S_n)$이다. $(V, \rho)$가 기약 표현이면 $\chi_V \in \operatorname{Irr}(S_n)$이므로 $\chi_V = \chi^\lambda$인 $\lambda$가 (4)에 의해 정확히 하나 있고, 기약 지표 전체의 (2)에 의해 이것은 $V \cong S^\lambda$인 것과 같다.

**(6)의 증명.** 첫 등식은 기약 지표 전체의 (5)의 전개에서 합의 첨자를 (5)의 전단사로 바꾼 것이고, 둘째 등식은 기약 성분의 개수의 (2)이다. 거꾸로인 말은 기약 지표는 류함수 공간을 펼친다의 (2)를 류함수 $\chi_V$에 쓴 것이다. $M^\mu$에 관한 말은 (3)이다.
:::

## 예시와 반례

:::example[$n = 1$과 $n = 2$]
$n = 1$이면 분할은 $(1)$ 하나이고 $S^{(1)}$은 $1$차원 자명한 표현입니다. $n = 2$이면 분할은 $(2)$와 $(1^2)$입니다. $S^{(2)} = M^{(2)}$는 자명한 표현이고, $S^{(1^2)}$은 $\mathbf{e}_t = e_{12} - e_{21}$이 생성하는 $1$차원 공간으로 $(1\ 2)$가 $-1$배로 작용합니다. 두 지표는 $(1\ 2)$에서 값이 $1$과 $-1$로 다르고, $\operatorname{Irr}(S_2)$는 이 둘로 이루어집니다.
:::

:::example[$M^{(1^n)}$에 들어 있는 $S^\lambda$의 개수]
$S_{(1^n)} = \{e\}$이므로 (3)에 의해 $M^{(1^n)}$에서 $S^\lambda$의 기약 성분의 개수는 $\dim_{\mathbb{C}} S^\lambda$입니다. $S^\lambda \ne \{0\}$이므로 모든 $\lambda$에서 $0$이 아니고, 모든 $\lambda$가 $(1^n)$을 지배한다는 것과 맞습니다. $n = 3$이고 $\lambda = (2, 1)$이면, $S^{(2, 1)}$은 $M^{(2, 1)}$에서 서로 다른 두 단어의 차 $e_f - e_g$들이 생성하는 부분공간, 곧 값의 합이 $0$인 함수 전체이므로 $2$차원입니다. 그래서 $M^{(1^3)}$에는 $S^{(2, 1)}$이 두 번 들어 있습니다. 성분의 개수가 $1$이라는 말은 $M^\lambda$에서의 $S^\lambda$에 관한 것이고, 다른 $\alpha$에서는 더 클 수 있습니다.
:::

:::counterexample[$S^{(3)}$에서 $M^{(2, 1)}$로 가는 것과 $S^{(2, 1)}$에서 $M^{(3)}$으로 가는 것]
$M^{(2, 1)}$에는 모든 값이 같은 함수들로 된 자명한 부분표현이 있으므로 $S^{(3)}$에서 $M^{(2, 1)}$로의 $0$이 아닌 얽힘 사상이 있습니다. $(3) \trianglerighteq (2, 1)$과 맞습니다. 그러나 분할의 자리를 바꾸면 달라집니다. $M^{(3)}$은 $1$차원 자명한 표현이고 $S^{(2, 1)}$은 $2$차원 기약 표현이므로 $S^{(2, 1)}$에서 $M^{(3)}$으로의 얽힘 사상은 $0$뿐입니다. (2)의 순서를 거꾸로 적으면 거짓이 됩니다.
:::

## 확인 질문

:::check[$n = 4$이면 $M^{(2, 2)}$에 들어 있을 수 있는 $S^\lambda$는 어떤 것인가?]
(3)에 의해 $\lambda \trianglerighteq (2, 2)$여야 합니다. $4$의 분할 가운데 이것을 만족하는 것은 $(4)$, $(3, 1)$, $(2, 2)$의 셋입니다. 이 가운데 $(2, 2)$는 정확히 한 번 들어 있습니다. $(2, 1, 1)$과 $(1^4)$은 들어 있지 않습니다.
:::

:::check[$S_n$의 기약 표현 $V$가 $M^\mu$와 $M^\nu$에 모두 들어 있고 $V \cong S^\mu$이면 $\mu$와 $\nu$는 어떤 사이인가?]
$V \cong S^\mu$가 $M^\nu$에 들어 있으므로 (3)에 의해 $\mu \trianglerighteq \nu$입니다. 곧 $V$의 분할은 $V$가 들어 있는 $M^\nu$들의 분할 $\nu$ 가운데 나머지를 모두 지배하는 것입니다.
:::
