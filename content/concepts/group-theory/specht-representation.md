---
title: 폴리타블로이드와 슈페히트 표현
title_en: Polytabloids and Specht representations
aliases: [슈페히트 표현, 슈페히트 가군, 폴리타블로이드, 타블로이드, Specht module, polytabloid, tabloid, S^λ]
kind: definition
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 타블로의 행 번호를 적은 단어의 벡터에 열 부호 합을 적용한 것을 폴리타블로이드라 하고, 모양이 λ 인 타블로의 폴리타블로이드 전체가 생성하는 부분공간을 슈페히트 표현 S^λ 라 한다. 이것이 0 이 아닌 부분표현이고 폴리타블로이드 하나로 생성된다는 것과, 행 번호의 단어가 타블로이드와 같은 자료라는 것을 증명한다.
requires: [finite-set, injective-surjective-bijective, function-composition, integer-partition, young-diagram, standard-young-tableau, symmetric-group, order-of-symmetric-group, sign-of-a-permutation, cycle-permutation, group-action, equivalence-relation, equivalence-class, young-permutation-representation, column-sign-operator, basic-lemma-for-tableaux, function-space-on-a-finite-set, permutation-representation, representation-of-a-group, subrepresentation, character-of-a-representation, span-and-independence-over-a-field, sum-over-a-finite-set-in-an-abelian-group, complex-field]
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.4.1. Definition and examples, Definition 5.4.1 (pp.286–287), Example 5.4.2 (pp.287–288), Example 5.4.3 (p.288), Example 5.4.4 (pp.289–290); 5.4.2. Properties, Lemma 5.4.6 (pp.291–293); 5.4.3. More examples, Example 5.4.7 (pp.293–294); 5.3.3. Tabloids, Definition 5.3.6 (p.275); 5.3.4. The symmetric group acts on tableaux and tabloids, Definition 5.3.10 (pp.277–278), Proposition 5.3.13 (pp.281–283), Proposition 5.3.14 (p.284); 5.5.1. Row symmetrizers and column antisymmetrizers, Proposition 5.5.12 (p.303)"
    checked: original
    note: "출처는 폴리타블로이드를 열 안정자의 원소에 부호를 붙여 타블로이드에 작용시킨 합으로 정의하고, 이 항목의 정의와 같은 식은 Proposition 5.5.12 이다. (2)와 (3)은 Lemma 5.4.6 (a)–(c), (5)는 Definition 5.3.6 의 타블로이드와 Proposition 5.3.14 (a)에 해당한다. '$\\lambda = (2, 2)$에서 폴리타블로이드 사이의 관계'의 폴리타블로이드는 Example 5.4.7 의 것이고, 출처는 이들이 일차종속이며 차원이 2 라고 적는다. '행 번호가 같은 두 타블로의 폴리타블로이드'와 같은 현상은 Example 5.4.2 의 e_{12\\\\3} 과 e_{21\\\\3} 의 계산에 있다. 예시 '$\\lambda = (n)$과 $\\lambda = (1^n)$'은 Example 5.4.3, Example 5.4.4 와 같은 대상이다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "2.1. Skew tableaux and skew Specht modules (pp.3–4), 2.2. Garnir relations and the Standard Basis Theorem, 식 (2.1), (2.2) (p.4)"
    checked: original
    note: "출처는 대칭군을 오른쪽에서 작용시키고, 기운 영 그림에 대해 타블로이드의 동치류로 폴리타블로이드를 정의한 뒤 μ = ∅ 인 경우를 S^λ 라 한다. (2)의 등식과 폴리타블로이드 하나가 전체를 생성한다는 말이 식 (2.1)과 그다음 문장이고, (3)은 식 (2.2)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\lambda$는 $n$의 [[integer-partition|분할]]이다. $\lambda$-타블로와 $\sigma \in S_n$이 옮긴 타블로 $\sigma \cdot t = \sigma \circ t$는 [[standard-young-tableau|표준 영 타블로와 그 개수]]의 것이다. 단어의 집합 $X_\lambda$, 작용 $\sigma \cdot f = f \circ \sigma^{-1}$, 표현 $M^\lambda$와 그 기저 $e_f$는 [[young-permutation-representation|영 부분군과 순열 표현]]의 것이고, $\operatorname{row}_t$, 행 안정자 $R_t$, 열 안정자 $C_t$, 열 부호 합 $\varkappa_t$는 [[column-sign-operator|행 안정자와 열 안정자, 열 부호 합]]의 것이다. $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]], 불변 부분공간과 부분표현, 한 벡터가 생성하는 부분표현은 [[subrepresentation|부분표현]], 지표는 [[character-of-a-representation|표현의 지표]], $\operatorname{span}_{\mathbb{C}}$은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다. 이 항목에서 $\rho = \rho_{X_\lambda}$는 $M^\lambda$의 준동형이다. 곧 $\rho(\sigma)e_f = e_{\sigma \cdot f}$이다.

