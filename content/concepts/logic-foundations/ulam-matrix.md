---
title: 울람 행렬
title_en: "Ulam Matrices"
aliases: [Ulam matrix, 서로소인 정상집합, disjoint stationary sets]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "정렬할 수 있는 무한집합 K 에 대하여 H(K) 의 앞부분을 K 에 넣는 단사의 족으로 행이 K, 열이 H(K) 인 집합의 표를 만든다. 작은 집합의 모임이 K 개의 합집합에 대하여 닫혀 있으면 작지 않은 서로소인 칸이 많다는 것을 증명하고, 서로소인 정상집합을 많이 얻는다."
requires: [order-type-in-a-hartogs-set, regularity-of-the-next-cardinal, regular-and-singular-cardinals, stationary-set, well-ordered-set, comparing-cardinalities, successor-limit-and-supremum-of-ordinals, next-cardinal-after-a-well-orderable-set, square-of-an-infinite-well-orderable-set, cardinality-of-products-and-function-sets, finite-ordinals-and-omega]
sources:
  - ref: mathlib4-set-theory
    loc: "isStationary_iUnion_iff, SetTheory/Cardinal/Cofinality/Club.lean:390; card_iUnion_lt_iff_forall_of_isRegular, SetTheory/Cardinal/Regular.lean:160"
    checked: original
    note: "증명이 쓰는 두 사실이다. 앞의 것은 정상이 아닌 집합을 적게 모은 합집합이 정상이 아니라는 것으로 (4)의 (나)에, 뒤의 것은 정칙 기수보다 작은 집합을 적게 모은 합집합이 작다는 것으로 (3)에 쓰인다. 출처에서는 둘 다 선택을 쓴다. 표의 정의와 (1)–(4)의 증명은 이 항목에서 적은 것이다."
  - ref: afp-cofinality-delta-system
    loc: "cf_csucc, Konig.thy:11–61"
    checked: original
    note: "다음 기수가 정칙이라는 정리이다. H(K) 가 정칙이라는 사실에 대응한다."
  - ref: inamdar-rinot-was-ulam-right
    loc: "5절 첫머리, p.23"
    checked: original
    note: "출처는 울람이 모든 다음 기수 κ = θ⁺ 에 울람 행렬이 있음을 증명했다고 적는다. 출처의 울람 행렬은 θ⁺ 의 부분집합의 표 ⟨U_{η,τ} | η < θ, τ < θ⁺⟩ 로서, 행 η 마다 칸들이 둘씩 서로소이고 열 τ 마다 칸들의 합집합에서 빠진 원소가 θ 개 이하인 것이다. 두 조건이 (1)과 (2)에 대응한다. 여기서는 단사의 족이 주는 표 하나를 울람 행렬이라 불렀다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$H(K)$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이고, 앞부분의 단사의 족은 [[regularity-of-the-next-cardinal|다음 기수의 정칙성]], 정칙 정렬집합은 [[regular-and-singular-cardinals|정칙과 특이]], 정상집합은 [[stationary-set|정상집합]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], 크기의 표기는 [[comparing-cardinalities|크기의 비교]]의 것이다.

$K$를 정렬할 수 있는 무한집합, $W = H(K)$라 하고, $W$의 앞부분의 단사의 족 $e : W \to \mathscr{P}(W \times K)$가 주어졌다고 하자. 곧 모든 $b \in W$에서 $e_b = e(b)$는 $W_{\prec b}$에서 $K$로의 단사이다. $k \in K$와 $a \in W$에 대하여
$$
\begin{aligned}
U(k, a) = \{&b \in W : \\
&a \prec b,\ e_b(a) = k\}
\end{aligned}
$$
라 하자. $(k, a) \in K \times W$에 $U(k, a)$를 대응시키는 함수를 $e$가 주는 **울람 행렬**(Ulam matrix)이라 한다. $k$를 행, $a$를 열의 번호로 본다. 다음이 성립한다.

