---
title: 로빈슨–셴스테드 대응의 대칭
title_en: Symmetry of the Robinson–Schensted correspondence
aliases: [역치환과 로빈슨–셴스테드 대응, P 와 Q 의 대칭, symmetry theorem for RS, inverse permutation and tableaux]
kind: theorem
field: combinatorics
msc: ["05A05", "05E10"]
level: undergrad
summary: 치환에 로빈슨–셴스테드 대응으로 두 타블로의 쌍을 주면, 역치환에는 두 타블로를 맞바꾼 쌍이 맞는다. 치환을 평면의 점으로 보고, 두 좌표가 함께 커지는 점의 사슬로 첫째 행을 정한 뒤 밀려난 글자의 점집합으로 넘어가는 귀납법으로 증명한다.
requires: [standard-young-tableau, semistandard-young-tableau, young-diagram, row-insertion-into-tableau, robinson-schensted-correspondence, longest-increasing-subsequence-and-first-row, longest-decreasing-subsequence-and-number-of-rows, symmetric-group, inverse-function, mathematical-induction, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: rhoades-increasing-subsequences-viennot-shadows
    loc: "3.2. Shadow sets, Definition 3.2, Definition 3.3, Theorem 3.4 (pp.6–8)"
    checked: original
    note: "출처는 치환의 점 (i, w(i))에서 그림자 선을 그어 두 타블로의 행을 차례로 읽는 Viennot 의 서술을 증명 없이 적는다. 가로 반직선의 높이가 P 의 행이고 세로 반직선의 가로 좌표가 Q 의 행이다. 이 항목의 점집합 Γ_j 는 그림자 선 하나에 놓인 점들에 해당하고 Γ′ 은 출처의 'shadow set' 에 해당한다. 출처도 이 절차를 치환이 아닌 점집합('rook placement')에 쓴다. 이 항목은 선을 그리지 않고 사슬의 길이로 Γ_j 를 정하며 모든 단계를 증명한다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "18. The Robinson-Schensted-Knuth Correspondences, Definition 18.1, Lemma 18.2 (p.27)"
    checked: original
    note: "출처는 행렬 A 에서 열 번호를 읽은 단어와 행 번호를 읽은 단어의 P 를 짝지어 대응을 정의한다. 이 정의에서는 A 를 전치하면 두 타블로가 서로 바뀐다. 두 타블로의 모양이 같다는 Lemma 18.2 의 증명은 그린의 정리로 모양이 행과 열을 맞바꾸어도 변하지 않음을 본다. A 가 치환 하나를 나타내는 0, 1 행렬이면 (3)에서 두 모양이 같다는 말에 해당한다. 이 항목은 둘째 타블로를 새 칸이 생긴 차례로 정하므로 (2), (3)을 따로 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
표준 타블로와 글자의 집합, 글자를 순서대로 바꾸기는 [[standard-young-tableau|표준 영 타블로와 그 개수]]의 것이다. 단어 $w$의 두 타블로 $P(w)$, $Q(w)$와 모양은 [[robinson-schensted-correspondence|로빈슨–셴스테드 대응]]의 것이다. $S_n$은 [[symmetric-group|대칭군]]이고, $\sigma \in S_n$을 단어 $(\sigma(1), \dots, \sigma(n))$으로 읽어 그 두 타블로를 $P(\sigma)$, $Q(\sigma)$로 쓴다. 순서쌍 $c = (i, j)$의 두 좌표를 맞바꾼 $(j, i)$는 [[young-diagram|영 그림과 켤레 분할]]에서와 같이 $c^{T}$로 쓴다.

**점집합의 두 타블로.** 유한집합 $\Gamma \subseteq \mathbb{N} \times \mathbb{N}$의 서로 다른 두 원소가 늘 첫째 좌표도 다르고 둘째 좌표도 다르면, $\Gamma$를 **좌표가 겹치지 않는 점집합**이라 하자. 이 말은 이 항목에서 쓴다. $\Gamma$의 원소를 첫째 좌표가 작은 것부터 $(a_1, b_1), \dots, (a_n, b_n)$이라 하고 $w_\Gamma = (b_1, \dots, b_n)$이라 하자.

- $P(\Gamma) = P(w_\Gamma)$이다.
- $Q(\Gamma)$는 $Q(w_\Gamma)$의 글자 $k$를 $a_k$로 바꾼 타블로이다($1 \le k \le n$). 곧 $b_k$를 넣을 때 생긴 칸에 $a_k$를 적은 것이다.

$\Gamma^{T} = \{c^{T} : c \in \Gamma\}$로 둔다. 이것도 좌표가 겹치지 않는 점집합이다.

다음이 성립한다.

1. (두 타블로) $\Gamma$가 좌표가 겹치지 않는 점집합이면 $P(\Gamma)$와 $Q(\Gamma)$는 모양이 같은 표준 타블로이다. $P(\Gamma)$의 글자의 집합은 $\Gamma$의 둘째 좌표 전체이고 $Q(\Gamma)$의 글자의 집합은 $\Gamma$의 첫째 좌표 전체이다.
2. (점집합의 대칭) $\Gamma$가 좌표가 겹치지 않는 점집합이면 $P(\Gamma^{T}) = Q(\Gamma)$이고 $Q(\Gamma^{T}) = P(\Gamma)$이다.
3. (역치환) $n$이 자연수이고 $\sigma \in S_n$이면
   $$
   \begin{aligned}
   P(\sigma^{-1}) &= Q(\sigma), \\
   Q(\sigma^{-1}) &= P(\sigma)
   \end{aligned}
   $$
   이다. 특히 $\sigma$와 $\sigma^{-1}$의 모양은 같다. $\sigma^{-1}$은 [[inverse-function|역함수]]이다.

(3)은 글자가 서로 다른 단어, 그 가운데 치환의 단어에 대한 말이다. 같은 글자가 있는 단어에서 이것에 해당하는 말은 이 항목이 다루지 않는다.

증명에서 정수의 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 (Z5)–(Z7)을 쓴다.
:::

:::english
Standard tableaux, their sets of letters and order-preserving changes of letters are as in the item on standard Young tableaux. The two tableaux $P(w)$, $Q(w)$ of a word $w$ and its shape are as in the item on the Robinson–Schensted correspondence. $S_n$ is the symmetric group; we read $\sigma \in S_n$ as the word $(\sigma(1), \dots, \sigma(n))$ and write $P(\sigma)$, $Q(\sigma)$ for its two tableaux. As in the item on Young diagrams, $c^{T}$ denotes the pair $(j, i)$ obtained by exchanging the coordinates of $c = (i, j)$.

**The two tableaux of a set of points.** We call a finite set $\Gamma \subseteq \mathbb{N} \times \mathbb{N}$ a **set of points without repeated coordinates** if any two distinct elements of $\Gamma$ differ in the first coordinate and also in the second coordinate. This term is used in this item. Let $(a_1, b_1), \dots, (a_n, b_n)$ be the elements of $\Gamma$ in increasing order of the first coordinate, and let $w_\Gamma = (b_1, \dots, b_n)$.

- $P(\Gamma) = P(w_\Gamma)$.
- $Q(\Gamma)$ is the tableau obtained from $Q(w_\Gamma)$ by replacing the letter $k$ by $a_k$ ($1 \le k \le n$). That is, $a_k$ is written in the cell created when $b_k$ is inserted.

Put $\Gamma^{T} = \{c^{T} : c \in \Gamma\}$. This is again a set of points without repeated coordinates.

The following hold.

1. (The two tableaux) If $\Gamma$ is a set of points without repeated coordinates, then $P(\Gamma)$ and $Q(\Gamma)$ are standard tableaux of the same shape. The set of letters of $P(\Gamma)$ is the set of second coordinates of $\Gamma$, and the set of letters of $Q(\Gamma)$ is the set of first coordinates of $\Gamma$.
2. (Symmetry for sets of points) If $\Gamma$ is a set of points without repeated coordinates, then $P(\Gamma^{T}) = Q(\Gamma)$ and $Q(\Gamma^{T}) = P(\Gamma)$.
3. (Inverse permutation) If $n$ is a natural number and $\sigma \in S_n$, then
   $$
   \begin{aligned}
   P(\sigma^{-1}) &= Q(\sigma), \\
   Q(\sigma^{-1}) &= P(\sigma).
   \end{aligned}
   $$
   In particular, $\sigma$ and $\sigma^{-1}$ have the same shape. Here $\sigma^{-1}$ is the inverse function.

Statement (3) concerns words with distinct letters, namely words of permutations. This item does not treat the corresponding statement for words with repeated letters.

In the proof we use (Z1) of the item on prime numbers and (Z5)–(Z7) accepted in the statement of the well-ordering principle for inequalities between integers.
:::

## 직관

치환 $\sigma$를 평면의 점 $(k, \sigma(k))$들로 그려 봅시다. 가로 좌표는 글자가 들어오는 때이고 세로 좌표는 글자입니다. 역치환의 그림은 이 그림을 대각선으로 접어 가로와 세로를 맞바꾼 것입니다. $P$에는 글자, 곧 세로 좌표가 적히고 $Q$에는 때, 곧 가로 좌표가 적힙니다. 그러니 때와 글자가 똑같은 구실을 한다는 것을 보이면 됩니다.

넣는 절차만 보면 둘의 구실은 전혀 달라 보입니다. 대칭을 드러내는 것은 "넣는 자리"를 달리 말하는 방법입니다. 글자를 첫째 행에 넣는 자리는 그 글자로 끝나는 가장 긴 증가 부분열의 길이였습니다. 점으로 말하면 오른쪽 위로만 올라가며 그 점에 이르는 가장 긴 사슬의 길이입니다. 이 말에는 가로와 세로의 구별이 없습니다.

자리가 같은 점들은 왼쪽 위에서 오른쪽 아래로 늘어섭니다. 그 가운데 가장 낮은 점의 높이가 $P$의 첫째 행에 남고, 가장 왼쪽 점의 가로 좌표가 $Q$의 첫째 행에 적힙니다. 접으면 둘이 바뀝니다. 밀려나는 일도 이웃한 두 점이 만드는 모퉁이로 적으면 접어도 같은 모양이어서, 아래 행으로 내려가며 같은 논증을 되풀이할 수 있습니다.

## 증명

:::idea
점마다 그 점에서 끝나는 가장 긴 사슬의 길이로 점집합을 나눈다. 이 나눔은 좌표를 맞바꾸어도 그대로이고, 나눈 조각에서 두 타블로의 첫째 행을 읽을 수 있다. 첫째 행에서 밀려난 글자와 그때를 짝지은 점집합 $\Gamma'$도 좌표를 맞바꾸는 일과 어울린다. $\Gamma'$은 $\Gamma$보다 작으므로 귀납법을 쓴다.
:::

:::hint
자리가 $j$인 점들을 첫째 좌표의 차례로 늘어놓으면 둘째 좌표는 커지는가, 작아지는가?
:::

:::hint
자리가 $j$인 점들이 차례로 $(a_1, b_1), (a_2, b_2), \dots$이면 때 $a_2$에 무엇이 밀려나는가? 이 순서쌍의 좌표를 맞바꾸면 $\Gamma^{T}$에서 무엇에 해당하는가?
:::

:::proof
**(1)의 증명.** $w_\Gamma$의 글자는 서로 다르므로 로빈슨–셴스테드 대응의 (5)에 의해 $P(\Gamma)$는 글자의 집합이 $\{b_1, \dots, b_n\}$인 표준 타블로이고 $Q(w_\Gamma)$는 모양이 같은 표준 타블로이다. $a_1 < \cdots < a_n$이므로 표준 영 타블로와 그 개수의 (8)에 의해 $Q(\Gamma)$도 글자의 집합이 $\{a_1, \dots, a_n\}$인 표준 타블로이다.

**사슬과 자리.** $\Gamma$의 점 $c = (a_k, b_k)$에 대하여, $w_\Gamma$의 $k$번째 글자를 넣으면서 $1$행에 넣는 자리를 $e_\Gamma(c)$라 하자. $\Gamma$의 점의 열 $c_1, \dots, c_j$에서 첫째 좌표와 둘째 좌표가 모두 순증가하고 $c_j = c$이면 이 열을 $c$에서 끝나는 길이 $j$인 **사슬**이라 하자. 이것은 $w_\Gamma$의 $k$번째 항에서 끝나는 순증가 부분열과 같은 것이므로, [[longest-increasing-subsequence-and-first-row|가장 긴 증가 부분열과 첫째 행]]의 (1)과 (5)에 의해 $e_\Gamma(c)$는 $c$에서 끝나는 사슬의 최대 길이이다. 사슬의 뜻은 두 좌표에 대해 대칭이므로
$$
e_{\Gamma^{T}}(c^{T}) = e_\Gamma(c)
$$
이다. 자연수 $j$마다 $\Gamma_j = \{c \in \Gamma : e_\Gamma(c) = j\}$로 두면 $(\Gamma^{T})_j = (\Gamma_j)^{T}$이다.

**$\Gamma_j$의 점의 차례.** $\Gamma_j$가 공집합이 아니라 하고 그 점을 첫째 좌표가 작은 것부터 $(a^{(1)}, b^{(1)}), \dots, (a^{(m)}, b^{(m)})$이라 하자($m = |\Gamma_j|$). 그러면
$$
b^{(1)} > b^{(2)} > \cdots > b^{(m)}
$$
이다. $i < i'$이고 $b^{(i)} < b^{(i')}$이면 $(a^{(i)}, b^{(i)})$에서 끝나는 길이 $j$인 사슬에 $(a^{(i')}, b^{(i')})$을 붙여 길이가 $j + 1$인 사슬을 얻어 $e_\Gamma$의 값이 $j$라는 것에 어긋나기 때문이다(둘째 좌표는 서로 다르다). 따라서 둘째 좌표가 작은 것부터 늘어놓으면 차례가 거꾸로 된다.

