---
title: 브라우어 차수
title_en: "Brouwer Degree"
aliases: ["매끄러운 사상의 차수", "부호를 붙인 역상의 개수", "Brouwer degree", "degree of a smooth map", "oriented degree"]
kind: theorem
field: low-dimensional-topology
msc: ["57R35", "55M25"]
level: undergrad
summary: "차원이 같은 방향이 있는 다양체 사이의 매끄러운 사상에서, 정칙값의 역상의 점을 방향을 지키면 1, 뒤집으면 −1 로 세어 더한 정수는 정칙값을 고르는 데 따르지 않고 매끄러운 호모토피로도 바뀌지 않는다. 이 정수를 브라우어 차수라 한다. 경계의 방향으로 센 합이 0 이라는 것에서 증명한다."
requires: [smooth-map-on-a-subset, manifold-with-boundary, oriented-manifold, boundary-orientation, regular-value-of-a-smooth-map, smooth-homotopy, mod-2-degree, sum-over-a-finite-set, compact-space, connected-space, unit-sphere-in-rn, homotopy-of-maps, even-and-odd, local-parametrization-of-a-manifold, closed-subset-of-compact, preimage-of-a-regular-value, smooth-manifold-in-rn, injective-iff-surjective-equal-dimension, derivative-of-a-map-between-manifolds, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, sard-theorem-for-manifolds, orientation-of-a-vector-space, rn-identifications-and-concatenation, homogeneity-of-manifolds, components-of-a-manifold, smooth-manifold-examples, sphere-is-simply-connected]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§12.5, p. 218–219"
    checked: original
    note: "출처는 보르디즘으로 정수 계수의 차수를 정의하고, 정칙값의 역상의 점의 부호의 합과 같다고 적는다. 호모토픽인 두 사상의 차수가 같다는 것도 적는다. p. 219 의 보르디즘으로 이어진 두 사상의 차수가 같다는 성질은 (6)과 같은 내용이고, 계수환 ℤ 와 ℤ/2ℤ 의 차수를 부호의 합과 개수로 나란히 적은 것(p. 218)이 (7)에 해당한다. 정의역이 연결이 아니어도 성분마다의 차수를 더해 차수를 정할 수 있다고 한다. 이 항목은 부호의 합을 정의로 삼고, 호모토피와 정칙값에 따르지 않는다는 것을 보르디즘 없이 경계점의 부호의 합으로 증명한다."
  - ref: allcock-shivkumar-differential-topology
    loc: "§2.6, Proposition 2.6.3, Definition 2.6.5, p. 31–33"
    checked: original
    note: "Definition 2.6.5 는 정의역이 콤팩트이고 두 다양체에 방향이 있을 때 차수를 점과의 교차수로 정하고 부호의 합으로 풀어 적는다. Proposition 2.6.3 은 부분다양체와의 교차수가 호모토피로 바뀌지 않는다는 것이고, 호모토피의 역상인 1차원 다양체에 방향을 주어 증명한다. (2)는 부분다양체가 한 점인 경우에 해당한다. (1)은 역상이 콤팩트라는 것만 가정하므로 콤팩트 집합으로 잘라내는 단계가 더 있다. p. 32 는 1차원 다양체의 경계점의 부호의 합이 0 이라는 것에서 경계에서의 교차수가 0 이라는 것을 얻고, (6)의 증명도 이 길을 간다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2026-12-30
---

:::statement
매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 경계가 있는 다양체와 $\operatorname{bdry} W$는 [[manifold-with-boundary|경계가 있는 다양체]]의 것이다. 방향이 있는 다양체와 미분이 동형사상일 때의 부호 $\operatorname{sgn} d_xf$는 [[oriented-manifold|방향이 있는 다양체]], 경계의 방향은 [[boundary-orientation|경계의 방향]]의 것이고, 방향이 있는 다양체의 경계에는 이 방향을 준다. 정칙값은 [[regular-value-of-a-smooth-map|정칙점과 정칙값]], 매끄러운 호모토피와 $Z_M$은 [[smooth-homotopy|매끄러운 호모토피]], 법 2 차수 $\deg_2$는 [[mod-2-degree|법 2 차수]], 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고 공집합 위의 합은 $0$이다. $m$은 $0$ 이상인 정수이다. 다양체는 경계가 없는 것이고, 콤팩트는 [[compact-space|콤팩트 공간]], 연결은 [[connected-space|연결공간]]의 것이다.

