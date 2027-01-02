---
title: 부분다양체와 잠긴 부분다양체
title_en: "Submanifolds and Immersed Submanifolds"
aliases: ["추상 다양체의 부분다양체", "매장된 부분다양체", "조각 차트", "초기 성질", "embedded submanifold", "immersed submanifold", "slice chart", "initial property", "weakly embedded submanifold"]
kind: theorem
field: differential-geometry
msc: ["58A05", "57R40"]
level: grad
summary: "좌표 몇 개를 0 으로 둔 꼴로 펴지는 부분집합을 부분다양체로 정의하고, 포함사상을 매장으로 만드는 구조가 하나뿐임을 증명한다. 매끄러운 함수의 확장, 계수가 일정한 사상의 역상을 얻고, 자기 위상을 따로 갖는 잠긴 부분다양체를 그와 견준다."
requires: [constant-rank-theorem, differential-and-curves, tangent-space-as-derivations, manifold-from-charts, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, smooth-partition-of-unity-on-a-manifold, quotient-by-a-free-action, immersions-and-embeddings, smooth-bump-functions, row-rank-equals-column-rank, subspace-topology, rank-nullity-theorem, connected-space, rational-and-irrational-numbers, rationals-are-countable, operations-on-countable-sets]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Embeddings, submersions and immersions, 3-submanifolds.tex:266–526"
    checked: original
    note: "출처는 부분다양체를 포함사상이 매장인 다양체로 정의하고(266–269행) 조각 차트를 그 성질로 증명한다(321–345행). 이 항목은 조각 차트를 정의로 삼고 (1)과 (3)으로 두 정의가 같음을 보인다. 그 거꾸로는 347행의 연습문제이다. 정칙값의 역상은 376–393행, 그 접공간은 463–479행이다. 예시 '구면과 직교군'은 438–441행과 481–498행의 구면, 509–526행의 O(n)에 있다."
  - ref: chua-differential-geometry
    loc: "Submanifolds, dg.tex:688–834"
    checked: original
    note: "조각 차트를 정의로 삼는 것이 같고(691–698행), 부분다양체의 구조와 포함사상은 700–729행이다. 잠긴 부분다양체 731–733행, 8자 곡선 735행부터, 원환면의 무리수 기울기 직선 746행부터, 정칙값의 역상 757–793행이다. 예시 '구면과 직교군'은 795–834행의 두 예와 같은 대상이고 같은 사상을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
잠김, 매장, 계수는 [[constant-rank-theorem|계수 정리]]의 것이고, $M$, $N$은 차원이 $m$, $n$인 다양체이다.

**부분다양체.** $S \subseteq M$이고 $0 \le k \le m$이라 하자. $M$의 차트 $(U, x)$가
$$
\begin{aligned}
&x(U \cap S) \\
&\quad = \{u \in x(U) : \\
&\qquad u_{k+1} = \dots = u_m = 0\}
\end{aligned}
$$
을 만족할 때 $(U, x)$를 $S$의 **조각 차트**(slice chart)라 한다. 모든 $p \in S$에 대하여 $p$를 품는 조각 차트가 있을 때 $S$를 $M$의 $k$차원 **부분다양체**(submanifold)라 한다. 조각 차트에서 $p \in U \cap S$를 $(x_1(p), \dots, x_k(p))$로 보내는 사상을 $x^S$로 쓴다.

**잠긴 부분다양체.** $L \subseteq M$에 위상과 매끄러운 구조가 주어져 $L$이 다양체이고 포함사상 $L \to M$이 잠김일 때 $L$을 $M$의 **잠긴 부분다양체**(immersed submanifold)라 한다. $L$의 위상은 부분공간위상이 아닐 수 있다. 여기에 더해 다음이 성립하면 $L$이 **초기 성질**을 갖는다고 한다. 모든 다양체 $N$과 $F(N) \subseteq L$인 매끄러운 $F : N \to M$에 대하여, $F$는 $N$에서 다양체 $L$로 가는 사상으로도 매끄럽다.

