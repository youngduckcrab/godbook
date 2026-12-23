---
title: 땋임 낱말의 닫힘
title_en: The Closure of a Braid Word
aliases: [닫힌 땋임, 땋임의 닫힘, 땋임 낱말, closed braid, closure of a braid, braid word, braid closure]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "20F36"]
level: undergrad
summary: 땋임군의 생성원과 그 역원을 늘어놓은 낱말에서 같은 자리의 위 끝과 아래 끝을 이어 연환 다이어그램을 만든다. 성분의 수가 땋임의 치환의 궤도의 수이고 꼬임수가 지수 합이라는 것, 낱말을 돌리거나 뒤집거나 부호를 바꿀 때 다이어그램이 어떻게 바뀌는지, 닫힘이 언제나 평면 다이어그램이라는 것을 증명한다.
requires: [set, function, function-composition, inverse-function, injective-surjective-bijective, cartesian-product, mathematical-induction, finite-set, number-of-elements-is-unique, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, symmetric-group, cycle-permutation, orbits-of-a-permutation, transposition-changes-orbit-count, first-return-permutation, braid-group, link-diagram, link-diagram-examples, mirror-reverse-crossing-change, writhe, components-of-a-graph, faces-of-a-diagram, planar-diagram, jones-polynomial-examples]
proof: full
sources:
  - ref: abad-braid-group-representations
    loc: "3.3절 Braids, knots and the Alexander Conway polynomial, p. 11"
    checked: original
    note: "출처는 땋임의 가닥을 이어 연환을 만드는 조작을 'closure of a braid'라 하고 그림으로 보인다. 방향은 가닥이 아래로 흐른다고 정한다. 이 항목은 그림 대신 자리와 차례로 다음 통과를 정한다. (1)–(5)의 진술은 이 쪽에 없다."
  - ref: birman-brendle-braids-survey
    loc: "2.1절 Closed braids, Figure 3, pp. 12–13; 4.3절의 Example 4.1, p. 49"
    checked: original
    note: "출처는 땋임의 평면 그림에서 끝을 이어 붙이고 모든 가닥이 축을 시계 반대 방향으로 돌도록 방향을 준다. 결과를 'closure of X'라 하고 b(X) 로 쓴다. 이 항목의 기호는 clos 이다. Example 4.1 은 σ_1^3 의 닫힘이 오른손 세잎매듭이고 3가닥 땋임 σ_1σ_2^{-1}σ_1σ_2^{-1} 의 닫힘이 8자매듭이라고 적는다. 앞의 것은 (6)의 (i)의 예이고, (6)의 (ii)의 낱말은 뒤의 것의 부호를 모두 바꾼 것이다."
  - ref: przytycki-graphs-and-links
    loc: "V장 6절 Coefficients of Jones-Conway polynomial, Corollary V.6.8, p. 82; 각주 27, p. 96"
    checked: original
    note: "출처는 가닥이 k 개인 닫힌 땋임의 다이어그램에 사이페르트 원이 정확히 k 개라는 것을 써서 땋임 지표의 아래 한계를 적는다. 각주 27은 양의 땋임의 교차점을 옛 문헌은 음으로, 이 책은 양으로 정한다고 적는다. 이 항목도 σ_i 의 교차점을 양으로 정한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
땋임군 $\mathfrak{B}_n$과 $\sigma_i$, 지수 합 $\operatorname{es}$, 치환 $\operatorname{perm}$은 [[braid-group|땋임군]]의 것이고, 다이어그램, 통과의 집합 $P_C$, 통과 $c_o$, $c_u$, 성분의 수, 동형 $h$와 $\hat h$는 [[link-diagram|연환 다이어그램]]의 것이다. $\operatorname{Orb}(\sigma)$는 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]], $\sigma_{\downarrow A}$는 [[first-return-permutation|처음 돌아오는 치환]]의 것이다. $n$은 자연수이다.

**땋임 낱말.** $r \ge 0$이고 $1 \le c \le r$인 $c$마다 $i_c \in \{1, \dots, n - 1\}$과 $\varepsilon_c \in \{1, -1\}$이 정해진 열을 길이 $r$인 **$n$가닥 땋임 낱말**(braid word on $n$ strands)이라 하고
$$
\mathbf{b} = \sigma_{i_1}^{\varepsilon_1} \sigma_{i_2}^{\varepsilon_2} \cdots \sigma_{i_r}^{\varepsilon_r}
$$
로 적는다. 낱말은 기호의 열이다. $\sigma_1\sigma_1^{-1}$은 길이가 $2$인 낱말이고 빈 낱말과 다르다. $\mathfrak{B}_n$에서 이 곱을 셈한 땋임을 $\beta(\mathbf{b})$로 쓴다. 두 $n$가닥 낱말 $\mathbf{u}$, $\mathbf{v}$를 이어 적은 낱말을 $\mathbf{u}\mathbf{v}$로 쓴다.

**자리.** 땋임을 위에서 아래로 그린다고 읽는다. $c$번째 글자는 $i_c$번째 자리와 $i_c + 1$번째 자리의 두 가닥을 엇갈리게 한다. $C = \{1, \dots, r\}$이라 하고, 통과 $p \in P_C$가 **들어오는 자리** $\mathsf{en}(p)$와 **나가는 자리** $\mathsf{ex}(p)$를 다음 표로 정한다.

| | $\varepsilon_c = 1$ | $\varepsilon_c = -1$ |
|---|---|---|
| $\mathsf{en}(c_o)$, $\mathsf{ex}(c_o)$ | $i_c$, $i_c + 1$ | $i_c + 1$, $i_c$ |
| $\mathsf{en}(c_u)$, $\mathsf{ex}(c_u)$ | $i_c + 1$, $i_c$ | $i_c$, $i_c + 1$ |