**폴리타블로이드.** $\lambda$-타블로 $t$에 대하여, $M^\lambda$ 위의 $\varkappa_t$로
$$
\mathbf{e}_t = \varkappa_t e_{\operatorname{row}_t} \in M^\lambda
$$
로 쓰고 $t$의 **폴리타블로이드**(polytabloid)라 한다. 굵은 $\mathbf{e}_t$는 폴리타블로이드이고 보통 글꼴의 $e_f$는 $M^\lambda$의 기저의 원소이다.

**슈페히트 표현.** $\lambda$-타블로는 $n!$개이다. $t_1, \dots, t_{n!}$이 $\lambda$-타블로를 겹치지 않게 모두 늘어놓은 열일 때
$$
S^\lambda = \operatorname{span}_{\mathbb{C}}(\mathbf{e}_{t_1}, \dots, \mathbf{e}_{t_{n!}})
$$
로 정한다. 이것은 모든 폴리타블로이드 $\mathbf{e}_t$를 포함하는 $M^\lambda$의 부분공간 가운데 가장 작은 것이므로 늘어놓는 차례에 따라 달라지지 않는다. 아래 (2)에 의해 $S^\lambda$는 $M^\lambda$의 $S_n$-불변 부분공간이다. $S^\lambda$ 위의 부분표현을 $\lambda$의 **슈페히트 표현**(Specht module)이라 하고 역시 $S^\lambda$로 쓰며, 그 지표를 $\chi^\lambda$로 쓴다.

다음이 성립한다. $t$는 $\lambda$-타블로이고 $\sigma \in S_n$이다.

1. (전개)
   $$
   \mathbf{e}_t = \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\,e_{\operatorname{row}_{\pi \circ t}}
   $$
   이고, $\operatorname{row}_{\pi \circ t} = \pi \cdot \operatorname{row}_t$이다. $\pi$가 $C_t$의 서로 다른 원소이면 이 단어들도 서로 다르다. 따라서 $\mathbf{e}_t$에서 $e_f$의 계수는 $f = \pi \cdot \operatorname{row}_t$인 $\pi \in C_t$가 있으면 $\operatorname{sgn}(\pi)$이고 없으면 $0$이다. 특히 계수는 모두 $0$, $1$, $-1$ 가운데 하나이고, $e_{\operatorname{row}_t}$의 계수는 $1$이며, $\mathbf{e}_t \ne 0$이다.
2. (불변 부분공간) $\rho(\sigma)\mathbf{e}_t = \mathbf{e}_{\sigma \circ t}$이다. 따라서 $S^\lambda$는 $S_n$-불변 부분공간이고 $S^\lambda \ne \{0\}$이며, $S^\lambda$는 아무 폴리타블로이드 $\mathbf{e}_t$ 하나가 생성하는 부분표현과 같다. 특히 $M^\lambda$의 $S_n$-불변 부분공간 $U$가 폴리타블로이드 하나를 포함하면 $S^\lambda \subseteq U$이다.
3. (열 안에서 옮기기) $\pi \in C_t$이면 $\mathbf{e}_{\pi \circ t} = \operatorname{sgn}(\pi)\,\mathbf{e}_t$이다.
4. (열 부호 합의 상) $\varkappa_t \mathbf{e}_t = |C_t|\,\mathbf{e}_t$이고
   $$
   \begin{aligned}
   &\{\varkappa_t v : v \in M^\lambda\} \\
   &\quad = \{\varkappa_t v : v \in S^\lambda\} \\
   &\quad = \operatorname{span}_{\mathbb{C}}(\mathbf{e}_t)
   \end{aligned}
   $$
   이다.
