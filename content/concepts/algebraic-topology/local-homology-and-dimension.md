---
title: 국소 호몰로지와 차원의 불변성
title_en: Local Homology and Invariance of Dimension
aliases: [국소 호몰로지, 차원의 불변성, 표준 국소 생성원, local homology, invariance of dimension, local homology group]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10", "57N65"]
level: grad
summary: 점 하나를 뺀 쌍의 상대 호몰로지를 그 점에서의 국소 호몰로지라 한다. 이것이 점의 근방만으로 정해진다는 것과, 유클리드 공간과 구면에서는 차원과 같은 차수에만 계수환 하나가 있다는 것을 보이고, 점마다의 표준 생성원을 정한다. 차원이 다른 두 유클리드 공간의 공집합이 아닌 열린집합은 위상동형이 아니다.
requires: [module, relative-singular-homology, hausdorff-space, unit-sphere-in-rn, open-ball, singular-homology-of-balls-and-spheres, singular-homology-of-sphere-maps, excision-theorem, homeomorphism, sphere-is-simply-connected, homotopy-invariance-of-singular-homology, metric-space-is-hausdorff, cone-operator-on-convex-sets, realization-of-a-simplex-is-contractible, standard-inner-product]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "35 Finish off the proof of Ȟ^p excision, topological manifolds, fundamental classes, Definition 35.4–Construction 35.9, pp. 105–106; 10 Excision and applications, Corollary 10.6, p. 29"
    checked: original
    note: "출처는 국소 호몰로지를 모든 공간의 모든 점에서 정하고 유클리드 공간의 원점과 다양체의 점에서의 값을 적는다. 105–106쪽은 점의 작은 열린 근방 V 에 대하여, V 를 뺀 쌍의 호몰로지가 V 의 모든 점에서의 국소 호몰로지와 동형이라는 것으로 점마다의 원소를 한꺼번에 다룬다. (3)이 유클리드 공간과 구면에서의 같은 생각이다. 차원의 불변성은 두 유클리드 공간 전체에 대해서만 말하고, 한 점을 뺀 공간이 구면과 호모토피 동치라는 것으로 보인다."
  - ref: chen-napkin
    loc: "Excision and relative homology 장, Invariance of dimension 절, tex/homology/excision.tex:464–501; A few harder problems to think about 절, tex/homology/excision.tex:529–538; The long exact sequence 장, A few harder problems to think about 절, tex/homology/long-exact.tex:704–715"
    checked: original
    note: "(1)과 (4)의 증명이 출처의 것이다. 출처는 정수 계수로 쓰고 점이 닫힌집합이어야 한다는 가정을 적지 않는다. (2)의 유클리드 공간의 원점에서의 값은 long-exact.tex:704–715 의 문제이기도 하고, 다양체의 점에서의 값은 excision.tex:529–531 이 묻는다. (5)와 예시 '공의 안쪽 점과 경계점'의 반공간은 excision.tex:533–538 의 문제가 평면의 경우로 묻는다."
  - ref: isabelle-hol-homology
    loc: "Invariance_of_Domain.thy:1000 (invariance_of_dimension_closedin_Euclidean_space), 1171 (invariance_of_dimension_Euclidean_space)"
    checked: original
    note: "출처는 유클리드 공간 전체에 대하여 차원의 불변성을 말하고, 닫힌집합의 여집합의 호몰로지를 거쳐 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $p$는 정수, $n \ge 1$은 정수이다. $H_p(X, A; R)$와 쌍의 사상은 [[relative-singular-homology|상대 특이 호몰로지]]의 것, $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]], 공 $\mathbb{B}^n$은 [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]], 표준 생성원 $\zeta_n$, $\omega_n$은 [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 것이다. 열린 공 $B(c, r)$와 닫힌 공 $C(c, r)$는 [[open-ball|열린 공]]의 것이고, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다.

**국소 호몰로지.** $X$가 위상공간이고 $x \in X$일 때 $H_p(X, X - \{x\}; R)$를 $X$의 $x$에서의 **$p$번째 국소 호몰로지 가군**(local homology module)이라 한다.