교차점 $c$가 $i_c$와 $i_c + 1$을 **쓴다**고 말한다. 어느 교차점도 쓰지 않는 자리의 개수를 $k_{\mathbf{b}}$라 한다.

**닫힘.** 맨 아래의 $j$번째 자리에서 맨 위의 $j$번째 자리로 돌아온다고 정한다. $r \ge 1$일 때, $X = C \times \{1, \dots, n\}$의 원소 $(c, j)$를 "$c$번째 글자 바로 앞의 $j$번째 자리"로 읽고, 함수 $N_{\mathbf{b}} : X \to X$를
$$
N_{\mathbf{b}}(c, j) = (c^+, s_c(j))
$$
로 정한다. 여기서 $s_c = (i_c\ \ i_c{+}1)$은 호환이고, $c < r$이면 $c^+ = c + 1$, $r^+ = 1$이다. $A = \{(c, j) \in X : c\text{가 }j\text{를 쓴다}\}$라 하고, $c$의 통과 $p$를 $(c, \mathsf{en}(p))$로 보내는 함수를 $\eta : P_C \to A$라 하자. $\mathbf{b}$의 **닫힘**(closure)을
$$
\begin{aligned}
\operatorname{clos}(\mathbf{b}) &= (C, \varepsilon, \nu, k_{\mathbf{b}}), \\
\nu &= \eta^{-1} \circ (N_{\mathbf{b}})_{\downarrow A} \circ \eta
\end{aligned}
$$
로 정한다. $r = 0$이면 $\operatorname{clos}(\mathbf{b})$는 교차점이 없고 교차점 없는 원이 $n$개인 다이어그램이다. 같은 열을 $n$보다 많은 가닥의 낱말로 보면 닫힘이 달라진다. 가닥이 하나 늘 때마다 교차점 없는 원이 하나 는다.

다음이 성립한다. $\mathbf{b}$는 길이 $r$인 $n$가닥 땋임 낱말이고 $\beta = \beta(\mathbf{b})$이다.

1. (다음 통과) $\operatorname{clos}(\mathbf{b})$는 교차점이 $r$개인 다이어그램이다. $p$가 $c$의 통과이고 $j = \mathsf{ex}(p)$라 하자. $c + 1, \dots, r, 1, \dots, c$를 이 차례로 볼 때 $j$를 쓰는 첫 교차점이 $d$이면, $\nu(p)$는 $d$의 두 통과 가운데 들어오는 자리가 $j$인 것이다. $d = c$일 수도 있다.
2. (성분의 수와 꼬임수) $\operatorname{clos}(\mathbf{b})$의 성분의 수는 $|\operatorname{Orb}(\operatorname{perm}(\beta))|$이다. 특히 $\operatorname{clos}(\mathbf{b})$가 매듭 다이어그램인 것은 정확히 $\operatorname{perm}(\beta)$의 궤도가 하나일 때이다. [[writhe|꼬임수]]는 $\operatorname{wr}(\operatorname{clos}(\mathbf{b})) = \operatorname{es}(\beta)$이다.
3. (돌리기) $\mathbf{u}$, $\mathbf{v}$가 $n$가닥 땋임 낱말이면 $\operatorname{clos}(\mathbf{u}\mathbf{v})$와 $\operatorname{clos}(\mathbf{v}\mathbf{u})$는 동형이다.
4. (두 조작) $D^{\times}$와 $D^{\mathsf r}$은 [[mirror-reverse-crossing-change|거울상, 뒤집기, 교차점 바꾸기]]의 것이다.
   - (i) $\mathbf{b}$의 모든 $\varepsilon_c$를 $-\varepsilon_c$로 바꾼 낱말의 닫힘은 $\operatorname{clos}(\mathbf{b})^{\times}$이다.
   - (ii) $\mathbf{b}$를 거꾸로 적고 모든 $i_c$를 $n - i_c$로 바꾼 낱말의 닫힘은 $\operatorname{clos}(\mathbf{b})^{\mathsf r}$과 동형이다.
5. (조각과 면) $I = \{i_1, \dots, i_r\}$이라 하고, $i \in I$이고 $i - 1 \notin I$인 $i$의 개수를 $m$이라 하자. $\operatorname{clos}(\mathbf{b})$의 [[faces-of-a-diagram|조각]]은 $m$개, 면은 $r + 2m$개이다. 따라서 $\operatorname{clos}(\mathbf{b})$는 언제나 [[planar-diagram|평면 다이어그램]]이다.
6. (예) $T_m$, $F$, $W$, $B$는 [[jones-polynomial-examples|존스 다항식의 계산]]의 다이어그램이다.
   - (i) $m \ge 1$이면 $2$가닥 낱말 $\sigma_1^m$($\sigma_1$을 $m$번 적은 것)의 닫힘은 $T_m$이다. 특히 $\sigma_1\sigma_1\sigma_1$의 닫힘은 오른손 세잎매듭의 다이어그램이다.
   - (ii) $3$가닥 낱말 $\sigma_1^{-1}\sigma_2\sigma_1^{-1}\sigma_2$의 닫힘은 $F$와 동형이다.
   - (iii) $3$가닥 낱말 $\sigma_1\sigma_2^{-1}\sigma_1\sigma_2^{-1}\sigma_2^{-1}$의 닫힘은 $W$이고, $\sigma_1\sigma_2^{-1}\sigma_1\sigma_2^{-1}\sigma_1\sigma_2^{-1}$의 닫힘은 $B$이다.

