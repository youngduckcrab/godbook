---
title: 부분 복합체의 세분과 뿔 조건
title_en: Subdivision of Subcomplexes and the Cone Condition
aliases: [부분 복합체의 무게중심 세분, 단체 위의 꽉 찬 단체의 세분, 진부분집합의 복합체, subdivision of a subcomplex]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: L 이 단체 복합체 K 의 부분 복합체이면 Sd L 은 Sd K 의 부분 복합체이고, Sd K 의 단체가 Sd L 에 드는 것은 정확히 그 꼭대기 단체가 L 에 들 때이다. 세분은 합집합과 교집합을 지키고, 단체 σ 위의 꽉 찬 단체의 세분은 σ 의 진부분집합들의 복합체의 세분 위에 꼭짓점 c(σ) 를 붙인 뿔이다.
requires: [set, subset, set-operations, power-set, finite-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, cone-is-acyclic, code-of-a-finite-set-of-integers, barycentric-subdivision]
sources:
  - ref: mishra-subdivision
    loc: "2절 Subdivision of complex, Definition 2.4, Example 2.2, p.4; Algorithm 1, pp.7–8; 3절 Barycentric subdivision of complex, Definition 3.2, p.10; Example 3.3, pp.10–11"
    checked: original
    note: "출처는 (p + 1)-단체 σ 마다 무게중심 b_σ 에서 세분한 둘레 L_σ 위로 붙인 뿔 b_σ ∗ L_σ 를 더해 가며 세분을 정의한다. 이 항목의 (4)는 깃발로 정의한 세분에서 같은 뿔 꼴을 증명한 것이다. 출처의 L_σ 는 이미 세분한 복합체를 둘레 Bd(σ)로 제한한 것이고, 이 항목의 L_σ 는 세분하기 전의 진부분집합 전체이다. Example 3.3 의 Step 3 은 삼각형 하나에서 여섯 2-단체를 이 뿔로 적는다. 예시 '변의 세분을 뿔로 보기'는 Step 2 의, 변을 가운데 점으로 두 변으로 나누는 것과 같은 그림이다. Algorithm 1 은 무게중심 자리에 단체 내부의 아무 점 w_σ 를 두고 같은 뿔로 세분을 만든다. Definition 2.4 는 K 의 세분 K′ 의 단체 가운데 부분 복합체 K₀ 의 |K₀| 에 포함되는 것 전체를 K′ 이 유도하는 K₀ 의 세분이라 한다. 무게중심 세분에서 Sd L 이 Sd K 의 부분 복합체라는 (1)이 이것에 해당하고, 이 항목은 |K₀| 에 포함된다는 조건 대신 꼭대기 단체가 L 에 든다는 조건으로 판정한다. Example 2.2 는 변 위의 한 점으로 삼각형을 둘로 나눈 세분이 그 변에 유도하는 세분을 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체와 꼭짓점 집합 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. 꽉 찬 단체와 뿔 $\operatorname{Cone}_w(K)$는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이고, 뿔 조건은 [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 것이다. 멱집합 $\mathscr{P}(\sigma)$는 [[power-set|멱집합]]의 것이고, 번호 $c(\sigma)$는 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 것이며, 무게중심 세분 $\operatorname{Sd} K$와 꼭대기 단체 $\operatorname{top}(s)$는 [[barycentric-subdivision|무게중심 세분]]의 것이다.

**한 단체의 두 복합체.** $\sigma$가 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합일 때
$$
\begin{aligned}
\Delta_\sigma &= \mathscr{P}(\sigma) - \{\emptyset\}, \\
L_\sigma &= \mathscr{P}(\sigma) - \{\emptyset, \sigma\}
\end{aligned}
$$
로 쓴다. $\Delta_\sigma$는 $\sigma$ 위의 꽉 찬 단체이고, $L_\sigma$는 $\sigma$의 공집합이 아닌 진부분집합 전체이다. $|\sigma| \ge 2$이면 $L_\sigma$는 $\sigma$ 위의 단체의 둘레이고, $|\sigma| = 1$이면 $L_\sigma = \emptyset$이다. 어느 경우에나 $L_\sigma$는 $\Delta_\sigma$의 부분 복합체이고, $\sigma$가 단체 복합체 $K$의 단체이면 $\Delta_\sigma$와 $L_\sigma$는 $K$의 부분 복합체이다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이고 $L$, $L'$은 $K$의 부분 복합체이다.

