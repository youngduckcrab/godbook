---
title: 슈페히트 표현과 불변 부분공간의 두 갈래
title_en: "Specht representations and the dichotomy for invariant subspaces"
aliases: [슈페히트 표현의 부분표현 정리, 불변 부분공간의 두 갈래, dichotomy for invariant subspaces of a permutation representation]
kind: theorem
field: group-theory
msc: ["20C30", "20C15"]
level: undergrad
summary: 단어 위의 순열 표현에 한 점의 함수들이 정규직교가 되는 내적을 준다. 이 내적은 대칭군의 작용에서 변하지 않고, 불변 부분공간은 슈페히트 표현을 포함하거나 슈페히트 표현과 직교하거나 둘 가운데 정확히 하나이다.
requires: [finite-set, integer-partition, standard-young-tableau, symmetric-group, young-permutation-representation, column-sign-operator, basic-lemma-for-tableaux, specht-representation, function-space-on-a-finite-set, permutation-representation, subrepresentation, span-and-independence-over-a-field, sum-over-a-finite-set-in-an-abelian-group, complex-field, complex-conjugate, complex-inner-product-space, complex-orthogonal-complement, invariant-inner-product, internal-direct-sum-of-submodules]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.4.1. Definition and examples, Definition 5.4.1 (pp.286–287), Example 5.4.2 (pp.287–288); 5.13. Irreducibility, non-isomorphism and completeness, Theorem 5.13.1 (p.440); 5.13.1. Irreducibility, Lemma 5.13.2 (p.441), Corollary 5.13.3 (p.443)"
    checked: original
    note: "슈페히트 표현의 정의와 기약성의 진술을 확인한 곳이다. 출처는 기약성을 군환의 영 대칭자로 증명한다(Lemma 5.13.2, Corollary 5.13.3). 이 항목은 같은 목표에 내적과 열 부호 합으로 간다. '$\\lambda = (2, 1)$에서의 불변 부분공간'의 슈페히트 표현이 합이 0 인 부분이라는 것은 Example 5.4.2 에 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수, $\lambda$는 $n$의 [[integer-partition|분할]], $\alpha$는 $n$의 합성열이다. 단어의 집합 $X_\alpha$, 작용 $\sigma \cdot f$, 표현 $M^\alpha$와 그 기저 $e_f$는 [[young-permutation-representation|영 부분군과 순열 표현]], $\lambda$-타블로는 [[standard-young-tableau|표준 영 타블로와 그 개수]], 단어 $\operatorname{row}_t$와 열 부호 합 $\varkappa_t$는 [[column-sign-operator|행 안정자와 열 안정자, 열 부호 합]], 폴리타블로이드 $\mathbf{e}_t$와 슈페히트 표현 $S^\lambda \subseteq M^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이다. $S_n$-불변 부분공간은 [[subrepresentation|부분표현]], 복소 내적은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], $S_n$-불변인 내적은 [[invariant-inner-product|불변 내적]], 직교 여공간 $E^\perp$는 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]], 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이고, 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]]이다.

$M^\alpha$의 원소 $v$, $w$는 함수 $X_\alpha \to \mathbb{C}$이다.
$$
\langle v, w \rangle = \sum_{f \in X_\alpha} v(f)\,\overline{w(f)}
$$
로 정한다.

1. (불변 내적) 이것은 $M^\alpha$ 위의 $S_n$-불변 복소 내적이다. $f, g \in X_\alpha$이면 $\langle e_f, e_g \rangle$는 $f = g$일 때 $1$이고 $f \ne g$일 때 $0$이다. 모든 $v \in M^\alpha$에서 $\langle v, e_f \rangle = v(f)$이다.
2. (열 부호 합과 내적) $t$가 $\lambda$-타블로이면 모든 $v \in M^\lambda$에서
   $$
   \varkappa_t v = \langle v, \mathbf{e}_t \rangle\, \mathbf{e}_t
   $$
   이다. $\varkappa_t$는 $M^\lambda$ 위의 것이다.
3. (직교 여공간)
   $$
   \begin{aligned}
   &(S^\lambda)^\perp \\
   &\quad = \{v \in M^\lambda : \text{모든 } \lambda\text{-타블로 } t \\
   &\qquad \text{에서 } \varkappa_t v = 0\}
   \end{aligned}
   $$
   이다. $(S^\lambda)^\perp$는 $S_n$-불변 부분공간이고 $M^\lambda$는 $S^\lambda$, $(S^\lambda)^\perp$의 내부 직합이다.