증명에서 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
The braid group $\mathfrak{B}_n$, the $\sigma_i$, the exponent sum $\operatorname{es}$ and the permutation $\operatorname{perm}$ are those of the braid group, and diagrams, the set of passes $P_C$, the passes $c_o$, $c_u$, the number of components, isomorphisms $h$ and $\hat h$ are those of link diagrams. $\operatorname{Orb}(\sigma)$ is the set of all orbits of a permutation, and $\sigma_{\downarrow A}$ is the first-return permutation. $n$ is a natural number.

**Braid words.** A sequence in which $r \ge 0$ and, for each $c$ with $1 \le c \le r$, an index $i_c \in \{1, \dots, n - 1\}$ and a sign $\varepsilon_c \in \{1, -1\}$ are given is called a **braid word on $n$ strands** of length $r$, written
$$
\mathbf{b} = \sigma_{i_1}^{\varepsilon_1} \sigma_{i_2}^{\varepsilon_2} \cdots \sigma_{i_r}^{\varepsilon_r}.
$$
A word is a sequence of symbols: $\sigma_1\sigma_1^{-1}$ is a word of length $2$, different from the empty word. The braid obtained by computing this product in $\mathfrak{B}_n$ is written $\beta(\mathbf{b})$. The word obtained by writing two words $\mathbf{u}$, $\mathbf{v}$ on $n$ strands one after the other is written $\mathbf{u}\mathbf{v}$.

**Positions.** We read a braid as drawn from top to bottom. The $c$-th letter crosses the strands in positions $i_c$ and $i_c + 1$. Let $C = \{1, \dots, r\}$, and define the position $\mathsf{en}(p)$ at which a pass $p \in P_C$ **enters** and the position $\mathsf{ex}(p)$ at which it **leaves** by the following table.

| | $\varepsilon_c = 1$ | $\varepsilon_c = -1$ |
|---|---|---|
| $\mathsf{en}(c_o)$, $\mathsf{ex}(c_o)$ | $i_c$, $i_c + 1$ | $i_c + 1$, $i_c$ |
| $\mathsf{en}(c_u)$, $\mathsf{ex}(c_u)$ | $i_c + 1$, $i_c$ | $i_c$, $i_c + 1$ |

We say that the crossing $c$ **uses** $i_c$ and $i_c + 1$. The number of positions used by no crossing is denoted by $k_{\mathbf{b}}$.

**Closure.** From position $j$ at the bottom we return to position $j$ at the top. For $r \ge 1$, read an element $(c, j)$ of $X = C \times \{1, \dots, n\}$ as "position $j$ just before the $c$-th letter", and define $N_{\mathbf{b}} : X \to X$ by
$$
N_{\mathbf{b}}(c, j) = (c^+, s_c(j)),
$$
where $s_c = (i_c\ \ i_c{+}1)$ is a transposition, $c^+ = c + 1$ if $c < r$, and $r^+ = 1$. Let $A = \{(c, j) \in X : c \text{ uses } j\}$, and let $\eta : P_C \to A$ send a pass $p$ of $c$ to $(c, \mathsf{en}(p))$. The **closure** of $\mathbf{b}$ is
$$
\begin{aligned}
\operatorname{clos}(\mathbf{b}) &= (C, \varepsilon, \nu, k_{\mathbf{b}}), \\
\nu &= \eta^{-1} \circ (N_{\mathbf{b}})_{\downarrow A} \circ \eta.
\end{aligned}
$$
If $r = 0$, then $\operatorname{clos}(\mathbf{b})$ is the diagram with no crossings and $n$ crossingless circles. If the same sequence is regarded as a word on more than $n$ strands, the closure changes: each additional strand adds one crossingless circle.

The following hold. Here $\mathbf{b}$ is a braid word on $n$ strands of length $r$ and $\beta = \beta(\mathbf{b})$.

1. (The next pass) $\operatorname{clos}(\mathbf{b})$ is a diagram with $r$ crossings. Let $p$ be a pass of $c$ and $j = \mathsf{ex}(p)$. If $d$ is the first crossing using $j$ in the order $c + 1, \dots, r, 1, \dots, c$, then $\nu(p)$ is the one of the two passes of $d$ that enters at $j$. Possibly $d = c$.
2. (Number of components and writhe) The number of components of $\operatorname{clos}(\mathbf{b})$ is $|\operatorname{Orb}(\operatorname{perm}(\beta))|$. In particular $\operatorname{clos}(\mathbf{b})$ is a knot diagram exactly when $\operatorname{perm}(\beta)$ has one orbit. The writhe is $\operatorname{wr}(\operatorname{clos}(\mathbf{b})) = \operatorname{es}(\beta)$.
3. (Rotation) If $\mathbf{u}$ and $\mathbf{v}$ are braid words on $n$ strands, then $\operatorname{clos}(\mathbf{u}\mathbf{v})$ and $\operatorname{clos}(\mathbf{v}\mathbf{u})$ are isomorphic.
4. (Two operations) $D^{\times}$ and $D^{\mathsf r}$ are the diagram with all crossings changed and the reverse.
   - (i) The closure of the word obtained from $\mathbf{b}$ by replacing every $\varepsilon_c$ by $-\varepsilon_c$ is $\operatorname{clos}(\mathbf{b})^{\times}$.
   - (ii) The closure of the word obtained by writing $\mathbf{b}$ backwards and replacing every $i_c$ by $n - i_c$ is isomorphic to $\operatorname{clos}(\mathbf{b})^{\mathsf r}$.