다음이 성립한다.

1. (구조) $S$가 $M$의 $k$차원 부분다양체라 하자. 부분공간위상을 준 $S$에는 포함사상 $\iota : S \to M$이 매장인 매끄러운 구조가 꼭 하나 있다. 그 구조에서 $S$는 $k$차원이고 모든 $x^S$는 차트이다. 이후 부분다양체에는 늘 이 구조를 주고, $d_p\iota$로 $T_pS$를 $T_pM$의 부분공간으로 본다. $m$차원 부분다양체는 정확히 열린 부분집합이다.
2. (사상과 확장) $S$가 $M$의 부분다양체라 하자.
   - (i) $M$에서 나가는 매끄러운 사상을 $S$로 제한한 것은 매끄럽고, $S$는 초기 성질을 갖는다.
   - (ii) $f : S \to \mathbb{R}^P$가 매끄러우면 $S \subseteq O$인 열린집합 $O \subseteq M$과 $\tilde f|_S = f$인 매끄러운 $\tilde f : O \to \mathbb{R}^P$가 있다. $S$가 $M$에서 닫혀 있으면 $O = M$으로 잡을 수 있다.
3. (매장의 상) $F : N \to M$이 매장이면 $F(N)$은 $M$의 $n$차원 부분다양체이고 $F : N \to F(N)$은 미분동형이다. 따라서 $M$의 부분다양체의 부분다양체는 $M$의 부분다양체이다.
4. (역상) $F : M \to N$이 매끄럽고 $c \in N$, $S = F^{-1}(\{c\})$라 하자. $S$를 포함하는 어떤 열린집합에서 $F$의 계수가 $r$로 일정하면, $S$는 $M$에서 닫힌 $m - r$차원 부분다양체이고 모든 $p \in S$에서 $T_pS = \ker d_pF$이다. 특히 모든 $p \in S$에서 $d_pF$가 전사일 때 $c$를 $F$의 **정칙값**(regular value)이라 하며, 이때 $r = n$으로 그러하다.
5. (초기 성질과 유일성) 부분집합 $L \subseteq M$에 초기 성질을 갖는 잠긴 부분다양체의 위상과 매끄러운 구조를 주는 방법은 많아야 하나이다. $S$가 부분다양체이면 (1)의 것이 그 하나이다.
:::

:::english
A chart $(U, x)$ of $M$ is a **slice chart** for $S \subseteq M$ if $x(U \cap S) = \{u \in x(U) : u_{k+1} = \dots = u_m = 0\}$. If such charts exist around every point of $S$, then $S$ is a $k$-dimensional **submanifold**. An **immersed submanifold** is a subset $L$ with its own topology and smooth structure such that the inclusion is an immersion. It has the **initial property** if every smooth $F : N \to M$ with $F(N) \subseteq L$ is smooth as a map into $L$.

1. (Structure) A submanifold $S$ with the subspace topology has exactly one smooth structure for which the inclusion is an embedding; it is $k$-dimensional. We regard $T_pS$ as a subspace of $T_pM$. The $m$-dimensional submanifolds are the open subsets.
2. (Maps and extension) Restrictions of smooth maps to $S$ are smooth, and $S$ has the initial property. A smooth $f : S \to \mathbb{R}^P$ extends smoothly to an open set containing $S$, and to all of $M$ if $S$ is closed.
3. (Images of embeddings) The image of an embedding is a submanifold, diffeomorphic to the domain.
4. (Level sets) If $F$ has constant rank $r$ on an open set containing $S = F^{-1}(\{c\})$, then $S$ is a closed submanifold of dimension $m - r$ and $T_pS = \ker d_pF$. This applies with $r = n$ if $c$ is a **regular value**.
5. (Uniqueness) A subset of $M$ carries at most one structure of an immersed submanifold with the initial property.
:::