4. (두 갈래) $U$가 $M^\lambda$의 $S_n$-불변 부분공간이면 $S^\lambda \subseteq U$와 $U \subseteq (S^\lambda)^\perp$ 가운데 정확히 하나가 성립한다.
:::

:::english
Let $n$ be a natural number, $\lambda$ a partition of $n$ and $\alpha$ a weak composition of $n$. The set of words $X_\alpha$, the action $\sigma \cdot f$ and the representation $M^\alpha$ with its basis $e_f$ are as in the entry on Young subgroups; $\lambda$-tableaux are as in the entry on standard Young tableaux; the word $\operatorname{row}_t$ and the signed column sum $\varkappa_t$ are as in the entry on row and column stabilizers; the polytabloid $\mathbf{e}_t$ and the Specht representation $S^\lambda \subseteq M^\lambda$ are as in the entry on Specht representations. $S_n$-invariant subspaces, complex inner products, $S_n$-invariant inner products, orthogonal complements $E^\perp$, internal direct sums and conjugates $\overline{z}$ are as in their entries.

Elements $v$, $w$ of $M^\alpha$ are functions $X_\alpha \to \mathbb{C}$. We put
$$
\langle v, w \rangle = \sum_{f \in X_\alpha} v(f)\,\overline{w(f)}.
$$

1. (Invariant inner product) This is an $S_n$-invariant complex inner product on $M^\alpha$. For $f, g \in X_\alpha$, $\langle e_f, e_g \rangle$ is $1$ if $f = g$ and $0$ if $f \ne g$. We have $\langle v, e_f \rangle = v(f)$ for every $v \in M^\alpha$.
2. (Signed column sum and inner product) If $t$ is a $\lambda$-tableau, then
   $$
   \varkappa_t v = \langle v, \mathbf{e}_t \rangle\, \mathbf{e}_t
   $$
   for every $v \in M^\lambda$. Here $\varkappa_t$ is the one on $M^\lambda$.
3. (Orthogonal complement)
   $$
   \begin{aligned}
   &(S^\lambda)^\perp \\
   &\quad = \{v \in M^\lambda : \varkappa_t v = 0 \\
   &\qquad \text{for every } \lambda\text{-tableau } t\}.
   \end{aligned}
   $$
   $(S^\lambda)^\perp$ is an $S_n$-invariant subspace, and $M^\lambda$ is the internal direct sum of $S^\lambda$ and $(S^\lambda)^\perp$.
4. (Dichotomy) If $U$ is an $S_n$-invariant subspace of $M^\lambda$, then exactly one of $S^\lambda \subseteq U$ and $U \subseteq (S^\lambda)^\perp$ holds.
:::

## 직관

$\varkappa_t$는 $M^\lambda$ 전체를 $\mathbf{e}_t$의 상수배로 줄입니다. (2)는 그 상수가 무엇인지 말해 줍니다. $v$와 $\mathbf{e}_t$의 내적입니다. 그러니 $\varkappa_t$는 "$v$에 $\mathbf{e}_t$ 방향의 성분이 있는가"를 묻는 시험입니다.

불변 부분공간 $U$에 이 시험을 해 봅니다. $U$의 어떤 원소가 어떤 $t$에서 $0$이 아닌 값을 내면, 그 결과인 $\mathbf{e}_t$의 상수배가 다시 $U$에 들어 있습니다. $U$는 $\varkappa_t$를 적용해도 벗어나지 않기 때문입니다. 폴리타블로이드 하나가 들어 있으면 치환으로 옮긴 나머지도 모두 들어 있으므로 $U$는 $S^\lambda$를 통째로 포함합니다. 반대로 모든 원소가 모든 $t$에서 $0$을 내면 $U$는 모든 폴리타블로이드와 직교합니다. 중간은 없습니다.

## 증명

:::idea
$\varkappa_t$는 내적에 관하여 자기 자신의 수반사상이고 상은 $\mathbf{e}_t$ 하나로 생성된다. 그래서 $\varkappa_t v$의 계수를 내적으로 읽을 수 있다. $U$ 안에서 $\varkappa_t$가 $0$이 아닌 값을 내는지에 따라 두 경우로 나눈다.
:::