5. (Pieces and faces) Let $I = \{i_1, \dots, i_r\}$, and let $m$ be the number of $i$ with $i \in I$ and $i - 1 \notin I$. Then $\operatorname{clos}(\mathbf{b})$ has $m$ pieces and $r + 2m$ faces. Hence $\operatorname{clos}(\mathbf{b})$ is always a planar diagram.
6. (Examples) $T_m$, $F$, $W$, $B$ are the diagrams of the item on computing Jones polynomials.
   - (i) For $m \ge 1$ the closure of the word $\sigma_1^m$ on $2$ strands ($\sigma_1$ written $m$ times) is $T_m$. In particular the closure of $\sigma_1\sigma_1\sigma_1$ is the diagram of the right-handed trefoil.
   - (ii) The closure of the word $\sigma_1^{-1}\sigma_2\sigma_1^{-1}\sigma_2$ on $3$ strands is isomorphic to $F$.
   - (iii) The closure of the word $\sigma_1\sigma_2^{-1}\sigma_1\sigma_2^{-1}\sigma_2^{-1}$ on $3$ strands is $W$, and the closure of $\sigma_1\sigma_2^{-1}\sigma_1\sigma_2^{-1}\sigma_1\sigma_2^{-1}$ is $B$.

The proof uses the laws of arithmetic and order for integers accepted in (Z1) and (Z5)–(Z7), and the accepted fact that sums and differences of integers are integers.
:::

## 직관

땋은 머리카락의 위 끝과 아래 끝을 바깥쪽으로 돌려 이어 붙인다고 합시다. 첫째 자리의 끝끼리, 둘째 자리의 끝끼리 잇습니다. 그러면 끝이 모두 없어지고 고리로 된 연환이 하나 남습니다. 이 연환이 땋임의 닫힘입니다.

정의에서 하는 일은 이 고리를 따라 걷는 것뿐입니다. 한 교차점을 지나면 어느 자리로 나왔는지 봅니다. 그 자리를 따라 곧장 내려가다가 그 자리를 쓰는 교차점을 처음 만나면 그것이 다음 통과입니다. 바닥에 닿으면 같은 자리의 꼭대기에서 다시 시작합니다. (1)이 이 말을 그대로 적은 것이고, 예를 손으로 셈할 때는 이것만 있으면 됩니다. 아무 교차점도 쓰지 않는 자리의 가닥은 혼자 닫혀서 교차점 없는 원이 됩니다.

성분의 수는 치환만 보면 압니다. 맨 위 $j$번째 자리에서 출발해 한 바퀴를 돌면 땋임이 데려다준 자리에 와 있습니다. 여러 바퀴를 돌아 출발한 자리로 오면 성분 하나를 다 걸은 것입니다. 그래서 성분은 치환의 궤도와 짝이 맞습니다.

(5)는 땋임이 종이에 그려진 그림이라는 것을 셈으로 확인한 것입니다. 이웃한 두 자리 사이의 세로로 긴 틈을 생각합시다. 그 틈의 양쪽 두 가닥이 엇갈릴 때마다 틈은 위와 아래로 끊깁니다. 닫힌 그림에서는 $i$번째 틈이 $\sigma_i^{\pm 1}$의 개수만큼의 칸으로 나뉘고, 칸 하나가 면 하나입니다. 여기에 엇갈리는 가닥 묶음마다 맨 왼쪽과 맨 오른쪽에 면이 하나씩 더 있습니다.

닫힘을 다시 풀어 땋임으로 돌아가는 방법은 정의에 들어 있지 않습니다. 낱말이 다르면 닫힘도 대개 다른 다이어그램이고, 서로 다른 낱말의 닫힘이 동치인지는 따로 물어야 합니다.

## 증명

:::idea
$N_{\mathbf{b}}$는 자리 하나를 한 층씩 내려보내는 치환이고, $\nu$는 그것을 교차점이 있는 곳에서만 본 처음 돌아오는 치환이다. 그래서 궤도의 개수와 돌리기와 뒤집기는 $N_{\mathbf{b}}$에서 확인하면 된다. 면은 교차점의 네 모서리에 오른쪽, 앞, 왼쪽, 뒤라는 이름을 붙이면 면 치환이 틈마다 따로 움직인다는 것이 보이고, 그때 궤도를 앞 모서리의 개수로 센다.
:::

:::hint
$N_{\mathbf{b}}^{\,r}(1, j)$를 셈해 봅시다. $s_r \circ \cdots \circ s_1$과 $\operatorname{perm}(\beta)$는 어떤 관계일까요?
:::

:::hint
교차점 $c$의 모서리 가운데 앞의 것에서 면 치환을 한 번 하면, 자리 $i_c$를 쓰는 다음 교차점의 어느 모서리로 갈까요? 그 교차점의 번호가 $i_c$인 경우와 $i_c - 1$인 경우를 나누어 봅시다.
:::

:::proof
$r \ge 1$일 때 $N = N_{\mathbf{b}}$로 줄여 쓴다. $c$의 두 통과의 들어오는 자리는 $i_c$와 $i_c + 1$을 한 번씩 준다. 따라서 $\eta : P_C \to A$는 전단사이다. 표에서 $c$의 모든 통과 $p$에 대하여
$$
\mathsf{ex}(p) = s_c(\mathsf{en}(p)) \qquad (\ast)
$$
이다. $N$은 $(c^+, j)$를 $(c, s_c(j))$로 보내는 함수를 역함수로 갖는 $X$의 치환이다. $c$가 $j$를 쓰지 않으면 $s_c(j) = j$이다.