5. (타블로이드) $\lambda$-타블로 $t$, $u$가 **행 동치**(row equivalent)라는 것은 모든 자연수 $i$에서 $t$의 $i$행의 글자의 집합과 $u$의 $i$행의 글자의 집합이 같을 때이다. 이것은 $\lambda$-타블로 전체의 집합 위의 [[equivalence-relation|동치관계]]이고, $t$의 [[equivalence-class|동치류]]를 $t$의 **타블로이드**(tabloid)라 하고 $\{t\}$로 쓴다.
   - (i) $t$와 $u$가 행 동치인 것, $\operatorname{row}_t = \operatorname{row}_u$인 것, $u = \sigma \circ t$인 $\sigma \in R_t$가 있는 것은 서로 같다.
   - (ii) $\{t\}$에 $\operatorname{row}_t$를 대응시키는 것은 모양이 $\lambda$인 타블로이드 전체의 집합에서 $X_\lambda$로 가는 전단사이다.
   - (iii) $\sigma \cdot \{t\} = \{\sigma \circ t\}$는 $S_n$의 타블로이드 전체의 집합 위의 작용이고, (ii)의 전단사는 $\sigma \cdot \{t\}$를 $\sigma \cdot \operatorname{row}_t$로 보낸다. 따라서 $M^\lambda$는 타블로이드 전체의 집합 위의 순열 표현과 동형이고, 이 동형에서 $\mathbf{e}_t$는 $\sum_{\pi \in C_t} \operatorname{sgn}(\pi)\,e_{\{\pi \circ t\}}$에 대응한다.

표기 $\{t\}$는 (5)에서만 타블로이드를 뜻한다.
:::

:::english
Let $n$ be a natural number and $\lambda$ a partition of $n$. $\lambda$-tableaux and the tableau $\sigma \cdot t = \sigma \circ t$ obtained by moving $t$ by $\sigma \in S_n$ are as in the entry on standard Young tableaux. The set of words $X_\lambda$, the action $\sigma \cdot f = f \circ \sigma^{-1}$ and the representation $M^\lambda$ with its basis $e_f$ are as in the entry on Young subgroups; $\operatorname{row}_t$, the row stabilizer $R_t$, the column stabilizer $C_t$ and the signed column sum $\varkappa_t$ are as in the entry on row and column stabilizers. $\operatorname{sgn}$, invariant subspaces, subrepresentations and the subrepresentation generated by a vector, characters and $\operatorname{span}_{\mathbb{C}}$ are as in their entries. In this entry $\rho = \rho_{X_\lambda}$ is the homomorphism of $M^\lambda$; that is, $\rho(\sigma)e_f = e_{\sigma \cdot f}$.

**Polytabloid.** For a $\lambda$-tableau $t$ we write, using $\varkappa_t$ on $M^\lambda$,
$$
\mathbf{e}_t = \varkappa_t e_{\operatorname{row}_t} \in M^\lambda
$$
and call it the **polytabloid** of $t$. The bold $\mathbf{e}_t$ is a polytabloid, and $e_f$ in ordinary type is a member of the basis of $M^\lambda$.

**Specht representation.** There are $n!$ $\lambda$-tableaux. If $t_1, \dots, t_{n!}$ is a sequence listing all $\lambda$-tableaux without repetition, we put
$$
S^\lambda = \operatorname{span}_{\mathbb{C}}(\mathbf{e}_{t_1}, \dots, \mathbf{e}_{t_{n!}}).
$$
This is the smallest subspace of $M^\lambda$ containing all polytabloids $\mathbf{e}_t$, so it does not depend on the order of the listing. By (2) below, $S^\lambda$ is an $S_n$-invariant subspace of $M^\lambda$. The subrepresentation on $S^\lambda$ is called the **Specht representation** (Specht module) of $\lambda$ and is also written $S^\lambda$; its character is written $\chi^\lambda$.