:::hint
$\varkappa_t v = c\,\mathbf{e}_t$라 하고 양쪽을 $e_{\operatorname{row}_t}$와 내적해 본다. $\mathbf{e}_t$에서 $e_{\operatorname{row}_t}$의 계수는 무엇인가?
:::

:::hint
$U$가 불변이고 $u \in U$이면 $\varkappa_t u$는 어디에 있는가? 그것이 $\mathbf{e}_t$의 $0$이 아닌 상수배이면 $U$는 무엇을 포함하는가?
:::

:::proof
**(1)의 증명.** [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]은 합과 상수배와 켤레를 보존하므로 첫째 자리에 대하여 선형이고 켤레대칭이다. $\langle v, v \rangle = \sum_f v(f)\overline{v(f)}$는 $0$ 이상인 실수들의 합이고, 이것이 $0$이면 모든 $f$에서 $v(f) = 0$이므로 $v = 0$이다. 따라서 복소 내적이다. $e_f$는 $f$에서 $1$, 다른 단어에서 $0$인 함수이므로 $\langle v, e_f \rangle = v(f)$이고, $v = e_g$로 두면 $\langle e_f, e_g \rangle$에 관한 말을 얻는다. $\rho$를 $M^\alpha$의 준동형이라 하자. $\sigma \in S_n$이면 [[permutation-representation|순열 표현과 정칙 표현]]의 (1)에 의해 $(\rho(\sigma)v)(f) = v(\sigma^{-1} \cdot f)$이고, $f$에 $\sigma^{-1} \cdot f$를 대응시키는 것은 $X_\alpha$에서 자신으로의 전단사이므로
$$
\begin{aligned}
&\langle \rho(\sigma)v, \rho(\sigma)w \rangle \\
&\quad = \sum_{f \in X_\alpha} v(\sigma^{-1} \cdot f)\,\overline{w(\sigma^{-1} \cdot f)} \\
&\quad = \langle v, w \rangle
\end{aligned}
$$
이다. 곧 $S_n$-불변이다.

**(2)의 증명.** 폴리타블로이드와 슈페히트 표현의 (4)에 의해 $\varkappa_t v = c\,\mathbf{e}_t$인 $c \in \mathbb{C}$가 있다. 같은 항목의 (1)에 의해 $\mathbf{e}_t$에서 $e_{\operatorname{row}_t}$의 계수는 $1$이므로, 이 항목의 (1)에 의해 $\langle \varkappa_t v, e_{\operatorname{row}_t} \rangle = c$이다. 내적이 $S_n$-불변이므로 행 안정자와 열 안정자, 열 부호 합의 (6)을 쓸 수 있고
$$
\begin{aligned}
c &= \langle \varkappa_t v, e_{\operatorname{row}_t} \rangle \\
&= \langle v, \varkappa_t e_{\operatorname{row}_t} \rangle \\
&= \langle v, \mathbf{e}_t \rangle
\end{aligned}
$$
이다.

**(3)의 증명.** $S^\lambda$는 폴리타블로이드들이 생성하므로, 복소 내적공간의 직교 여공간의 (1)에 의해 $v \in (S^\lambda)^\perp$인 것은 모든 $t$에서 $\langle v, \mathbf{e}_t \rangle = 0$인 것과 같다. $\mathbf{e}_t \ne 0$이므로 (2)에 의해 이것은 모든 $t$에서 $\varkappa_t v = 0$인 것과 같다. $S^\lambda$는 $S_n$-불변이고 내적도 $S_n$-불변이므로, 나머지는 불변 내적의 (4)이다.

**(4)의 증명.** 두 경우로 나눈다.

*첫째 경우: $\varkappa_t u \ne 0$인 $u \in U$와 $\lambda$-타블로 $t$가 있다.* $U$가 $S_n$-불변이므로 행 안정자와 열 안정자, 열 부호 합의 (4)에 의해 $\varkappa_t u \in U$이다. (2)에 의해 $\varkappa_t u = c\,\mathbf{e}_t$이고 $c \ne 0$이다. 따라서 $\mathbf{e}_t = c^{-1}\varkappa_t u \in U$이고, 폴리타블로이드와 슈페히트 표현의 (2)에 의해 $S^\lambda \subseteq U$이다.

