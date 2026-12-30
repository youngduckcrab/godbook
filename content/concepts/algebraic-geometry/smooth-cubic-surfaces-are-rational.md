---
title: 매끄러운 삼차곡면은 유리 다양체이다
title_en: Smooth Cubic Surfaces Are Rational
aliases: [삼차곡면의 유리매개화, 삼차곡면의 유리성, 만나지 않는 두 직선과 삼차곡면, rationality of smooth cubic surfaces, cubic surface birational to the plane]
kind: theorem
field: algebraic-geometry
msc: ["14E08", "14J26", "14M20"]
level: undergrad
summary: 매끄러운 삼차곡면에는 만나지 않는 두 직선이 있다. 두 직선에서 점을 하나씩 골라 이은 직선이 곡면과 만나는 셋째 점을 생각하면 두 사영직선의 곱과 곡면 사이의 쌍유리 사상을 얻는다. 그래서 매끄러운 삼차곡면은 사영평면과 쌍유리 동치이고, 매개화하는 식을 바로 적을 수 있다.
requires: [algebraically-closed-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, smooth-projective-hypersurface, projective-algebraic-set, projective-space-over-a-field, lines-meeting-a-line-on-a-cubic-surface, twenty-seven-lines, segre-embedding-and-products, regular-map, rational-maps-of-quasi-projective-varieties, polynomials-vanishing-everywhere-in-several-variables, subspace-sum-over-a-field, formal-partial-derivatives, irreducible-topological-space, dimension-of-a-variety, intersections-in-projective-space]
proof: full
sources:
  - ref: kollar-rational-and-nonrational-varieties
    loc: "1.3 끝의 문단 (p.4), 1.6 (p.5)"
    checked: original
    note: "출처는 짝수 차원의 매끄러운 삼차 초곡면이 만나지 않는 두 선형공간을 품으면 유리적임을, 두 점을 잇는 직선의 셋째 교점을 보내는 사상으로 보인다. 이 항목은 곡면의 경우에 그 사상과 역사상을 식으로 적고, 두 열린집합 사이의 동형사상임을 대입으로 확인한다. p.4 는 대수적으로 닫힌 체 위의 매끄러운 삼차곡면이 사영평면을 여섯 점에서 부풀린 것과 동형이므로 유리적이라고 다른 책을 인용해 적는다. (3)과 같은 결론이다."
  - ref: mckean-rational-lines-cubic-surfaces
    loc: "Lemma 2.8 의 증명 (p.8)"
    checked: original
    note: "출처도 같은 두 유리사상을 쓰고, 곡면 전체에서 정의되는 사상으로 늘려 두 사영직선의 곱의 다섯 점 부풀리기임을 말한다. 이 항목은 쌍유리 동치까지만 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $S = k[X, Y, Z, W]$가 부정원이 넷인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며, $F \in S$가 [[smooth-projective-hypersurface|매끄러운]] $3$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이라 하자. $X_F = \mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbb{P}^3(k)$로 쓴다. $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]], 직선은 [[projective-space-over-a-field|체 위의 사영공간]]의 것이고, $X_F$의 직선은 [[lines-meeting-a-line-on-a-cubic-surface|삼차곡면의 직선과 만나는 직선]]의 것이다. 곱 $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$는 [[segre-embedding-and-products|세그레 매장과 곱]], 동형사상은 [[regular-map|정칙사상]], 쌍유리 동치와 유리 다양체는 [[rational-maps-of-quasi-projective-varieties|준사영 다양체의 유리함수체와 유리사상]]의 것이다.

다음이 성립한다.