**표준 국소 생성원.** $E$가 $\mathbb{R}^n$이거나 $\mathbb{S}^n$이고 $x \in E$라 하자. $H_n(E, E - \{x\}; R)$의 원소 $\tau_x$를 다음과 같이 정하고, $E$를 밝힐 때는 $\tau^E_x$로 쓴다.
- $E = \mathbb{R}^n$이면, $y$를 $x + y$로 보내는 쌍의 사상 $(\mathbb{B}^n, \mathbb{S}^{n-1}) \to (\mathbb{R}^n, \mathbb{R}^n - \{x\})$에 의한 $\omega_n$의 상이다.
- $E = \mathbb{S}^n$이면, $H_n(\mathbb{S}^n; R) \to H_n(\mathbb{S}^n, \mathbb{S}^n - \{x\}; R)$에 의한 $\zeta_n$의 상이다.

**공과 뚜껑.** $E = \mathbb{R}^n$에서는 열린 공 $B(c, r)$($r > 0$)를, $E = \mathbb{S}^n$에서는 $c \in \mathbb{S}^n$이고 $-1 < s < 1$인 $\{x \in \mathbb{S}^n : \langle x, c \rangle > s\}$를 이 항목에서 $c$를 중심으로 하는 $E$의 **둥근 열린집합**이라 한다. $\lVert x - c \rVert^2 = 2 - 2\langle x, c \rangle$이므로 뒤의 것은 반지름이 $\sqrt{2 - 2s}$인 $\mathbb{S}^n$의 열린 공이고, 어느 쪽에서든 $c$의 모든 열린 근방은 $c$를 중심으로 하는 둥근 열린집합을 품는다.

다음이 성립한다. 준동형은 모두 포함함수나 적힌 함수가 유도하는 것이다.

1. (근방만 본다) $X$가 [[hausdorff-space|하우스도르프 공간]]이고 $U$가 $x$를 품는 $X$의 열린집합이면 모든 $p$에서
   $$
   \begin{aligned}
   &H_p(U, U - \{x\}; R) \\
   &\to H_p(X, X - \{x\}; R)
   \end{aligned}
   $$
   는 동형사상이다. 따라서 $Y$도 하우스도르프 공간이고 $V \subseteq Y$가 열린집합이며 $h : U \to V$가 위상동형사상이면 $H_p(X, X - \{x\}; R) \cong H_p(Y, Y - \{h(x)\}; R)$이다.
2. (유클리드 공간과 구면) $E$가 $\mathbb{R}^n$이거나 $\mathbb{S}^n$이고 $U \subseteq E$가 열린집합이며 $x \in U$이면, $H_p(U, U - \{x\}; R)$는 $p = n$일 때 $R$와 동형이고 $p \ne n$이면 영가군이다. $r$을 $r\tau_x$로 보내는 함수 $R \to H_n(E, E - \{x\}; R)$는 동형사상이고, $\tilde{H}_p(\mathbb{S}^n; R) \to H_p(\mathbb{S}^n, \mathbb{S}^n - \{x\}; R)$는 모든 $p$에서 동형사상이다.
3. (둥근 열린집합 위에서 한꺼번에) $N$이 $E$의 둥근 열린집합이면 $H_n(E, E - N; R)$의 원소 $\tau_N$으로서, 모든 $x \in N$에서 $H_n(E, E - N; R) \to H_n(E, E - \{x\}; R)$가 $\tau_N$을 $\tau_x$로 보내는 것이 정확히 하나 있다. 이 준동형은 모든 $x \in N$에서 동형사상이고, $p \ne n$이면 $H_p(E, E - N; R)$는 영가군이다.
4. (차원의 불변성) $m \ge 1$이고 $U \subseteq \mathbb{R}^m$과 $V \subseteq \mathbb{R}^n$이 공집합이 아닌 열린집합이며 $U$와 $V$가 [[homeomorphism|위상동형]]이면 $m = n$이다.
5. (경계점) $P = \{y \in \mathbb{R}^n : y_n \ge 0\}$이고 $x \in P$, $x_n = 0$이면 모든 $p$에서 $H_p(P, P - \{x\}; R)$는 영가군이다. 따라서 $x$를 품는 $P$의 열린집합에서 $\mathbb{R}^n$의 열린집합으로 가는 위상동형사상은 없다.
:::

