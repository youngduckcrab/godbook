---
title: 멱영사상의 공통 핵
title_en: Common Kernel of a Lie Algebra of Nilpotent Maps
aliases: [체 위의 멱영사상, 엥겔 정리의 핵심 보조정리, 공통으로 0 이 되는 벡터, nilpotent linear map over a field, common null vector of nilpotent maps]
kind: lemma
field: lie-groups
msc: ["17B30", "15A04"]
level: undergrad
summary: 체 위의 벡터공간에서 몇 번 되풀이하면 영사상이 되는 선형사상을 멱영사상이라 정의하고, 유한차원이고 {0} 이 아닌 공간 위의 멱영사상들로 이루어진 리 대수에는 모든 원소가 함께 0 으로 보내는 0 아닌 벡터가 있음을 보인다. 엥겔 정리의 핵심 단계이다.
requires: [field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, matrix-over-a-ring, polynomial-of-linear-map-over-a-field, eigenvalue-over-a-field, invariant-subspace-over-a-field, quotient-module, trace-on-subspace-and-quotient, rank-nullity-over-a-field, nilpotent-map, well-ordering-principle, strong-induction, lie-algebra, ideals-and-centralizers-in-a-lie-algebra]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "15절 Solvable and nilpotent Lie algebras, theorems of Lie and Engel, 15.5 Engel's theorem, Theorem 15.24 와 그 증명, p.81"
    checked: original
    note: "출처 Theorem 15.24 가 (4)의 첫 문장이고, 증명도 같은 길(차원에 관한 귀납법)이다. 출처의 증명 안에서 짧게 말하는 (2)를 이 항목은 따로 진술하고 증명한다. 진부분 리 대수 가운데 극대인 것을 잡는 단계는 차원이 가장 큰 것을 잡는 것으로 적었다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.2 Matrix Lie algebras and derivations, Exercise 1.2.5, p.10, Exercise 1.2.16 의 (a), p.14, (b), p.15"
    checked: original
    note: "출처 Exercise 1.2.5 가 멱영사상을 이 항목과 같은 뜻으로 정하고, Exercise 1.2.16 의 (a)가 (2)의 내용을 ℂ 위에서 묻는다. 풀이는 없어 이 항목은 증명을 적었다. 반례 '저마다 핵이 있어도 공통 핵은 없을 수 있다' 의 두 멱영행렬은 Exercise 1.2.16 의 (b)에 나온다."
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 10. Exercises, 연습문제 13, p.51"
    checked: original
    note: "출처의 연습문제 13 은 ad X 를 n 번 쓴 값을 X 의 거듭제곱을 양쪽에 곱한 항들의 이항 전개로 적는다. (2)의 증명은 이 전개에서 계수를 따지지 않은 꼴을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]이고 $V$가 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이라 하자. $L(V, V)$와 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 거듭제곱 $T^k$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]], 핵 $\operatorname{Ker}$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], $T$-불변 부분공간과 제한한 사상 $T|_W$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]], $T$가 몫공간 $V/W$에 유도하는 사상은 [[trace-on-subspace-and-quotient|부분공간과 몫공간의 대각합]]의 것이다. $L(V, V)$는 괄호 $[S, T] = S \circ T - T \circ S$로 [[lie-algebra|리 대수]]이고, 부분 리 대수, 준동형, 딸림 표현 $\operatorname{ad}$는 그 항목의 것이다.

**멱영사상.** $N \in L(V, V)$가 **멱영사상**(nilpotent map)인 것은 정확히 $N^k = o$인 자연수 $k$가 있을 때이다. $F = \mathbb{R}$이면 이것은 [[nilpotent-map|멱영사상]]의 정의와 같다. 사상 하나하나에 대한 말이고, 리 대수가 멱영이라는 말과 다르다.

다음이 성립한다.

1. (멱영사상의 기본 성질) $N \in L(V, V)$가 멱영사상이라 하자.
   - (i) $\lambda \in F$가 $N$의 [[eigenvalue-over-a-field|고윳값]]이면 $\lambda = 0$이다.
   - (ii) $V \ne \{0_V\}$이면 $\operatorname{Ker} N \ne \{0_V\}$이다.
   - (iii) $W$가 $V$의 $N$-불변 부분공간이면 $N|_W$는 멱영사상이다. 더하여 $V$가 유한차원이면 $N$이 $V/W$에 유도하는 사상도 멱영사상이다.