1. (만나지 않는 두 직선) 만나지 않는 $X_F$의 두 직선이 있다.
2. (두 직선으로 매개화하기) 두 직선 $X = Y = 0$과 $Z = W = 0$이 모두 $X_F$의 직선이라 하자. 그러면 $F = P + Q$인 $0$이 아닌 $P, Q \in S$가 있다. 여기서 $P$의 단항식은 모두 $X, Y$에 대하여 $2$차이고 $Z, W$에 대하여 $1$차이며, $Q$의 단항식은 모두 $X, Y$에 대하여 $1$차이고 $Z, W$에 대하여 $2$차이다. $P$와 $Q$는 하나로 정해진다.
   $$
   \begin{aligned}
   &\mathcal{U} = X_F - \mathbf{Z}_{\mathbb{P}}(P), \\
   &\mathcal{V} = \{([a], [b]) \in \mathbb{P}^1(k) \times \mathbb{P}^1(k) : \\
   &\qquad P(a, b) \ne 0,\ Q(a, b) \ne 0\}
   \end{aligned}
   $$
   라 하자. $P(a, b)$는 $(X, Y)$에 $a$를, $(Z, W)$에 $b$를 대입한 값이다. $\mathcal{U}$와 $\mathcal{V}$는 $X_F$와 $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$의 공집합이 아닌 열린집합이고, $([a], [b])$를
   $$
   \begin{aligned}
   [\,&-Q(a, b)a_1 : -Q(a, b)a_2 : \\
   &P(a, b)b_1 : P(a, b)b_2\,]
   \end{aligned}
   $$
   로 보내는 함수는 $\mathcal{V}$에서 $\mathcal{U}$로의 동형사상이다. 그 역함수는 $[x : y : z : w]$를 $([x : y], [z : w])$로 보낸다.
3. (유리 다양체) $X_F$는 [[irreducible-topological-space|기약]]이고 $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$, $\mathbb{P}^2(k)$, $k^2$과 쌍유리 동치이다. 곧 $X_F$는 유리 다양체이다.
:::

:::english
Let $k$ be an algebraically closed field, let $S = k[X, Y, Z, W]$ be a polynomial ring in four variables, and let $F \in S$ be a smooth homogeneous polynomial of degree $3$. Write $X_F = \mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbb{P}^3(k)$. The set $\mathbf{Z}_{\mathbb{P}}$ is as in projective algebraic sets and the Zariski topology, lines are as in projective space over a field, and lines of $X_F$ are as in lines meeting a given line on a cubic surface. The product $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$ is as in the Segre embedding and products, isomorphisms are as in regular maps, and birational equivalence and rational varieties are as in function fields and rational maps of quasi-projective varieties.

The following hold.

1. (Two lines that do not meet) There are two lines of $X_F$ that do not meet.
2. (Parametrizing by two lines) Suppose that the two lines $X = Y = 0$ and $Z = W = 0$ are both lines of $X_F$. Then there are nonzero $P, Q \in S$ with $F = P + Q$. Here every monomial of $P$ has degree $2$ in $X, Y$ and degree $1$ in $Z, W$, and every monomial of $Q$ has degree $1$ in $X, Y$ and degree $2$ in $Z, W$. $P$ and $Q$ are unique. Let
   $$
   \begin{aligned}
   &\mathcal{U} = X_F - \mathbf{Z}_{\mathbb{P}}(P), \\
   &\mathcal{V} = \{([a], [b]) \in \mathbb{P}^1(k) \times \mathbb{P}^1(k) : \\
   &\qquad P(a, b) \ne 0,\ Q(a, b) \ne 0\}.
   \end{aligned}
   $$
   Here $P(a, b)$ is the value obtained by substituting $a$ for $(X, Y)$ and $b$ for $(Z, W)$. The sets $\mathcal{U}$ and $\mathcal{V}$ are nonempty open subsets of $X_F$ and of $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$, and the function sending $([a], [b])$ to
   $$
   \begin{aligned}
   [\,&-Q(a, b)a_1 : -Q(a, b)a_2 : \\
   &P(a, b)b_1 : P(a, b)b_2\,]
   \end{aligned}
   $$
   is an isomorphism from $\mathcal{V}$ to $\mathcal{U}$. Its inverse sends $[x : y : z : w]$ to $([x : y], [z : w])$.
3. (Rational variety) $X_F$ is irreducible, and it is birationally equivalent to $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$, to $\mathbb{P}^2(k)$ and to $k^2$. That is, $X_F$ is a rational variety.
:::

## 직관