:::english
Let $R$ be a commutative ring with identity, $p$ an integer and $n \ge 1$ an integer.

**Local homology.** For a topological space $X$ and $x \in X$, the module $H_p(X, X - \{x\}; R)$ is called the **$p$-th local homology module** of $X$ at $x$.

**Standard local generators.** Let $E$ be $\mathbb{R}^n$ or $\mathbb{S}^n$ and $x \in E$. Define $\tau_x \in H_n(E, E - \{x\}; R)$, written $\tau^E_x$ when $E$ has to be specified, as follows.
- If $E = \mathbb{R}^n$, it is the image of $\omega_n$ under the map of pairs $(\mathbb{B}^n, \mathbb{S}^{n-1}) \to (\mathbb{R}^n, \mathbb{R}^n - \{x\})$ sending $y$ to $x + y$.
- If $E = \mathbb{S}^n$, it is the image of $\zeta_n$ under $H_n(\mathbb{S}^n; R) \to H_n(\mathbb{S}^n, \mathbb{S}^n - \{x\}; R)$.

**Balls and caps.** In this article the **round open sets** of $E$ with centre $c$ are the open balls $B(c, r)$, $r > 0$, if $E = \mathbb{R}^n$, and the sets $\{x \in \mathbb{S}^n : \langle x, c \rangle > s\}$ with $c \in \mathbb{S}^n$, $-1 < s < 1$, if $E = \mathbb{S}^n$. Since $\lVert x - c \rVert^2 = 2 - 2\langle x, c \rangle$, the latter is the open ball of $\mathbb{S}^n$ of radius $\sqrt{2 - 2s}$; in both cases every open neighbourhood of $c$ contains a round open set with centre $c$.

The following hold; all homomorphisms are induced by inclusions or by the maps indicated.

1. (Only a neighbourhood matters) If $X$ is a Hausdorff space and $U$ is an open set of $X$ containing $x$, then $H_p(U, U - \{x\}; R) \to H_p(X, X - \{x\}; R)$ is an isomorphism for all $p$. Hence, if $Y$ is also Hausdorff, $V \subseteq Y$ is open and $h : U \to V$ is a homeomorphism, then $H_p(X, X - \{x\}; R) \cong H_p(Y, Y - \{h(x)\}; R)$.
2. (Euclidean spaces and spheres) If $E$ is $\mathbb{R}^n$ or $\mathbb{S}^n$, $U \subseteq E$ is open and $x \in U$, then $H_p(U, U - \{x\}; R)$ is isomorphic to $R$ for $p = n$ and zero for $p \ne n$. The map $R \to H_n(E, E - \{x\}; R)$ sending $r$ to $r\tau_x$ is an isomorphism, and $\tilde{H}_p(\mathbb{S}^n; R) \to H_p(\mathbb{S}^n, \mathbb{S}^n - \{x\}; R)$ is an isomorphism for all $p$.
3. (All at once over a round open set) If $N$ is a round open set of $E$, there is exactly one element $\tau_N \in H_n(E, E - N; R)$ such that for every $x \in N$ the map $H_n(E, E - N; R) \to H_n(E, E - \{x\}; R)$ sends $\tau_N$ to $\tau_x$. This map is an isomorphism for every $x \in N$, and $H_p(E, E - N; R)$ is zero for $p \ne n$.
4. (Invariance of dimension) Let $m \ge 1$, and let $U \subseteq \mathbb{R}^m$ and $V \subseteq \mathbb{R}^n$ be nonempty open sets. If $U$ and $V$ are homeomorphic, then $m = n$.
5. (Boundary points) Let $P = \{y \in \mathbb{R}^n : y_n \ge 0\}$ and $x \in P$ with $x_n = 0$. Then $H_p(P, P - \{x\}; R)$ is zero for all $p$. Hence there is no homeomorphism from an open set of $P$ containing $x$ to an open set of $\mathbb{R}^n$.
:::

