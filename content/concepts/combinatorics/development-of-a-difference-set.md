---
title: 차이집합의 전개
title_en: Development of a Difference Set
aliases: [차이집합이 주는 대칭 설계, 차이집합과 대칭 설계, development of a difference set, symmetric design from a difference set]
kind: theorem
field: combinatorics
msc: ["05B10", "05B05"]
level: undergrad
summary: 유한 아벨군의 부분집합을 군의 원소만큼 옮긴 것을 모두 모은 것이 전개이다. 전개가 2-설계인 것은 그 부분집합이 차이집합일 때이고, 그때 전개는 대칭 설계이다. 아벨군이 점을 고르게 옮기는 대칭 설계는 모두 이렇게 나온다.
proof: full
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, injective-surjective-bijective, even-and-odd, prime-number, well-ordering-principle, group, number-groups, group-action, integers-modulo-n, matrix-over-a-ring, sum-over-a-finite-set-in-an-abelian-group, finite-projective-plane, block-design, design-incidence-matrix, complementary-design, symmetric-design, block-design-examples, difference-set]
sources:
  - ref: kolsch-abelian-difference-sets
    loc: "5.1절, p.9"
    checked: original
    note: "차이집합의 옮긴 것들이 대칭 설계를 이룬다는 것과 그 이름 development, 그리고 거꾸로 아벨군이 점과 블록에 정칙으로 작용하는 대칭 설계는 차이집합에서 온다는 것을 증명 없이 적는다. (1)과 (4)이다. 이 항목의 (4)는 군이 블록에 정칙으로 작용한다는 것을 가정하지 않고, 블록을 블록으로 옮긴다는 것만 가정해 결론으로 얻는다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "20.1절, p.212–213; 20.2절, p.214"
    checked: original
    note: "성분이 1_D(x − y)인 행렬의 행을 블록의 특성벡터로 읽어 2-(v, k, λ) 설계를 얻는다. 옮긴 두 특성함수가 함께 1 이 되는 점이 λ개라는 것을 쓴다. (2)의 행렬은 점을 행으로, 블록을 열로 하여 g_i − g_j 가 D 에 드는지를 적은 것이고, 출처의 행렬과 같은 꼴이다. p.214 는 D = −D 이고 0 이 D 에 들지 않으면 이 행렬이 강한 정칙 그래프의 인접행렬이라고 적는데, 예시 '같은 줄의 칸을 칠한 설계'의 집합이 그런 경우이다."
  - ref: nica-spectral-graph-theory
    loc: "bi-Cayley graph 의 정의와 Example 3.15, p. 19"
    checked: original
    note: "군의 두 벌을 꼭짓점으로 하고 g 와 h 를 h − g 가 S 에 들 때 잇는 이분그래프를 정한다. g 의 이웃이 S + g 이므로 S 의 전개를 그래프로 그린 것이다. 예시 '도장 하나로 찍은 일곱 블록'은 Example 3.15 와 같은 집합 {1, 2, 4}를 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 유한 [[group|아벨군]]이고 $v = |G|$라 하자. $D + g$, 여집합 $G - D$, 차의 개수 $c_D(g)$, 차이집합은 [[difference-set|차이집합]]의 것이고, $2$-$(v, k, \lambda)$ 설계는 [[block-design|블록 설계]], 대칭 설계는 [[symmetric-design|대칭 설계]]의 것이다.

**전개.** $D \subseteq G$일 때 $G$로 첨수가 붙은 $G$의 부분집합의 족 $(D + g)_{g \in G}$를 $D$의 **전개**(development)라 한다.

다음이 성립한다. (1)–(3)에서 $D \subseteq G$, $k = |D|$이고 $1 < k < v - 1$이며 $\lambda$는 정수이다.

1. (차이집합과 설계) 다음 세 조건은 서로 같다.
   - (가) $D$는 $G$의 $(v, k, \lambda)$ 차이집합이다.
   - (나) $(G, (D + g)_{g \in G})$는 $2$-$(v, k, \lambda)$ 설계이다.
   - (다) $(G, (D + g)_{g \in G})$는 대칭 $2$-$(v, k, \lambda)$ 설계이다.

   이때 $g \ne h$이면 $|(D + g) \cap (D + h)| = \lambda$이고, 특히 블록이 서로 다르다.
