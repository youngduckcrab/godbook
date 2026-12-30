---
title: 경계의 방향
title_en: "Boundary Orientation"
aliases: ["경계에 주는 방향", "바깥쪽 벡터를 앞에 놓는 약속", "induced orientation on the boundary", "outward normal first"]
kind: theorem
field: low-dimensional-topology
msc: ["57R15", "57R35"]
level: undergrad
summary: "방향이 있는 다양체의 경계에, 바깥쪽 벡터를 맨 앞에 놓은 기저가 양의 기저인 것을 기준으로 방향을 준다. 콤팩트한 1차원 다양체의 경계점의 부호의 합은 0 이고, 구간과의 곱의 두 끝은 서로 반대 방향을 받으며, 정칙값의 역상의 경계는 경계 위의 역상과 방향까지 같다."
requires: [oriented-manifold, orientation-of-a-vector-space, manifold-with-boundary, preimage-in-a-manifold-with-boundary, boundary-points-of-a-one-manifold, unit-speed-curves-in-a-one-manifold, unit-sphere-in-rn, tangent-space-of-a-manifold, smooth-manifold-in-rn, compact-space, smooth-map-on-a-subset, rn-identifications-and-concatenation, regular-value-of-a-smooth-map, open-ball]
proof: full
sources:
  - ref: allcock-shivkumar-differential-topology
    loc: "2.6절, 경계의 방향 (p.30–31), Lemma 2.6.2 (p.31), 역상의 두 방향 (p.32)"
    checked: original
    note: "출처는 'outward normal first' 약속으로 경계의 방향을 정하고, 구간을 첫째 인자로 둔 I × X 의 두 끝이 반대 방향을 받는다는 것과, 콤팩트한 방향 있는 1차원 다양체의 경계의 부호의 합이 0 이라는 것(Lemma 2.6.2)을 적는다. 이 항목의 (3)의 증명은 성분을 단위 속력 곡선으로 매개화해 두 끝의 부호를 견준다. p.32 에는 I × X 에서의 역상과 경계의 역상의 방향을 비교하는 말이 있다. p.30 은 구간이 둘째가 아니라 첫째 인자인 것이 중요하다고 적는다. 반례 '시각을 뒤에 두면 생기는 부호'가 그 까닭을 보인다."
  - ref: benedetti-differential-topology
    loc: "2.10절, 'First the outgoing normal' (p.62), Proposition 2.25 (p.63–64); 구면의 방향 (p.163)"
    checked: original
    note: "출처도 바깥쪽 법벡터를 먼저 놓는다. Proposition 2.25 의 (2)는 사상과 경계로의 제한의 미분이 모두 전사일 때, 역상의 경계의 방향이 경계로 제한한 사상으로 준 방향과 같게 역상의 방향을 정할 수 있다는 것이다. (7)의 (i)과 같은 내용이고, 출처는 두 방향이 맞는다는 것을 확인할 수 있다고만 적는다. 구면에 공의 경계로서 방향을 주는 것도 출처와 같다(p.163)."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
경계가 있는 다양체, 경계 $\operatorname{bdry} M$, 안쪽 벡터와 바깥쪽 벡터는 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, 벡터공간의 방향과 양의 기저, 동형사상의 부호는 [[orientation-of-a-vector-space|벡터공간의 방향]]의 것이며, 다양체의 방향, 표준 방향, 방향을 지키는 미분동형, 곱의 방향, 역상의 방향은 [[oriented-manifold|방향이 있는 다양체]]의 것이다. $N$, $N'$, $m$은 자연수이고, $M \subseteq \mathbb{R}^N$은 방향이 있는 $m$차원 다양체로 경계가 있어도 된다. $B = \operatorname{bdry} M$으로 쓴다. $B$는 $m - 1$차원 다양체이다.

**경계의 방향.** $p \in B$이고 $\nu \in T_pM$이 바깥쪽 벡터라 하자. $T_pB$의 방향을 다음과 같이 정한다.

- $m \ge 2$이면, $T_pB$의 기저 $(w_1, \dots, w_{m-1})$이 양의 기저인 것은 정확히 $(\nu, w_1, \dots, w_{m-1})$이 $T_pM$의 양의 기저일 때이다.
- $m = 1$이면, $\nu$가 $T_pM$의 양의 기저일 때 $1$이고 음의 기저일 때 $-1$이다.