## 직관

$\mathbb{R}^N$ 안의 다양체는 둘레의 공간을 펴면 좌표 몇 개가 $0$인 평면이 되는 집합이었습니다. 부분다양체의 정의는 $\mathbb{R}^N$을 임의의 다양체로 바꾼 것입니다. 조각 차트는 $S$만 펴는 것이 아니라 $S$를 둘러싼 $M$의 조각까지 함께 폅니다. 그래서 $S$가 제 몸 가까이로 몇 번이고 되돌아오는 일이 막힙니다.

되돌아오는 것을 허락한 것이 잠긴 부분다양체입니다. 원환면 위에서 기울기가 무리수인 직선은 제 몸에 끝없이 가까이 되돌아옵니다. $\mathbb{R}$를 감아 넣은 것이므로 $\mathbb{R}$의 위상을 주면 훌륭한 다양체이지만, 원환면에서 물려받은 위상은 그것이 아닙니다. 이런 집합도 쓸모가 있으려면 그 위로 가는 사상을 다룰 수 있어야 하고, 초기 성질이 그것을 말합니다. 무리수 직선은 초기 성질을 갖고, 8자 곡선은 갖지 않습니다.

## 증명

:::idea
좌표 바꾸기를 평면 $u_{k+1} = \dots = u_m = 0$으로 제한하면 $S$의 좌표 바꾸기가 된다. 가산 아틀라스는 $M$의 차트에서 좌표 $k$개를 고른 것들 가운데 $S$의 차트가 되는 것을 모은 것이다.
:::

:::hint
$\iota$가 $p$에서 잠김이면 $M$의 아무 차트의 좌표 $m$개 가운데 알맞은 $k$개가 $p$ 둘레에서 $S$의 좌표가 된다.
:::

:::proof
**(1).** 조각 차트 $(U, x)$에서 $x^S$는 부분공간 $U \cap S$에서 $\mathbb{R}^k$의 열린집합 $\{u' : (u', 0) \in x(U)\}$ 위로 가는 위상동형사상이고 역은 $u' \to x^{-1}(u', 0)$이다. 조각 차트 둘의 좌표 바꾸기는 $u'$을 $(y \circ x^{-1})(u', 0)$의 앞쪽 성분 $k$개로 보내므로 매끄럽다.

*가산 아틀라스.* $(x_n)_{n}$을 $M$의 번호 붙은 가산 아틀라스라 하고, 자연수 $n$, 유리수 좌표의 점 $c \in \mathbb{R}^m$, 유리수 $r > 0$, 원소가 $k$개인 $I \subseteq \{1, \dots, m\}$의 네 짝 $(n, c, r, I)$를 생각한다. $W = x_n^{-1}(B(c, r))$라 하고, $q$를 $x_n(q)$의 $I$번째 성분 $k$개로 보내는 사상을 $h : W \cap S \to \mathbb{R}^k$라 하자. $h$가 열린집합 위로 가는 위상동형사상이고 모든 조각 차트의 $x^S$와의 좌표 바꾸기가 양쪽으로 매끄러운 네 짝을 좋은 네 짝이라 하자. 네 짝 전체는 [[operations-on-countable-sets|가산집합]]이므로 좋은 네 짝도 그렇다. 좋은 네 짝의 정의역이 $S$를 덮음을 보이자. $p \in S$이고 $(U, y)$가 $p$를 품는 조각 차트, $x_n$이 $p$를 품는 차트라 하자. $g(u') = x_n(y^{-1}(u', 0))$은 $y^S(p)$의 근방에서 매끄럽고 미분이 단사이므로 $y^S(p)$에서 일차독립인 행 $k$개가 있다. 그 행의 번호를 $I$라 하자. 사상의 미분과 곡선의 속도의 (4)에 의해 $g$의 $I$번째 성분들은 $y^S(p)$의 어떤 열린 근방 $Z$에서 열린집합 위로 가는 미분동형이다. $(y^S)^{-1}(Z)$는 $S$에서 열려 있으므로 $x_n(p) \in B(c, r)$이고 $W \cap S \subseteq (y^S)^{-1}(Z)$인 $(c, r)$이 있다. 그러면 $h$는 $y^S$와 그 미분동형의 합성이므로 $(n, c, r, I)$는 좋은 네 짝이다.