The following hold. Let $t$ be a $\lambda$-tableau and $\sigma \in S_n$.

1. (Expansion)
   $$
   \mathbf{e}_t = \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\,e_{\operatorname{row}_{\pi \circ t}},
   $$
   and $\operatorname{row}_{\pi \circ t} = \pi \cdot \operatorname{row}_t$. These words are distinct for distinct $\pi \in C_t$. Hence the coefficient of $e_f$ in $\mathbf{e}_t$ is $\operatorname{sgn}(\pi)$ if there is $\pi \in C_t$ with $f = \pi \cdot \operatorname{row}_t$, and $0$ if there is none. In particular every coefficient is one of $0$, $1$, $-1$, the coefficient of $e_{\operatorname{row}_t}$ is $1$, and $\mathbf{e}_t \ne 0$.
2. (Invariant subspace) $\rho(\sigma)\mathbf{e}_t = \mathbf{e}_{\sigma \circ t}$. Hence $S^\lambda$ is an $S_n$-invariant subspace, $S^\lambda \ne \{0\}$, and $S^\lambda$ equals the subrepresentation generated by any single polytabloid $\mathbf{e}_t$. In particular, if an $S_n$-invariant subspace $U$ of $M^\lambda$ contains one polytabloid, then $S^\lambda \subseteq U$.
3. (Moving within columns) If $\pi \in C_t$, then $\mathbf{e}_{\pi \circ t} = \operatorname{sgn}(\pi)\,\mathbf{e}_t$.
4. (Image of the signed column sum) $\varkappa_t \mathbf{e}_t = |C_t|\,\mathbf{e}_t$, and
   $$
   \begin{aligned}
   &\{\varkappa_t v : v \in M^\lambda\} \\
   &\quad = \{\varkappa_t v : v \in S^\lambda\} \\
   &\quad = \operatorname{span}_{\mathbb{C}}(\mathbf{e}_t).
   \end{aligned}
   $$
5. (Tabloids) Two $\lambda$-tableaux $t$, $u$ are **row equivalent** when, for every natural number $i$, the set of entries in row $i$ of $t$ equals the set of entries in row $i$ of $u$. This is an equivalence relation on the set of all $\lambda$-tableaux; the equivalence class of $t$ is called the **tabloid** of $t$ and written $\{t\}$.
   - (i) The following are equivalent: $t$ and $u$ are row equivalent; $\operatorname{row}_t = \operatorname{row}_u$; there is $\sigma \in R_t$ with $u = \sigma \circ t$.
   - (ii) Sending $\{t\}$ to $\operatorname{row}_t$ is a bijection from the set of all tabloids of shape $\lambda$ to $X_\lambda$.
   - (iii) $\sigma \cdot \{t\} = \{\sigma \circ t\}$ is an action of $S_n$ on the set of all tabloids, and the bijection in (ii) sends $\sigma \cdot \{t\}$ to $\sigma \cdot \operatorname{row}_t$. Hence $M^\lambda$ is isomorphic to the permutation representation on the set of all tabloids, and under this isomorphism $\mathbf{e}_t$ corresponds to $\sum_{\pi \in C_t} \operatorname{sgn}(\pi)\,e_{\{\pi \circ t\}}$.

The notation $\{t\}$ means a tabloid only in (5).
:::

## 직관

$\lambda$가 $(n)$이 아니면 $M^\lambda$는 기약 표현이 아닙니다. 차원이 $2$ 이상인데 상수 함수 전체가 자명한 부분표현이 되기 때문입니다. $M^\lambda$를 만들 때는 $\lambda$의 행만 썼습니다. 단어 $\operatorname{row}_t$는 글자마다 행 번호를 적은 것이어서 같은 행 안의 순서는 잊어버립니다. 더 작은 부분을 골라내려고 이번에는 $\lambda$의 열을 씁니다. 행 번호의 단어에 열의 부호 합 $\varkappa_t$를 적용한 것이 폴리타블로이드입니다.