**첫째 행.** $1$행의 자리 $j$에는 $\Gamma_j$의 점의 둘째 좌표가 때 $a^{(1)}, \dots, a^{(m)}$에 차례로 놓인다. 여기서 때는 넣는 글자의 첫째 좌표로 부른다. 자리 $j$가 처음 생기는 때는 $a^{(1)}$이고, 다 넣은 뒤 남는 글자는 마지막에 놓인 $b^{(m)}$이다. 따라서 $\Gamma_j \ne \emptyset$인 것은 정확히 $1$행에 $j$번째 칸이 있을 때이고, 그때
$$
\begin{aligned}
P(\Gamma)(1, j) &= b^{(m)}, \\
Q(\Gamma)(1, j) &= a^{(1)}
\end{aligned}
$$
이다. 곧 $P(\Gamma)(1, j)$는 $\Gamma_j$의 점의 둘째 좌표 가운데 가장 작은 것이고, $Q(\Gamma)(1, j)$는 첫째 좌표 가운데 가장 작은 것이다. 이것을 $\Gamma^{T}$에 쓰면 $(\Gamma^{T})_j = (\Gamma_j)^{T}$이므로, $P(\Gamma^{T})(1, j)$는 $\Gamma_j$의 점의 첫째 좌표 가운데 가장 작은 것, 곧 $Q(\Gamma)(1, j)$이다. 그러므로 $P(\Gamma^{T})$와 $Q(\Gamma)$의 $1$행은 같다.