1. (경계에서 부호를 붙여 세기) $W$가 어떤 $\mathbb{R}^N$ 안의 방향이 있는 $m + 1$차원 다양체로 경계가 있어도 되고, $P$가 방향이 있는 $m$차원 다양체이며, $F : W \to P$가 매끄럽다고 하자. $B = \operatorname{bdry} W$로 쓴다. $y \in P$가 $F|_B$의 정칙값이고 $F^{-1}(y)$가 콤팩트이면, $\{x \in B : F(x) = y\}$는 유한집합이고
   $$
   \sum_{x \in B,\ F(x) = y} \operatorname{sgn} d_x(F|_B) = 0
   $$
   이다. $y$가 $F$의 정칙값일 필요는 없고, $W$가 콤팩트일 필요도 없다.
2. (호모토피와 부호의 합) $M$과 $P$가 방향이 있는 $m$차원 다양체이고 $F : Z_M \to P$가 매끄러운 $f : M \to P$에서 $g : M \to P$로의 매끄러운 호모토피라 하자. $y \in P$가 $f$와 $g$ 모두의 정칙값이고 $F^{-1}(y)$가 콤팩트이면, $f^{-1}(y)$와 $g^{-1}(y)$는 유한집합이고
   $$
   \begin{aligned}
   &\sum_{x \in f^{-1}(y)} \operatorname{sgn} d_xf \\
   &\quad = \sum_{x \in g^{-1}(y)} \operatorname{sgn} d_xg
   \end{aligned}
   $$
   이다. $M$이 콤팩트이면 $F^{-1}(y)$는 늘 콤팩트이다.
3. (항등사상에서 출발한 미분동형) $P$가 방향이 있는 $m$차원 다양체이고 $H : Z_P \to P$가 매끄러우며, $0 \le t \le 1$인 모든 $t$에서 단면 $h_t : P \to P$가 매끄러운 미분동형이고 $h_0$이 항등사상이면, 모든 $h_t$는 방향을 지킨다.

아래에서 $M$은 방향이 있는 콤팩트 $m$차원 다양체이고 $P$는 공집합이 아닌 방향이 있는 연결 $m$차원 다양체이며 $f : M \to P$는 매끄럽다. $M$은 연결이 아니어도 되고 공집합이어도 된다.

4. (정칙값에 따르지 않는다) $f$의 정칙값이 있고, $y$와 $z$가 $f$의 정칙값이면
   $$
   \begin{aligned}
   &\sum_{x \in f^{-1}(y)} \operatorname{sgn} d_xf \\
   &\quad = \sum_{x \in f^{-1}(z)} \operatorname{sgn} d_xf
   \end{aligned}
   $$
   이다.

**브라우어 차수.** $f$의 정칙값 $y$를 잡아
$$
\deg f = \sum_{x \in f^{-1}(y)} \operatorname{sgn} d_xf
$$
로 정한다. (4)에 의해 이 정수는 $y$를 고르는 데 따르지 않는다. $\deg f$를 $f$의 **브라우어 차수**(Brouwer degree)라 한다. $M = \emptyset$이면 $\deg f = 0$이다. $m = 0$이면 $P$는 한 점이고 $M$은 유한집합이며, $P$의 방향인 수를 $\tau$, $x \in M$에서의 $M$의 방향인 수를 $\sigma(x)$라 할 때 $\deg f = \tau \sum_{x \in M} \sigma(x)$이다.