2. (딸림 표현) $N \in L(V, V)$이고 $k$가 자연수이며 $N^k = o$이면, 리 대수 $L(V, V)$에서 $\operatorname{ad}(N)^{2k-1} = o$이다. 따라서 $M$이 $L(V, V)$의 부분 리 대수이고 $N \in M$이 멱영사상이면, $S \in M$을 $[N, S]$로 보내는 $M$ 위의 사상 $\operatorname{ad}(N)$도 멱영사상이다.
3. (한 벡터로 나누어 기저 얻기) $V$가 유한차원이고 $\dim_F V = n \ge 1$이며 $b_1 \in V$, $b_1 \ne 0_V$라 하자. $W = \operatorname{span}_F(b_1)$이라 하고, $b_2, \dots, b_n \in V$가 $b_2 + W, \dots, b_n + W$가 $V/W$의 기저가 되는 벡터들이라 하자. 그러면 $b_1, \dots, b_n$은 $V$의 기저이다. 또 $1 \le m \le n$이고 $v \in V$이면, $v \in \operatorname{span}_F(b_1, \dots, b_m)$인 것은 정확히 $v + W \in \operatorname{span}_F(b_2 + W, \dots, b_m + W)$일 때이다.
4. (공통 핵) $V$가 유한차원이고 $V \ne \{0_V\}$이며, $M$이 $L(V, V)$의 부분 리 대수이고 $M$의 모든 원소가 멱영사상이라 하자. 그러면 $v \ne 0_V$이고 모든 $N \in M$에서
   $$
   Nv = 0_V
   $$
   인 $v \in V$가 있다. 따라서 $L$이 $F$ 위의 리 대수이고 $\sigma : L \to L(V, V)$가 리 대수 준동형이며 모든 $x \in L$에서 $\sigma(x)$가 멱영사상이면, $v \ne 0_V$이고 모든 $x \in L$에서 $\sigma(x)v = 0_V$인 $v \in V$가 있다.
:::

:::english
Let $F$ be a field and $V$ a vector space over $F$. $L(V, V)$ and the zero map $o$ are those of the entry on matrices and linear maps over a field, the power $T^k$ is that of the entry on substituting a linear map into a polynomial, the kernel $\operatorname{Ker}$ is that of the entry on linear maps over a field, a $T$-invariant subspace and the restriction $T|_W$ are those of the entry on invariant subspaces over a field, and the map induced by $T$ on the quotient space $V/W$ is that of the entry on traces on subspaces and quotient spaces. $L(V, V)$ is a Lie algebra with the bracket $[S, T] = S \circ T - T \circ S$; Lie subalgebras, homomorphisms and the adjoint representation $\operatorname{ad}$ are those of that entry.

**Nilpotent maps.** $N \in L(V, V)$ is a **nilpotent map** exactly when there is a natural number $k$ with $N^k = o$. If $F = \mathbb{R}$, this agrees with the definition in the entry on nilpotent maps. It is said of a single map, and differs from saying that a Lie algebra is nilpotent.

The following hold.

1. (Basic properties of nilpotent maps) Let $N \in L(V, V)$ be a nilpotent map.
   - (i) If $\lambda \in F$ is an eigenvalue of $N$, then $\lambda = 0$.
   - (ii) If $V \ne \{0_V\}$, then $\operatorname{Ker} N \ne \{0_V\}$.
   - (iii) If $W$ is an $N$-invariant subspace of $V$, then $N|_W$ is a nilpotent map. If moreover $V$ is finite-dimensional, the map induced by $N$ on $V/W$ is also a nilpotent map.