**밀려난 점집합.** $\Gamma_j$의 점 $(a^{(i+1)}, b^{(i+1)})$의 글자를 넣을 때($1 \le i < m$) 자리 $j$에 있던 $b^{(i)}$이 밀려난다. $(a^{(1)}, b^{(1)})$의 글자를 넣을 때는 밀려난 글자가 없다. $\Gamma_j \ne \emptyset$인 모든 $j$와 $1 \le i < |\Gamma_j|$인 모든 $i$에 대하여 이렇게 얻은 순서쌍 $(a^{(i+1)}, b^{(i)})$ 전체의 집합을 $\Gamma'$이라 하자. 첫째 좌표는 $\Gamma$의 서로 다른 점의 첫째 좌표이고 둘째 좌표도 서로 다른 점의 둘째 좌표이므로 $\Gamma'$은 좌표가 겹치지 않는 점집합이다.

$\Gamma'$의 점을 첫째 좌표의 차례로 읽으면 때와 그때 밀려난 글자이므로, $w_{\Gamma'}$은 $w_\Gamma$의 $1$행에서 밀려난 글자의 단어이다. [[longest-decreasing-subsequence-and-number-of-rows|가장 긴 감소 부분열과 행의 개수]]의 (1)의 (ii)에 의해 $\overline{P(\Gamma)} = P(\Gamma')$이다. 윗줄은 [[row-insertion-into-tableau|타블로에 넣기]]의 (6)의 첫째 행을 뗀 타블로이고, 표준 타블로는 [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 (1)에 의해 준표준이므로 $Q(\Gamma)$에도 쓸 수 있다. $w_{\Gamma'}$의 $s$번째 글자가 밀려난 단계가 $t_s$이면 $\Gamma'$의 $s$번째 점의 첫째 좌표는 $a_{t_s}$이다. 따라서 같은 (1)의 (iii)에 의해 $\overline{Q(\Gamma)} = Q(\Gamma')$이다.