5. (호모토피 불변) $g : M \to P$가 $f$와 매끄럽게 호모토픽이면 $\deg f = \deg g$이다. $m \ge 1$이고 $P$가 방향을 하나 정한 [[unit-sphere-in-rn|단위구면]] $\mathbb{S}^m$이면, 매끄러운 $f, g : M \to \mathbb{S}^m$이 연속함수로서 [[homotopy-of-maps|호모토픽]]이기만 해도 $\deg f = \deg g$이다.
6. (경계에서 온 사상) $W$가 어떤 $\mathbb{R}^N$ 안의 경계가 있는 콤팩트 $m + 1$차원 다양체로 방향이 있고 $F : W \to P$가 매끄러우면 $\deg(F|_{\operatorname{bdry} W}) = 0$이다.
7. (법 2 차수와의 관계) $\deg f - \deg_2 f$는 [[even-and-odd|짝수]]이다.
:::

:::english
Let $m \ge 0$.

1. Let $W$ be an oriented $(m+1)$-manifold with boundary $B$ (with the boundary orientation), $P$ an oriented $m$-manifold and $F : W \to P$ smooth. If $y$ is a regular value of $F|_B$ and $F^{-1}(y)$ is compact, then $\{x \in B : F(x) = y\}$ is finite and the sum of $\operatorname{sgn} d_x(F|_B)$ over it is $0$. Neither regularity of $y$ for $F$ nor compactness of $W$ is needed.
2. If $F : Z_M \to P$ is a smooth homotopy from $f$ to $g$ between oriented $m$-manifolds, $y$ is a regular value of $f$ and $g$, and $F^{-1}(y)$ is compact (automatic if $M$ is compact), then $f^{-1}(y)$ and $g^{-1}(y)$ are finite and the sums of the signs over them agree.
3. If all stages $h_t$ of a smooth $H : Z_P \to P$ are diffeomorphisms and $h_0$ is the identity, then every $h_t$ preserves orientation.

Now let $M$ be a compact oriented $m$-manifold, $P$ a nonempty connected oriented $m$-manifold and $f : M \to P$ smooth.

4. $f$ has a regular value, and the sum of the signs over $f^{-1}(y)$ is the same for all regular values $y$.

This integer is the **Brouwer degree** $\deg f$. It is $0$ if $M = \emptyset$. If $m = 0$, then $P$ is a point with orientation $\tau$ and $\deg f = \tau\sum_{x \in M}\sigma(x)$, where $\sigma(x)$ is the orientation of $M$ at $x$.

5. Smoothly homotopic maps have the same degree. If $m \ge 1$ and $P = \mathbb{S}^m$, continuous homotopy suffices.
6. If $W$ is a compact oriented $(m+1)$-manifold with boundary and $F : W \to P$ is smooth, then $\deg(F|_{\operatorname{bdry} W}) = 0$.
7. $\deg f - \deg_2 f$ is even.
:::

## 직관

고리에 종이띠를 감는 그림을 다시 봅시다. 띠를 접었다 펴면 어떤 점 위에는 띠가 세 겹 놓입니다. 세 겹 가운데 두 겹은 앞으로 가는 띠이고 한 겹은 뒤로 가는 띠입니다. 앞으로 가면 $1$, 뒤로 가면 $-1$로 세면 합은 $1$이고, 한 겹만 놓인 곳에서 센 것과 같습니다. 법 2 차수는 겹의 수의 짝홀만 믿을 수 있다고 했지만, 방향까지 보면 겹의 수를 부호와 함께 센 정수 전체를 믿을 수 있습니다. 두 번 감은 것과 네 번 감은 것, 거꾸로 두 번 감은 것이 모두 구별됩니다.

왜 바뀌지 않는지는 (1)이 말합니다. 사상을 움직이는 동안 $y$ 위에 놓이는 점들을 따라가면 끈이 됩니다. 끈의 두 끝이 모두 처음 시각에 있으면 그 두 점은 서로 반대 부호이고 함께 지워집니다. 한 끝이 처음에, 다른 끝이 마지막에 있으면 두 점의 부호가 같습니다. 경계의 방향이 두 시각에서 서로 반대라서 이 두 말이 "경계에서 센 합은 $0$"이라는 한 문장이 됩니다.