2. (Adjoint representation) If $N \in L(V, V)$, $k$ is a natural number and $N^k = o$, then $\operatorname{ad}(N)^{2k-1} = o$ in the Lie algebra $L(V, V)$. Hence if $M$ is a Lie subalgebra of $L(V, V)$ and $N \in M$ is a nilpotent map, then the map $\operatorname{ad}(N)$ on $M$ sending $S \in M$ to $[N, S]$ is also a nilpotent map.
3. (A basis from the quotient by one vector) Let $V$ be finite-dimensional with $\dim_F V = n \ge 1$ and let $b_1 \in V$, $b_1 \ne 0_V$. Put $W = \operatorname{span}_F(b_1)$ and let $b_2, \dots, b_n \in V$ be vectors such that $b_2 + W, \dots, b_n + W$ is a basis of $V/W$. Then $b_1, \dots, b_n$ is a basis of $V$. Moreover, if $1 \le m \le n$ and $v \in V$, then $v \in \operatorname{span}_F(b_1, \dots, b_m)$ exactly when $v + W \in \operatorname{span}_F(b_2 + W, \dots, b_m + W)$.
4. (Common kernel) Let $V$ be finite-dimensional with $V \ne \{0_V\}$, let $M$ be a Lie subalgebra of $L(V, V)$, and suppose every element of $M$ is a nilpotent map. Then there is $v \in V$ with $v \ne 0_V$ such that for every $N \in M$
   $$
   Nv = 0_V.
   $$
   Hence if $L$ is a Lie algebra over $F$, $\sigma : L \to L(V, V)$ is a Lie algebra homomorphism and $\sigma(x)$ is a nilpotent map for every $x \in L$, there is $v \in V$ with $v \ne 0_V$ and $\sigma(x)v = 0_V$ for every $x \in L$.
:::

## 직관

공간이 $\{0\}$이 아니면 멱영사상 하나는 언제나 $0$이 아닌 어떤 벡터를 $0$으로 보냅니다. $0$이 아닌 벡터에서 시작해 되풀이해 적용하면 언젠가 $0$이 되므로, $0$이 되기 바로 앞의 벡터를 잡으면 됩니다. 문제는 사상이 여럿일 때입니다. 저마다 $0$으로 보내는 벡터가 있어도 그것이 서로 다를 수 있습니다. (4)는 유한차원에서 그 사상들 전체가 부분 리 대수를 이루면 **한 벡터가 모두를 감당한다**고 말합니다.

증명은 사상을 하나씩 늘려 가는 방식입니다. 이미 공통으로 $0$이 되는 벡터를 찾은 부분 리 대수 $K$에 사상 $y$ 하나를 더합니다. $K$의 원소들이 함께 $0$으로 보내는 벡터 전체를 $U$라 합시다. $y$가 $U$를 벗어나지 않는다면, $y$를 $U$ 위의 멱영사상으로 보고 $U$ 안에서 $y$도 $0$으로 보내는 벡터를 찾으면 됩니다. $y$가 $U$를 벗어나지 않으려면 $K$와 $y$의 괄호가 다시 $K$에 들어야 합니다.

그런 $y$를 찾는 일이 고비인데, 여기서 같은 정리를 다시 씁니다. $K$가 이번에는 $V$가 아니라 $M/K$라는 공간에 괄호로 작용하게 하고, 거기서 공통으로 $0$이 되는 벡터를 찾습니다. $M/K$에서 $0$이 된다는 말이 바로 괄호가 $K$에 든다는 말입니다. 이때 $K$는 $M$의 아이디얼이 아닐 수 있으므로 $M/K$는 리 대수가 아니라 벡터공간의 몫일 뿐입니다. 귀납법에 필요한 것도 벡터공간뿐입니다.

## 증명

:::idea
(4)는 $\dim_F M$에 관한 강한 귀납법이다. $M$과 다른 부분 리 대수 가운데 차원이 가장 큰 $K$를 잡고, $K$가 $M/K$에 괄호로 작용하는 사상들에 귀납 가정을 써서 $[K, y] \subseteq K$인 $y \notin K$를 얻는다. 그러면 $M = K + \operatorname{span}_F(y)$이고, $K$의 공통 핵이 $y$-불변이다.
:::

:::hint
(2)에서 $\operatorname{ad}(N)^m(S)$를 $N^i \circ S \circ N^j$($i + j = m$)의 일차결합으로 쓴다. $m = 2k - 1$이면 $i$와 $j$ 가운데 하나는 $k$ 이상이다.
:::