2. (결합행렬과 여설계) $G$의 원소를 $g_1, \dots, g_v$로 늘어놓고 점과 첨수에 같은 순서를 쓰면, 전개의 [[design-incidence-matrix|점과 블록의 결합행렬]]의 $(i, j)$ 성분은 $g_i - g_j \in D$일 때 $1$이고 아니면 $0$이다. 또 모든 $g \in G$에서 $G - (D + g) = (G - D) + g$이다. 따라서 $D$가 차이집합이면 전개의 [[complementary-design|여설계]]는 $G - D$의 전개이다.
3. (옮기는 대칭) $a \in G$이면, $x$에 $x + a$를 대응시키는 $G$의 전단사는 모든 $g$에서 블록 $D + g$를 블록 $D + (g + a)$로 옮긴다. $x, y \in G$이면 $x$를 $y$로 옮기는 $a$는 $y - x$ 하나뿐이다. $D$가 차이집합이면 블록 $D + g$를 블록 $D + h$로 옮기는 $a$도 $h - g$ 하나뿐이다.
4. (거꾸로) $(X, (B_t)_{t \in T})$가 대칭 $2$-$(v, k, \lambda)$ 설계이고 $k < v - 1$이라 하자. 덧셈 표기로 쓰는 유한 아벨군 $G$가 $X$에 [[group-action|작용]]하고(값을 $g \cdot x$로 쓴다) 다음 두 조건이 성립한다고 하자.
   - (i) 모든 $x, y \in X$마다 $g \cdot x = y$인 $g \in G$가 정확히 하나 있다.
   - (ii) 모든 $g \in G$와 $t \in T$마다 $\{g \cdot x : x \in B_t\} = B_{t'}$인 $t' \in T$가 있다.

   $x_0 \in X$와 $t_0 \in T$를 고르고 $D = \{g \in G : g \cdot x_0 \in B_{t_0}\}$이라 하면, $|G| = v$이고 $D$는 $G$의 $(v, k, \lambda)$ 차이집합이다. $\varphi(g) = g \cdot x_0$인 함수 $\varphi : G \to X$는 전단사이고, $g$마다 $\{\varphi(x) : x \in D + g\} = B_t$인 $t \in T$가 정확히 하나 있으며, $g$에 이 $t$를 대응시키는 함수 $G \to T$도 전단사이다.
5. ($\lambda = 1$인 경우) $D$가 $G$의 $(v, k, 1)$ 차이집합이면 $k \ge 3$이고 $(G, \{D + g : g \in G\})$는 위수 $k - 1$인 [[finite-projective-plane|유한 사영평면]]이다.
:::

:::english
Let $G$ be a finite abelian group written additively and put $v = |G|$.

**Development.** For $D \subseteq G$, the family $(D + g)_{g \in G}$ of subsets of $G$ indexed by $G$ is called the **development** of $D$.

In (1)–(3), $D \subseteq G$, $k = |D|$, $1 < k < v - 1$ and $\lambda$ is an integer.

1. (Difference sets and designs) The following three conditions are equivalent.
   - (a) $D$ is a $(v, k, \lambda)$ difference set in $G$.
   - (b) $(G, (D + g)_{g \in G})$ is a $2$-$(v, k, \lambda)$ design.
   - (c) $(G, (D + g)_{g \in G})$ is a symmetric $2$-$(v, k, \lambda)$ design.

   In this case $|(D + g) \cap (D + h)| = \lambda$ for $g \ne h$, and in particular the blocks are distinct.
2. (Incidence matrix and complementary design) If the elements of $G$ are listed as $g_1, \dots, g_v$ and the same ordering is used for points and indices, then the $(i, j)$ entry of the incidence matrix of the development is $1$ if $g_i - g_j \in D$ and $0$ otherwise. Moreover $G - (D + g) = (G - D) + g$ for every $g \in G$. Hence, if $D$ is a difference set, the complementary design of its development is the development of $G - D$.
3. (Symmetries by translation) If $a \in G$, the bijection of $G$ sending $x$ to $x + a$ maps the block $D + g$ to the block $D + (g + a)$ for every $g$. If $x, y \in G$, the only $a$ taking $x$ to $y$ is $y - x$. If $D$ is a difference set, the only $a$ taking the block $D + g$ to the block $D + h$ is $h - g$.
4. (Converse) Let $(X, (B_t)_{t \in T})$ be a symmetric $2$-$(v, k, \lambda)$ design with $k < v - 1$. Suppose that a finite abelian group $G$ written additively acts on $X$, with values written $g \cdot x$, and that the following two conditions hold.
   - (i) For all $x, y \in X$ there is exactly one $g \in G$ with $g \cdot x = y$.
   - (ii) For all $g \in G$ and $t \in T$ there is $t' \in T$ with $\{g \cdot x : x \in B_t\} = B_{t'}$.

   Choose $x_0 \in X$ and $t_0 \in T$ and put $D = \{g \in G : g \cdot x_0 \in B_{t_0}\}$. Then $|G| = v$ and $D$ is a $(v, k, \lambda)$ difference set in $G$. The function $\varphi : G \to X$ with $\varphi(g) = g \cdot x_0$ is a bijection, for each $g$ there is exactly one $t \in T$ with $\{\varphi(x) : x \in D + g\} = B_t$, and the function $G \to T$ sending $g$ to this $t$ is also a bijection.