원 위의 점 하나를 잡고 그 점을 지나는 직선을 돌리면, 직선마다 원과 만나는 점이 하나 더 생겨 원을 매개화합니다. 이차식에서 근 하나를 알면 나머지 근은 나눗셈만으로 나오기 때문입니다. 삼차식이라면 근 둘을 알아야 셋째 근이 그렇게 나옵니다.

그래서 삼차곡면에서는 점을 둘 쓰고 싶습니다. 곡면 안에 만나지 않는 두 직선이 있으면 두 직선에서 점을 하나씩 고를 수 있습니다. 두 점을 이은 직선은 이미 곡면과 두 점에서 만나므로 셋째 교점은 계수의 유리식으로 적힙니다. 두 점을 고르는 방법은 두 사영직선의 곱만큼 있고, 이것이 곡면을 매개화합니다.

거꾸로 곡면의 점을 하나 주면, 그 점을 지나면서 만나지 않는 두 직선과 모두 만나는 직선을 찾아 두 점을 되찾습니다. 두 직선을 좌표축처럼 놓으면 이 되찾기는 좌표 넷을 앞의 둘과 뒤의 둘로 나누는 일이 됩니다.

## 증명

아래에서 [[lines-meeting-a-line-on-a-cubic-surface|삼차곡면의 직선과 만나는 직선]]을 "직선 항목", [[smooth-projective-hypersurface|매끄러운 사영 초곡면]]을 "초곡면 항목"이라 부릅니다.

:::idea
(1)은 한 직선을 포함하는 서로 다른 두 평면에서 직선을 하나씩 고르는 것이다. (2)는 $F(sa, tb) = s^2t\,P(a, b) + st^2\,Q(a, b)$이므로 $s$와 $t$ 모두 $0$이 아닌 영점이 $[s : t] = [-Q(a, b) : P(a, b)]$라는 것이다.
:::

:::hint
$P$는 $X, Y$에 대하여 $2$차, $Z, W$에 대하여 $1$차입니다. $P(sa, tb)$와 $Q(sa, tb)$를 $s$와 $t$로 묶어 보세요.
:::

:::hint
$P = 0$이면 $F = Q$입니다. 직선 $Z = W = 0$의 점에서 $Q$의 편도함수는 얼마인가요?
:::

:::proof
**(1)** [[twenty-seven-lines|매끄러운 삼차곡면의 스물일곱 직선]]의 (1)에 의해 $X_F$의 직선 $\ell$이 있다. 직선 항목의 (3)에 의해 $\ell$을 포함하고 $X_F$와의 교집합이 서로 다른 세 직선의 합집합인 서로 다른 두 평면 $H_1$, $H_2$가 있다. $i = 1, 2$에서 $H_i$에 포함되고 $\ell$이 아닌 $X_F$의 직선 $m_i$를 잡자. $m_1$과 $m_2$가 점 $p$에서 만난다고 하자. $H_1 \ne H_2$이므로 $H_1 \cap H_2$는 $\ell$이고(체 위의 사영공간의 (4)의 (iii)), $p \in \ell$이다. 직선 항목의 (2)에 의해 $\ell$, $m_1$, $m_2$는 모두 접평면 $\mathbb{T}_p$에 포함된다. $\ell$과 $m_i$는 서로 다르므로 둘을 포함하는 평면은 $H_i$뿐이고, $H_1 = \mathbb{T}_p = H_2$가 되어 모순이다. 따라서 $m_1$과 $m_2$는 만나지 않는다.

**(2)** *식을 나누기.* $F$의 단항식을 $X, Y$에 대한 차수로 묶어 $F = F_3 + P + Q + F_0$으로 쓰자. $F_3$에는 $X, Y$만, $F_0$에는 $Z, W$만 나타나고, $P$와 $Q$는 진술의 꼴이다. $F_3 = F(X, Y, 0, 0)$은 직선 $Z = W = 0$ 위에서 값이 $0$이므로 영다항식이고([[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0인 다항식]]의 (3)), 같은 방법으로 $F_0 = 0$이다. 그러므로 $F = P + Q$이고, 묶는 방법이 하나이므로 $P$와 $Q$는 하나로 정해진다.