## 직관

공간 전체의 호몰로지는 멀리 있는 구멍까지 셉니다. 한 점 $x$ 둘레만 보려면 $x$를 지나지 않는 사슬을 모두 지우면 됩니다. $X - \{x\}$의 사슬을 $0$으로 친 것이 국소 호몰로지이고, 절제 정리에 의해 $x$의 아무 열린 근방에서 구해도 같습니다.

$n$차원 공간의 점 둘레에는 작은 공이 있고, 그 공이 $n$차의 상대 순환입니다. 그 둘레 $\mathbb{S}^{n-1}$은 $x$를 지나지 않으므로 지워집니다. 그래서 차원 $n$이 호몰로지의 차수로 드러납니다. 이 차수는 위상동형으로 바뀌지 않으므로 차원도 바뀌지 않습니다.

앞 강의의 [[spheres-of-different-dimension|차원이 다른 구면과 유클리드 공간]]은 두 유클리드 공간 전체가 위상동형이 아니라는 것을 보였습니다. 여기서는 열린집합 하나가 위상동형이기만 해도 차원이 같다는 것을 얻습니다.

(3)은 다음에 쓸 준비입니다. 점마다 생성원을 하나씩 정하면 점을 옮길 때 부호가 갑자기 바뀌지 않는지 확인해야 합니다. 둥근 열린집합 위에는 모든 점의 생성원을 한꺼번에 주는 원소가 있으므로 그런 일이 없습니다.

## 증명

:::idea
(1)은 절제 정리의 (4)이다. (3)은 공의 중심과 반지름을 바꾸는 호모토피가 점 $x$를 지나지 않는다는 것과, 뚜껑의 여집합이 한 점으로 줄어든다는 것을 쓴다.
:::

:::hint
$x$가 $B(c, r)$의 점이면 $c + ry$와 $x + y$를 잇는 선분은 $\lVert y \rVert = 1$일 때 $x$를 지나지 않습니다. 선분 위의 점과 $x$의 거리를 아래로부터 재 보십시오.
:::

:::hint
(5)에서 $x$를 뺀 반공간은 $x + e_n$에 대하여 별 모양입니다.
:::

:::proof
계수 $R$를 적지 않는다.

**(1).** 하우스도르프 공간에서 한 점 집합은 닫혀 있으므로 [[excision-theorem|절제 정리]]의 (4)를 $K = \{x\}$, $W = U$로 쓴다. $h$가 위상동형사상이면 쌍 $(U, U - \{x\})$와 $(V, V - \{h(x)\})$ 사이의 동형을 주므로 상대 특이 호몰로지의 (3)의 (i)과 앞의 것을 두 번 쓴다.

**(3), $E = \mathbb{R}^n$일 때.** $c \in \mathbb{R}^n$, $r > 0$에 대하여 $e_{c,r}(y) = c + ry$인 함수를 $e_{c,r} : \mathbb{B}^n \to \mathbb{R}^n$으로 쓰고 $N = B(c, r)$라 하자. $e_{c,r}$은 쌍의 사상 $(\mathbb{B}^n, \mathbb{S}^{n-1}) \to (\mathbb{R}^n, \mathbb{R}^n - N)$이다.