1. (같은 행) $k \in K$이고 $a, a' \in W$이며 $a \ne a'$이면 $U(k, a) \cap U(k, a') = \emptyset$이다.
2. (같은 열) $a \in W$이면 $\bigcup_{k \in K} U(k, a) = \{b \in W : a \prec b\}$이고, $k \ne k'$이면 $U(k, a) \cap U(k', a) = \emptyset$이다. 이 합집합에 들지 않는 $W$의 원소 전체의 집합은 $W_{\preceq a}$이고 $|W_{\preceq a}| \le |K|$이다.
3. (작은 집합이 아닌 것 $|W|$개) $\mathcal{N} \subseteq \mathscr{P}(W)$가 다음 셋을 만족한다고 하자.
   - (가) 모든 $a \in W$에서 $W_{\preceq a} \in \mathcal{N}$이다.
   - (나) 모든 함수 $N : K \to \mathcal{N}$에서 $\bigcup_{k \in K} N(k) \in \mathcal{N}$이다.
   - (다) $W \notin \mathcal{N}$이다.

   그러면 $k \in K$와 $|D| = |W|$인 $D \subseteq W$가 있어, 모든 $a \in D$에서 $U(k, a) \notin \mathcal{N}$이다. (1)에 의해 $(U(k, a))_{a \in D}$는 둘씩 서로소이다.
4. (서로소인 정상집합) $K$가 정렬할 수 있는 무한집합이고 $\mathscr{P}(H(K))$를 정렬할 수 있으면, $W = H(K)$는 비가산인 정칙 정렬집합이고 $W$의 앞부분의 단사의 족이 있으며, $|D| = |W|$인 $D \subseteq W$와 함수 $S : D \to \mathscr{P}(W)$가 있어 $S_a$는 모두 $W$의 정상집합이고 둘씩 서로소이다.
:::

:::english
$H(K)$, families of injections of the initial parts, regular well-ordered sets, stationary sets, well-orderability and the notations for sizes are as in the earlier entries.

Let $K$ be an infinite well-orderable set and $W = H(K)$, and suppose a family $e : W \to \mathscr{P}(W \times K)$ of injections of the initial parts of $W$ is given. That is, $e_b = e(b)$ is an injection from $W_{\prec b}$ to $K$ for every $b \in W$. For $k \in K$ and $a \in W$ put
$$
\begin{aligned}
U(k, a) = \{&b \in W : \\
&a \prec b,\ e_b(a) = k\}.
\end{aligned}
$$
The function assigning $U(k, a)$ to $(k, a) \in K \times W$ is called the **Ulam matrix** given by $e$. We regard $k$ as the index of the row and $a$ as the index of the column. The following hold.