차수라는 말이 여러 곳에 나오므로 이름을 가려 씁니다. 법 2 차수는 $0$이나 $1$이고 방향이 필요 없습니다. 브라우어 차수는 정수이고 방향이 필요합니다. 호몰로지로 정한 구면 사상의 [[degree-of-a-sphere-map|사상도]]는 정의가 다르고, 이 강의에서는 두 수를 견주지 않습니다. $n \ge 1$이고 두 구면에 표준 방향을 주면, $\mathbb{S}^n$에서 자신으로 가는 매끄러운 사상의 두 수가 같다는 것은 뒤의 강의의 [[local-degree-computations|국소 차수의 계산과 모든 정수의 사상도]]의 (5)에 있습니다. 다항식의 차수와도 다른 말입니다.

## 증명

:::idea
(1)은 $y$를 가까운 값 $y'$으로 바꾸어 $F$와 경계로의 제한 모두의 정칙값으로 만들고, 역상인 콤팩트 $1$차원 다양체의 경계점의 부호의 합이 $0$이라는 것을 쓴다. 경계의 역상 근방에서 부호가 일정하므로 $y'$에서 센 합과 $y$에서 센 합은 같다. (4)는 $y$를 $z$로 옮기는 미분동형을 뒤에 합성한다. 그 미분동형은 항등사상에서 미분동형만 거쳐 온 것이라 부호를 바꾸지 않는다.
:::

:::hint
[[mod-2-degree|법 2 차수]]의 (1)의 증명에서 개수를 세는 자리를 부호의 합으로 바꾸려면, 점 $x_i$의 근방 $U_i$에 어떤 조건을 더 붙여야 하는가?
:::

:::hint
$p$를 고정하고 $T_pP$의 양의 기저를 $d_ph_t$로 옮기면 $t$에 따라 변하는 기저가 된다. 이것은 어떤 연속함수를 따르는 연속 틀인가?
:::

:::proof
"경계 다양체"는 경계가 있는 다양체 항목을, "다양체의 방향"은 방향이 있는 다양체 항목을 가리킨다.

**(1).** $K = F^{-1}(y)$로 쓴다. $B$는 $m$차원 다양체이고 $W$에서 닫혀 있다(경계 다양체의 (2)의 (i)).