:::hint
$K$가 $M/K$에 작용하는 사상들은 차원이 $\dim_F K$ 이하인 리 대수를 이룬다. $\dim_F K < \dim_F M$이므로 귀납 가정을 쓸 수 있다.
:::

:::hint
$x \in K$, $v \in U$일 때 $x(yv)$를 $[x, y]$를 써서 다시 쓴다.
:::

:::proof
**쓰는 사실.** 사상의 값 $S(v)$를 $Sv$로 쓴다. "거듭제곱의 (n)"은 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]], "늘리기의 (n)"은 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]], "괄호의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 (n)이다. $F = \mathbb{R}$일 때 거듭제곱이 멱영사상 항목의 것과 같다는 것은 거듭제곱의 (10)이다.

**1의 증명.** $N^k = o$라 하자. (i) $v \ne 0_V$이고 $Nv = \lambda v$이면 귀납법으로 $N^k v = \lambda^k v$이므로 $\lambda^k v = 0_V$이고, $v \ne 0_V$이므로 $\lambda^k = 0$, 곧 $\lambda = 0$이다. (ii) $v \ne 0_V$를 하나 잡는다. $N^l v = 0_V$인 자연수 $l$ 가운데 가장 작은 것([[well-ordering-principle|정렬 원리]]의 (2))을 $r$라 하면 $N^{r-1}v \ne 0_V$이고($r = 1$이면 $N^0 v = v$이다) $N(N^{r-1}v) = 0_V$이다. (iii) 모든 $w \in W$에서 $(N|_W)^k w = N^k w = 0_V$이다. $V$가 유한차원이라 하고 $\bar{N}$을 유도하는 사상, $\pi_W : V \to V/W$를 [[quotient-module|몫가군]]의 표준 준동형이라 하면 $\pi_W \circ N = \bar{N} \circ \pi_W$이므로 거듭제곱의 (8)의 (i)에 의해 $\bar{N}^k \circ \pi_W = \pi_W \circ N^k$는 모든 값이 영벡터이고, $\pi_W$가 전사이므로 $\bar{N}^k = o$이다.

**2의 증명.** $S \in L(V, V)$라 하자. $m \ge 0$에 대하여 $\operatorname{ad}(N)^m(S)$가 $N^i \circ S \circ N^j$($i, j \ge 0$, $i + j = m$)들의 일차결합임을 귀납법으로 보인다. $m = 0$이면 $S$ 자신이다. $m$에서 성립하면
$$
\begin{aligned}
[N, N^i \circ S \circ N^j] &= N^{i+1} \circ S \circ N^j \\
&\quad - N^i \circ S \circ N^{j+1}
\end{aligned}
$$
이므로 $m + 1$에서도 성립한다. $m = 2k - 1$이고 $i + j = m$이면 $i \ge k$이거나 $j \ge k$이고(둘 다 $k - 1$ 이하이면 $i + j \le 2k - 2$이다), $N^k = o$이므로 $N^i = o$이거나 $N^j = o$이다. 따라서 $\operatorname{ad}(N)^{2k-1}(S) = o$이다. $N \in M$이면 $M$은 $L(V, V)$ 위의 $\operatorname{ad}(N)$에 대하여 불변이고 제한한 사상이 $M$ 위의 $\operatorname{ad}(N)$이므로, (1)의 (iii)을 쓴다.

**3의 증명.** 뒤의 문장을 먼저 보인다. $v = \sum_{k=1}^{m} \alpha_k b_k$이면 $b_1 + W = W$이므로 $v + W = \sum_{k=2}^{m} \alpha_k (b_k + W)$이다. 거꾸로 이 등식이 성립하는 $\alpha_2, \dots, \alpha_m$이 있으면 $v - \sum_{k=2}^{m} \alpha_k b_k \in W = \operatorname{span}_F(b_1)$이다. $m = n$으로 두면 $b_1, \dots, b_n$이 $V$를 생성한다. $\dim_F V = n$이므로 이 열은 기저이다(늘리기의 (3)).