5. (The case $\lambda = 1$) If $D$ is a $(v, k, 1)$ difference set in $G$, then $k \ge 3$ and $(G, \{D + g : g \in G\})$ is a finite projective plane of order $k - 1$.
:::

## 직관

도장 하나로 벽지를 찍는다고 합시다. 도장의 무늬가 $D$이고, 도장을 옮겨 찍은 자국 하나하나가 블록입니다. 벽지 전체의 정보가 도장 하나와 옮기는 규칙에 담겨 있습니다. 점이 $37$개이고 블록이 $37$개인 설계를 적으려면 블록을 모두 늘어놓아야 하지만, 차이집합에서 온 설계라면 블록 하나만 적으면 됩니다.

도장이 좋은지 알아보는 데도 벽지를 다 찍을 필요가 없습니다. 두 자국이 겹치는 점의 수는 도장 안의 차만 보고 알 수 있고, 자국의 수와 점의 수가 같으므로 두 블록에 관한 조건에서 두 점에 관한 조건이 나옵니다. 앞의 것은 차이집합의 (1), 뒤의 것은 대칭 설계의 (6)입니다.

(3)은 이렇게 만든 설계에서는 어느 점에 서서 보아도 풍경이 같다는 것입니다. (4)는 그 거꾸로입니다. 아벨군이 점들을 이렇게 고르게 옮기고 그때 블록이 블록으로 간다면, 그 설계는 도장 하나로 찍은 것입니다. "대칭 설계"라는 이름만으로는 이런 옮김이 있다는 보장이 없습니다. (4)의 조건은 따로 확인해야 하는 가정입니다.

## 증명

:::idea
차의 개수가 옮긴 블록의 교집합의 크기이므로, 대칭 설계의 두 블록에 관한 조건과 차이집합의 조건이 같은 말이다. (4)에서는 $c_D(h)$가 $\lambda$ 아니면 $k$라는 것과 차의 개수의 합을 견주어 모두 $\lambda$임을 얻는다.
:::

:::hint
(나)에서 (가)로 갈 때, 블록의 개수가 $v$라는 것에서 무엇을 알 수 있습니까?
:::

:::hint
(4)에서 $c_D(h)$는 $B_{t_0}$과 그것을 $-h$로 옮긴 블록의 교집합의 크기입니다. 두 블록이 같을 가능성은 $h$ 하나만 보지 말고 $\sum_{h \ne 0} c_D(h)$로 없애세요.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다.