*콤팩트 집합으로 둘러싸기.* $W$의 모든 점 $p$는 $W$의 콤팩트 부분집합에 포함되는, $W$에서 열린 근방을 갖는다. $p \notin B$이면 $W - B$의 국소 매개화 $\psi : B(0, 1) \to W - B$로서 $\psi(0) = p$인 것을 잡아([[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (6)) $\psi(B(0, 1/2)) \subseteq \psi(C(0, 1/2))$을 쓰고, $p \in B$이면 늘린 매개화를 잡아(경계 다양체의 (3)) 두 공에서 $u_1 \ge 0$인 부분의 상을 쓴다. $K$는 콤팩트이므로 이런 근방 유한 개로 덮인다(콤팩트 공간의 (3)). 그 합집합을 $O$, 그것들을 포함하는 콤팩트 부분집합 유한 개의 합집합을 $L$이라 하면 $O$는 $W$에서 열려 있고 $L$은 콤팩트이며 $K \subseteq O \subseteq L$이다.

*경계의 역상.* $B \cap K$는 $K$의 닫힌 부분집합이므로 콤팩트이고([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)), $0$차원 다양체이다([[preimage-of-a-regular-value|정칙값의 역상]]의 (2)). 따라서 유한집합이다([[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (1)의 (ii)). 그 원소를 $x_1, \dots, x_q$라 하자($q = 0$일 수 있다). 각 $x_i$에서 $d_{x_i}(F|_B)$는 차원이 같은 공간 사이의 전사인 선형사상이므로 동형사상이다([[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]). 다양체의 방향의 (8)의 (i)에 의해 $x_i$를 품고 $B$에서 열린 어떤 집합의 모든 점 $x$에서 $d_x(F|_B)$는 동형사상이고 부호가 $x_i$에서와 같다. 그 집합과 $O$ 안에서 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (5)를 쓰면, $x_i$를 품고 $B$에서 열린 $U_i \subseteq O$로서 다음을 만족하는 것이 있다: $F(U_i)$는 $P$에서 열려 있고, $F : U_i \to F(U_i)$는 전단사이며, 모든 $x \in U_i$에서 $\operatorname{sgn} d_x(F|_B) = \operatorname{sgn} d_{x_i}(F|_B)$이다. $U_i$들은 서로 만나지 않게 잡는다.

*가까운 값으로 바꾸기.* $L - O$와 $(B \cap L) - (U_1 \cup \cdots \cup U_q)$는 $L$에서 닫혀 있으므로 콤팩트이고, 어느 것도 $y$로 가는 점을 갖지 않는다. 두 집합의 상은 콤팩트이므로 $P$에서 닫혀 있다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1), [[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)). $P$와 $F(U_1), \dots, F(U_q)$의 교집합에서 이 두 상을 뺀 집합 $V$는 $y$를 품고 $P$에서 열려 있다.

$O$는 $W$에서 열려 있으므로 방향이 있는 $m + 1$차원 다양체이고(경계 다양체의 (2)의 (ii), 다양체의 방향의 (3)의 (i)) $\operatorname{bdry} O = O \cap B$이다. $O \cap B$의 점에서 접공간, 바깥쪽 벡터는 $W$의 것과 같으므로 $O$가 정하는 경계의 방향은 $B$의 방향을 제한한 것이다. [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (3)에 의해 $F|_O$와 $F|_{O \cap B}$ 모두의 정칙값인 $y' \in V$가 있다. $y' \notin F(L - O)$이므로
$$
\begin{aligned}
S &= \{x \in O : F(x) = y'\} \\
&= \{x \in L : F(x) = y'\}
\end{aligned}
$$
이고, 이것은 $L$의 닫힌 부분집합이므로 콤팩트이다. 경계의 방향의 (7)의 (ii)를 $F|_O$와 $y'$에 쓰면
$$
\sum_{x \in S \cap B} \operatorname{sgn} d_x(F|_B) = 0
$$
이다. $x \in S \cap B$이면 $x \in B \cap L$이고 $F(x) = y' \in V$이므로 $x$는 어떤 $U_i$에 든다. 거꾸로 각 $U_i$에는 $F(x) = y'$인 점이 정확히 하나 있고 그 점은 $S \cap B$에 든다. 그 점에서의 부호는 $x_i$에서의 부호와 같으므로 위의 합은 $\sum_{i=1}^{q} \operatorname{sgn} d_{x_i}(F|_B)$이다.

**(2).** $Z_M$에 경계의 방향의 (4)의 방향을 준다. $\operatorname{bdry} Z_M$은 서로 만나지 않고 $\operatorname{bdry} Z_M$에서 열린 두 집합 $M_0 = \{0_{\mathbb{R}^1} \frown x : x \in M\}$과 $M_1 = \{e_1 \frown x : x \in M\}$의 합집합이다. $j_0(x) = 0_{\mathbb{R}^1} \frown x$와 $j_1(x) = e_1 \frown x$로 정한 미분동형 $j_0 : M \to M_0$은 방향을 뒤집고 $j_1 : M \to M_1$은 방향을 지킨다. $F \circ j_0 = f$이고 $F \circ j_1 = g$이므로 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 (7)에 의해 $y$는 $F|_{\operatorname{bdry} Z_M}$의 정칙값이고, [[orientation-of-a-vector-space|벡터공간의 방향]]의 (5)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{sgn} d_xf &= -\operatorname{sgn} d_{j_0(x)}(F|_{M_0}), \\
\operatorname{sgn} d_xg &= \operatorname{sgn} d_{j_1(x)}(F|_{M_1})
\end{aligned}
$$
이다. (1)을 $W = Z_M$에 쓰면 두 역상은 유한집합이고, $g$의 부호의 합에서 $f$의 부호의 합을 뺀 것은 $0$이다. $M$이 콤팩트이면 $Z_M$이 콤팩트이고([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (vii)) $F^{-1}(y)$는 그 닫힌 부분집합이므로 콤팩트이다.

**(3).** $p \in P$를 고정하고 $c(t) = h_t(p) = H(te_1 \frown p)$로 두자. $c : [0, 1] \to P$는 연속이다. $m = 0$이면 $P$의 한 점 집합은 $P$에서 열려 있으므로 $c$는 상수이고($[0, 1]$은 연결이다) $h_t(p) = p$이다. 곧 $h_t$는 항등사상이고 방향을 지킨다. $m \ge 1$이라 하고 $(w_1, \dots, w_m)$을 $T_pP$의 양의 기저라 하자. $w_i(t) = d_ph_t(w_i)$로 두면, $h_t$가 미분동형이므로 $(w_1(t), \dots, w_m(t))$는 $T_{c(t)}P$의 기저이다. $t_0 \in [0, 1]$이고 $G$가 $H$의 $t_0e_1 \frown p$ 근방에서의 매끄러운 연장이면, $t_0$에 가까운 $t \in [0, 1]$에서
$$
w_i(t) = DG(te_1 \frown p)(0_{\mathbb{R}^1} \frown w_i)
$$
이다(경계 다양체의 (5)의 (i), (ii)). 오른쪽은 $t$에 대해 연속이다. 따라서 $w_i(t)$들은 $c$를 따르는 연속 틀이고, 다양체의 방향의 (1)의 (ii)에 의해 모든 $t$에서 양의 기저이거나 모든 $t$에서 음의 기저이다. $t = 0$에서 양의 기저이므로 모든 $t$에서 양의 기저이다. $p$는 아무 점이었으므로 $h_t$는 방향을 지킨다.

**(4).** $P \ne \emptyset$이므로 정칙값은 조밀하다의 (3)에 의해 $f$의 정칙값이 있고, $M$이 콤팩트이므로 그 역상은 유한집합이다. $y$, $z$가 $f$의 정칙값이라 하자. [[homogeneity-of-manifolds|연결 다양체의 동질성]]의 (1)에 의해 (3)의 가정을 만족하고 $h_1(y) = z$인 $H : Z_P \to P$가 있다. 매끄러운 호모토피의 (3)과 (2)에 의해 $f$는 $h_1 \circ f$와 매끄럽게 호모토픽이다. 정칙점과 정칙값의 (7)에 의해 $z = h_1(y)$는 $h_1 \circ f$의 정칙값이고, $(h_1 \circ f)^{-1}(z) = f^{-1}(y)$이며, (3)에 의해 $h_1$은 방향을 지키므로 $\operatorname{sgn} d_x(h_1 \circ f) = \operatorname{sgn} d_xf$이다. $z$는 $f$의 정칙값이기도 하므로 (2)에 의해
$$
\begin{aligned}
&\sum_{x \in f^{-1}(z)} \operatorname{sgn} d_xf \\
&\quad = \sum_{x \in (h_1 \circ f)^{-1}(z)} \operatorname{sgn} d_x(h_1 \circ f) \\
&\quad = \sum_{x \in f^{-1}(y)} \operatorname{sgn} d_xf
\end{aligned}
$$
이다.

*$m = 0$인 경우의 식.* 연결 $0$차원 다양체 $P$는 한 점이고([[components-of-a-manifold|다양체의 연결 성분]]의 (4)) 콤팩트 $0$차원 다양체 $M$은 유한집합이다. 그 한 점은 정칙값이고 역상은 $M$이며, $0$차원 공간 사이의 부호는 두 방향의 곱 $\sigma(x)\tau$이다.

**(5).** 정칙값은 조밀하다의 (5)에 의해 $f$와 $g$ 모두의 정칙값이 있으므로 앞의 주장은 (2)이다. $m \ge 1$이면 $\mathbb{S}^m$은 콤팩트 연결 $m$차원 다양체이다([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1), [[sphere-is-simply-connected|구면의 단일연결]]의 (1)). 매끄러운 $f$, $g$가 호모토픽이면 매끄러운 호모토피의 (5)에 의해 매끄럽게 호모토픽이므로 앞의 경우가 된다.

**(6).** $\operatorname{bdry} W$는 콤팩트 $m$차원 다양체이다(경계 다양체의 (2)의 (i)). $F|_{\operatorname{bdry} W}$의 정칙값 $y$를 잡으면 $F^{-1}(y)$는 콤팩트 공간 $W$의 닫힌 부분집합이므로 콤팩트이다. (1)에 의해 합은 $0$이다.

**(7).** $f$의 정칙값 $y$를 잡고 $f^{-1}(y)$의 원소의 개수를 $q$라 하자. $1$과 $-1$은 $1$과의 차가 짝수이므로 $\deg f$와 $q$의 차는 짝수이고, 법 2 차수의 정의에 의해 $q$와 $\deg_2 f$의 차도 짝수이다.
:::

## 예시와 반례

:::example[접었다 편 사상을 부호로 세기]
각이 $\theta$인 원 위의 점을 각이 $\theta + 2\sin\theta$인 점으로 보내는 매끄러운 사상 $f : \mathbb{S}^1 \to \mathbb{S}^1$을 봅시다. 원에 반시계 방향을 주면 $f$의 부호는 도함수 $1 + 2\cos\theta$의 부호입니다. 각 $0$으로 가는 점은 $\theta = 0$ 하나이고 부호는 $1$입니다. 각 $\pi$로 가는 점은 셋입니다. $\theta = \pi$에서는 $1 + 2\cos\pi = -1$이므로 부호가 $-1$입니다. 나머지 둘은 $\theta = \pi - u$, $\theta = \pi + u$ 꼴이고 $u$는 $2\sin u = u$인 양수, 곧 $u \approx 1.895$입니다. 여기서 $\cos\theta = -\cos u \approx 0.32$이므로 부호는 둘 다 $1$입니다. 합은 $1 - 1 + 1 = 1$로, 각 $0$에서 센 것과 같습니다.
:::

:::example[구면 껍질]
$n \ge 2$이고 $W = \{x \in \mathbb{R}^n : 1 \le \lVert x \rVert \le 2\}$에 표준 방향을 주고 $F(x) = \lVert x \rVert^{-1}x$로 $F : W \to \mathbb{S}^{n-1}$을 정합시다. 바깥 구면에서는 바깥쪽 벡터가 $x$이고 $F$는 방향을 지키는 미분동형이므로 차수가 $1$입니다. 안쪽 구면에서 $W$의 바깥쪽은 원점을 향하는 $-x$이므로 경계의 방향이 표준 방향의 반대이고, 차수는 $-1$입니다. 합은 $0$이고 (6)에 맞습니다. 두 구면에 모두 표준 방향을 주면 합은 $2$이고, 그 방향은 $W$의 경계의 방향이 아닙니다.
:::

:::counterexample[정의역이 콤팩트가 아니면 정칙값에 따를 수 있다]
$M = \{te_1 : 0 < t < 1\}$에서 $P = \mathbb{R}^1$로 가는 포함사상 $f$를 봅시다. $P$의 모든 점은 정칙값입니다. $M$의 점에서 센 합은 $1$이고 $M$ 밖의 점에서 센 합은 $0$입니다. $y = \tfrac{1}{2}e_1$에서 $z = 2e_1$로 과녁을 밀어 가는 동안 역상의 점이 $M$의 끝으로 달아납니다.
:::

## 확인 질문

:::check[$\deg_2 f = 0$이면 $\deg f = 0$인가?]
아닙니다. (7)은 $\deg f$가 짝수라는 것만 말합니다. 원을 두 번 도는 사상은 모든 점 위에 방향을 지키는 점이 두 개씩 있으므로 브라우어 차수가 $2$이고 법 2 차수는 $0$입니다. 거꾸로 $\deg f = 0$이면 $\deg_2 f = 0$입니다.
:::

:::check[(4)의 증명에서 $h_1$이 방향을 지킨다는 것이 왜 필요한가?]
$h_1$이 방향을 뒤집으면 $\operatorname{sgn} d_x(h_1 \circ f) = -\operatorname{sgn} d_xf$가 되어 두 정칙값에서 센 합이 부호만 다르다는 결론이 나옵니다. (3)이 그런 일이 없다는 것을 보장합니다. $y$를 $z$로 옮기는 미분동형이 있다는 것만으로는 모자라고, 항등사상에서 미분동형만 거쳐 온 것이어야 합니다.
:::