점마다 이 방향을 주는 함수를 $M$이 정하는 **경계의 방향**(boundary orientation)이라 한다. 다음이 성립한다. 아래에서 $B$와 다른 경계에는 따로 말하지 않으면 이 방향을 준다.

1. (잘 정해진다) 위의 방향은 바깥쪽 벡터 $\nu$를 어떻게 골라도 같고, $B$의 방향이다. $M$의 방향을 반대로 바꾸면 경계의 방향도 반대로 바뀐다. $h : M \to X$가 방향이 있는 다양체로의 방향을 지키는 매끄러운 미분동형이면, $x$에서의 값이 $h(x)$인 함수 $\operatorname{bdry} M \to \operatorname{bdry} X$도 방향을 지킨다.
2. (구간) $a < b$이고 $I = \{te_1 : a \le t \le b\} \subseteq \mathbb{R}^1$에 표준 방향을 주면 경계의 방향은 $be_1$에서 $1$, $ae_1$에서 $-1$이다.
3. ($1$차원 다양체) $m = 1$이고 $M$이 [[compact-space|콤팩트]]이면 $B$는 유한집합이고, 경계의 방향이 $p$에서 주는 수를 $\sigma(p)$라 할 때
   $$
   \sum_{p \in B} \sigma(p) = 0
   $$
   이다.
4. (구간과의 곱) $K \subseteq \mathbb{R}^N$이 방향이 있는 $k$차원 다양체이고 $k \ge 0$이며 $\operatorname{bdry} K = \emptyset$이라 하자. $Z = \{te_1 \frown x : 0 \le t \le 1,\ x \in K\}$에 곱의 방향을, 곧 $(w_1, \dots, w_k)$가 $T_xK$의 양의 기저일 때
   $$
   (e_1 \frown 0,\ 0 \frown w_1, \dots, 0 \frown w_k)
   $$
   가 양의 기저인 방향을 준다. $k = 0$이면 $e_1 \frown 0$은 $x$에서의 $K$의 방향이 $1$일 때 양의 기저이고 $-1$일 때 음의 기저이다. 이것은 $Z$의 방향이고, $x$에서의 값이 $e_1 \frown x$인 미분동형 $K \to \{e_1 \frown x : x \in K\}$는 방향을 지키며, 값이 $0_{\mathbb{R}^1} \frown x$인 미분동형 $K \to \{0_{\mathbb{R}^1} \frown x : x \in K\}$는 방향을 뒤집는다. 두 상은 $\operatorname{bdry} Z$에서 열린집합이고 $\operatorname{bdry} Z$의 방향을 제한한 방향을 준다.
5. (구면) $n \ge 0$이고 닫힌 공 $C(0_{\mathbb{R}^{n+1}}, 1)$에 표준 방향을 주면 그 경계는 [[unit-sphere-in-rn|단위구면]] $\mathbb{S}^n$이다. $n \ge 1$이면 $(w_1, \dots, w_n)$이 $T_x\mathbb{S}^n$의 양의 기저인 것은 정확히
   $$
   \det[x \; w_1 \; \cdots \; w_n] > 0
   $$
   일 때이다. $n = 0$이면 방향은 $e_1$에서 $1$, $-e_1$에서 $-1$이다. 이것을 $\mathbb{S}^n$의 **표준 방향**이라 한다.