*$P$와 $Q$는 $0$이 아니다.* $P = 0$이라 하자. $F = Q$의 단항식은 $X, Y$에 대하여 $1$차, $Z, W$에 대하여 $2$차이다. $X$나 $Y$로 편미분하면 $Z, W$에 대하여 $2$차인 식이고, $Z$나 $W$로 편미분하면 $Z, W$에 대하여 $1$차인 식이거나 $0$이다([[formal-partial-derivatives|형식적 편도함수]]의 (1)). 그러므로 $[1 : 0 : 0 : 0]$에서 $F$와 모든 편도함수가 $0$이 되어 $F$가 매끄럽다는 것에 어긋난다. $Q = 0$이면 $[0 : 0 : 1 : 0]$에서 같은 모순이 나온다.

*$\mathcal{V}$는 공집합이 아닌 열린집합이다.* $a, b \in k^2$과 $s, t \in k$에 대하여
$$
\begin{aligned}
&P(sa, tb) = s^2t\,P(a, b), \\
&Q(sa, tb) = st^2\,Q(a, b)
\end{aligned}
\qquad (\ast)
$$
이다. 따라서 $P(a, b)$와 $Q(a, b)$가 $0$인지는 $[a]$, $[b]$로 정해지고, [[segre-embedding-and-products|세그레 매장과 곱]]의 (2)의 (i)에 의해 $P(a, b) \ne 0$인 $([a], [b])$ 전체와 $Q(a, b) \ne 0$인 $([a], [b])$ 전체는 열린집합이다. $P \ne 0$이고 $k$가 무한집합이므로 $P(a, b) \ne 0$인 $a, b \in k^2$이 있고, $(\ast)$에 $s = 0$이나 $t = 0$을 넣어 보면 $a \ne 0$이고 $b \ne 0$이다. 그래서 첫째 열린집합은 공집합이 아니고, 둘째도 같다. $\mathbb{P}^1(k)$는 기약이므로(사영 대수적 집합과 자리스키 위상의 (7)) $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$도 기약이고(세그레 매장과 곱의 (5)), 공집합이 아닌 두 열린집합의 교집합 $\mathcal{V}$는 공집합이 아니다.

*$\mathcal{V}$에서 $\mathcal{U}$로.* $([a], [b]) \in \mathcal{V}$이고 $\pi = P(a, b)$, $\kappa = Q(a, b)$라 하자. $\pi \ne 0$, $\kappa \ne 0$이므로 $(-\kappa a, \pi b) \ne 0$이다. $a$를 $c$배 하면 $(\ast)$에 의해 $\pi$는 $c^2$배, $\kappa$는 $c$배가 되어 $(-\kappa a, \pi b)$는 $c^2$배가 된다. $b$를 $c$배 하면 $\pi$는 $c$배, $\kappa$는 $c^2$배가 되어 역시 $c^2$배가 된다. 따라서 점 $\psi([a], [b]) = [-\kappa a : \pi b]$는 대표와 무관하다. $(\ast)$에 $s = -\kappa$, $t = \pi$를 넣으면
$$
\begin{aligned}
&P(-\kappa a, \pi b) = \kappa^2\pi \cdot \pi = \pi^2\kappa^2, \\
&Q(-\kappa a, \pi b) = -\kappa\pi^2 \cdot \kappa = -\pi^2\kappa^2
\end{aligned}
$$
이다. 둘을 더하면 $0$이므로 $\psi([a], [b]) \in X_F$이고, $P$의 값이 $0$이 아니므로 $\psi([a], [b]) \in \mathcal{U}$이다.

*$\mathcal{U}$에서 $\mathcal{V}$로.* $[a : b] \in \mathcal{U}$라 하자($a, b \in k^2$). $P(a, b) \ne 0$이고 $P(a, b) + Q(a, b) = 0$이므로 $Q(a, b) = -P(a, b) \ne 0$이다. $(\ast)$에 의해 $a \ne 0$, $b \ne 0$이다. 그러므로 $\varphi([a : b]) = ([a], [b])$는 $\mathcal{V}$의 점으로 잘 정해진다.