**(1)의 증명.** (가)를 가정하자. 차이집합의 (2)에 의해 $\lambda \ge 1$이고 $k - \lambda \ge 2$이므로 $v > k > \lambda \ge 1$이다. 차이집합의 (1)에 의해 $|D + g| = k$이고 $g \ne h$이면 $|(D + g) \cap (D + h)| = c_D(h - g) = \lambda$이다. 점의 집합과 첨수의 집합이 모두 원소가 $v$개인 $G$이므로 [[symmetric-design|대칭 설계]]의 (6)의 (i)에 의해 (다)가 성립한다. (다)이면 (나)인 것은 정의이다. (나)를 가정하자. 첨수의 집합이 $G$이므로 블록이 $v$개이고 대칭 설계이다. $g \ne 0$이면 차이집합의 (1)과 대칭 설계의 (4)에 의해
$$
c_D(g) = |D \cap (D + g)| = \lambda
$$
이다. $1 < k < v - 1$이므로 (가)이다. 마지막 문장은 대칭 설계의 (4)이다.

**(2)의 증명.** $g_i \in D + g_j$인 것은 정확히 $g_i - g_j \in D$일 때이다. $x \notin D + g$인 것은 정확히 $x - g \notin D$일 때이고, 이것은 $x \in (G - D) + g$와 같은 말이다. $D$가 차이집합이면 차이집합의 (2)에서 $n \ge 2$이므로 대칭 설계의 (8)에 의해 전개의 여설계가 있고, 그 블록은 $G - (D + g)$이다.

**(3)의 증명.** $(D + g) + a = D + (g + a)$이다. $x + a = y$인 것은 정확히 $a = y - x$일 때이다. $D$가 차이집합이면 (1)에 의해 블록이 서로 다르므로 $D + (g + a) = D + h$인 것은 정확히 $g + a = h$일 때이다.

**(4)의 증명.** (i)에서 $x = x_0$으로 두면 $\varphi$는 전단사이다. 따라서 $|G| = |X| = v$이다. $B = B_{t_0}$이라 하면 $D = \{g : \varphi(g) \in B\}$이므로 $|D| = |B| = k$이다. $k$는 $1 < k < v - 1$을 만족한다. $g \in G$에 대하여 $gB = \{g \cdot x : x \in B\}$로 쓰자.