6. (바깥쪽 단위 법벡터) $m = N \ge 2$이고 $M$에 표준 방향을 준다고 하자. $p \in B$마다 $T_pB$와 직교하고 길이가 $1$인 바깥쪽 벡터 $\nu(p)$가 정확히 하나 있고, $\nu : B \to \mathbb{R}^N$은 매끄러우며, 경계의 방향은 $\nu$가 정하는 초곡면 $B$의 방향 $o^\nu$이다.
7. (역상의 경계) $P \subseteq \mathbb{R}^{N'}$이 방향이 있는 $n$차원 다양체이고 $n \ge 0$이며, $f : M \to P$가 매끄럽고 $y \in P$가 $f$와 $f|_B$의 [[preimage-in-a-manifold-with-boundary|정칙값]]이며 $m > n$이라 하자. $S = f^{-1}(y)$에 $f$가 정하는 역상의 방향을 준다.
   - (i) $\operatorname{bdry} S = S \cap B = (f|_B)^{-1}(y)$이고, $S$가 정하는 경계의 방향은 $f|_B : B \to P$가 정하는 역상의 방향과 같다.
   - (ii) $m = n + 1$이고 $S$가 콤팩트이면 $S \cap B$는 유한집합이고
     $$
     \sum_{x \in S \cap B} \operatorname{sgn} d_x(f|_B) = 0
     $$
     이다.
:::

:::english
Let $N$, $N'$, $m$ be natural numbers and let $M \subseteq \mathbb{R}^N$ be an oriented $m$-dimensional manifold, possibly with boundary. Write $B = \operatorname{bdry} M$, an $(m - 1)$-dimensional manifold.

**Boundary orientation.** Let $p \in B$ and let $\nu \in T_pM$ be an outward vector. Orient $T_pB$ as follows.

- If $m \ge 2$, a basis $(w_1, \dots, w_{m-1})$ of $T_pB$ is positive exactly when $(\nu, w_1, \dots, w_{m-1})$ is a positive basis of $T_pM$.
- If $m = 1$, the orientation is $1$ if $\nu$ is a positive basis of $T_pM$ and $-1$ if it is a negative basis.

The function giving this orientation at each point is the **boundary orientation** determined by $M$. The following hold; boundaries carry this orientation unless stated otherwise.

1. (Well defined) The orientation above does not depend on the outward vector $\nu$, and it is an orientation of $B$. Reversing the orientation of $M$ reverses the boundary orientation. If $h : M \to X$ is an orientation-preserving diffeomorphism onto an oriented manifold, then the map $\operatorname{bdry} M \to \operatorname{bdry} X$ with value $h(x)$ at $x$ also preserves orientation.
2. (Intervals) If $a < b$ and $I = \{te_1 : a \le t \le b\} \subseteq \mathbb{R}^1$ has the standard orientation, the boundary orientation is $1$ at $be_1$ and $-1$ at $ae_1$.
3. (One-dimensional manifolds) If $m = 1$ and $M$ is compact, then $B$ is finite, and if $\sigma(p)$ is the number given at $p$ by the boundary orientation, then
   $$
   \sum_{p \in B} \sigma(p) = 0.
   $$
4. (Product with an interval) Let $K \subseteq \mathbb{R}^N$ be an oriented $k$-dimensional manifold with $k \ge 0$ and $\operatorname{bdry} K = \emptyset$. Give $Z = \{te_1 \frown x : 0 \le t \le 1,\ x \in K\}$ the product orientation, for which
   $$
   (e_1 \frown 0,\ 0 \frown w_1, \dots, 0 \frown w_k)
   $$
   is a positive basis whenever $(w_1, \dots, w_k)$ is a positive basis of $T_xK$. If $k = 0$, the vector $e_1 \frown 0$ is a positive basis when the orientation of $K$ at $x$ is $1$ and a negative one when it is $-1$. This is an orientation of $Z$. The diffeomorphism $K \to \{e_1 \frown x : x \in K\}$ with value $e_1 \frown x$ at $x$ preserves orientation, and the diffeomorphism $K \to \{0_{\mathbb{R}^1} \frown x : x \in K\}$ with value $0_{\mathbb{R}^1} \frown x$ reverses it. Both images are open in $\operatorname{bdry} Z$ and carry the restricted orientation.
5. (Spheres) Let $n \ge 0$ and give the closed ball $C(0_{\mathbb{R}^{n+1}}, 1)$ the standard orientation; its boundary is the unit sphere $\mathbb{S}^n$. If $n \ge 1$, then $(w_1, \dots, w_n)$ is a positive basis of $T_x\mathbb{S}^n$ exactly when
   $$
   \det[x \; w_1 \; \cdots \; w_n] > 0.
   $$
   If $n = 0$, the orientation is $1$ at $e_1$ and $-1$ at $-e_1$. This is the **standard orientation** of $\mathbb{S}^n$.
6. (Outward unit normal) Let $m = N \ge 2$ and give $M$ the standard orientation. For each $p \in B$ there is exactly one outward vector $\nu(p)$ of length $1$ orthogonal to $T_pB$, the map $\nu : B \to \mathbb{R}^N$ is smooth, and the boundary orientation is the orientation $o^\nu$ of the hypersurface $B$ determined by $\nu$.
7. (Boundary of a preimage) Let $P \subseteq \mathbb{R}^{N'}$ be an oriented $n$-dimensional manifold with $n \ge 0$, $f : M \to P$ smooth, $y \in P$ a regular value of $f$ and of $f|_B$, and $m > n$. Give $S = f^{-1}(y)$ the preimage orientation determined by $f$.
   - (i) We have $\operatorname{bdry} S = S \cap B = (f|_B)^{-1}(y)$, and the boundary orientation determined by $S$ equals the preimage orientation determined by $f|_B : B \to P$.
   - (ii) If $m = n + 1$ and $S$ is compact, then $S \cap B$ is finite and
     $$
     \sum_{x \in S \cap B} \operatorname{sgn} d_x(f|_B) = 0.
     $$
:::

## 직관

벽으로 둘러싸인 방을 생각해 봅시다. 방의 방향을 정하면 벽의 방향도 정해집니다. 벽에 서서 바깥을 가리키는 화살표를 먼저 놓고, 벽을 따라가는 화살표들을 그 뒤에 이어 붙였을 때 방의 양의 기저가 되면 그것을 벽의 양의 방향으로 합니다. 평면의 원판에 이 약속을 쓰면 테두리는 반시계 방향으로 돕니다. 가운데에 구멍이 있으면 구멍의 테두리에서는 바깥쪽이 구멍 안쪽이므로 시계 방향으로 돕니다.

이 약속에서 가장 중요한 결과는 (3)입니다. 방향이 있는 선분을 따라가면 한쪽 끝에서 들어와 다른 쪽 끝으로 나갑니다. 들어오는 끝은 $-1$, 나가는 끝은 $1$이므로 합이 $0$입니다. 원에는 끝이 없습니다. 콤팩트한 $1$차원 다양체는 이런 조각 유한 개로 되어 있습니다.

(4)에서 시각을 앞에 두는 까닭도 부호에 있습니다. $t = 1$인 끝에서 바깥쪽은 시각이 늘어나는 쪽이고, 그 벡터가 이미 맨 앞에 있으므로 아무것도 옮기지 않고 $K$의 방향을 읽을 수 있습니다. $t = 0$인 끝에서는 바깥쪽이 반대이므로 부호가 바뀝니다. 시각을 뒤에 두면 바깥쪽 벡터를 앞으로 옮기느라 $K$의 차원에 따른 부호가 붙습니다.

(7)은 두 약속이 서로 맞는다는 말입니다. 경계의 방향은 바깥쪽 벡터를 맨 앞에, 역상의 방향은 핵의 벡터를 앞에 놓습니다. 바깥쪽 벡터를 핵 안에서 고를 수 있으므로 두 규칙을 어느 순서로 써도 같은 기저를 보게 됩니다. (ii)는 이것과 (3)을 합친 것으로, 경계 위의 점들을 부호를 붙여 세면 서로 지워진다는 사실입니다.

## 증명

:::idea
점마다의 확인은 벡터공간의 기저를 늘어놓는 순서를 보는 일이다. 경계의 방향이 연속이라는 것은 늘린 매개화의 첫째 벡터를 뒤집은 것이 바깥쪽 벡터의 연속인 장이 된다는 데서 나온다. $1$차원에서는 성분을 단위 속력 곡선으로 따라가며 속도벡터의 부호가 일정하다는 것을 쓴다.
:::

:::hint
$x \in \operatorname{bdry} S$에서 $S$의 바깥쪽 벡터는 $M$의 바깥쪽 벡터이기도 하다. $d_xf$로 $T_yP$의 양의 기저에 옮겨지는 벡터들을 $T_xB$ 안에서 고를 수 있는가?
:::

:::proof
아래에서 "공간의 방향"은 [[orientation-of-a-vector-space|벡터공간의 방향]], "다양체의 방향"은 [[oriented-manifold|방향이 있는 다양체]], "경계 다양체"는 [[manifold-with-boundary|경계가 있는 다양체]]를 가리킨다.

**(1).** *고른 벡터에 따르지 않는다.* $\nu$, $\nu'$이 $p$에서의 바깥쪽 벡터라 하자. $\Phi$가 $p$에서 $M$을 반쪽으로 펴는 미분동형이면 경계 다양체의 (6)에 의해 $(D\Phi(p)\nu)_1 < 0$, $(D\Phi(p)\nu')_1 < 0$이다. $c > 0$을 $(D\Phi(p)\nu')_1 = c\,(D\Phi(p)\nu)_1$이 되게 잡으면 $\nu' - c\nu$는 $T_pB$의 원소이다. $m \ge 2$이고 $(w_1, \dots, w_{m-1})$이 $T_pB$의 기저이면, $\nu \notin T_pB$이므로 $(\nu, w_1, \dots, w_{m-1})$은 $T_pM$의 기저이고, 첫째 벡터를 $c\nu$에 $w_i$들의 일차결합을 더한 $\nu'$으로 바꾸어도 공간의 방향의 (2)의 (ii), (iii)에 의해 방향이 같다. $m = 1$이면 $\nu' = c\nu$이므로 같다.

$m \ge 2$일 때 이 규칙이 $T_pB$의 방향을 하나 정한다는 것은 공간의 방향의 (7)을 $\nu$의 실수배 전체($\nu$를 양의 기저로 한다)와 $T_pB$의 직합 $T_pM$에 쓴 것이다. $M$의 방향을 바꾸면 이 방향이 바뀐다는 것도 거기서 나온다. $m = 1$이면 정의에서 나온다.

*$B$의 방향이다.* $m = 1$이면 $B$가 $0$차원이므로 확인할 것이 없다. $m \ge 2$이고 $p \in B$라 하자. $\psi : B_1 \to L$을 $p$ 근방의 늘린 매개화라 하고($B_1 = B(0_{\mathbb{R}^m}, 1)$), $x \in L \cap B$에 대하여
$$
\begin{aligned}
&\nu(x) = -D\psi(\psi^{-1}(x))e_1, \\
&w_i(x) = D\psi(\psi^{-1}(x))e_{i+1}
\end{aligned}
$$
($1 \le i \le m - 1$)로 둔다. 이들은 $x$에 대해 연속이다.

$x \in L \cap B$이고 $u = \psi^{-1}(x)$이면 $u_1 = 0$이다. $s = 1 - \lVert u \rVert > 0$으로 두면 $z$에서의 값이 $\psi(u + sz)$인 함수는 $B_1$에서 정의되고, $(u + sz)_1 = sz_1$이므로 $x$ 근방의 늘린 매개화이다. 그 $0$에서의 전미분은 $sD\psi(u)$이다. 따라서 경계 다양체의 (6)에 의해 $\nu(x)$는 $x$에서 바깥쪽 벡터이고 $w_i(x)$는 $T_xB$의 원소이다. $D\psi(u)$가 단사이므로 $(w_1(x), \dots, w_{m-1}(x))$는 일차독립이고 $T_xB$의 기저이다.

$(\nu, w_1, \dots, w_{m-1})$은 $L \cap B \subseteq M$ 위의 $M$의 연속 틀이므로, 다양체의 방향의 (1)의 (ii)에 의해 그 부호는 $p$를 품고 $L \cap B$에서 열린 어떤 집합에서 일정하다. $L \cap B$는 $B$에서 열려 있다. 부호가 양이면 $(w_1, \dots, w_{m-1})$이, 음이면 $w_1$의 부호를 바꾼 것이 그 집합 위에서 경계의 방향에 대한 양의 틀이다.

*미분동형.* 경계 다양체의 (7)에 의해 $h(B) = \operatorname{bdry} X$이고 $d_ph$는 바깥쪽 벡터를 바깥쪽 벡터로 보낸다. $\nu$가 바깥쪽이고 $(w_i)$가 $T_pB$의 양의 기저이면 $(d_ph(\nu), d_ph(w_1), \dots)$은 $T_{h(p)}X$의 양의 기저이므로 $(d_ph(w_i))$는 양의 기저이다. $m = 1$이면 $\nu$와 $d_ph(\nu)$가 함께 양의 기저이거나 함께 음의 기저이다.

**(2).** 경계 다양체의 (9)의 (i)에 의해 $e_1$은 $be_1$에서 바깥쪽이고 $-e_1$은 $ae_1$에서 바깥쪽이다. $e_1$은 양의 기저, $-e_1$은 음의 기저이다.

**(3).** [[boundary-points-of-a-one-manifold|1차원 다양체의 경계점은 짝수 개]]의 (2)에 의해 $B$는 유한집합이다. $p \in B$이고 $p^*$을 같은 항목의 (3)의 짝이라 하자. 그러면 $M$ 안의 단위 속력 곡선 $\gamma : [0, \ell] \to M$이 있어 $\gamma(0) = p$, $\gamma(\ell) = p^*$이고 $\gamma'(0)$은 안쪽, $\gamma'(\ell)$은 바깥쪽 벡터이다. [[unit-speed-curves-in-a-one-manifold|1차원 다양체 안의 단위 속력 곡선]]의 (1)에 의해 모든 $t$에서 $\gamma'(t)$는 $T_{\gamma(t)}M$의 영벡터가 아닌 원소이므로, $\gamma'$은 $\gamma$를 따르는 연속 틀이다. $[0, \ell]$은 연결이므로 다양체의 방향의 (1)의 (ii)에 의해 $\gamma'(t)$는 모든 $t$에서 양의 기저이거나 모든 $t$에서 음의 기저이다. 앞의 경우 $\sigma(p^*) = 1$이고, $p$에서 바깥쪽 벡터 $-\gamma'(0)$은 음의 기저이므로 $\sigma(p) = -1$이다. 뒤의 경우에는 두 값이 서로 바뀐다. 어느 경우에나 $\sigma(p^*) = -\sigma(p)$이므로 앞의 항목의 (4)에 의해 합은 $0$이다.

**(4).** 경계 다양체의 (9)의 (iv)에 의해 $Z$는 경계가 있는 $k + 1$차원 다양체이고, $k + 1$차원 다양체 $\mathbb{R}^1 \frown K$에 포함된다. 경계 다양체의 (5)의 (iii)과 차원에 의해 $z \in Z$에서 $T_zZ = T_z(\mathbb{R}^1 \frown K)$이다. 다양체의 방향의 (5)로 $\mathbb{R}^1 \frown K$에 $\mathbb{R}^1$의 표준 방향과 $K$의 방향의 곱을 주면, 그 양의 틀을 $Z$로 제한한 것이 $Z$의 양의 틀이므로 $Z$의 방향이 된다. 이것이 진술의 방향이다.

두 상의 합집합은 $\operatorname{bdry} Z$이고, 두 상은 첫째 좌표가 $1$인 점과 $0$인 점의 집합이므로 $\operatorname{bdry} Z$에서 열려 있다. $j_1(x) = e_1 \frown x$이면 $d_xj_1(w) = 0 \frown w$이다. $e_1 \frown x$에서 $e_1 \frown 0$은 바깥쪽 벡터이다. $k \ge 1$이고 $(w_i)$가 $T_xK$의 양의 기저이면 $(e_1 \frown 0, 0 \frown w_1, \dots, 0 \frown w_k)$가 양의 기저이므로 $(0 \frown w_i)$는 경계의 방향의 양의 기저이다. $0_{\mathbb{R}^1} \frown x$에서는 $-e_1 \frown 0$이 바깥쪽이고, 첫째 벡터의 부호가 바뀌므로 $(0 \frown w_i)$는 음의 기저이다. $k = 0$이고 $x$에서의 $K$의 방향이 $\tau$이면, 경계의 방향은 $e_1 \frown x$에서 $\tau$이고 $0_{\mathbb{R}^1} \frown x$에서 $-\tau$이다. $0$차원 공간 사이의 동형사상의 부호는 두 수의 곱이므로 각각 $\tau^2 = 1$과 $-\tau^2 = -1$이다.

**(5).** 경계 다양체의 (9)의 (ii)에 의해 $\langle x, x \rangle = 1 > 0$이므로 $x \in \mathbb{S}^n$은 $x$에서의 바깥쪽 벡터이다. $n \ge 1$이면 $(x, w_1, \dots, w_n)$이 $\mathbb{R}^{n+1}$의 표준 방향의 양의 기저인 것은 공간의 방향의 (3)에 의해 $\det[x \; w_1 \; \cdots \; w_n] > 0$이라는 것이다. $n = 0$이면 $x = e_1$은 양의 기저이고 $x = -e_1$은 음의 기저이다.

**(6).** $T_pM = \mathbb{R}^N$이고 $T_pB$는 $N - 1$차원이므로 $T_pB$와 직교하는 단위벡터는 $\eta$와 $-\eta$ 꼴의 둘이다. 둘 다 $T_pB$의 원소가 아니므로 경계 다양체의 (6)에 의해 하나는 안쪽, 하나는 바깥쪽이다. 바깥쪽인 것이 $\nu(p)$이다. 경계의 방향의 정의에서 $\nu(p)$를 바깥쪽 벡터로 쓰면, 이 방향은 점마다 $(\nu(p), w_1, \dots, w_{N-1})$이 $\mathbb{R}^N$의 양의 기저라는 조건으로 정해진다. (1)에 의해 이것은 $B$의 방향이므로 다양체의 방향의 (6)에 의해 어떤 연속 단위 법벡터장 $\nu'$에 대한 $o^{\nu'}$이다. 두 단위 법벡터 가운데 주어진 방향을 주는 것은 하나뿐이므로 $\nu = \nu'$이고, 연속 단위 법벡터장은 매끄러우므로 $\nu$는 매끄럽다.

**(7).** (i) 경계가 있을 때 정칙값의 역상의 (2)에 의해 $\operatorname{bdry} S = S \cap B$이고, 이것은 $(f|_B)^{-1}(y)$이다. $x \in \operatorname{bdry} S$라 하고 $S$의 $x$에서의 바깥쪽 벡터 $\nu \in T_xS$를 잡자. 같은 항목의 (3)에 의해 $\nu$는 $M$의 바깥쪽 벡터이다. $\dim S = m - n \ge 1$이고, $T_x(\operatorname{bdry} S) = \operatorname{Ker} d_x(f|_B)$이다.

*$n \ge 1$이고 $m - n \ge 2$일 때.* $d_x(f|_B) : T_xB \to T_yP$는 전사이므로 $(d_xf(u_1), \dots, d_xf(u_n))$이 $T_yP$의 양의 기저인 $u_1, \dots, u_n \in T_xB$가 있다. $a = (a_1, \dots, a_{m-n-1})$을 $T_x(\operatorname{bdry} S)$의 기저라 하자. 다음 넷은 차례로 서로 같다.
- $a$는 $S$가 정하는 경계의 방향의 양의 기저이다.
- $(\nu, a)$는 $T_xS$의 양의 기저이다.
- $(\nu, a, u_1, \dots, u_n)$은 $T_xM$의 양의 기저이다.
- $(a, u_1, \dots, u_n)$은 $T_xB$의 양의 기저이다.

첫째와 둘째는 경계의 방향의 정의이고, 둘째와 셋째는 공간의 방향의 (6)의 (i)을 $d_xf$에 쓴 것이며, 셋째와 넷째는 $\nu$가 $M$의 바깥쪽 벡터라는 것이다. 넷째는 공간의 방향의 (6)의 (i)을 $d_x(f|_B)$에 쓰면 $a$가 $f|_B$가 정하는 역상의 방향의 양의 기저라는 것과 같다.

*$n \ge 1$이고 $m - n = 1$일 때.* 같은 $u_j$로, $\operatorname{bdry} S$의 $x$에서의 수가 $1$인 것은 $\nu$가 $T_xS$의 양의 기저라는 것이고, $(\nu, u_1, \dots, u_n)$이 $T_xM$의 양의 기저라는 것이며, $(u_1, \dots, u_n)$이 $T_xB$의 양의 기저라는 것이고, $\operatorname{sgn} d_x(f|_B) = 1$이라는 것이다.

*$n = 0$일 때.* $y$에서의 $P$의 방향을 $\tau$라 하자. $S$는 $M$에서 열려 있고 그 방향은 $\tau = 1$이면 $M$의 방향, $\tau = -1$이면 그 반대이다. 따라서 $\operatorname{bdry} S = S \cap B$의 경계의 방향은 (1)에 의해 $B$의 방향이거나 그 반대이고, 이것은 $f|_B$가 정하는 역상의 방향이다. $m = 1$이면 $x$에서의 $B$의 수에 $\tau$를 곱한 것으로, $0$차원 공간 사이의 부호의 약속과 같다.

(ii) $S$는 (i)의 방향을 갖는 콤팩트한 $1$차원 다양체이고, (i)에 의해 그 경계의 방향이 $x$에서 주는 수는 $\operatorname{sgn} d_x(f|_B)$이다. (3)을 $S$에 쓴다.
:::

## 예시와 반례

:::example[고리의 두 테두리]
$M = \{x \in \mathbb{R}^2 : 1 \le \lVert x \rVert \le 2\}$에 표준 방향을 줍시다. $g(x) = (4 - \lVert x \rVert^2)(\lVert x \rVert^2 - 1)$로 두면 $M = \{x : g(x) \ge 0\}$이고 $0$은 $g$의 정칙값이므로 경계가 있는 다양체의 (8)에 의해 $M$은 두 원을 경계로 갖는 다양체입니다.

바깥 원의 점 $2e_1$에서 바깥쪽 벡터는 $e_1$이고 $(e_1, e_2)$가 양의 기저이므로 경계의 양의 방향은 $e_2$쪽, 곧 반시계 방향입니다. 안쪽 원의 점 $e_1$에서 바깥쪽 벡터는 $-e_1$이고 $(-e_1, -e_2)$가 양의 기저이므로 양의 방향은 $-e_2$쪽, 곧 시계 방향입니다.
:::

:::example[구면에 주는 두 약속의 비교]
$n \ge 1$이라 합시다. $\mathbb{S}^n$은 $g(x) = \lVert x \rVert^2 e_1$로 정한 $g : \mathbb{R}^{n+1} \to \mathbb{R}^1$의 정칙값 $e_1$의 역상이기도 합니다. 역상의 방향에서는 핵의 벡터를 앞에 놓습니다. $d_xg(x) = 2e_1$은 양의 기저이므로, $(w_1, \dots, w_n)$이 역상의 방향의 양의 기저인 것은 $(w_1, \dots, w_n, x)$가 $\mathbb{R}^{n+1}$의 양의 기저라는 것입니다. 표준 방향에서는 $(x, w_1, \dots, w_n)$을 봅니다. $x$를 맨 뒤에서 맨 앞으로 옮기려면 $n$번 맞바꾸어야 하므로 두 방향은 $n$이 짝수이면 같고 홀수이면 반대입니다.
:::

:::counterexample[콤팩트가 아니면 부호의 합이 0 이 아닐 수 있다]
$M = \{te_1 : 0 \le t < 1\}$은 콤팩트가 아닌 $1$차원 다양체입니다. 표준 방향을 주면 경계점은 $0e_1$ 하나이고 그 수는 $-1$입니다. 반대쪽 끝이 $M$에 들지 않아 짝이 없습니다. (7)의 (ii)에서 $S$가 콤팩트라는 가정도 같은 까닭으로 필요합니다.
:::

:::counterexample[시각을 뒤에 두면 생기는 부호]
$K$가 방향이 있는 $k$차원 다양체이고 $k \ge 1$이라 합시다. $x \frown te_1$ ($x \in K$, $0 \le t \le 1$) 전체에 $K$의 양의 기저를 앞에, $0 \frown e_1$을 뒤에 놓은 것이 양의 기저인 방향을 주면, $t = 1$인 끝에서 바깥쪽 벡터 $0 \frown e_1$을 맨 앞으로 옮기느라 $k$번 맞바꾸어야 합니다. 그래서 $x$를 $x \frown e_1$로 보내는 사상은 $k$가 홀수이면 방향을 뒤집습니다. (4)의 결론은 시각을 앞에 둘 때의 것입니다.
:::

## 확인 질문

:::check[$\operatorname{bdry} M = \emptyset$이고 $m = 1$이며 $M$이 콤팩트이면 (3)은 무엇을 말하는가?]
빈 합이 $0$이라는 말입니다. 원에는 경계점이 없으므로 더할 수가 없습니다.
:::

:::check[$\mathbb{S}^2$의 표준 방향에서 $e_3$에서의 양의 기저를 하나 들면?]
$(e_1, e_2)$입니다. $\det[e_3 \; e_1 \; e_2] = 1 > 0$입니다. 공의 바깥에서 북극을 내려다보면 반시계 방향으로 도는 순서입니다. $-e_3$에서는 $\det[-e_3 \; e_1 \; e_2] = -1$이므로 $(e_2, e_1)$이 양의 기저입니다.
:::