조각 차트와 좋은 네 짝의 $h$를 모두 모으면, $h$ 둘 사이의 좌표 바꾸기는 각 점의 둘레에서 조각 차트를 거쳐 가는 합성이므로 매끄럽고, 가산 개의 $h$가 $S$를 덮는다. $S$는 하우스도르프이므로 이것이 매끄러운 구조를 정한다([[abstract-smooth-manifold|매끄러운 다양체]]의 (1)). 조각 차트로 읽은 $\iota$는 $u' \to (u', 0)$이므로 잠김이고, 위상이 부분공간위상이므로 매장이다.

*유일성.* 포함사상이 매장인 두 구조를 준 다양체를 $S_1$, $S_2$라 하자. $p \in S$이면 계수 정리의 (3)에 의해 $p$의 둘레에서 $\rho \circ \iota$가 항등사상인 매끄러운 $\rho : V \to S_2$가 있다. 두 위상이 같으므로 항등사상 $S_1 \to S_2$는 $p$의 둘레에서 $\rho \circ \iota$와 같고 매끄럽다. 바꾸어 써도 같으므로 두 구조는 같다. $k = m$이면 조각 차트는 $U \subseteq S$라는 뜻이므로 마지막 문장이 나온다.

**(2).** (i) 제한은 $\iota$와의 합성이다. $F : N \to M$이 매끄럽고 $F(N) \subseteq S$이면 부분공간위상이므로 $F : N \to S$는 연속이고, 조각 차트에서 $x^S \circ F$는 $x \circ F$의 앞쪽 성분이므로 매끄럽다. (ii) 좋은 네 짝 $J = (n, c, r, I)$마다 $W_J' = \{q \in W : x_n(q)\text{의 } I\text{번째 성분들이 } h(W \cap S)\text{에 든다}\}$로 두면 $W_J'$는 $W \cap S$를 포함하는 $M$의 열린집합이다. $q \in W_J'$에서 $x_n(q)$의 $I$번째 성분들의 $h^{-1}$에 의한 상에서의 $f$의 값을 $f_J(q)$라 하면, $f_J$는 매끄럽고 $W \cap S$에서 $f$와 같다. $O = \bigcup_J W_J'$라 하고 $(\lambda_J)$를 $O$의 번호 붙은 열린 덮개 $(W_J')$에 대한, 번호가 같은 [[smooth-partition-of-unity-on-a-manifold|단위분할]]이라 하자((2)의 (ii)). $\lambda_Jf_J$를 $0$으로 넓힌 것의 합 $\tilde f$는 매끄럽고, $q \in S$에서 $\tilde f(q) = \sum_J \lambda_J(q)f(q) = f(q)$이다. $S$가 닫혀 있으면 덮개에 $M - S$를 더하고 그 위의 함수는 $0$으로 잡는다. $S$의 점에서 더한 항은 $0$이다.

**(3).** $a \in N$이라 하고 계수 정리의 (1)의 차트를 $F$와 $a$에 대해 잡으면 $(y \circ F \circ x^{-1})(u) = (u, 0)$이다. $F$가 상으로 가는 위상동형사상이므로 $F(U) = F(N) \cap V_1$인 열린집합 $V_1 \subseteq M$이 있다. $V_2 = \{b \in V \cap V_1 : (y_1(b), \dots, y_n(b)) \in x(U)\}$는 $F(a)$를 품는 열린집합이다. $F(N) \cap V_2$의 점은 $F(U)$에 들므로 $y$의 뒤쪽 성분이 $0$이다. 거꾸로 $b \in V_2$의 뒤쪽 성분이 $0$이면 $y(b) = (u, 0)$, $u \in x(U)$이고 $b = F(x^{-1}(u))$이다. 곧 $(V_2, y|_{V_2})$는 조각 차트이다. $F$로 $N$의 구조를 $F(N)$에 옮기면 포함사상이 매장이므로, (1)의 유일성에 의해 그것이 $F(N)$의 구조이고 $F : N \to F(N)$은 미분동형이다. 마지막 문장은 두 포함사상의 합성이 매장이라는 데서 나온다.

**(4).** $S$는 닫힌집합의 역상이므로 닫혀 있다. $p \in S$이면 계수 정리의 (1)의 차트에서 $y(c) = 0$이고 $S \cap U = \{q \in U : x_1(q) = \dots = x_r(q) = 0\}$이다. 좌표의 순서를 바꾸면 $k = m - r$인 조각 차트이다. $F \circ \iota$는 상수이므로 $T_pS \subseteq \ker d_pF$이고, [[rank-nullity-theorem|차원 정리]]에 의해 두 공간의 차원이 $m - r$로 같다. 정칙값이면 계수 정리의 (2)에 의해 $S$의 점마다 계수가 $n$인 근방이 있고 그 합집합을 쓴다.

**(5).** 초기 성질을 갖는 두 구조를 준 다양체를 $L_1$, $L_2$라 하자. 포함사상 $L_1 \to M$은 매끄럽고 상이 $L$이므로 $L_2$의 초기 성질에 의해 항등사상 $L_1 \to L_2$는 매끄럽다. 바꾸어 써도 같으므로 항등사상은 미분동형이고 두 위상과 두 구조는 같다. 둘째 문장은 (2)의 (i)이다.
:::

## 예시와 반례

:::example[구면과 직교군]
$f(z) = \lVert z \rVert^2$의 미분 $d_zf(w) = 2\langle z, w \rangle$는 $z \ne 0$에서 전사이므로 $n \ge 0$일 때 $\mathbb{S}^n = f^{-1}(\{1\})$은 $\mathbb{R}^{n+1}$의 닫힌 $n$차원 부분다양체이고 $T_z\mathbb{S}^n$은 $z$에 수직인 벡터 전체입니다. $A$를 $A^TA$로 보내는 사상을 대칭행렬의 공간으로 가는 것으로 보면 $A^TA = I$인 점에서 미분 $H \to H^TA + A^TH$가 전사입니다. 대칭행렬 $C$에는 $H = \frac{1}{2}AC$를 쓰면 됩니다. 따라서 직교행렬 전체는 $n \times n$ 행렬의 공간에서 $n(n-1)/2$차원 부분다양체입니다.
:::

:::example[초기 성질을 갖지만 부분다양체가 아닌 무리수 직선]
$\alpha$를 [[rational-and-irrational-numbers|무리수]]라 하고 $q : \mathbb{R}^2 \to \mathbb{T} = \mathbb{Z}^2 \backslash \mathbb{R}^2$를 [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (5)의 몫사상이라 합시다. $g(t) = q(t, \alpha t)$는 잠김이고, $g(t) = g(s)$이면 $t - s$와 $\alpha(t - s)$가 정수이므로 $t = s$입니다. $L = g(\mathbb{R})$에 $g$로 $\mathbb{R}$의 구조를 옮기면 잠긴 부분다양체입니다.

*초기 성질.* $F : N \to \mathbb{T}$가 매끄럽고 $F(N) \subseteq L$이라 합시다. $q$가 국소 미분동형이므로 점마다 연결인 열린 근방 $O$와 $q \circ \tilde F = F|_O$인 매끄러운 $\tilde F : O \to \mathbb{R}^2$가 있습니다. $z \in O$에서 $F(z) = g(t)$이면 $\tilde F(z) = (t + a, \alpha t + b)$인 정수 $a$, $b$가 있으므로 $\tilde F_2 - \alpha\tilde F_1$은 가산집합 $\{b - \alpha a : a, b \in \mathbb{Z}\}$에서 값을 갖습니다. 연결인 $O$의 상은 구간이고 가산이므로 한 점입니다. $\alpha$가 무리수이므로 $a$, $b$는 $z$에 따르지 않고, $g^{-1}(F(z)) = \tilde F_1(z) - a$는 매끄럽습니다.

*부분다양체가 아니다.* $L$이 $k$차원 부분다양체라 합시다. (2)의 (i)에 의해 $g : \mathbb{R} \to L$은 매끄러운 전단사 잠김이므로 $k \ge 1$입니다. $q(0, s) \in L$인 것은 $s = b + \alpha a$인 정수 $a$, $b$가 있을 때뿐이므로 그런 $s$는 가산 개입니다. $L$이 열린집합이면 그런 $s$의 집합이 열린구간을 포함해야 하므로 $L$은 열린집합이 아니고, $k = 1$입니다. 그러면 역함수 정리에 의해 $g$는 $L$로 가는 미분동형입니다. 그런데 자연수 $j$마다 $\alpha, 2\alpha, \dots, (j+1)\alpha$의 소수 부분 가운데 둘의 차는 $1/j$보다 작으므로, $0 < |b_j + \alpha a_j| < 1/j$이고 $a_j \ne 0$인 정수가 있습니다. $g(a_j) = q(0, b_j + \alpha a_j)$는 $g(0)$으로 수렴하지만 $a_j$는 $0$으로 수렴하지 않으므로 어긋납니다.
:::

:::counterexample[초기 성질이 없는 8자 곡선]
[[immersions-and-embeddings|잠김과 매장]]의 (4)의 단사 잠김 $f(t) = (t^2 - 1, t^3 - t)$, $t > -1$의 상 $L$에 $(-1, \infty)$의 구조를 옮깁시다. $s > 0$이면 $\lambda(s) = e^{-1/s}$, $s \le 0$이면 $\lambda(s) = 0$인 $\lambda$는 [[smooth-bump-functions|매끄러운 범프 함수]]의 (1)에 의해 매끄럽습니다. $t = -1 + \lambda(s)$를 위의 다항식에 넣은 $F : \mathbb{R} \to \mathbb{R}^2$는 매끄럽고, $s \le 0$이면 값이 $(0, 0) = f(1)$이므로 $F(\mathbb{R}) \subseteq L$입니다. 그러나 $L$의 좌표 $t$로 읽으면 $s \le 0$에서 $1$이고 $s > 0$에서 $-1 + \lambda(s)$이므로 $0$에서 연속이 아닙니다.
:::

:::counterexample[닫혀 있지 않으면 확장할 수 없는 함수]
$(0, \infty)$는 $\mathbb{R}$의 부분다양체이고 $f(t) = 1/t$은 그 위에서 매끄럽지만, $0$의 둘레에서 유계가 아니므로 $\mathbb{R}$ 전체의 연속함수로 확장되지 않습니다.
:::

## 확인 질문

:::check[$M$의 $0$차원 부분다양체는 어떤 집합인가?]
점마다 그 점 말고는 $S$의 점이 없는 근방이 있는 부분집합, 곧 부분공간위상이 이산위상인 집합입니다. $k = 0$인 조각 차트에서는 $x(U \cap S) = \{u \in x(U) : u = 0\}$이 점 하나이거나 공집합이기 때문입니다.
:::

:::check[$F^{-1}(\{c\})$가 부분다양체이면 $c$는 정칙값인가?]
아닙니다. $F(t) = t^2$의 $0$의 역상은 점 하나이므로 $0$차원 부분다양체이지만 $d_0F = 0$입니다.
:::