*$e_{c,r}$은 동형사상 $H_p(\mathbb{B}^n, \mathbb{S}^{n-1}) \to H_p(\mathbb{R}^n, \mathbb{R}^n - N)$을 유도한다.* $y$를 $c + ry$로 보내는 $\mathbb{R}^n$의 위상동형사상으로 옮기면 $c = 0$, $r = 1$인 경우이다. $Q = \{y \in \mathbb{R}^n : \lVert y \rVert \ge 1\}$이면 $(y, t)$를 $(1 - t)y + t\lVert y \rVert^{-1}y$로 보내는 함수는 $Q$에서 $\mathbb{S}^{n-1}$로의 변형 수축이다. 이 점은 $y$의 양수배이고 그 노름 $(1 - t)\lVert y \rVert + t$는 $1$ 이상이다. 그러므로 $\mathbb{S}^{n-1} \to Q$는 모든 $H_q$의 동형사상을 유도한다([[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (3)의 (ii)). $\mathbb{B}^n$과 $\mathbb{R}^n$은 공집합이 아닌 볼록집합이므로([[realization-of-a-simplex-is-contractible|볼록집합과 단체의 실현은 축약가능하다]]의 (1)과 (2)) 둘 다 원점으로 변형 수축되고 $\mathbb{B}^n \to \mathbb{R}^n$도 모든 $H_q$의 동형사상을 유도한다. 상대 특이 호몰로지의 (3)의 (iv)를 쓴다.

*점으로 제한하기.* $x \in N$이라 하자. $y \in \mathbb{B}^n$, $t \in [0, 1]$에서
$$
\begin{aligned}
F(y, t) &= (1 - t)(c + ry) + t(x + y)
\end{aligned}
$$
로 두면 $F(y, t) - x = (1 - t)(c - x) + ((1 - t)r + t)y$이다. $\lVert y \rVert = 1$이면 그 노름은
$$
(1 - t)\bigl(r - \lVert c - x \rVert\bigr) + t
$$
이상이고, $\lVert c - x \rVert < r$이므로 이것은 양수이다. 그러므로 $F$는 $(\mathbb{B}^n, \mathbb{S}^{n-1})$에서 $(\mathbb{R}^n, \mathbb{R}^n - \{x\})$로 가는 쌍의 호모토피이고, 상대 특이 호몰로지의 (3)의 (iii)에 의해 $(\mathbb{R}^n, \mathbb{R}^n - \{x\})$로 가는 사상으로서 $e_{c,r}$과 $e_{x,1}$은 같은 준동형을 유도한다. 정의에 의해 $(e_{x,1})_*\omega_n = \tau_x$이므로 $\tau_N = (e_{c,r})_*\omega_n \in H_n(\mathbb{R}^n, \mathbb{R}^n - N)$은 모든 $x \in N$에서 $\tau_x$로 간다.

$(\mathbb{B}^n, \mathbb{S}^{n-1}) \to (\mathbb{R}^n, \mathbb{R}^n - \{0\})$의 포함함수는 공과 구면의 특이 호몰로지의 (3)에 의해 동형사상을 유도하고, $x$만큼 옮기는 위상동형사상을 합성하면 $(e_{x,1})_* : H_p(\mathbb{B}^n, \mathbb{S}^{n-1}) \to H_p(\mathbb{R}^n, \mathbb{R}^n - \{x\})$도 동형사상이다. 이것은 동형사상 $(e_{c,r})_*$와 $H_p(\mathbb{R}^n, \mathbb{R}^n - N) \to H_p(\mathbb{R}^n, \mathbb{R}^n - \{x\})$의 합성이므로 뒤의 것도 동형사상이다. $p \ne n$이면 $H_p(\mathbb{B}^n, \mathbb{S}^{n-1})$이 영가군이다. 동형사상이므로 $\tau_N$은 점 하나에서의 조건으로 이미 하나뿐이다($N \ne \emptyset$이다).

**(3), $E = \mathbb{S}^n$일 때.** $N = \{x \in \mathbb{S}^n : \langle x, c \rangle > s\}$, $Q = \mathbb{S}^n - N$이라 하자. $-c \in Q$이고 $c \notin Q$이다. $z \in Q$, $t \in [0, 1]$에서
$$
G(z, t) = \rho\bigl((1 - t)z - tc\bigr)
$$
로 둔다. [[sphere-is-simply-connected|구면의 단일연결]]의 (2)에 의해 이것은 $\mathbb{S}^n - \{c\}$에서 $\{-c\}$로의 변형 수축을 $Q$로 제한한 것이므로, $G(z, t) \in Q$만 보이면 $Q$는 $-c$로 변형 수축된다. $u = \langle z, c \rangle \le s$라 하고 $z = uc + w$, $\langle w, c \rangle = 0$으로 쓰면
$$
\begin{aligned}
&(1 - t)z - tc \\
&= \bigl((1 - t)u - t\bigr)c + (1 - t)w
\end{aligned}
$$
이다. $(1 - t)w = 0$이면 $G(z, t)$는 $c$나 $-c$인데 $G(z, t) \ne c$이므로 $-c \in Q$이다. $(1 - t)w \ne 0$이면 $k = \lVert (1 - t)w \rVert > 0$이라 하자. $a$를 $a(a^2 + k^2)^{-1/2}$으로 보내는 함수는 $\mathbb{R}$에서 증가하고 $(1 - t)u - t \le (1 - t)u$이므로
$$
\begin{aligned}
\langle G(z, t), c \rangle &\le \frac{(1 - t)u}{\sqrt{(1 - t)^2u^2 + k^2}} \\
&= \frac{u}{\lVert z \rVert} = u \le s
\end{aligned}
$$
이다. 곧 $G(z, t) \in Q$이다.

그러므로 $\tilde{H}_q(Q)$는 모두 영가군이고, 상대 특이 호몰로지의 (5)의 (i)에 의해 $\tilde{H}_p(\mathbb{S}^n) \to H_p(\mathbb{S}^n, Q)$는 모든 $p$에서 동형사상이다. 같은 까닭으로, 곧 $\mathbb{S}^n - \{x\}$가 $-x$로 변형 수축되므로, $\tilde{H}_p(\mathbb{S}^n) \to H_p(\mathbb{S}^n, \mathbb{S}^n - \{x\})$도 모든 $x \in \mathbb{S}^n$과 모든 $p$에서 동형사상이다. 뒤의 것은 앞의 것과 $H_p(\mathbb{S}^n, Q) \to H_p(\mathbb{S}^n, \mathbb{S}^n - \{x\})$($x \in N$)의 합성이므로 이 준동형도 동형사상이다. $\tau_N$을 $\zeta_n$의 상으로 두면 모든 $x \in N$에서 $\tau_x$로 가고, 동형사상이므로 하나뿐이다. $p \ne n$이면 $\tilde{H}_p(\mathbb{S}^n)$이 영가군이다.

**(2).** $E = \mathbb{R}^n$이면 위에서 $(e_{x,1})_*$가 동형사상이고 사상도와 특이 호몰로지의 (3)에 의해 $\omega_n$이 생성원이다. $E = \mathbb{S}^n$이면 바로 위의 동형과 같은 항목의 (1)이다. $p \ne n$이면 어느 쪽도 영가군이다. $U$에 대해서는 (1)을 쓴다($\mathbb{R}^n$과 $\mathbb{S}^n$은 [[metric-space-is-hausdorff|거리공간이므로 하우스도르프 공간]]이다).

**(4).** $h : U \to V$가 위상동형사상이고 $x \in U$라 하자. 계수를 $\mathbb{Z}$로 하면 (1)에 의해 $H_m(\mathbb{R}^m, \mathbb{R}^m - \{x\}) \cong H_m(\mathbb{R}^n, \mathbb{R}^n - \{h(x)\})$이다. (2)에 의해 왼쪽은 $\mathbb{Z}$와 동형이므로 오른쪽은 영가군이 아니고, 다시 (2)에 의해 $m = n$이다.

**(5).** $b = x + e_n \in P$라 하자. $P$는 볼록이다. $y \in P - \{x\}$이고 $t \in [0, 1]$이면 $(1 - t)y + tb \in P$이고, $t > 0$이면 그 마지막 좌표는 $(1 - t)y_n + t > 0$이므로 $x$가 아니며, $t = 0$이면 $y \ne x$이다. 곧 $P$와 $P - \{x\}$는 $b$에 대하여 별 모양이고 [[cone-operator-on-convex-sets|볼록집합의 뿔 작용소]]의 (3)에 의해 축약 호몰로지가 모두 영가군이다. 상대 특이 호몰로지의 (5)의 (i)에 의해 $H_p(P, P - \{x\})$는 영가군이다. $x$를 품는 $P$의 열린집합에서 $\mathbb{R}^n$의 열린집합으로 가는 위상동형사상이 있다면 (1)과 (2)에 의해 $H_n(P, P - \{x\}; \mathbb{Z}) \cong \mathbb{Z}$가 되어 모순이다.
:::

## 예시와 반례

:::example[세 선분이 만나는 점]
$T = \{(t, 0) : -1 \le t \le 1\} \cup \{(0, t) : 0 \le t \le 1\} \subseteq \mathbb{R}^2$이고 $x = (0, 0)$이라 합시다. $T$는 $x$에 대하여 별 모양이므로 $T$의 축약 호몰로지는 모두 영가군이고, $T - \{x\}$는 서로소인 세 반열린구간으로 나뉩니다. 따라서 $H_1(T, T - \{x\}; R) \cong \tilde{H}_0(T - \{x\}; R) \cong R^2$입니다. $\mathbb{R}^1$의 점에서는 이 가군이 $R$이므로 $x$의 어떤 열린 근방도 $\mathbb{R}$의 열린집합과 위상동형이 아닙니다.
:::

:::example[공의 안쪽 점과 경계점]
닫힌 반공간 $P$에서 $x_n > 0$인 점은 $\mathbb{R}^n$에서도 열린 근방을 가지므로 $H_n(P, P - \{x\}; R) \cong R$이고, $x_n = 0$인 점에서는 (5)에 의해 영가군입니다. 국소 호몰로지는 안쪽 점과 경계점을 구별합니다.
:::

:::counterexample[한쪽 방향의 연속함수만으로는 부족하다]
(4)에서 위상동형을 연속인 전사나 연속인 단사로 바꾸면 거짓입니다. $(x_1, x_2)$를 $x_1$로 보내는 함수는 $\mathbb{R}^2$에서 $\mathbb{R}^1$로 가는 연속인 전사이고, $x_1$을 $(x_1, 0)$으로 보내는 함수는 $\mathbb{R}^1$에서 $\mathbb{R}^2$로 가는 연속인 단사입니다. 둘 다 상대 호몰로지의 동형을 주지 않습니다. 앞의 함수는 $\mathbb{R}^2 - \{0\}$을 $\mathbb{R}^1 - \{0\}$으로 보내지 않고, 뒤의 함수는 쌍의 사상이지만 상이 $(x_1, 0)$의 꼴인 점들뿐이라 열린집합이 아닙니다.
:::

## 확인 질문

:::check[한 점 공간]
$X = \{x\}$가 한 점 공간일 때 $H_p(X, X - \{x\}; R)$를 구하고, 이것이 (2)의 식에서 $n = 0$으로 둔 것과 맞는지 말해 보십시오.

---

$X - \{x\} = \emptyset$이므로 $H_p(X; R)$와 같고, $p = 0$에서 $R$, 다른 차수에서 영가군입니다. $n = 0$으로 둔 식과 맞습니다. 그래서 $\mathbb{R}^n$($n \ge 1$)의 공집합이 아닌 열린집합은 이산공간과도 위상동형이 아닙니다.
:::

:::check[하우스도르프라는 가정]
(1)에서 $X$가 하우스도르프라는 것을 어디에 씁니까? 더 약한 가정으로 바꿀 수 있습니까?

---

$\{x\}$가 닫힌집합이라는 것에만 씁니다. 그래서 $X$의 한 점 집합이 모두 닫혀 있다는 가정이면 충분합니다.
:::