타블로 $t$를 하나 정하면 벡터 $\mathbf{e}_t$ 하나가 나오고, 치환 $\sigma$로 옮기면 글자를 모두 $\sigma$로 바꾼 타블로의 폴리타블로이드가 됩니다. 그래서 하나만 알면 나머지는 옮겨서 얻습니다. 폴리타블로이드들이 $S^\lambda$를 생성하지만 서로 독립인 것은 아닙니다. 아래 예에서 관계식 하나를 봅니다.

문헌은 흔히 단어 대신 타블로이드를 씁니다. 타블로이드는 "행 안의 순서를 무시한 타블로"이고, 글자마다 행 번호를 적은 단어와 같은 자료입니다. (5)가 그 말입니다.

## 증명

:::idea
전개는 $\varkappa_t$의 정의이고, 단어가 겹치지 않는 것은 행 안정자와 열 안정자에 함께 드는 치환이 $e$뿐이기 때문이다. 옮기는 공식은 $\varkappa_t$를 켤레로 옮기는 공식에서 나온다.
:::

:::hint
$\pi \cdot \operatorname{row}_t = \pi_1 \cdot \operatorname{row}_t$이면 $\pi_1^{-1}\pi$는 어느 두 군에 함께 드는가?
:::

:::hint
$\rho(\sigma)\varkappa_t = \varkappa_{\sigma \circ t}\rho(\sigma)$이다. 두 쪽을 $e_{\operatorname{row}_t}$에 적용해 본다.
:::

:::proof
아래에서 "열 부호 합의 (k)"는 행 안정자와 열 안정자, 열 부호 합의 (k)를 줄여 쓴 것이다.

**정의에 관하여.** $\lambda$-타블로가 $n!$개라는 것은 표준 영 타블로와 그 개수의 (1)이다. 생성이 열의 항을 모두 포함하는 부분공간 가운데 가장 작다는 것은 체 위의 생성과 일차독립의 (2)이다.

**(1)의 증명.** $\varkappa_t$의 정의와 열 부호 합의 (2)에 의해
$$
\begin{aligned}
\mathbf{e}_t &= \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\,e_{\pi \cdot \operatorname{row}_t} \\
&= \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\,e_{\operatorname{row}_{\pi \circ t}}
\end{aligned}
$$
이다. $\pi, \pi_1 \in C_t$이고 $\pi \cdot \operatorname{row}_t = \pi_1 \cdot \operatorname{row}_t$이면 $\pi_1^{-1}\pi$는 $\operatorname{row}_t$의 안정자 $R_t$와 $C_t$에 함께 속하므로 열 부호 합의 (1)에 의해 $\pi_1 = \pi$이다. 따라서 각 $e_f$는 이 합에 많아야 한 번 나온다. $\pi = e$인 항이 $e_{\operatorname{row}_t}$이고 $e_f$들은 $M^\lambda$의 기저이므로 $\mathbf{e}_t \ne 0$이다.

**(2)의 증명.** 열 부호 합의 (2)에 의해
$$
\begin{aligned}
\rho(\sigma)\mathbf{e}_t &= \rho(\sigma)\varkappa_t e_{\operatorname{row}_t} \\
&= \varkappa_{\sigma \circ t}\,\rho(\sigma)e_{\operatorname{row}_t} \\
&= \varkappa_{\sigma \circ t}\,e_{\operatorname{row}_{\sigma \circ t}} = \mathbf{e}_{\sigma \circ t}
\end{aligned}
$$
이다. 따라서 부분표현의 (4)에 의해 $S^\lambda$는 $S_n$-불변이다. $n \ge 1$이므로 $\lambda$-타블로가 있고, (1)에 의해 $S^\lambda \ne \{0\}$이다. $U$가 $M^\lambda$의 $S_n$-불변 부분공간이고 $\mathbf{e}_t \in U$라 하자. $u$가 $\lambda$-타블로이면 표준 영 타블로와 그 개수의 (1)에 의해 $u = \sigma \circ t$인 $\sigma \in S_n$이 있으므로 $\mathbf{e}_u = \rho(\sigma)\mathbf{e}_t \in U$이다. 따라서 $S^\lambda \subseteq U$이다. $\mathbf{e}_t$가 생성하는 부분표현은 부분표현의 (8)에 의해 $\mathbf{e}_t$를 포함하는 불변 부분공간 가운데 가장 작으므로 $S^\lambda$에 포함되고, 방금 보인 것에 의해 $S^\lambda$를 포함한다.