*둘째 경우: 모든 $u \in U$와 모든 $\lambda$-타블로 $t$에서 $\varkappa_t u = 0$이다.* 이때는 (3)에 의해 $U \subseteq (S^\lambda)^\perp$이다.

두 포함이 함께 성립하면 $S^\lambda \subseteq (S^\lambda)^\perp$이므로 $S^\lambda = S^\lambda \cap (S^\lambda)^\perp = \{0\}$인데, 폴리타블로이드와 슈페히트 표현의 (2)에 의해 $S^\lambda \ne \{0\}$이다. 따라서 정확히 하나가 성립한다.
:::

## 예시와 반례

:::example[$\lambda = (2, 1)$에서의 불변 부분공간]
$M^{(2, 1)}$의 기저는 $e_{112}$, $e_{121}$, $e_{211}$입니다. $t$의 첫째 행이 $1, 2$이고 둘째 행이 $3$이면 $\mathbf{e}_t = e_{112} - e_{211}$이므로 (2)는
$$
\varkappa_t v = \bigl(v(112) - v(211)\bigr)\,\mathbf{e}_t
$$
라는 말입니다. 나머지 타블로는 두 단어의 다른 쌍에서 값을 견줍니다. 모든 시험에서 $0$을 내는 $v$는 세 값이 모두 같은 함수, 곧 상수 함수이므로 $(S^{(2, 1)})^\perp$는 상수 함수 전체입니다. 따라서 $S^{(2, 1)}$은 값의 합이 $0$인 함수 전체이고 차원은 $2$입니다. $\{0\}$과 상수 함수 전체는 $(S^{(2, 1)})^\perp$에 포함되는 쪽이고, $S^{(2, 1)}$과 $M^{(2, 1)}$은 $S^{(2, 1)}$을 포함하는 쪽입니다.
:::

:::example[$\lambda = (n)$과 $n = 1$]
$\lambda = (n)$이면 $S^{(n)} = M^{(n)}$이고 $1$차원이므로 $(S^{(n)})^\perp = \{0\}$입니다. (4)는 불변 부분공간이 $M^{(n)}$이거나 $\{0\}$이라는 말이 됩니다. $n = 1$이면 이 경우뿐입니다.
:::

:::counterexample[불변이 아닌 부분공간 $U = \operatorname{span}_{\mathbb{C}}(e_{112})$]
$M^{(2, 1)}$에서 $U$는 $1$차원이므로 $2$차원인 $S^{(2, 1)}$을 포함하지 않습니다. 또 $e_{112}$는 상수 함수가 아니므로 $U$는 $(S^{(2, 1)})^\perp$에 포함되지도 않습니다. (4)의 둘 가운데 어느 것도 성립하지 않습니다. $U$는 $(1\ 3)$으로 옮기면 $e_{211}$이 나와 불변이 아니고, 위의 $t$에서 $\varkappa_t e_{112} = \mathbf{e}_t$도 $U$를 벗어납니다. 증명의 첫째 경우에서 $\varkappa_t u \in U$라는 단계가 깨집니다.
:::

## 확인 질문

:::check[$U$가 불변이고 $U \subseteq S^\lambda$이면 $U$는 무엇일 수 있는가?]
(4)의 첫째 갈래이면 $S^\lambda \subseteq U$이므로 $U = S^\lambda$입니다. 둘째 갈래이면 $U \subseteq S^\lambda \cap (S^\lambda)^\perp = \{0\}$이므로 $U = \{0\}$입니다. 다른 가능성은 없습니다.
:::

:::check[(2)에서 $v = \mathbf{e}_t$로 두면 무엇이 나오는가?]
$\varkappa_t \mathbf{e}_t = \langle \mathbf{e}_t, \mathbf{e}_t \rangle\, \mathbf{e}_t$입니다. $\mathbf{e}_t$의 $0$이 아닌 계수는 $\pm 1$이고 $|C_t|$개이므로 $\langle \mathbf{e}_t, \mathbf{e}_t \rangle = |C_t|$입니다. 폴리타블로이드와 슈페히트 표현의 (4)의 $\varkappa_t \mathbf{e}_t = |C_t|\,\mathbf{e}_t$와 맞습니다.
:::