1. (The same row) If $k \in K$, $a, a' \in W$ and $a \ne a'$, then $U(k, a) \cap U(k, a') = \emptyset$.
2. (The same column) If $a \in W$, then $\bigcup_{k \in K} U(k, a) = \{b \in W : a \prec b\}$, and $U(k, a) \cap U(k', a) = \emptyset$ for $k \ne k'$. The set of all elements of $W$ not in this union is $W_{\preceq a}$, and $|W_{\preceq a}| \le |K|$.
3. ($|W|$ many sets that are not small) Suppose $\mathcal{N} \subseteq \mathscr{P}(W)$ satisfies the following three conditions.
   - (a) $W_{\preceq a} \in \mathcal{N}$ for every $a \in W$.
   - (b) $\bigcup_{k \in K} N(k) \in \mathcal{N}$ for every function $N : K \to \mathcal{N}$.
   - (c) $W \notin \mathcal{N}$.

   Then there are $k \in K$ and $D \subseteq W$ with $|D| = |W|$ such that $U(k, a) \notin \mathcal{N}$ for every $a \in D$. By (1) the family $(U(k, a))_{a \in D}$ is pairwise disjoint.
4. (Disjoint stationary sets) If $K$ is an infinite well-orderable set and $\mathscr{P}(H(K))$ is well-orderable, then $W = H(K)$ is an uncountable regular well-ordered set and has a family of injections of its initial parts, and there are $D \subseteq W$ with $|D| = |W|$ and a function $S : D \to \mathscr{P}(W)$ such that all $S_a$ are stationary sets of $W$ and pairwise disjoint.
:::

## 직관

$W = H(K)$의 자리 $b$마다 그 앞의 자리들을 $K$의 원소로 이름 붙이는 방법 $e_b$가 하나씩 있습니다. 자리마다 이름 붙이는 방법이 다르므로 같은 $a$도 $b$에 따라 다른 이름을 얻습니다. $U(k, a)$는 $a$를 $k$라고 부르는 자리 $b$들의 집합입니다.

이 집합들을 행이 $K$, 열이 $W$인 표로 놓습니다. 한 행에서는 서로 겹치지 않습니다. 한 자리 $b$가 서로 다른 둘을 같은 이름으로 부르지 않기 때문입니다. 한 열을 모두 합치면 거의 전체입니다. $a$보다 뒤에 있는 자리는 모두 $a$에게 어떤 이름이든 붙이기 때문입니다.

여기에 비둘기집의 생각을 씁니다. 전체는 크고 작은 집합을 $K$개 합쳐도 작다고 합시다. 그러면 열마다 작지 않은 칸이 하나는 있습니다. 열은 $W$개이고 행은 그보다 적은 $K$개이므로, 작지 않은 칸을 $W$개나 가진 행이 있습니다. 그 행의 칸들은 서로소입니다. 그래서 작지 않은 집합이 서로소로 $W$개나 있습니다. "작다"를 "정상집합이 아니다"로 읽은 것이 (4)입니다.

## 증명

:::idea
열마다 $\mathcal{N}$에 들지 않는 칸의 행 번호 가운데 가장 작은 것을 $k(a)$라 하고, $W$가 정칙이라는 것으로 같은 $k$를 갖는 열을 $|W|$개 찾습니다.
:::

:::proof
"다음 기수 (n)"은 [[regularity-of-the-next-cardinal|다음 기수의 정칙성]], "정상 (n)"은 [[stationary-set|정상집합]]의 번호이다. $K$가 무한집합이므로 $W$에는 최대 원소가 없다([[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (4)). $K$를 정렬할 수 있으므로 $|K| < |W|$이다([[next-cardinal-after-a-well-orderable-set|바로 다음 크기]]의 (1)).

**1의 증명.** $b \in U(k, a) \cap U(k, a')$이면 $a, a' \in W_{\prec b}$이고 $e_b(a) = k = e_b(a')$이다. $e_b$가 단사이므로 $a = a'$이다.

**2의 증명.** $b \in U(k, a)$이면 $a \prec b$이다. 거꾸로 $a \prec b$이면 $k = e_b(a) \in K$가 정해지고 $b \in U(k, a)$이며, 다른 $k'$에서는 $b \notin U(k', a)$이다. $W$는 전순서집합이므로 $a \prec b$가 아닌 $b$ 전체의 집합은 $W_{\preceq a}$이다. $a$의 다음 원소를 $a^{+}$라 하면 $W_{\preceq a} = W_{\prec a^{+}}$이고 $|W_{\prec a^{+}}| \le |K|$이다([[order-type-in-a-hartogs-set|순서형과 서수]]의 (3)).

**3의 증명.** $a \in W$라 하고 모든 $k \in K$에서 $U(k, a) \in \mathcal{N}$이라 하자. $k$에 $U(k, a)$를 대응시키는 함수에 (나)를 쓰면 (2)에 의해 $B = \{b \in W : a \prec b\} \in \mathcal{N}$이다. $K$의 원소 $k_0$을 하나 잡고 $N(k_0) = W_{\preceq a}$, $k \ne k_0$이면 $N(k) = B$로 정하자. (가)에 의해 $N$은 $K$에서 $\mathcal{N}$으로의 함수이고, $K$에 $k_0$이 아닌 원소가 있으므로 $\bigcup_{k \in K} N(k) = W$이다. (나)에 의해 $W \in \mathcal{N}$이 되어 (다)에 어긋난다. 따라서 $a \in W$마다 $U(k, a) \notin \mathcal{N}$인 $k \in K$가 있다.

$K$ 위의 정렬 순서를 하나 잡고, 그런 $k$ 가운데 가장 작은 것을 $k(a)$라 하자. $k \in K$에 대하여 $T_k = \{a \in W : k(a) = k\}$라 하면 $W = \bigcup_{k \in K} T_k$이다. 다음 기수 (1)에 의해 $W$는 정칙이다. 모든 $k$에서 $|T_k| < |W|$라면 $|K| < |W|$이므로 [[regular-and-singular-cardinals|정칙과 특이]]의 (3)의 (iv)에 의해 $|W| < |W|$가 되어 모순이다. 따라서 $|T_k| < |W|$가 아닌 $k$가 있고, $|T_k| \le |W|$이므로 $|T_k| = |W|$이다. $D = T_k$로 두면 $a \in D$에서 $U(k, a) = U(k(a), a) \notin \mathcal{N}$이다.

**4의 증명.** $K$는 정렬할 수 있는 무한집합이므로 [[square-of-an-infinite-well-orderable-set|정렬할 수 있는 무한집합의 제곱]]의 (2)에 의해 $|K \times K| = |K| \le |W|$이다. [[cardinality-of-products-and-function-sets|곱집합과 함수의 집합의 크기]]의 (7)의 (ii)에 의해 $|\mathscr{P}(K \times K)| \le |\mathscr{P}(W)|$이므로 $\mathscr{P}(K \times K)$를 정렬할 수 있고([[well-ordered-set|정렬집합]]의 (5)의 (iv)), 다음 기수 (2)에 의해 앞부분의 단사의 족 $e$가 있다. 다음 기수 (1)에 의해 $W$는 정칙이다. [[finite-ordinals-and-omega|유한 서수와 ω]]의 (4)의 (i)에 의해 $|\mathbb{N}| \le |K| < |W|$이므로 $W$는 비가산이다.

$W$의 부분집합 가운데 정상집합이 아닌 것 전체의 집합을 $\mathcal{N}$이라 하자. $W_{\preceq a}$는 비유계가 아니므로 정상 (1)의 (i)에 의해 정상집합이 아니고, (가)가 성립한다. $\mathscr{P}(W)$를 정렬할 수 있고 $|K| < |W|$이므로 정상 (3)의 (ii)에 의해 (나)가 성립한다. $W$는 닫힌 비유계 집합이므로 정상집합이고 (다)가 성립한다. (3)의 $k$와 $D$를 잡고 $a \in D$에 대하여 $S_a = U(k, a)$로 둔다.
:::

## 예시와 반례

:::example[유계인 집합을 작다고 보기]
$K$가 정렬할 수 있는 무한집합이고 $W = H(K)$의 앞부분의 단사의 족이 주어졌다고 합시다. $\mathcal{N}$을 $W$에서 위로 유계인 부분집합 전체의 집합이라 하면 (가)와 (다)는 바로 성립합니다. $W$가 정칙이고 $|K| < |W|$이므로, $N(k)$의 가장 작은 상계를 $b(k)$라 하면 $b : K \to W$의 상이 위로 유계이고 (나)도 성립합니다. 따라서 $W$는 비유계인 부분집합을 서로소로 $|W|$개 갖습니다. 여기에는 단사의 족 말고 다른 가정이 들지 않습니다.
:::

:::example[두 자리에서 표를 읽기]
$K = \mathbb{N}$, $W = H(\mathbb{N})$이라 하고, 단사의 족 $e$가 $b = \omega$에서 $e_\omega(m) = m + 1$, $b = \omega + 1$에서 $e_{\omega + 1}(m) = m + 2$, $e_{\omega + 1}(\omega) = 1$이라 합시다. 여기서 $m$은 유한 서수입니다. 그러면 $\omega$는 유한한 열 $m$마다 행 $m + 1$의 칸에 들고, $\omega + 1$은 열 $m$에서는 행 $m + 2$의 칸에, 열 $\omega$에서는 행 $1$의 칸에 듭니다. 행 $1$만 보면 $\omega \in U(1, 0)$이고 $\omega + 1 \in U(1, \omega)$입니다. 한 자리가 한 행에서 두 칸에 들지는 않습니다.
:::

:::counterexample[(나)가 없으면]
$\mathcal{N}$을 $W$의 부분집합 가운데 $W$가 아닌 것 전체의 집합이라 합시다. (가)와 (다)는 성립합니다. 그러나 $a \notin U(k, a)$이므로 모든 칸이 $\mathcal{N}$에 들고, (3)의 결론은 성립하지 않습니다. $W$가 아닌 두 집합의 합집합이 $W$일 수 있어서 (나)가 깨집니다.
:::

## 확인 질문

:::check[(4)의 $S_a$들을 고쳐 $W$를 빈틈없이 나누는 정상집합들로 만들 수 있는가?]
만들 수 있습니다. $a_0 \in D$를 하나 잡고 어느 $S_a$에도 들지 않는 원소를 모두 $S_{a_0}$에 더합니다. 정상집합을 포함하는 집합은 정상집합이므로 $S_{a_0}$은 여전히 정상집합이고, 서로소라는 것도 그대로입니다.
:::

:::check[한 열의 칸들 가운데 정상집합인 것이 여럿일 수 있는데, 왜 가장 작은 $k$만 쓰는가?]
열마다 행 하나를 정해 주는 함수 $k(a)$가 필요하기 때문입니다. $K$의 정렬 순서로 가장 작은 것을 정하면 고르지 않고 함수를 얻습니다. 어느 것을 쓰든 $\mathcal{N}$에 들지 않는 칸이면 증명은 같습니다.
:::