**(3)의 증명.** (2)와 열 부호 합의 (3)에 의해 $\mathbf{e}_{\pi \circ t} = \rho(\pi)\varkappa_t e_{\operatorname{row}_t} = \operatorname{sgn}(\pi)\varkappa_t e_{\operatorname{row}_t} = \operatorname{sgn}(\pi)\mathbf{e}_t$이다.

**(4)의 증명.** 열 부호 합의 (3)에 의해 $\varkappa_t \mathbf{e}_t = \varkappa_t \varkappa_t e_{\operatorname{row}_t} = |C_t|\,\mathbf{e}_t$이다. [[basic-lemma-for-tableaux|타블로와 단어의 기본 보조정리]]의 (4)에 의해 $M^\lambda$ 위의 $\varkappa_t$의 상은 $\operatorname{span}_{\mathbb{C}}(\mathbf{e}_t)$이다. $c \in \mathbb{C}$이면 $c\,\mathbf{e}_t = \varkappa_t\bigl(c\,|C_t|^{-1}\mathbf{e}_t\bigr)$이고 $\mathbf{e}_t \in S^\lambda$이므로, $S^\lambda$의 원소의 상만으로도 이 공간 전체를 얻는다.

**(5)의 증명.** (i) $t$의 $i$행의 글자의 집합은 $\operatorname{row}_t^{-1}(\{i\})$이다. 따라서 행 동치인 것은 모든 $i$에서 $\operatorname{row}_t^{-1}(\{i\}) = \operatorname{row}_u^{-1}(\{i\})$인 것, 곧 $\operatorname{row}_t = \operatorname{row}_u$인 것과 같다. 특히 행 동치는 동치관계이다. $u = \sigma \circ t$인 $\sigma \in S_n$은 정확히 하나 있고, 열 부호 합의 (2)에 의해 $\operatorname{row}_u = \sigma \cdot \operatorname{row}_t$이다. 이것이 $\operatorname{row}_t$와 같은 것은 정확히 $\sigma \in R_t$일 때이다.

(ii) (i)에 의해 $\{t\}$에 $\operatorname{row}_t$를 대응시키는 함수는 잘 정해지고 단사이다. $f \in X_\lambda$라 하자. $\lambda$-타블로 $t$를 하나 잡으면 $\operatorname{row}_t \in X_\lambda$이고, 작용이 추이적이므로 $f = \sigma \cdot \operatorname{row}_t = \operatorname{row}_{\sigma \circ t}$인 $\sigma$가 있다. 따라서 전사이다.

(iii) $\{t\} = \{u\}$이면 $\operatorname{row}_{\sigma \circ t} = \sigma \cdot \operatorname{row}_t = \sigma \cdot \operatorname{row}_u = \operatorname{row}_{\sigma \circ u}$이므로 $\{\sigma \circ t\} = \{\sigma \circ u\}$이다. 곧 $\sigma \cdot \{t\}$는 $t$를 잡는 방법에 따라 달라지지 않는다. 작용의 조건은 $e \circ t = t$와 $(\sigma\pi) \circ t = \sigma \circ (\pi \circ t)$에서 나온다. (ii)의 전단사는 $\sigma \cdot \{t\}$를 $\operatorname{row}_{\sigma \circ t} = \sigma \cdot \operatorname{row}_t$로 보내므로 작용을 지킨다. 영 부분군과 순열 표현의 (3)에 의해 $e_{\{t\}}$를 $e_{\operatorname{row}_t}$로 보내는 선형사상은 표현의 동형사상이고, (1)에 의해 $\sum_{\pi \in C_t} \operatorname{sgn}(\pi)e_{\{\pi \circ t\}}$를 $\mathbf{e}_t$로 보낸다.
:::

## 예시와 반례