이제 $(\Gamma^{T})' = (\Gamma')^{T}$임을 보인다. $(\Gamma^{T})_j = (\Gamma_j)^{T}$의 점을 첫째 좌표가 작은 것부터 적으면 $(b^{(m)}, a^{(m)}), \dots, (b^{(1)}, a^{(1)})$이다. 이 차례에서 이웃한 두 점 $(b^{(i+1)}, a^{(i+1)})$, $(b^{(i)}, a^{(i)})$이 주는 순서쌍은 뒤의 점의 첫째 좌표와 앞의 점의 둘째 좌표를 짝지은 $(b^{(i)}, a^{(i+1)})$이고, 이것은 $(a^{(i+1)}, b^{(i)})^{T}$이다. 모든 $j$와 $i$에서 그러므로 두 집합은 같다.

**(2)의 증명.** $|\Gamma| = n$에 대한 [[mathematical-induction|귀납법]]으로 $P(\Gamma^{T}) = Q(\Gamma)$를 보인다. $n = 0$이면 둘 다 빈 타블로이다. $n \ge 1$이고 점이 $n$개보다 적은 점집합에서 성립한다고 하자. $\Gamma_1$은 첫째 좌표가 가장 작은 점을 품으므로 공집합이 아니고, 공집합이 아닌 $\Gamma_j$마다 점보다 순서쌍이 하나 적으므로 $|\Gamma'| < n$이다. 앞에서 보인 등식과 귀납 가정에 의해
$$
\begin{aligned}
\overline{P(\Gamma^{T})} &= P\bigl((\Gamma^{T})'\bigr) = P\bigl((\Gamma')^{T}\bigr) \\
&= Q(\Gamma') = \overline{Q(\Gamma)}
\end{aligned}
$$
이다. $P(\Gamma^{T})$와 $Q(\Gamma)$는 $1$행이 같고 $2$행부터도 같으므로 같다. 이것을 $\Gamma^{T}$에 쓰면 $(\Gamma^{T})^{T} = \Gamma$이므로 $P(\Gamma) = Q(\Gamma^{T})$이다.

**(3)의 증명.** $\Gamma = \{(k, \sigma(k)) : 1 \le k \le n\}$은 $\sigma$가 단사이므로 좌표가 겹치지 않는 점집합이다. $a_k = k$이므로 $P(\Gamma) = P(\sigma)$이고 $Q(\Gamma) = Q(\sigma)$이다. $\Gamma^{T} = \{(\sigma(k), k) : 1 \le k \le n\}$은 $\sigma^{-1}$에서 같은 방법으로 얻는 점집합이다. (2)를 쓴다.
:::

## 예시와 반례

:::example[$(3, 1, 4, 2)$와 그 역치환 $(2, 4, 1, 3)$]
$\sigma$의 단어가 $(3, 1, 4, 2)$이면 점은 $(1, 3), (2, 1), (3, 4), (4, 2)$입니다. 넣는 자리는 차례로 $1, 1, 2, 2$이므로 $\Gamma_1 = \{(1, 3), (2, 1)\}$이고 $\Gamma_2 = \{(3, 4), (4, 2)\}$입니다. 첫째 행은 $P$에서 $1, 2$, $Q$에서 $1, 3$이고, 밀려난 점집합은 $\Gamma' = \{(2, 3), (4, 4)\}$입니다.
$$
P(\sigma) = \begin{array}{cc} 1 & 2 \\ 3 & 4 \end{array}
\qquad
Q(\sigma) = \begin{array}{cc} 1 & 3 \\ 2 & 4 \end{array}
$$
역치환의 단어 $(2, 4, 1, 3)$을 넣으면 첫째 타블로가 $Q(\sigma)$, 둘째 타블로가 $P(\sigma)$가 됩니다.
:::

:::example[항등치환과 거꾸로 적은 치환]
항등치환에서는 점마다 자리가 달라 $\Gamma'$이 공집합이고, $P$와 $Q$는 모두 한 행 $1, \dots, n$입니다. $(n, \dots, 2, 1)$에서는 모든 점의 자리가 $1$이고 $P$와 $Q$는 모두 한 열입니다. 두 치환은 자기 자신이 역치환이고 두 타블로가 같습니다. $n = 1$이면 두 치환은 같은 것입니다.
:::

:::counterexample[둘째 타블로로 나올 수 없는 $P(1, 1)$]
단어 $(1, 1)$의 첫째 타블로는 한 행 $1, 1$입니다. 둘째 타블로 $Q$에는 $1, \dots, n$이 한 번씩 적히므로, 두 타블로를 맞바꾼 쌍은 어떤 단어의 쌍도 아닙니다. 점으로 그리면 $(1, 1)$과 $(2, 1)$의 둘째 좌표가 겹칩니다. (2)에서 좌표가 겹치지 않는다는 가정이 필요한 까닭입니다.
:::

## 확인 질문

:::check[$P(\sigma)$와 $Q(\sigma)$의 첫째 행이 $1, 2, 3$과 $1, 2, 4$이고 둘째 행이 $4$와 $3$이면, $\sigma$와 $\sigma^{-1}$의 단어는 무엇인가?]
$Q$에서 $4$는 첫째 행 끝에 있으므로 마지막 글자는 $3$입니다. $3$이 있는 칸은 둘째 행이므로 $4$를 떼어 첫째 행 $1, 2$로 되돌리면 $2$가 나오고 $1, 4$가 남습니다. 따라서 $\sigma$의 단어는 $(1, 4, 2, 3)$이고 $\sigma^{-1}$의 단어는 $(1, 3, 4, 2)$입니다. 뒤의 단어를 넣으면 첫째 타블로의 첫째 행은 $1, 2, 4$, 둘째 행은 $3$입니다.
:::

:::check[$\sigma$와 $\sigma^{-1}$의 가장 긴 순증가 부분열의 길이는 늘 같은가?]
같습니다. (3)에 의해 두 치환의 모양이 같고, 그 첫째 항이 가장 긴 순증가 부분열의 길이이기 때문입니다. 점으로 보면 사슬을 접은 것이 다시 사슬이라는 말입니다.
:::