*서로 역이다.* $\varphi(\psi([a], [b])) = ([-\kappa a], [\pi b]) = ([a], [b])$이다. $[a : b] \in \mathcal{U}$이면 $\kappa = -\pi$이므로 $\psi(\varphi([a : b])) = [\pi a : \pi b] = [a : b]$이다. $\mathcal{V}$가 공집합이 아니므로 $\mathcal{U}$도 공집합이 아니고, $\mathcal{U}$는 닫힌집합의 여집합과 $X_F$의 교집합이므로 $X_F$의 열린집합이다.

*정칙사상이다.* $\mathcal{U}$에서 $[x : y : z : w]$를 $[x : y]$와 $[z : w]$로 보내는 두 함수는 [[regular-map|정칙사상]]의 (3)의 (다)에 의해 정칙사상이고, 세그레 매장과 곱의 (3)의 (i)과 정칙사상의 (1)의 (ii)에 의해 $\varphi : \mathcal{U} \to \mathcal{V}$도 정칙사상이다. $\psi$를 보자. $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$는 $a_i \ne 0$, $b_j \ne 0$인 네 열린집합으로 덮이고, 세그레 매장과 곱의 (4)에 의해 이들은 $k^2$과 동형이다. $a_i = 1$, $b_j = 1$로 둔 좌표로 적으면 $-\kappa a_1, -\kappa a_2, \pi b_1, \pi b_2$는 두 좌표의 다항식이고 $\mathcal{V}$의 점에서 모두 $0$은 아니다. 정칙사상의 (3)의 (나)와 (1)의 (iii)에 의해 $\psi : \mathcal{V} \to \mathcal{U}$는 정칙사상이다. 따라서 $\psi$는 동형사상이고 그 역함수는 $\varphi$이다.

**(3)** *기약.* 초곡면 항목의 (2)의 (i)에 의해 $X_F$는 기약이다.

*좌표를 옮기기.* (1)의 두 직선을 $m_1 = \mathbb{P}(L_1)$, $m_2 = \mathbb{P}(L_2)$라 하자. $L_1 \cap L_2 = \{0\}$이고 $\dim_k L_1 + \dim_k L_2 = 4$이므로 $L_1$의 기저와 $L_2$의 기저를 이어 붙이면 $k^4$의 기저이다([[subspace-sum-over-a-field|체 위의 부분공간의 합]]의 (5)의 (ii), (6)). 그러므로 $e_3, e_4$를 $L_1$의 기저로, $e_1, e_2$를 $L_2$의 기저로 보내는 $g \in GL_4(k)$가 있다. $F$의 네 부정원에 $g(X, Y, Z, W)$의 네 성분을 대입한 $F \circ g$는 초곡면 항목의 (5)의 (i), (ii)에 의해 매끄러운 $3$차 동차다항식이고, $g$가 정하는 사영변환은 $X_{F \circ g}$에서 $X_F$로의 동형사상이다. 이것은 두 직선 $X = Y = 0$과 $Z = W = 0$을 $m_1$과 $m_2$로 옮긴다. 그러므로 $X_{F \circ g}$에 (2)를 쓸 수 있고, $X_{F \circ g}$에서 결론을 보이면 $X_F$에서도 성립한다. $F \circ g$를 다시 $F$로 쓰자.

*쌍유리 동치.* $X_F$와 $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$는 기약이고 공집합이 아닌 열린집합 $\mathcal{U}$와 $\mathcal{V}$가 동형이므로, [[rational-maps-of-quasi-projective-varieties|준사영 다양체의 유리함수체와 유리사상]]의 (5)의 (c)에 의해 쌍유리 동치이다. 같은 항목의 (6)의 (ii)에 의해 $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$는 $\mathbb{P}^2(k)$와, (6)의 (i)에 의해 $\mathbb{P}^2(k)$는 $k^2$과 쌍유리 동치이다. 쌍유리 동치인 것은 $k$ 위에서 유리함수체가 동형인 것과 같으므로((5)의 (b)) $X_F$는 이 셋 모두와 쌍유리 동치이고, 유리 다양체이다.
:::

## 예시와 반례