다음 사실을 거듭 쓴다. $\mu : X \to X'$이 유한집합 사이의 전단사이고 $\sigma \in S_X$, $\sigma' \in S_{X'}$이 $\mu\sigma = \sigma'\mu$를 만족하며 $A \subseteq X$이면
$$
\mu \circ \sigma_{\downarrow A} = \sigma'_{\downarrow \mu(A)} \circ \mu|_A \qquad (\ddagger)
$$
이다. $\mu|_A$는 $\mu$를 $A$로 제한한 함수이다. 모든 $m$에서 $\sigma'^m(\mu(x)) = \mu(\sigma^m(x))$이므로 $\sigma'^m(\mu(x)) \in \mu(A)$인 것은 정확히 $\sigma^m(x) \in A$일 때이고, 두 처음 돌아오는 시각이 같기 때문이다.

**(1)** $r = 0$이면 $n \ge 1$이므로 다이어그램이다. $r \ge 1$이면 $C \ne \emptyset$이고 $k_{\mathbf{b}} \ge 0$이며, 처음 돌아오는 치환의 (2)에 의해 $\nu$는 $P_C$의 치환이다. 따라서 $\operatorname{clos}(\mathbf{b})$는 다이어그램이다. $p$, $c$, $j$가 진술과 같다고 하자. ($\ast$)에 의해 $N(\eta(p)) = (c^+, j)$이다. $j$를 쓰지 않는 교차점 $c'$에서는 $N(c', j) = (c'^+, j)$이다. 그러므로 $N$을 거듭 적용하면 $j$를 쓰는 교차점을 만날 때까지 $(c^+, j), (c^{++}, j), \dots$로 나아간다. $c$ 자신이 $j$를 쓰므로 늦어도 $r$걸음 안에 $j$를 쓰는 첫 교차점 $d$에서 $(d, j) \in A$에 이르고, 그 전에는 $A$에 들지 않는다. 처음 돌아오는 치환의 (1)의 (iii)에 의해 $N_{\downarrow A}(\eta(p)) = (d, j)$이고, $\nu(p) = \eta^{-1}(d, j)$는 $d$의 통과 가운데 들어오는 자리가 $j$인 것이다.

**(2)** $r = 0$이면 $\beta = e$이고 $\operatorname{perm}(\beta)$는 항등치환이므로 궤도가 $n$개이다. 성분의 수도 $n$이다. $r \ge 1$이라 하자.

$Y = \{1\} \times \{1, \dots, n\}$이라 하자. $N$을 한 번 할 때마다 첫째 성분이 $1, 2, \dots, r, 1, \dots$로 돌므로, $N$의 모든 궤도는 $Y$와 만나고 $N_{\downarrow Y}(1, j) = N^r(1, j) = (1, (s_r \circ \cdots \circ s_1)(j))$이다. 처음 돌아오는 치환의 (4)에 의해 $|\operatorname{Orb}(N)| = |\operatorname{Orb}(s_r \circ \cdots \circ s_1)|$이다. 호환은 자기 자신이 역원이므로
$$
\begin{aligned}
s_r \circ \cdots \circ s_1 &= (s_1 \circ \cdots \circ s_r)^{-1} \\
&= \operatorname{perm}(\beta)^{-1}
\end{aligned}
$$
이다. [[orbits-of-a-permutation|치환의 궤도]]의 (3)에 의해 역치환의 궤도는 원래 치환의 궤도와 같다. 따라서 $|\operatorname{Orb}(N)| = |\operatorname{Orb}(\operatorname{perm}(\beta))|$이다.

$j$가 어느 교차점도 쓰지 않는 자리이면 $C \times \{j\}$는 $N$의 궤도이고 $A$와 만나지 않는다. 거꾸로 $N$의 궤도 $O$가 $A$와 만나지 않으면, $O$의 원소에서는 $N$이 둘째 성분을 바꾸지 않으므로 $O = C \times \{j\}$ 꼴이고 $j$는 쓰이지 않는 자리이다. 따라서 $A$와 만나지 않는 궤도는 $k_{\mathbf{b}}$개이고, 처음 돌아오는 치환의 (4)에 의해 $|\operatorname{Orb}(N_{\downarrow A})| = |\operatorname{Orb}(N)| - k_{\mathbf{b}}$이다. $\eta$로 옮기면 $\nu$의 궤도의 개수도 이 수이다. 성분의 수는 $|\operatorname{Orb}(\nu)| + k_{\mathbf{b}} = |\operatorname{Orb}(N)|$이다.

꼬임수는 교차점의 부호의 합 $\varepsilon_1 + \cdots + \varepsilon_r$이고([[writhe|꼬임수]]), 이것은 땋임군의 (3)에 의해 $\operatorname{es}(\beta)$이다.

**(3)** $\mathbf{u}$나 $\mathbf{v}$가 빈 낱말이면 두 낱말이 같다. 두 낱말의 길이를 $s, t \ge 1$이라 하고, $h : \{1, \dots, s + t\} \to \{1, \dots, s + t\}$를 $c > s$이면 $h(c) = c - s$, $c \le s$이면 $h(c) = c + t$로 정한다. $h$는 전단사이고 $h(c^+) = h(c)^+$이며, $\mathbf{u}\mathbf{v}$의 $c$번째 글자는 $\mathbf{v}\mathbf{u}$의 $h(c)$번째 글자와 같다. 그러므로 부호가 맞고, 쓰이는 자리가 같아 교차점 없는 원의 개수도 같다. $\mu(c, j) = (h(c), j)$로 두면 $\mu N_{\mathbf{u}\mathbf{v}} = N_{\mathbf{v}\mathbf{u}}\mu$이고 $\mu$는 $A$를 $\mathbf{v}\mathbf{u}$의 $A$로, $\mu\eta$는 $\eta\hat h$로 옮긴다. ($\ddagger$)에 의해 $\hat h$는 두 다음 통과를 서로 옮긴다. 따라서 $h$는 동형이다.

**(4)** $r = 0$이면 두 낱말이 모두 빈 낱말이고, 교차점이 없는 다이어그램은 두 조작으로 바뀌지 않는다. $r \ge 1$이라 하자.

(i) 부호를 바꾸어도 $i_c$는 그대로이므로 $N$, $A$, $k_{\mathbf{b}}$는 그대로이다. 표의 두 열을 견주면 $c_o$와 $c_u$의 들어오는 자리가 서로 바뀐다. 모든 $c$에서 $c_o$와 $c_u$를 맞바꾸는 치환을 $\tau$라 하면 새 낱말의 $\eta$는 $\eta\tau$이고, 새 다음 통과는 $\tau^{-1}\eta^{-1}N_{\downarrow A}\eta\tau = \tau\nu\tau$이다. 이것은 $\operatorname{clos}(\mathbf{b})^{\times}$의 다음 통과이고 부호는 $-\varepsilon$이다.

(ii) 새 낱말을 $\mathbf{b}'$이라 하고 그 $N$, $A$, $\eta$, $s_c$에 프라임을 붙인다. $h(c) = r + 1 - c$라 하면 $\mathbf{b}'$의 $h(c)$번째 글자는 번호가 $n - i_c$이고 부호가 $\varepsilon_c$이다. $j$를 $n + 1 - j$로 보내는 함수는 $i_c$를 $(n - i_c) + 1$로, $i_c + 1$을 $n - i_c$로 보낸다. 따라서 $s'_{h(c)}(n + 1 - j) = n + 1 - s_c(j)$이고, 표에서 $c$의 모든 통과 $p$에 대하여
$$
\mathsf{en}'(\hat h(p)) = n + 1 - \mathsf{ex}(p)
$$
이다. $\mu(c, j) = (h(c), n + 1 - s_c(j))$로 두면 ($\ast$)에 의해 $\eta'(\hat h(p)) = \mu(\eta(p))$이고 $\mu(A) = A'$이다. $(c, j) = N(d, l)$, 곧 $c = d^+$, $j = s_d(l)$이라 하자. $h(d^+)^+ = h(d)$이므로
$$
\begin{aligned}
&N'(\mu(c, j)) \\
&= \bigl(h(d),\ s'_{h(c)}(n + 1 - s_c(j))\bigr) \\
&= (h(d),\ n + 1 - j) \\
&= (h(d),\ n + 1 - s_d(l)) \\
&= \mu(d, l) = \mu(N^{-1}(c, j))
\end{aligned}
$$
이다. 곧 $\mu N^{-1} = N'\mu$이다. ($\ddagger$)과 처음 돌아오는 치환의 (2)에 의해 $\hat h\nu^{-1} = \nu'\hat h$이다. 자리 $j$가 $\mathbf{b}$에서 쓰이는 것은 정확히 $n + 1 - j$가 $\mathbf{b}'$에서 쓰일 때이므로 $k_{\mathbf{b}'} = k_{\mathbf{b}}$이다. 따라서 $h$는 $\operatorname{clos}(\mathbf{b})^{\mathsf r}$에서 $\operatorname{clos}(\mathbf{b}')$으로의 동형이다.

**(5)** $r = 0$이면 $m = 0$이고 조각과 면이 없으며, [[planar-diagram|평면 다이어그램]]의 (1)에 의해 평면이다. $r \ge 1$이라 하고 $D = \operatorname{clos}(\mathbf{b})$라 하자. $i_c = i$인 교차점을 번호가 $i$인 교차점이라 부른다. 교차점의 차례는 $r$ 다음에 $1$이 오는 것으로 돈다.

*조각.* $\nu(p)$의 교차점 $d$는 (1)에 의해 $p$의 교차점 $c$와 한 자리를 함께 쓰므로 $|i_c - i_d| \le 1$이다. 거꾸로 자리 $j$를 쓰는 교차점을 차례대로 $d_1, \dots, d_t$라 하면, 각 $d_a$에는 $j$로 나가는 통과가 있고 그 다음 통과는 $j$를 쓰는 다음 교차점의 것이다. 그러므로 $d_1, \dots, d_t$는 모두 한 조각에 있다. $|i_c - i_d| \le 1$이면 $c$와 $d$는 함께 쓰는 자리가 있으므로 한 조각에 있다. 따라서 조각은 번호가 $I$ 안에서 $1$씩 이어지는 묶음마다 하나씩이다. 이런 묶음은 가장 작은 번호, 곧 $i \in I$이고 $i - 1 \notin I$인 $i$로 정해지므로 $\operatorname{pc}(D) = m$이다.

*모서리의 이름.* 교차점 $c$에 닿는 네 끝을 자리로 부르자. 들어오는 자리가 $i_c$, $i_c + 1$인 끝을 $a_c$, $b_c$, 나가는 자리가 $i_c$, $i_c + 1$인 끝을 $a'_c$, $b'_c$라 한다. [[faces-of-a-diagram|다이어그램의 면]]의 끝의 표와 위의 자리의 표를 함께 읽으면 끝의 번호는 다음과 같다.

| 끝 | $b_c$ | $b'_c$ | $a'_c$ | $a_c$ |
|---|---|---|---|---|
| $\varepsilon_c = 1$ | $0$ | $1$ | $2$ | $3$ |
| $\varepsilon_c = -1$ | $1$ | $2$ | $3$ | $0$ |

두 경우 모두 $\rho_D$는 $b_c$, $b'_c$, $a'_c$, $a_c$를 이 차례로 돌린다. 모서리는 그것이 시작하는 끝과 같은 원소이다. 끝 $b_c$, $b'_c$, $a'_c$, $a_c$로 정해지는 모서리를 차례로 $\mathsf{R}_c$(오른쪽), $\mathsf{F}_c$(앞), $\mathsf{L}_c$(왼쪽), $\mathsf{B}_c$(뒤)라 하자.

*면 치환.* $\alpha_D$는 자리 $j$로 나가는 끝을, $j$를 쓰는 다음 교차점의 $j$로 들어오는 끝과 맞바꾼다. $\varphi_D(x) = \alpha_D(\rho_D(x))$이므로 다음 표를 얻는다. "다음"과 "앞"은 교차점의 차례에서 본 것이고, $d$는 그 자리를 쓰는 교차점 가운데 $c$ 다음의 첫째 것 또는 $c$ 앞의 첫째 것이다.

| $x$ | $d$를 찾는 법 | $\varphi_D(x)$ |
|---|---|---|
| $\mathsf{R}_c$ | $i_c + 1$을 쓰는 다음 것 | $i_d = i_c + 1$이면 $\mathsf{B}_d$, $i_d = i_c$이면 $\mathsf{R}_d$ |
| $\mathsf{F}_c$ | $i_c$를 쓰는 다음 것 | $i_d = i_c$이면 $\mathsf{B}_d$, $i_d = i_c - 1$이면 $\mathsf{R}_d$ |
| $\mathsf{L}_c$ | $i_c$를 쓰는 앞의 것 | $i_d = i_c - 1$이면 $\mathsf{F}_d$, $i_d = i_c$이면 $\mathsf{L}_d$ |
| $\mathsf{B}_c$ | $i_c + 1$을 쓰는 앞의 것 | $i_d = i_c$이면 $\mathsf{F}_d$, $i_d = i_c + 1$이면 $\mathsf{L}_d$ |

예컨대 첫 줄은 $\varphi_D(\mathsf{R}_c) = \alpha_D(b'_c)$이고, $b'_c$의 짝이 $i_d = i_c + 1$이면 $a_d$, $i_d = i_c$이면 $b_d$라는 것이다.

*틈.* $\mathsf{F}_c$와 $\mathsf{B}_c$는 틈 $i_c$에, $\mathsf{R}_c$는 틈 $i_c + 1$에, $\mathsf{L}_c$는 틈 $i_c - 1$에 있다고 하자. 틈은 $0, 1, \dots, n$ 가운데 하나이다. 표의 여덟 경우를 보면 $\varphi_D$는 모서리의 틈을 바꾸지 않는다. 따라서 면마다 틈이 하나 정해진다. 틈 $i$에 있는 면을 센다.

$i \in I$인 경우. 틈 $i$의 모서리는 번호가 $i$인 교차점의 $\mathsf{F}$, $\mathsf{B}$, 번호가 $i - 1$인 것의 $\mathsf{R}$, 번호가 $i + 1$인 것의 $\mathsf{L}$이다. $\mathsf{F}_c$에서 $\varphi_D$를 거듭하면 표의 둘째 줄과 첫째 줄에 의해, 자리 $i$를 쓰는 교차점을 $c$ 다음부터 차례로 지나며 번호가 $i - 1$이면 $\mathsf{R}$을 거치고, 번호가 $i$인 첫 교차점 $c'$에서 $\mathsf{B}_{c'}$에 이른다. $\mathsf{B}_{c'}$에서는 넷째 줄과 셋째 줄에 의해, 자리 $i + 1$을 쓰는 교차점을 $c'$ 앞부터 거꾸로 지나며 번호가 $i + 1$이면 $\mathsf{L}$을 거치고, $c'$보다 앞의 첫 번호 $i$인 교차점에서 $\mathsf{F}$에 이른다. $c'$은 $c$ 다음의 첫 번호 $i$인 교차점이므로 그것은 $c$이다. 곧 $\mathsf{F}_c$의 면에는 $\mathsf{F}$ 꼴의 모서리가 $\mathsf{F}_c$ 하나뿐이다. 또 같은 까닭으로 틈 $i$의 어느 모서리에서 출발해도 $\mathsf{F}$ 꼴의 모서리에 이른다. 따라서 틈 $i$의 면은 번호가 $i$인 교차점의 개수만큼 있다.

$i \notin I$인 경우. 틈 $i$의 모서리는 번호가 $i - 1$인 교차점의 $\mathsf{R}$과 번호가 $i + 1$인 교차점의 $\mathsf{L}$뿐이다. 번호가 $i$인 교차점이 없으므로 첫째 줄에 의해 $\varphi_D$는 번호가 $i - 1$인 교차점의 $\mathsf{R}$을 차례대로 돌리고, 셋째 줄에 의해 번호가 $i + 1$인 교차점의 $\mathsf{L}$을 거꾸로 돌린다. 그러므로 $i - 1 \in I$이면 면이 하나, $i + 1 \in I$이면 면이 하나 있고 이 둘은 서로 다르다.

첫째 경우의 면을 모두 더하면 교차점의 개수 $r$이다. 둘째 경우에서 $i \notin I$이고 $i + 1 \in I$인 $i$는 묶음의 가장 작은 번호 바로 앞의 수이므로 $m$개, $i \notin I$이고 $i - 1 \in I$인 $i$는 묶음의 가장 큰 번호 바로 다음 수이므로 $m$개이다. $I \subseteq \{1, \dots, n - 1\}$이므로 이 수들은 모두 $0$ 이상 $n$ 이하이다. 따라서 면은 $r + 2m = |C| + 2\operatorname{pc}(D)$개이고 $D$는 평면이다.

**(6)** 어느 경우에도 모든 자리가 쓰이므로 교차점 없는 원은 없다. (i) $\sigma_1^m$에서는 모든 교차점이 자리 $1$, $2$를 쓴다. $c_o$는 자리 $2$로 나가고 자리 $2$로 들어오는 통과는 아래 통과이므로 (1)에 의해 $\nu(c_o) = (c^+)_u$이고, 같은 까닭으로 $\nu(c_u) = (c^+)_o$이다. 부호는 모두 $1$이다. 이것이 $T_m$의 정의이다. $T_3$은 오른손 세잎매듭의 다이어그램이다.

(ii) (1)을 써서 $1_o$에서 출발해 걸으면 닫힘의 코드는 O1− U3− O4+ U2+ O3− U1− O2+ U4+이다. $1$, $2$, $3$, $4$를 차례로 $1$, $4$, $2$, $3$으로 바꾸면 O1− U2− O3+ U4+ O2− U1− O4+ U3+가 되고, 이것이 $F$의 코드이다.

(iii) 같은 방법으로 앞 낱말의 닫힘의 코드는 (O1+ U2− O4− U5− O2− U3+)(U1+ O3+ U4− O5−), 뒤 낱말의 닫힘의 코드는 (O1+ U2− O4− U5+)(U1+ O3+ U4− O6−)(O2− U3+ O5+ U6−)이다. 코드가 같은 두 다이어그램은 같으므로(연환 다이어그램의 (2)) 두 닫힘은 $W$와 $B$이다.
:::

## 예시와 반례

:::example[$3$가닥 낱말 $\sigma_1\sigma_2$를 걸어 보기]
교차점 $1$은 자리 $1$, $2$를, 교차점 $2$는 자리 $2$, $3$을 씁니다. $1_o$는 자리 $2$로 나가고, 자리 $2$를 쓰는 다음 교차점은 $2$이며 거기로 들어오는 것은 위 통과입니다. 그래서 $\nu(1_o) = 2_o$입니다. $2_o$는 자리 $3$으로 나가는데 자리 $3$을 쓰는 것은 교차점 $2$뿐이므로 한 바퀴 돌아 $2_u$로 들어옵니다. $2_u$는 자리 $2$로 나가 $1_u$로, $1_u$는 자리 $1$로 나가 $1_o$로 갑니다. 코드는 O1+ O2+ U2+ U1+이고 성분은 하나입니다. $\operatorname{perm}(\sigma_1\sigma_2) = (1\ 2\ 3)$의 궤도가 하나인 것과 맞습니다. 조각은 하나, 면은 $2 + 2 = 4$개입니다.
:::

:::example[따로 떨어진 두 묶음]
$4$가닥 낱말 $\sigma_1\sigma_3$에서는 두 교차점이 함께 쓰는 자리가 없습니다. 닫힘의 코드는 (O1+ U1+)(O2+ U2+)입니다. 쓰인 번호의 집합은 $\{1, 3\}$이고 묶음이 둘이므로 조각은 $2$개, 면은 $2 + 4 = 6$개입니다.
:::

:::counterexample[같은 땋임을 나타내지만 닫힘이 동형이 아닌 두 낱말]
$2$가닥 낱말 $\sigma_1\sigma_1^{-1}$과 빈 낱말은 둘 다 $\mathfrak{B}_2$의 항등원을 나타냅니다. 앞의 것의 닫힘은 교차점이 $2$개이고 코드가 (O1+ O2−)(U1+ U2−)입니다. 뒤의 것의 닫힘은 교차점이 없는 원 $2$개입니다. 닫힘은 땋임이 아니라 낱말에 붙은 다이어그램입니다. 이 두 다이어그램은 R2 하나로 오갈 수 있습니다.
:::

:::counterexample[가상 세잎매듭의 다이어그램은 닫힘이 아니다]
[[link-diagram-examples|다이어그램의 예]]의 가상 세잎매듭은 교차점이 $2$개이고 조각이 하나인데 면이 $2$개뿐이어서 평면이 아닙니다. (5)에 의해 어느 땋임 낱말의 닫힘과도 동형이 아닙니다.
:::

## 확인 질문

:::check[$\sigma_1\sigma_2\sigma_1$을 $3$가닥 낱말로 볼 때 닫힘의 성분은 몇 개인가?]
치환은 $(1\ 2)(2\ 3)(1\ 2) = (1\ 3)$이고 궤도는 $\{1, 3\}$과 $\{2\}$입니다. 성분은 $2$개입니다. $4$가닥 낱말로 보면 네 번째 자리가 쓰이지 않으므로 교차점 없는 원이 하나 늘어 $3$개가 됩니다.
:::

:::check[닫힘이 매듭 다이어그램인 $n$가닥 땋임 낱말의 길이는 적어도 얼마인가?]
$n - 1$입니다. 성분의 수는 (2)에 의해 치환의 궤도의 수입니다. 항등치환의 궤도는 $n$개이고 호환을 하나 곱할 때마다 [[transposition-changes-orbit-count|궤도의 개수가 하나 바뀌므로]], 궤도가 하나가 되려면 호환이 적어도 $n - 1$개 필요합니다. $\sigma_1\sigma_2 \cdots \sigma_{n-1}$은 길이가 $n - 1$이고 치환이 $(1\ 2\ \cdots\ n)$이므로 이 수를 이룹니다. $n = 1$이면 빈 낱말입니다.
:::