:::example[행 번호가 같은 두 타블로의 폴리타블로이드]
$$
\begin{gathered}
t = \begin{array}{ccc} 1 & 2 & 3 \\ 4 & & \end{array}, \\
u = \begin{array}{ccc} 3 & 1 & 2 \\ 4 & & \end{array}
\end{gathered}
$$
라 합시다. 두 타블로의 행 번호는 모두 단어 $1112$입니다. 그러나 첫째 열이 다르므로 $C_t = \{e, (1\ 4)\}$이고 $C_u = \{e, (3\ 4)\}$입니다. 따라서
$$
\begin{aligned}
\mathbf{e}_t &= e_{1112} - e_{2111}, \\
\mathbf{e}_u &= e_{1112} - e_{1121}
\end{aligned}
$$
이고 둘은 다릅니다. 타블로이드가 같아도 폴리타블로이드는 다를 수 있습니다.
:::

:::example[$\lambda = (n)$과 $\lambda = (1^n)$]
$\lambda = (n)$이면 $X_\lambda$의 단어는 $11 \cdots 1$ 하나이고 $C_t = \{e\}$이므로 $S^{(n)} = M^{(n)}$입니다. $\lambda = (1^n)$이면 $C_t = S_n$이고 (3)에 의해 모든 $\sigma \in S_n$에서 $\mathbf{e}_{\sigma \circ t} = \operatorname{sgn}(\sigma)\mathbf{e}_t$이므로 $S^{(1^n)}$은 $\mathbf{e}_t$ 하나로 생성되는 $1$차원 공간입니다. $n = 3$이고 $t$의 글자가 위에서부터 $1, 2, 3$이면
$$
\begin{aligned}
\mathbf{e}_t = {}&e_{123} + e_{231} + e_{312} \\
&- e_{213} - e_{132} - e_{321}
\end{aligned}
$$
입니다. $n = 1$이면 두 경우가 같고 $S^{(1)} = M^{(1)}$은 $1$차원입니다.
:::

:::counterexample[$\lambda = (2, 2)$에서 폴리타블로이드 사이의 관계]
$$
\begin{gathered}
t = \begin{array}{cc} 1 & 3 \\ 2 & 4 \end{array}, \quad
u = \begin{array}{cc} 1 & 2 \\ 3 & 4 \end{array}, \\
v = \begin{array}{cc} 1 & 2 \\ 4 & 3 \end{array}
\end{gathered}
$$
라 하면
$$
\begin{aligned}
\mathbf{e}_t &= e_{1212} - e_{2112} - e_{1221} + e_{2121}, \\
\mathbf{e}_u &= e_{1122} - e_{2112} - e_{1221} + e_{2211}, \\
\mathbf{e}_v &= e_{1122} - e_{2121} - e_{1212} + e_{2211}
\end{aligned}
$$
입니다. 더해 보면 $\mathbf{e}_t + \mathbf{e}_v = \mathbf{e}_u$입니다. 폴리타블로이드들은 $S^\lambda$를 생성하지만, 열 안에서 글자를 옮겨 서로 얻을 수 없는 것만 모아도 일차독립이 아닐 수 있습니다.
:::

## 확인 질문

:::check[$\mathbf{e}_t$에서 계수가 $0$이 아닌 $e_f$는 몇 개인가?]
(1)에 의해 $C_t$의 원소마다 단어가 하나씩 나오고 서로 다르므로 $|C_t|$개입니다. $\lambda = (3, 2)$이면 열의 길이가 $2, 2, 1$이므로 $2! \cdot 2! \cdot 1! = 4$개입니다. $\lambda = (n)$이면 $1$개이고 $\lambda = (1^n)$이면 $n!$개입니다.
:::

:::check[같은 행의 두 글자를 바꾸면 폴리타블로이드는 어떻게 되는가?]
(2)에 의해 $\sigma \in R_t$일 때 $\rho(\sigma)\mathbf{e}_t = \mathbf{e}_{\sigma \circ t}$이지만, 이것이 $\mathbf{e}_t$나 $-\mathbf{e}_t$와 같다는 보장은 없습니다. 위의 첫 예에서 $u = \sigma \circ t$인 $\sigma$는 $1$을 $3$으로, $2$를 $1$로, $3$을 $2$로 보내고 $R_t$에 속하는데, $\mathbf{e}_u$는 $\mathbf{e}_t$의 상수배가 아닙니다. 부호만 바뀌는 것은 열 안에서 옮길 때입니다.
:::