$h \in G$라 하자. $d - d' = h$인 $(d, d') \in D \times D$는 $d'$으로 정해지고, $d' \in D$이면서 $d' + h \in D$인 $d'$과 짝지어진다. $(d' + h) \cdot x_0 = h \cdot (d' \cdot x_0)$이므로 이 조건은 $x = \varphi(d')$에 대하여 $x \in B$이고 $h \cdot x \in B$라는 것이고, $h \cdot x \in B$는 $x \in (-h)B$와 같다. 따라서
$$
c_D(h) = |B \cap (-h)B|
$$
이다. (ii)에 의해 $(-h)B$는 어떤 $B_{t'}$과 같으므로, 대칭 설계의 (4)에 의해 $c_D(h)$는 $\lambda$이거나($t' \ne t_0$) $k$이다($t' = t_0$). $k > \lambda$이므로 언제나 $c_D(h) \ge \lambda$이다. 한편 차이집합의 (1)과 대칭 설계의 (1)에 의해
$$
\begin{aligned}
\sum_{h \in G,\, h \ne 0} c_D(h) &= k^2 - k \\
&= \lambda(v - 1)
\end{aligned}
$$
이다. 왼쪽은 $\lambda$ 이상인 수 $v - 1$개의 합이므로, $h \ne 0$인 모든 $h$에서 $c_D(h) = \lambda$이다. 곧 $D$는 $(v, k, \lambda)$ 차이집합이다.

$g \in G$라 하자. $\varphi(d + g) = g \cdot (d \cdot x_0)$이므로 $\{\varphi(x) : x \in D + g\} = gB$이고, (ii)에 의해 어떤 $B_t$와 같다. 대칭 설계의 (4)에 의해 블록이 서로 다르므로 그런 $t$는 하나뿐이다. $D + g$는 (1)에 의해 $g$가 다르면 서로 다르고 $\varphi$가 단사이므로, $g$에 $t$를 대응시키는 함수는 단사이다. $|G| = v = |T|$이므로 전단사이다.

**(5)의 증명.** 차이집합의 (2)에 의해 $k - 1 = n \ge 2$이다. (1)에 의해 전개는 대칭 $2$-$(v, k, 1)$ 설계이므로 대칭 설계의 (9)에서 결론을 얻는다.
:::

## 예시와 반례

:::example[도장 하나로 찍은 일곱 블록]
$\mathbb{Z}_7$([[integers-modulo-n|법 7의 정수]])의 부분집합 $D = \{1, 2, 4\}$는 $(7, 3, 1)$ 차이집합입니다. 전개는 다음과 같습니다.

$$
\begin{array}{c|c||c|c}
g & D + g & g & D + g \\ \hline
0 & \{1, 2, 4\} & 4 & \{5, 6, 1\} \\
1 & \{2, 3, 5\} & 5 & \{6, 0, 2\} \\
2 & \{3, 4, 6\} & 6 & \{0, 1, 3\} \\
3 & \{4, 5, 0\} & &
\end{array}
$$

(1)과 (5)에 의해 대칭 $2$-$(7, 3, 1)$ 설계이고 위수 $2$인 유한 사영평면입니다. 어느 두 줄을 골라도 함께 든 수가 정확히 하나입니다.
:::

:::example[같은 줄의 칸을 칠한 설계]
[[block-design-examples|블록 설계의 예]]의 (6)의 $2$-$(16, 6, 2)$ 설계는 $4 \times 4$ 판에서 칸 $x$마다 $x$와 같은 줄에 있는 다른 칸 여섯 개를 모은 것입니다. 행과 열의 번호 $1, 2, 3, 4$를 $\mathbb{Z}_4$의 원소로 읽어 판을 $\mathbb{Z}_4^2$([[matrix-over-a-ring|환 위의 행렬]]의 (1)의 덧셈군)으로 봅시다. 그러면 칸 $x$의 블록은 $D + x$이고

$$
\begin{aligned}
D = \{&(0, 1),\ (0, 2),\ (0, 3), \\
&(1, 0),\ (2, 0),\ (3, 0)\}
\end{aligned}
$$

입니다. 곧 이 설계는 $D$의 전개이고, (1)의 (나)에서 (가)로 가는 방향에 의해 $D$는 $\mathbb{Z}_4^2$의 $(16, 6, 2)$ 차이집합입니다. 차를 하나도 세지 않고 얻은 것입니다.
:::

:::counterexample[차이집합이 아닌 집합의 전개]
$\mathbb{Z}_8$에서 $D = \{0, 1, 3\}$의 전개는 블록이 여덟 개이고 크기가 모두 $3$입니다. $0$과 $1$은 $D$에 함께 들어 있지만 $0$과 $4$를 함께 담은 블록은 없습니다. $D$의 두 원소의 차에 $4$가 없기 때문입니다. 그래서 $2$-설계가 아닙니다.
:::

## 확인 질문

:::check[$D$가 $\mathbb{Z}_{11}$의 $(11, 5, 2)$ 차이집합이면 $D$를 $3$만큼 옮긴 집합의 전개는 $D$의 전개와 어떻게 다릅니까?]
$(D + 3) + g = D + (3 + g)$이므로 블록의 집합은 같고, 첨수 $g$가 붙는 자리만 달라집니다. 그래서 같은 설계를 다른 블록에서 시작해 적은 것입니다.
:::

:::check[(4)에서 조건 (i)만 있고 (ii)가 없으면 $D$가 차이집합이라고 말할 수 있습니까?]
말할 수 없습니다. 원소가 $v$개인 아벨군은 $X$와의 전단사를 하나 잡으면 언제나 (i)을 만족하게 $X$에 작용할 수 있습니다. 예를 들어 파노 평면의 일곱 점에 $\mathbb{Z}_7$의 원소를 어떤 블록이 $\{0, 1, 2\}$가 되게 붙이고 그것을 $B_{t_0}$으로, $0$인 점을 $x_0$으로 고르면 $D = \{0, 1, 2\}$입니다. 차 $1$은 두 번 나오고 $3$은 나오지 않으므로 차이집합이 아닙니다.
:::