1. (부분 복합체의 세분) $\operatorname{Sd} L$은 $\operatorname{Sd} K$의 부분 복합체이다. $s \in \operatorname{Sd} K$에 대하여 $s \in \operatorname{Sd} L$인 것은 정확히 $\operatorname{top}(s) \in L$일 때이다. $s \in \operatorname{Sd} L$이면 $\operatorname{Sd} L$에서 정한 $s$의 꼭대기 단체와 $\operatorname{Sd} K$에서 정한 것은 같다.
2. (합집합과 교집합) $\operatorname{Sd}(L \cup L') = \operatorname{Sd} L \cup \operatorname{Sd} L'$이고 $\operatorname{Sd}(L \cap L') = \operatorname{Sd} L \cap \operatorname{Sd} L'$이다. $L \subseteq L'$이면 $\operatorname{Sd} L \subseteq \operatorname{Sd} L'$이다.
3. (한 단체 위의 세분) $\sigma \in K$이고 $s \in \operatorname{Sd} K$이면, $s \in \operatorname{Sd} \Delta_\sigma$인 것은 정확히 $\operatorname{top}(s) \subseteq \sigma$일 때이다. 특히 $s \in \operatorname{Sd} \Delta_{\operatorname{top}(s)}$이다. $\rho, \sigma \in K$이고 $\rho \subseteq \sigma$이면 $\operatorname{Sd} \Delta_\rho \subseteq \operatorname{Sd} \Delta_\sigma$이다.
4. (뿔) $\sigma$가 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이면 $c(\sigma) \notin V(\operatorname{Sd} L_\sigma)$이고
   $$
   \operatorname{Sd} \Delta_\sigma = \operatorname{Cone}_{c(\sigma)}(\operatorname{Sd} L_\sigma)
   $$
   이다. 따라서 $\operatorname{Sd} \Delta_\sigma$는 꼭짓점 $c(\sigma)$에서 뿔 조건을 만족한다. 곧 $c(\sigma) \in V(\operatorname{Sd} \Delta_\sigma)$이고, 모든 $s \in \operatorname{Sd} \Delta_\sigma$에서 $s \cup \{c(\sigma)\} \in \operatorname{Sd} \Delta_\sigma$이다.
5. (한 단체를 더하기) $\sigma \in K$이고 $L_\sigma \subseteq L$이면 $L \cup \{\sigma\} = L \cup \Delta_\sigma$는 $K$의 부분 복합체이고
   $$
   \operatorname{Sd}(L \cup \{\sigma\}) = \operatorname{Sd} L \cup \operatorname{Sd} \Delta_\sigma
   $$
   이며, $\sigma \notin L$이면 $\operatorname{Sd} L \cap \operatorname{Sd} \Delta_\sigma = \operatorname{Sd} L_\sigma$이다.
:::

:::english
Simplicial complexes and vertex sets $V(K)$ are as in the entry on simplicial complexes, and subcomplexes are as in the entry on subcomplexes and skeleta. Full simplices and cones $\operatorname{Cone}_w(K)$ are as in the entry on examples of simplicial complexes, and the cone condition is as in the entry on cone operators and acyclicity of cones. The power set $\mathscr{P}(\sigma)$ is as in the entry on power sets, the code $c(\sigma)$ is as in the entry on codes of finite sets of integers, and the barycentric subdivision $\operatorname{Sd} K$ and the top simplex $\operatorname{top}(s)$ are as in the entry on barycentric subdivision.

**Two complexes of one simplex.** For a nonempty finite subset $\sigma$ of $\mathbb{Z}$ write
$$
\begin{aligned}
\Delta_\sigma &= \mathscr{P}(\sigma) - \{\emptyset\}, \\
L_\sigma &= \mathscr{P}(\sigma) - \{\emptyset, \sigma\}.
\end{aligned}
$$
$\Delta_\sigma$ is the full simplex on $\sigma$, and $L_\sigma$ is the set of all nonempty proper subsets of $\sigma$. If $|\sigma| \ge 2$, then $L_\sigma$ is the boundary of a simplex on $\sigma$, and if $|\sigma| = 1$, then $L_\sigma = \emptyset$. In either case $L_\sigma$ is a subcomplex of $\Delta_\sigma$, and if $\sigma$ is a simplex of a simplicial complex $K$, then $\Delta_\sigma$ and $L_\sigma$ are subcomplexes of $K$.

The following hold, where $K$ is a simplicial complex and $L$, $L'$ are subcomplexes of $K$.

1. (Subdivision of a subcomplex) $\operatorname{Sd} L$ is a subcomplex of $\operatorname{Sd} K$. For $s \in \operatorname{Sd} K$ we have $s \in \operatorname{Sd} L$ if and only if $\operatorname{top}(s) \in L$. If $s \in \operatorname{Sd} L$, then the top simplex of $s$ determined in $\operatorname{Sd} L$ is the same as the one determined in $\operatorname{Sd} K$.
2. (Unions and intersections) $\operatorname{Sd}(L \cup L') = \operatorname{Sd} L \cup \operatorname{Sd} L'$ and $\operatorname{Sd}(L \cap L') = \operatorname{Sd} L \cap \operatorname{Sd} L'$. If $L \subseteq L'$, then $\operatorname{Sd} L \subseteq \operatorname{Sd} L'$.
3. (Subdivision over one simplex) If $\sigma \in K$ and $s \in \operatorname{Sd} K$, then $s \in \operatorname{Sd} \Delta_\sigma$ if and only if $\operatorname{top}(s) \subseteq \sigma$. In particular $s \in \operatorname{Sd} \Delta_{\operatorname{top}(s)}$. If $\rho, \sigma \in K$ and $\rho \subseteq \sigma$, then $\operatorname{Sd} \Delta_\rho \subseteq \operatorname{Sd} \Delta_\sigma$.
4. (Cone) If $\sigma$ is a nonempty finite subset of $\mathbb{Z}$, then $c(\sigma) \notin V(\operatorname{Sd} L_\sigma)$ and
   $$
   \operatorname{Sd} \Delta_\sigma = \operatorname{Cone}_{c(\sigma)}(\operatorname{Sd} L_\sigma).
   $$
   Hence $\operatorname{Sd} \Delta_\sigma$ satisfies the cone condition at the vertex $c(\sigma)$. That is, $c(\sigma) \in V(\operatorname{Sd} \Delta_\sigma)$, and $s \cup \{c(\sigma)\} \in \operatorname{Sd} \Delta_\sigma$ for every $s \in \operatorname{Sd} \Delta_\sigma$.
5. (Adding one simplex) If $\sigma \in K$ and $L_\sigma \subseteq L$, then $L \cup \{\sigma\} = L \cup \Delta_\sigma$ is a subcomplex of $K$ and
   $$
   \operatorname{Sd}(L \cup \{\sigma\}) = \operatorname{Sd} L \cup \operatorname{Sd} \Delta_\sigma;
   $$
   if moreover $\sigma \notin L$, then $\operatorname{Sd} L \cap \operatorname{Sd} \Delta_\sigma = \operatorname{Sd} L_\sigma$.
:::

## 직관

세분은 조각마다 따로 합니다. 큰 복합체를 세분한 뒤 그 일부만 보아도, 처음부터 그 일부만 세분한 것과 같은 것을 얻습니다. 까닭은 $\operatorname{Sd} K$의 단체 $s$가 $K$의 어느 단체 안에 놓이는지를 꼭대기 단체 $\operatorname{top}(s)$ 하나가 말해 주기 때문입니다. $\operatorname{top}(s)$가 $L$에 들면 $s$를 만드는 깃발의 다른 항들은 그 부분집합이므로 저절로 $L$에 듭니다((1)).

(4)는 단체 하나를 세분하는 두 단계를 말합니다. 먼저 둘레를 세분하고, 그다음 가운데 점 $c(\sigma)$를 찍어 둘레의 모든 조각과 잇습니다. 가운데 점과 이으면 뿔이 됩니다. $\sigma$가 꼭짓점 하나이면 둘레가 비어 있고, 빈 복합체 위의 뿔은 점 하나입니다.

이 두 가지를 함께 쓰면 복합체의 세분을 단체 하나씩 더해 가며 만들 수 있습니다. 둘레가 이미 있는 단체 $\sigma$를 $L$에 더하면 세분에는 $\operatorname{Sd} L_\sigma$ 위의 뿔 하나가 더해집니다((5)).

## 증명

:::idea
(1)의 판정 "$s \in \operatorname{Sd} L$인 것은 정확히 $\operatorname{top}(s) \in L$일 때"가 중심이다. (2)와 (3)은 이 판정으로 원소마다 확인하고, (4)는 $\sigma$의 부분집합들의 깃발에 $\sigma$가 항으로 들어 있는지로 나누어 본다.
:::

:::hint
(4)에서 $\operatorname{Sd} \Delta_\sigma$의 단체를 [[barycentric-subdivision|무게중심 세분]]의 (2)의 (i)처럼 $S \subseteq \Delta_\sigma$로 쓰고, $S$에서 $\sigma$를 빼 보십시오.
:::

:::proof
"세분 (2)"처럼 쓴 것은 [[barycentric-subdivision|무게중심 세분]]의 번호이다. $K$의 부분집합 $S$에 대하여 $c(S) = \{c(\sigma) : \sigma \in S\}$로 쓴다.

**$\Delta_\sigma$와 $L_\sigma$.** $\Delta_\sigma$가 단체 복합체이고 $\sigma \in K$이면 $K$의 부분 복합체라는 것은 [[simplicial-complex-examples|단체 복합체의 예]]의 (1)이다. $L_\sigma$는 $\Delta_\sigma$의 부분집합이고, $\sigma$의 진부분집합의 부분집합은 $\sigma$의 진부분집합이므로 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (i)에 의해 $\Delta_\sigma$의 부분 복합체이다. $\sigma \in K$이면 같은 항목의 (1)의 (iii)에 의해 $K$의 부분 복합체이다. $|\sigma| = 1$이면 $\sigma$의 부분집합은 $\emptyset$과 $\sigma$뿐이므로 $L_\sigma = \emptyset$이다.

**(1)의 증명.** $L$의 깃발은 항이 모두 $K$에 들므로 $K$의 깃발이고, 따라서 정의에 의해 $\operatorname{Sd} L \subseteq \operatorname{Sd} K$이다. $\operatorname{Sd} L$은 세분 (1)에 의해 단체 복합체이므로 $\operatorname{Sd} K$의 부분 복합체이다. 꼭대기 단체는 번호가 $\max s$인 단체로 정하고 $L \subseteq K$이므로, $s \in \operatorname{Sd} L$이면 $\operatorname{Sd} L$에서 정한 것은 $K$에서도 번호가 $\max s$인 단체이고, 그런 단체는 하나뿐이므로 두 꼭대기 단체는 같다. 특히 $s \in \operatorname{Sd} L$이면 $\operatorname{top}(s) \in L$이다. 거꾸로 $s \in \operatorname{Sd} K$이고 $\operatorname{top}(s) \in L$이라 하자. $s$를 주는 $K$의 깃발을 $(\sigma_0, \dots, \sigma_p)$라 하면 세분 (3)의 (ii)에 의해 모든 $i$에서 $\sigma_i \subseteq \operatorname{top}(s)$이고 $\sigma_i \ne \emptyset$이다. $L$은 단체 복합체이므로 $\sigma_i \in L$이고, 이 열은 $L$의 깃발이다. 따라서 $s \in \operatorname{Sd} L$이다.

**(2)의 증명.** $L \cup L'$과 $L \cap L'$은 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (2)에 의해 $K$의 부분 복합체이다. (1)에 의해 네 복합체의 세분은 모두 $\operatorname{Sd} K$의 부분집합이고, $s \in \operatorname{Sd} K$에 대하여 $s \in \operatorname{Sd}(L \cup L')$인 것은 정확히 $\operatorname{top}(s) \in L \cup L'$일 때, 곧 $\operatorname{top}(s) \in L$이거나 $\operatorname{top}(s) \in L'$일 때이고, 이것은 $s \in \operatorname{Sd} L \cup \operatorname{Sd} L'$과 같다. 교집합에서는 "이거나"를 "이고"로 바꾸면 된다. $L \subseteq L'$이면 $\operatorname{top}(s) \in L$에서 $\operatorname{top}(s) \in L'$이 나오므로 $\operatorname{Sd} L \subseteq \operatorname{Sd} L'$이다.

**(3)의 증명.** (1)을 $L = \Delta_\sigma$에 쓴다. $\operatorname{top}(s)$는 공집합이 아니므로 $\operatorname{top}(s) \in \Delta_\sigma$인 것은 정확히 $\operatorname{top}(s) \subseteq \sigma$일 때이다. $\sigma = \operatorname{top}(s) \in K$로 두면 둘째 문장이다. $\rho \subseteq \sigma$이면 $\Delta_\rho \subseteq \Delta_\sigma$이므로 (2)의 마지막 문장에 의해 셋째 문장이 나온다.

**(4)의 증명.** (1)을 $K = \Delta_\sigma$에 쓰면 $\operatorname{Sd} L_\sigma$는 $\operatorname{Sd} \Delta_\sigma$의 부분 복합체이다. 세분 (1)에 의해 $V(\operatorname{Sd} L_\sigma) = c(L_\sigma)$이고, $\sigma \notin L_\sigma$이므로 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 (4)에 의해 $c(\sigma) \notin c(L_\sigma)$이다. 따라서 오른쪽의 뿔이 정해진다.

$s \in \operatorname{Sd} \Delta_\sigma$라 하자. 세분 (2)의 (i)에 의해 $s = c(S)$이고 어느 두 원소도 포함으로 견줄 수 있는, 공집합이 아닌 $S \subseteq \Delta_\sigma$가 있다. $\sigma \notin S$이면 $S \subseteq L_\sigma$이므로 같은 (i)에 의해 $s \in \operatorname{Sd} L_\sigma$이다. $\sigma \in S$이고 $S = \{\sigma\}$이면 $s = \{c(\sigma)\}$이다. $\sigma \in S$이고 $S' = S - \{\sigma\} \ne \emptyset$이면 $S' \subseteq L_\sigma$이고 어느 두 원소도 견줄 수 있으므로 $c(S') \in \operatorname{Sd} L_\sigma$이고 $s = c(S') \cup \{c(\sigma)\}$이다. 뿔의 정의에 의해 세 경우 모두 $s \in \operatorname{Cone}_{c(\sigma)}(\operatorname{Sd} L_\sigma)$이다.

거꾸로 뿔의 원소는 $\operatorname{Sd} L_\sigma$의 단체이거나, $\{c(\sigma)\}$이거나, $c(S') \in \operatorname{Sd} L_\sigma$에 대한 $c(S') \cup \{c(\sigma)\}$이다. 첫째는 $\operatorname{Sd} \Delta_\sigma$에 들고, 둘째는 세분 (1)에 의해 $\operatorname{Sd} \Delta_\sigma$에 든다. 셋째에서 $S' \cup \{\sigma\}$의 두 원소는 둘 다 $S'$에 들면 견줄 수 있고, 하나가 $\sigma$이면 다른 하나가 $\sigma$의 부분집합이므로 견줄 수 있다. 따라서 세분 (2)의 (i)에 의해 $c(S' \cup \{\sigma\}) \in \operatorname{Sd} \Delta_\sigma$이다. 이로써 등식이 성립한다.

뿔 조건은 [[simplicial-complex-examples|단체 복합체의 예]]의 (4)의 (i)과 (iv)에서 나온다.

**(5)의 증명.** $\Delta_\sigma = L_\sigma \cup \{\sigma\}$이고 $L_\sigma \subseteq L$이므로 $L \cup \{\sigma\} = L \cup \Delta_\sigma$이고, 이것은 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (2)에 의해 $K$의 부분 복합체이다. 첫 등식은 (2)이다. $\sigma \notin L$이면 $L \cap \Delta_\sigma = L_\sigma$이므로 (2)에 의해 $\operatorname{Sd} L \cap \operatorname{Sd} \Delta_\sigma = \operatorname{Sd} L_\sigma$이다.
:::

## 예시와 반례

:::example[변의 세분을 뿔로 보기]
$\sigma = \{0, 1\}$이면 $L_\sigma = \{\{0\}, \{1\}\}$이고 $\operatorname{Sd} L_\sigma = \{\{1\}, \{4\}\}$입니다($c(\{0\}) = 1$, $c(\{1\}) = 4$). $c(\sigma) = 5$이므로 (4)에 의해
$$
\begin{aligned}
\operatorname{Sd} \Delta_\sigma &= \operatorname{Cone}_5(\{\{1\}, \{4\}\}) \\
&= \{\{1\}, \{4\}, \{5\}, \\
&\qquad \{1, 5\}, \{4, 5\}\}
\end{aligned}
$$
입니다.
:::

:::example[꼭짓점 하나인 단체]
$\sigma = \{v\}$이면 $L_\sigma = \emptyset$이고 $\operatorname{Sd} L_\sigma = \emptyset$이므로, (4)의 오른쪽은 $\operatorname{Cone}_{c(\sigma)}(\emptyset) = \{\{c(\sigma)\}\}$입니다. 왼쪽은 깃발이 $(\sigma)$ 하나뿐인 $\Delta_\sigma = \{\sigma\}$의 세분이어서 같은 $\{\{c(\sigma)\}\}$입니다.
:::

:::counterexample[꼭대기 단체 대신 작은 항으로 판정하기]
$K = \Delta_{\{0, 1\}}$이고 $L = \{\{0\}, \{1\}\}$이라 합시다. $s = \{c(\{0\}), c(\{0, 1\})\} = \{1, 5\}$를 주는 깃발의 첫 항 $\{0\}$은 $L$에 들지만 $\operatorname{top}(s) = \{0, 1\} \notin L$이므로 $s \notin \operatorname{Sd} L$입니다. (1)의 판정은 깃발의 항 가운데 가장 큰 것으로 해야 합니다.
:::

:::counterexample[둘레가 빠진 단체를 더할 때]
$K = \Delta_{\{0, 1\}}$, $L = \{\{0\}\}$, $\sigma = \{0, 1\}$이면 $L_\sigma = \{\{0\}, \{1\}\}$은 $L$의 부분집합이 아닙니다. 이때 $L \cup \{\sigma\} = \{\{0\}, \{0, 1\}\}$에는 $\{1\}$이 없어서 단체 복합체가 아닙니다. (5)의 가정 $L_\sigma \subseteq L$이 필요한 까닭입니다.
:::

## 확인 질문

:::check[삼각형의 둘레와 뿔]
$\sigma = \{0, 1, 2\}$일 때 $\operatorname{Sd} L_\sigma$의 $1$-단체는 $6$개입니다. (4)를 써서 $\operatorname{Sd} \Delta_\sigma$의 $2$-단체의 개수를 구하십시오.

---

$L_\sigma$의 단체는 원소가 $2$개 이하이므로 [[barycentric-subdivision|무게중심 세분]]의 (4)에 의해 $\operatorname{Sd} L_\sigma$에는 $2$-단체가 없습니다. 그래서 뿔의 $2$-단체는 $\operatorname{Sd} L_\sigma$의 $1$-단체에 $c(\sigma) = 21$을 더한 것이고, [[simplicial-complex-examples|단체 복합체의 예]]의 (4)의 (iii)에 의해 $6$개입니다.
:::

:::check[두 단체가 만나는 곳]
$\sigma, \tau \in K$이고 $\sigma \cap \tau \ne \emptyset$일 때 $\operatorname{Sd} \Delta_\sigma \cap \operatorname{Sd} \Delta_\tau$는 무엇입니까? $\sigma \cap \tau = \emptyset$이면 어떻습니까?

---

(2)에 의해 $\operatorname{Sd}(\Delta_\sigma \cap \Delta_\tau)$입니다. $\sigma$와 $\tau$의 공통 부분집합은 $\sigma \cap \tau$의 부분집합이므로, $\sigma \cap \tau \ne \emptyset$이면 $\Delta_\sigma \cap \Delta_\tau = \Delta_{\sigma \cap \tau}$이고 답은 $\operatorname{Sd} \Delta_{\sigma \cap \tau}$입니다. $\sigma \cap \tau = \emptyset$이면 $\Delta_\sigma \cap \Delta_\tau = \emptyset$이므로 답은 $\operatorname{Sd} \emptyset = \emptyset$입니다.
:::