:::example[두 매개변수로 적은 삼차곡면]
$k$의 표수가 $3$이 아니라고 하고 $F = XZ(X + Z) + YW(Y + W)$를 봅시다. $X = Y = 0$과 $Z = W = 0$에서 $0$이고, $P = X^2Z + Y^2W$, $Q = XZ^2 + YW^2$입니다. $a = (1, s)$, $b = (1, t)$를 넣으면 $P(a, b) = 1 + s^2t$, $Q(a, b) = 1 + st^2$이므로 곡면의 점
$$
\begin{aligned}
[\,&-1 - st^2 : -s - s^2t^2 : \\
&1 + s^2t : t + s^2t^2\,]
\end{aligned}
$$
를 얻습니다. 직접 확인해 봅시다. $\pi = 1 + s^2t$, $\kappa = 1 + st^2$으로 쓰고 이 점의 좌표를 $x, y, z, w$라 하면 $x + z = st(s - t)$, $y + w = t - s$, $xz = -\pi\kappa$, $yw = -st\,\pi\kappa$입니다. 그러므로
$$
\begin{aligned}
&xz(x + z) + yw(y + w) \\
&\ = -\pi\kappa\,st(s - t) \\
&\quad - st\,\pi\kappa(t - s) = 0
\end{aligned}
$$
입니다.
:::

:::example[유리수점 만들기]
$P$와 $Q$의 계수가 유리수이면 $\psi$의 식의 계수도 유리수입니다. 위의 식에 $s = 1$, $t = 2$를 넣으면 $\pi = 3$, $\kappa = 5$이고 점 $[-5 : -5 : 3 : 6]$을 얻습니다. $xz(x + z) = -15 \cdot (-2) = 30$이고 $yw(y + w) = -30 \cdot 1 = -30$이므로 정말로 곡면 위에 있습니다.
:::

:::counterexample[사영평면과 쌍유리 동치이지만 동형은 아니다]
매끄러운 삼차곡면은 $\mathbb{P}^2(k)$와 동형이 아닙니다. (1)의 두 직선은 $X_F$의 $1$차원 닫힌집합이고 만나지 않습니다. 그런데 $\mathbb{P}^2(k)$에서는 $1$차원인 두 닫힌집합이 언제나 만납니다([[intersections-in-projective-space|사영공간에서의 교집합]]의 (1)). 동형사상은 닫힌집합과 [[dimension-of-a-variety|차원]]을 지키므로 둘은 동형일 수 없습니다.
:::

:::counterexample[두 직선이 만나면 이 방법을 쓸 수 없다]
두 직선이 한 점에서 만나면 두 직선은 한 평면 $H$에 들어 있습니다. 두 직선에서 점을 하나씩 골라 이은 직선은 모두 $H$에 들어 있으므로, 셋째 교점은 $H \cap X_F$ 안에서만 움직입니다. 이것으로는 곡면 전체를 매개화할 수 없습니다. 그래서 (1)에서 만나지 않는 두 직선을 먼저 찾았습니다.
:::

## 확인 질문

:::check[P(a, b)와 Q(a, b)가 모두 0 이면 두 점을 이은 직선은 어떻게 되나?]
$(\ast)$에 의해 모든 $s$, $t$에서 $F(sa, tb) = 0$이므로 두 점을 이은 직선 전체가 $X_F$에 들어 있습니다. 이것은 두 직선과 모두 만나는 $X_F$의 직선이고, 스물일곱 직선의 (5)에 의해 정확히 다섯입니다. 식 $[-Q(a, b)a : P(a, b)b]$가 값을 주지 못하는 점 $([a], [b])$는 이 다섯뿐입니다.
:::

:::check[P(a, b)는 0 이 아니고 Q(a, b)만 0 이면 어떤 점이 나오나?]
식에 그대로 넣으면 $[0 : 0 : b_1 : b_2]$이고, 이것은 직선 $X = Y = 0$의 점입니다. 두 점을 이은 직선이 이 점에서 곡면과 두 겹으로 만나는 경우입니다. 이런 점은 $\mathcal{V}$에서 뺐지만, 식은 값을 줍니다. 동형사상을 간단히 확인하려고 $\mathcal{V}$를 조금 작게 잡았습니다.
:::