**4의 증명.** $L(V, V)$는 $M_{n \times n}(F)$($n = \dim_F V$)와 동형이므로([[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (3)) 유한차원이고, $M$도 유한차원이다(늘리기의 (5)). $d = \dim_F M$에 관한 [[strong-induction|강한 귀납법]]으로, $F$ 위의 $\{0\}$ 아닌 모든 유한차원 벡터공간 $V$와 이런 모든 $M$에 대하여 첫 문장을 보인다. $d = 0$이면 $M = \{o\}$이고 아무 $v \ne 0_V$나 된다. $d \ge 1$이고 $d$보다 작은 차원에서는 성립한다고 하자.

*첫째 단계 ($K$를 잡는다).* $M$의 부분 리 대수로서 $M$과 다른 것의 차원은 $d - 1$ 이하이고(늘리기의 (5)), $\{o\}$가 그런 부분 리 대수이다. 그러므로 그런 차원 가운데 가장 큰 것이 있고(정렬 원리의 (4)), 그 차원을 갖는 것을 하나 잡아 $K$라 하자.

*둘째 단계 ($K$를 $M/K$에 작용시킨다).* $K$는 벡터공간 $M$의 부분공간이므로 벡터공간의 몫 $M/K$가 있고, $K \ne M$이므로 $M/K \ne \{0\}$이다. $x \in K$이면 $M$과 $K$는 $\operatorname{ad}(x)$에 대하여 불변이다. $M$ 위의 $\operatorname{ad}(x)$가 $M/K$에 유도하는 사상을 $\tau(x)$라 하자. 곧 $S \in M$에서 $\tau(x)(S + K) = [x, S] + K$이다. $\tau : K \to L(M/K, M/K)$는 선형이고, $x, x' \in K$에서 $\operatorname{ad}([x, x']) = [\operatorname{ad}(x), \operatorname{ad}(x')]$이므로([[lie-algebra|리 대수]]의 (9)의 (ii))
$$
\tau([x, x']) = [\tau(x), \tau(x')]
$$
이다. 곧 $\tau$는 리 대수 준동형이고, $\operatorname{Ran} \tau$는 $L(M/K, M/K)$의 부분 리 대수이다. $x$는 멱영사상이므로 (2)에 의해 $M$ 위의 $\operatorname{ad}(x)$가 멱영사상이고, (1)의 (iii)에 의해 $\tau(x)$도 멱영사상이다.

*셋째 단계 ($y$를 찾는다).* $\dim_F \operatorname{Ran} \tau \le \dim_F K < d$이다([[rank-nullity-over-a-field|체 위의 차원 정리]]의 (4)의 (i)). 귀납 가정을 공간 $M/K$와 $\operatorname{Ran} \tau$에 쓰면, $y \in M$이 있어 $y + K$는 $M/K$의 영벡터가 아니고 모든 $x \in K$에서 $[x, y] + K = K$이다. 곧 $y \notin K$이고 모든 $x \in K$에서 $[x, y] \in K$이므로 $[y, x] = -[x, y] \in K$이다. 괄호의 (4)의 (iii)에 의해 $K + \operatorname{span}_F(y)$는 $M$의 부분 리 대수이다. 이것은 $K$를 포함하고 $K$와 다르므로 차원이 $\dim_F K$보다 크고, $K$를 잡은 방법에 의해 $K + \operatorname{span}_F(y) = M$이다.

*넷째 단계 (공통 핵 안에서 $y$를 다룬다).* 모든 $x \in K$에서 $xv = 0_V$인 $v \in V$ 전체를 $U$라 하자. $U$는 $V$의 부분공간이고, 귀납 가정을 $V$와 $K$에 쓰면 $U \ne \{0_V\}$이다. $v \in U$이고 $x \in K$이면 $[x, y] \in K$이므로
$$
x(yv) = [x, y]v + y(xv) = 0_V
$$
이고, 따라서 $yv \in U$이다. $U$는 $y$-불변이고 $y|_U$는 멱영사상이므로 (1)의 (ii), (iii)에 의해 $v \ne 0_V$이고 $yv = 0_V$인 $v \in U$가 있다. $M$의 원소는 $x + \alpha y$($x \in K$, $\alpha \in F$)의 꼴이므로 이 $v$를 $0_V$로 보낸다.

둘째 문장은 $L(V, V)$의 부분 리 대수 $\operatorname{Ran} \sigma$에 첫 문장을 쓴 것이다.
:::

## 예시와 반례

:::example[순위삼각행렬 전체의 공통 핵]
$n \times n$ 순위삼각행렬(대각성분이 모두 $0$인 위삼각인 [[matrix-over-a-ring|행렬]])의 첫째 열은 $0$이므로, 순위삼각행렬이 정하는 사상은 모두 $e_1$을 $0$으로 보냅니다. $n = 3$일 때 행렬 전체에 공통인 핵은 정확히 $\operatorname{span}_F(e_1)$입니다. $(1, 2)$ 성분만 $1$인 행렬이 $x$를 $x_2 e_1$로, $(2, 3)$ 성분만 $1$인 행렬이 $x$를 $x_3 e_2$로 보내므로 $x_2 = x_3 = 0$이어야 하기 때문입니다.
:::

:::example[(2)의 지수가 줄지 않는 경우]
$F = \mathbb{C}$이고 $N$이 $(1, 2)$ 성분만 $1$인 $2 \times 2$ 행렬이 정하는 사상이면 $N^2 = o$입니다. $S$를 $(2, 1)$ 성분만 $1$인 행렬이 정하는 사상이라 하면 $\operatorname{ad}(N)^2(S) = N^2 \circ S - 2\,N \circ S \circ N + S \circ N^2 = -2\,N \circ S \circ N = -2N \ne o$입니다. 한 번 더 적용하면 $o$이므로, $k = 2$일 때 지수 $2k - 1 = 3$을 $2$로 줄일 수 없습니다.
:::

:::counterexample[괄호에 닫혀 있지 않은 멱영사상의 부분공간]
$s, t \in F$에 대하여
$$
A_{s,t} = \begin{pmatrix} 0 & s & 0 \\ t & 0 & s \\ 0 & -t & 0 \end{pmatrix}
$$
라 합시다. 이런 행렬 전체는 $M_{3 \times 3}(F)$의 $2$차원 부분공간이고, 직접 곱해 보면
$$
\begin{gathered}
A_{s,t}^2 = \begin{pmatrix} st & 0 & s^2 \\ 0 & 0 & 0 \\ -t^2 & 0 & -st \end{pmatrix}, \\
A_{s,t}^3 = O
\end{gathered}
$$
이므로 모든 원소가 멱영입니다. 그러나 $A_{1,0}$은 $x$를 $(x_2, x_3, 0)$으로, $A_{0,1}$은 $x$를 $(0, x_1, -x_2)$로 보내므로 공통 핵은 $\{0\}$입니다. (4)가 말하듯 이 부분공간은 부분 리 대수가 아닙니다. 실제로 $[A_{1,0}, A_{0,1}] = \operatorname{diag}(1, -2, 1)$입니다.
:::

:::counterexample[저마다 핵이 있어도 공통 핵은 없을 수 있다]
$\mathfrak{sl}_2(\mathbb{C})$에서 $(1, 2)$ 성분만 $1$인 행렬은 $e_1$을, $(2, 1)$ 성분만 $1$인 행렬은 $e_2$를 $0$으로 보냅니다. 둘은 저마다 멱영이지만 둘이 함께 $0$으로 보내는 벡터는 $0$뿐입니다. 두 행렬의 합은 제곱이 단위행렬이어서 멱영이 아닙니다. 리 대수를 **생성하는** 원소만 멱영이어서는 모자라고 모든 원소가 멱영이어야 합니다.
:::

## 확인 질문

:::check[증명의 첫째 단계에서 $K = \{o\}$일 수 있는가?]
있습니다. $d = 1$이면 $M$과 다른 부분 리 대수는 $\{o\}$뿐입니다. $d \ge 2$이면 $K \ne \{o\}$입니다. 원소 $N \ne o$ 하나로 생성된 $\operatorname{span}_F(N)$이 $1$차원 부분 리 대수이기 때문입니다.
:::

:::check[$V$가 유한차원이 아니면 (1)의 (ii)는 성립하는가?]
성립합니다. (1)의 (ii)의 증명은 벡터 하나에서 시작해 $N$을 되풀이 적용할 뿐이고 $V$의 차원을 쓰지 않습니다. 차원은 (4)의 귀납법에서 씁니다.
:::
