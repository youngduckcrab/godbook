---
title: 직선을 품는 곡면
title_en: Surfaces Containing a Line
aliases: [직선을 품는 d차 곡면, 직선과 곡면의 짝, 이차곡면의 직선, 직선이 없는 곡면, lines on surfaces, incidence variety of lines and surfaces]
kind: theorem
field: algebraic-geometry
msc: ["14N05", "14J70", "14M15"]
level: undergrad
summary: 3차원 사영공간의 직선과 그 직선을 품는 d차 곡면의 짝 전체는 기약인 사영 다양체이고, 차원을 셀 수 있다. 직선을 품는 d차 곡면 전체는 d차 곡면 전체의 공간에서 닫힌집합이다. d 가 4 이상이면 직선을 품지 않는 곡면이 있고, d 가 1 이나 2 이면 곡면의 모든 점을 그 곡면에 든 직선이 지난다.
requires: [algebraically-closed-field, homogeneous-ideal, binomial-coefficient, projective-algebraic-set, projective-space-over-a-field, grassmannian-and-pluecker-embedding, grassmannian-is-a-projective-variety, segre-embedding-and-products, dimension-of-a-variety, irreducible-topological-space, homogeneous-coordinate-ring, algebraic-set, dense-subset, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, polynomials-vanishing-everywhere-in-several-variables, regular-map, irreducible-algebraic-sets, dimension-of-products-and-finite-maps, images-of-projective-varieties-are-closed, basis-extension-over-a-field, rank-nullity-over-a-field, invertible-matrix-over-a-domain, matrix-product-over-a-ring, basis-over-a-field, dimension-over-a-field, finite-set, polynomial-ring-in-several-variables, homeomorphism, subspace-topology]
proof: full
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "26절, 오차 초곡면의 직선을 세는 조건의 수 (p.117)"
    checked: original
    note: "출처는 ℙ⁴ 의 오차 초곡면에서 직선 전체의 차원과 직선을 품을 조건의 수를 견준다. 이 항목은 ℙ³ 의 d차 곡면에서 같은 셈을 하고, 직선과 곡면의 짝의 차원으로 적는다."
  - ref: kollar-rational-and-nonrational-varieties
    loc: "Exercise 10 의 풀이 (p.52–53)"
    checked: original
    note: "출처는 차수가 n 보다 작은 ℙⁿ 의 초곡면에서 모든 점을 지나는 직선이 초곡면에 들어 있음을, 점을 원점으로 옮기고 방정식을 동차 부분으로 나누어 보인다. (4)는 n = 3 인 경우이다. 이 항목은 동차 부분의 공통 영점을 선형대수로 찾는다. 풀이의 뒷부분(p.53)은 ℙⁿ 의 n차 초곡면과 한 점을 지나는 원뿔곡선의 짝 전체를 만들고, 두 사영으로 차원을 견준다. (1)–(3)은 원뿔곡선 대신 직선으로 같은 방법을 쓴다."
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.5절, Example 1.64 (p.20)"
    checked: original
    note: "출처는 V(x₀⁴ − x₁⁴ + x₂⁴ − x₃⁴) 이 매끄럽고 직선 V(x₀ − x₁, x₂ − x₃) 을 품는다고 적는다. '4차 곡면에도 직선을 품는 것이 있다'의 곡면과 직선이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $S = k[X_1, X_2, X_3, X_4]$이며 $d \ge 1$이라 하자. $d$차 동차다항식 전체의 공간 $S_d$는 [[homogeneous-ideal|동차 아이디얼]]의 것이고,
$$
N = \dim_k S_d - 1 = C(d + 3, 3) - 1
$$
이라 하자. $C(d + 3, 3)$은 [[binomial-coefficient|이항계수]]이다. $d$차 단항식을 한 줄로 늘어놓은 기저로 $S_d$를 $k^{N+1}$과 같은 것으로 본다. $F \ne 0$이 $S_d$의 원소일 때 $[F] \in \mathbb{P}(S_d) = \mathbb{P}^N(k)$이다. $\mathbb{P}^3(k)$의 $\mathbf{Z}_{\mathbb{P}}(F)$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이고 $[F]$로 정해진다. $\mathbb{P}(L)$과 직선은 [[projective-space-over-a-field|체 위의 사영공간]]의 것이다. $\mathbb{P}^3(k)$의 직선은 [[grassmannian-and-pluecker-embedding|그라스만 다양체]] $\operatorname{Gr}(2, 4)$의 원소 $L$로 $\mathbb{P}(L)$이라 쓸 수 있고, $\operatorname{Gr}(2, 4)$는 [[grassmannian-is-a-projective-variety|사영 다양체]]이다. 곱은 [[segre-embedding-and-products|세그레 매장과 곱]], $\dim$은 [[dimension-of-a-variety|다양체의 차원]]의 것이다. 기약은 [[irreducible-topological-space|기약인 위상공간]], 원뿔 $\operatorname{Cone}$은 [[homogeneous-coordinate-ring|동차 좌표환과 원뿔]]의 것이다.

$F \in S_d$와 $L \in \operatorname{Gr}(2, 4)$에 대하여, 모든 $v \in L$에서 $F(v) = 0$일 때 $F$가 $L$ **위에서 $0$이다**라고 하자. $F \ne 0$이면 이것은 $\mathbb{P}(L) \subseteq \mathbf{Z}_{\mathbb{P}}(F)$와 같은 말이다.
$$
\begin{aligned}
\mathcal{I}_d = \{(&L, [F]) \in \operatorname{Gr}(2, 4) \times \mathbb{P}(S_d) : \\
&F \text{가 } L \text{ 위에서 } 0 \text{이다}\}
\end{aligned}
$$
이라 하고, $\mathbf{Z}_{\mathbb{P}}(F)$가 직선을 포함하는 $[F] \in \mathbb{P}(S_d)$ 전체의 집합을 $\mathcal{F}_d$라 하자.

다음이 성립한다.

1. (직선과 곡면의 짝) $\mathcal{I}_d$는 $\operatorname{Gr}(2, 4) \times \mathbb{P}(S_d)$의 닫힌집합이고 기약이며
   $$
   \dim \mathcal{I}_d = 4 + N - (d + 1)
   $$
   이다.
2. (직선을 품는 곡면은 닫힌 조건이다)
   - (i) $\mathcal{F}_d$는 $\mathbb{P}(S_d)$의 기약인 닫힌집합이고 $\dim \mathcal{F}_d \le N + 3 - d$이다.
   - (ii) $\operatorname{Cone}(\mathcal{F}_d)$, 곧 $\mathbf{Z}_{\mathbb{P}}(F)$가 직선을 포함하는 $0$이 아닌 $F \in S_d$ 전체에 $0$을 더한 집합은 $S_d = k^{N+1}$의 [[algebraic-set|대수적 집합]]이다.
3. ($d \ge 4$) $d \ge 4$이면 $\mathcal{F}_d \ne \mathbb{P}(S_d)$이다. 곧 $\mathbf{Z}_{\mathbb{P}}(F)$가 직선을 포함하지 않는 $[F]$ 전체는 $\mathbb{P}(S_d)$의 공집합이 아닌 열린집합이고, $\mathbb{P}(S_d)$에서 [[dense-subset|조밀]]하다.
4. ($d \le 2$) $d$가 $1$이나 $2$이고 $F \in S_d$, $F \ne 0$이라 하자. $\mathbf{Z}_{\mathbb{P}}(F)$는 공집합이 아니고, 모든 $P \in \mathbf{Z}_{\mathbb{P}}(F)$에 대하여 $P$를 지나고 $\mathbf{Z}_{\mathbb{P}}(F)$에 포함되는 직선이 있다. 따라서 $\mathcal{F}_1 = \mathbb{P}(S_1)$이고 $\mathcal{F}_2 = \mathbb{P}(S_2)$이다.
:::

:::english
Let $k$ be an algebraically closed field, let $S = k[X_1, X_2, X_3, X_4]$, and let $d \ge 1$. The space $S_d$ of all homogeneous polynomials of degree $d$ is as in homogeneous ideals, and let
$$
N = \dim_k S_d - 1 = C(d + 3, 3) - 1.
$$
Here $C(d + 3, 3)$ is a binomial coefficient. Using the basis formed by listing the monomials of degree $d$, we identify $S_d$ with $k^{N+1}$. For an element $F \ne 0$ of $S_d$ we have $[F] \in \mathbb{P}(S_d) = \mathbb{P}^N(k)$. The set $\mathbf{Z}_{\mathbb{P}}(F)$ in $\mathbb{P}^3(k)$ is as in projective algebraic sets and the Zariski topology, and it is determined by $[F]$. $\mathbb{P}(L)$ and lines are as in projective space over a field. Lines of $\mathbb{P}^3(k)$ can be written $\mathbb{P}(L)$ with elements $L$ of the Grassmannian $\operatorname{Gr}(2, 4)$, and $\operatorname{Gr}(2, 4)$ is a projective variety. Products are as in the Segre embedding and products, and $\dim$ is as in the dimension of a variety. Irreducibility is as in irreducible topological spaces, and the cone $\operatorname{Cone}$ is as in homogeneous coordinate rings and cones.

For $F \in S_d$ and $L \in \operatorname{Gr}(2, 4)$ we say that $F$ **is $0$ on** $L$ when $F(v) = 0$ for all $v \in L$. For $F \ne 0$ this says the same as $\mathbb{P}(L) \subseteq \mathbf{Z}_{\mathbb{P}}(F)$. Let
$$
\begin{aligned}
\mathcal{I}_d = \{(&L, [F]) \in \operatorname{Gr}(2, 4) \times \mathbb{P}(S_d) : \\
&F \text{ is } 0 \text{ on } L\},
\end{aligned}
$$
and let $\mathcal{F}_d$ be the set of all $[F] \in \mathbb{P}(S_d)$ such that $\mathbf{Z}_{\mathbb{P}}(F)$ contains a line.

The following hold.

1. (Pairs of a line and a surface) $\mathcal{I}_d$ is a closed subset of $\operatorname{Gr}(2, 4) \times \mathbb{P}(S_d)$, it is irreducible, and
   $$
   \dim \mathcal{I}_d = 4 + N - (d + 1).
   $$
2. (Containing a line is a closed condition)
   - (i) $\mathcal{F}_d$ is an irreducible closed subset of $\mathbb{P}(S_d)$ and $\dim \mathcal{F}_d \le N + 3 - d$.
   - (ii) $\operatorname{Cone}(\mathcal{F}_d)$, that is, the set of all nonzero $F \in S_d$ such that $\mathbf{Z}_{\mathbb{P}}(F)$ contains a line, together with $0$, is an algebraic set in $S_d = k^{N+1}$.
3. ($d \ge 4$) If $d \ge 4$, then $\mathcal{F}_d \ne \mathbb{P}(S_d)$. That is, the set of all $[F]$ such that $\mathbf{Z}_{\mathbb{P}}(F)$ contains no line is a nonempty open subset of $\mathbb{P}(S_d)$, and it is dense in $\mathbb{P}(S_d)$.
4. ($d \le 2$) Let $d$ be $1$ or $2$ and let $F \in S_d$, $F \ne 0$. Then $\mathbf{Z}_{\mathbb{P}}(F)$ is not empty, and for every $P \in \mathbf{Z}_{\mathbb{P}}(F)$ there is a line through $P$ contained in $\mathbf{Z}_{\mathbb{P}}(F)$. Hence $\mathcal{F}_1 = \mathbb{P}(S_1)$ and $\mathcal{F}_2 = \mathbb{P}(S_2)$.
:::

## 직관

평면은 직선으로 가득합니다. 한 장짜리 쌍곡면 같은 이차곡면도 직선으로 덮여 있습니다. 차수가 더 높은 곡면은 어떨까요? 조건의 개수를 세어 보면 짐작할 수 있습니다.

직선 하나를 고정합시다. $d$차 동차다항식 $F$를 직선 위로 제한하면 변수가 둘인 $d$차 동차다항식이고, 그 계수는 $d + 1$개입니다. $F$가 직선 위에서 $0$이려면 이 $d + 1$개가 모두 $0$이어야 합니다. 한편 $\mathbb{P}^3(k)$의 직선은 $4$개의 수로 움직입니다. 조건이 $d + 1$개이고 움직일 여유가 $4$이므로, $d + 1 > 4$이면 직선을 품는 일은 드물어야 합니다.

이 셈을 정확하게 만드는 방법은 직선과 곡면을 따로 보지 않고 짝으로 보는 것입니다. 짝 $(L, [F])$를 직선 쪽에서 보면 직선마다 조건이 정확히 $d + 1$개이므로 짝 전체의 차원을 셀 수 있습니다. 같은 짝을 곡면 쪽으로 내리면 직선을 품는 곡면 전체가 나오고, 그 차원은 짝 전체의 차원을 넘지 못합니다. $d \ge 4$이면 이 수가 곡면 전체의 차원 $N$보다 작습니다. $d = 3$이면 두 수가 $19$로 같아서 이 셈만으로는 답이 나오지 않습니다.

## 증명

아래에서 $\operatorname{Gr}(2, 4)$의 조각 $\operatorname{Gr}_I$와 동형사상 $\lambda_I : k^4 \to \operatorname{Gr}_I$는 [[grassmannian-is-a-projective-variety|그라스만 다양체는 사영 다양체이다]]의 (2)의 것이고, 이 항목을 "그라스만 항목"이라 부릅니다. $k^4$의 표준기저를 $e_1, \dots, e_4$라 합니다.

:::idea
(1)은 조각마다 직선을 기준 직선 하나로 옮기는 가역행렬을 직선의 좌표의 다항식으로 적는 것이다. 다항식 $F$도 함께 옮기면 $\mathcal{I}_d$의 조각은 아핀공간과 사영 부분공간의 곱이 된다. (2)와 (3)은 사영 다양체에서 나가는 사영이 닫힌 사상이라는 것과 상의 차원에 관한 부등식이다. (4)는 점을 $e_1$로 옮기고 방정식을 그 점의 좌표에 대하여 정리하는 것이다.
:::

:::hint
$I = \{1, 2\}$이면 $\operatorname{Gr}_I$의 원소는 $e_1 + x_{1,3}e_3 + x_{1,4}e_4$와 $e_2 + x_{2,3}e_3 + x_{2,4}e_4$로 생성됩니다. $e_1$, $e_2$를 이 두 벡터로 보내고 $e_3$, $e_4$를 그대로 두는 행렬의 역행렬은 무엇인가요?
:::

:::hint
(4)에서 $d = 2$이고 $F(e_1) = 0$이면 $F = X_1\ell + Q$이고 $\ell$과 $Q$에는 $X_1$이 나타나지 않습니다. $\ell(w) = Q(w) = 0$인 $w \ne 0$을 찾으면 $e_1$과 $w$를 지나는 직선이 답입니다.
:::

:::proof
$g \in GL_4(k)$이고 $F \in S_d$일 때, $F$의 $X_i$에 $g_{i1}X_1 + \cdots + g_{i4}X_4$를 대입한 다항식을 $F \circ g$로 쓰자. $F \circ g \in S_d$이고, 모든 $v \in k^4$에서 $(F \circ g)(v) = F(gv)$이며, $(F \circ g) \circ h = F \circ (gh)$이다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8), [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)). $F \circ g$는 $F$에 관하여 일차이다. $(F \circ g) \circ g^{-1} = F$이므로 $F \ne 0$이면 $F \circ g \ne 0$이다. $F$가 $g(L)$ 위에서 $0$인 것은 정확히 $F \circ g$가 $L$ 위에서 $0$일 때이다.

**(1)** $I$가 $\{1, 2, 3, 4\}$의 원소가 $2$개인 부분집합이라 하고, $I = \{i_1, i_2\}$($i_1 < i_2$), $E_I = \operatorname{span}_k(e_{i_1}, e_{i_2})$라 하자.

*기준 직선.* $E_I$ 위에서 $0$인 $G \in S_d$ 전체를 $V_I$라 하자. $s, t \in k$에서 $G(se_{i_1} + te_{i_2})$는, $G$의 단항식 가운데 $X_{i_1}$, $X_{i_2}$만 나타나는 것의 계수를 모은 부정원이 둘인 다항식의 값이다. $k$는 무한집합이므로([[algebraically-closed-field|대수적으로 닫힌 체]]의 (4)) $G \in V_I$인 것은 정확히 이 계수가 모두 $0$일 때이다([[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0인 다항식]]의 (3)). 이런 단항식은 $X_{i_1}^{d}, X_{i_1}^{d-1}X_{i_2}, \dots, X_{i_2}^{d}$의 $d + 1$개이므로, $V_I$는 나머지 단항식을 기저로 갖는 부분공간이고
$$
\begin{aligned}
\dim_k V_I &= (N + 1) - (d + 1) \\
&= N - d
\end{aligned}
$$
이다. $i \notin I$이면 $X_i^d \in V_I$이므로 $V_I \ne \{0\}$이다.

*직선을 옮기는 행렬.* $x \in k^4$의 좌표는 $a \in \{1, 2\}$와 $j \notin I$의 쌍으로 번호를 매긴 $x_{a,j}$이다. $e_{i_a}$를 $e_{i_a} + \sum_{j \notin I} x_{a,j}e_j$로 보내고($a = 1, 2$) $j \notin I$인 $e_j$를 그대로 두는 $4 \times 4$ 행렬을 $g_x$라 하자. $e_{i_a}$의 상 둘은 그라스만 항목의 $B_I(x)$의 두 행이므로 $g_x(E_I) = \lambda_I(x)$이다. $g_xg_{-x}$와 $g_{-x}g_x$는 표준기저를 움직이지 않으므로 $g_x$는 가역이고 $g_x^{-1} = g_{-x}$이다. $g_x$의 성분은 $x$의 좌표의 다항식이다.

*짝을 옮기기.* 함수
$$
\Psi_I : k^4 \times \mathbb{P}(S_d) \to k^4 \times \mathbb{P}(S_d)
$$
를 $\Psi_I(x, [G]) = (x, [G \circ g_{-x}])$로 정하자. $G \circ g_{-x}$의 계수는 $G$의 계수에 관하여 일차이고 그 계수들은 $x$의 좌표의 다항식이다. $G$의 $N + 1$개의 계수 가운데 하나를 $1$로 둔 조각에서 $k^4 \times \mathbb{P}(S_d)$는 $k^{4+N}$과 동형이고(세그레 매장과 곱의 (4)), 이 좌표로 $[G \circ g_{-x}]$는 공통 영점이 없는 다항식들로 주어진다. [[regular-map|정칙사상]]의 (3)의 (나)와 (1)의 (iii)에 의해 $(x, [G])$를 $[G \circ g_{-x}]$로 보내는 함수는 정칙사상이고, 세그레 매장과 곱의 (3)의 (i)에 의해 $\Psi_I$도 정칙사상이다. 같은 까닭으로 $(x, [F])$를 $(x, [F \circ g_x])$로 보내는 함수도 정칙사상이고, 이것이 $\Psi_I$의 역함수이다. 따라서 $\Psi_I$는 동형사상이다. $\lambda_I$와 $\mathbb{P}(S_d)$의 항등함수의 곱을 $\Psi_I$에 이어 합성한 것을
$$
\Phi_I : k^4 \times \mathbb{P}(S_d) \to \operatorname{Gr}_I \times \mathbb{P}(S_d)
$$
라 하자. $\Phi_I(x, [G]) = (\lambda_I(x), [G \circ g_{-x}])$이고, 세그레 매장과 곱의 (3)의 (ii)에 의해 $\Phi_I$는 동형사상이다. $F = G \circ g_{-x}$라 하면 $F$가 $\lambda_I(x) = g_x(E_I)$ 위에서 $0$인 것은 정확히 $F \circ g_x = G$가 $E_I$ 위에서 $0$일 때이다. 그러므로
$$
\begin{aligned}
&\Phi_I\bigl(k^4 \times \mathbb{P}(V_I)\bigr) \\
&\quad = \mathcal{I}_d \cap \bigl(\operatorname{Gr}_I \times \mathbb{P}(S_d)\bigr)
\end{aligned}
$$
이다. 오른쪽을 $\mathcal{I}_{d,I}$로 쓰자.

*닫힌집합.* $\mathbb{P}(V_I)$는 $\mathbb{P}(S_d)$의 닫힌집합이므로(사영 대수적 집합과 자리스키 위상의 (8)) $k^4 \times \mathbb{P}(V_I)$는 닫힌집합이고(세그레 매장과 곱의 (2)의 (iii)), $\mathcal{I}_{d,I}$는 $\operatorname{Gr}_I \times \mathbb{P}(S_d)$의 닫힌집합이다. $\operatorname{Gr}_I \times \mathbb{P}(S_d)$들은 $\operatorname{Gr}(2, 4) \times \mathbb{P}(S_d)$를 덮는 열린집합이므로, 사영 대수적 집합과 자리스키 위상의 (5)에 의해 $\mathcal{I}_d$는 닫힌집합이다.

*기약.* $k^4$와 $\mathbb{P}(V_I)$는 기약이므로([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (7), 사영 대수적 집합과 자리스키 위상의 (8)) 세그레 매장과 곱의 (5)에 의해 $k^4 \times \mathbb{P}(V_I)$도 기약이고, 이것과 동형인 $\mathcal{I}_{d,I}$도 기약이다. $\mathcal{I}_{d,I}$들은 $\mathcal{I}_d$를 덮는 $\mathcal{I}_d$의 열린집합이다. $I$, $J$가 원소가 $2$개인 두 부분집합이면 그라스만 항목의 (4)에 의해 $L \in \operatorname{Gr}_I \cap \operatorname{Gr}_J$가 있다. $L$ 위에서 $0$인 $F \in S_d$, $F \ne 0$이 있으면 $(L, [F])$는 $\mathcal{I}_{d,I}$와 $\mathcal{I}_{d,J}$에 모두 속한다. $L = \lambda_I(x)$이므로 $V_I$의 $0$이 아닌 원소 $G$에 대한 $F = G \circ g_{-x}$가 그런 것이다. 기약인 위상공간의 (6)에 의해 $\mathcal{I}_d$는 기약이다.

*차원.* 다양체의 차원의 (2), (1), (7)과 [[dimension-of-products-and-finite-maps|곱의 차원]]의 (4)에 의해
$$
\begin{aligned}
\dim \mathcal{I}_d &= \dim \mathcal{I}_{d,I} \\
&= \dim k^4 + \dim \mathbb{P}(V_I) \\
&= 4 + (N - d - 1)
\end{aligned}
$$
이다.

**(2)** (i) $\mathcal{F}_d$는 $\mathcal{I}_d$를 둘째 성분으로 보낸 상이다. $\operatorname{Gr}(2, 4)$는 사영 다양체이므로 [[images-of-projective-varieties-are-closed|사영 다양체의 상]]의 (1)에 의해 둘째 사영은 닫힌 사상이고, $\mathcal{F}_d$는 $\mathbb{P}(S_d)$의 닫힌집합이다. 기약인 위상공간의 (5)에 의해 $\mathcal{F}_d$는 기약이다. 곱의 차원에 관한 항목의 (3)에 의해 $\dim \mathcal{F}_d \le \dim \mathcal{I}_d = N + 3 - d$이다.

(ii) 원뿔의 정의에 의해 $\operatorname{Cone}(\mathcal{F}_d)$는 적은 집합과 같고, 동차 좌표환과 원뿔의 (1)의 (ii)에 의해 $k^{N+1}$의 대수적 집합이다.

**(3)** $d \ge 4$이면 $\dim \mathcal{F}_d \le N + 3 - d < N = \dim \mathbb{P}(S_d)$이므로(다양체의 차원의 (2)) $\mathcal{F}_d \ne \mathbb{P}(S_d)$이다. $\mathcal{F}_d$의 여집합은 공집합이 아닌 열린집합이고, $\mathbb{P}(S_d)$가 기약이므로 조밀하다(사영 대수적 집합과 자리스키 위상의 (7)).

**(4)** 먼저 다음을 본다. $e$가 $1$이나 $2$이고 $W$가 $k^m$의 $2$차원 부분공간이며 $H$가 부정원이 $m$개인 $e$차 동차다항식이면, $H(w) = 0$인 $w \in W$, $w \ne 0$이 있다. $W$의 기저 $b$, $b'$을 잡으면 $H(sb + tb')$은 $s$, $t$의 $e$차 동차다항식의 값이다. $s^e$의 계수가 $0$이면 $w = b$이면 된다. $0$이 아니면 $t = 1$로 둔 것은 $s$의 $e$차 다항식이고, $k$가 대수적으로 닫혀 있으므로 근 $s$가 있어 $w = sb + b'$이면 된다. $w \ne 0$이다. 이것을 이 증명에서 "평면의 영점"이라 부르자.

$m = 4$, $W = \operatorname{span}_k(e_1, e_2)$로 둔 평면의 영점에 의해 $\mathbf{Z}_{\mathbb{P}}(F) \ne \emptyset$이다. $P = [v] \in \mathbf{Z}_{\mathbb{P}}(F)$라 하자. $g(e_1) = v$인 $g \in GL_4(k)$를 잡고([[basis-extension-over-a-field|체 위의 기저의 확장]]의 (2)로 $v$를 기저로 늘린다) $G = F \circ g$라 하자. $G \ne 0$이고 $G(e_1) = 0$이다. $G$가 $e_1$을 원소로 갖는 $L$ 위에서 $0$이면 $F$는 $v$를 원소로 갖는 $g(L)$ 위에서 $0$이므로, $G$와 $e_1$에 대하여 보이면 된다. $G$에서 $X_1^d$의 계수는 $G(e_1) = 0$이다. $k^3$의 원소 $w = (w_2, w_3, w_4)$에 대하여 $\hat{w} = (0, w_2, w_3, w_4)$라 하자.

$d = 1$이면 $G$는 $X_2, X_3, X_4$의 $1$차 동차다항식이다. $k^3$의 아무 $2$차원 부분공간에 평면의 영점을 쓰면 $G(\hat{w}) = 0$인 $w \ne 0$이 있다. $L = \operatorname{span}_k(e_1, \hat{w})$로 두면 $G(se_1 + t\hat{w}) = tG(\hat{w}) = 0$이다.

$d = 2$이면 $G = X_1\ell + Q$이고, $\ell$과 $Q$는 $X_2, X_3, X_4$의 $1$차와 $2$차 동차다항식이다. $\ell(w) = 0$인 $w \in k^3$ 전체는 차원이 $2$ 이상인 부분공간이다([[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)). 그 안의 $2$차원 부분공간에 평면의 영점을 쓰면 $\ell(w) = Q(w) = 0$인 $w \ne 0$이 있다. $L = \operatorname{span}_k(e_1, \hat{w})$로 두면 모든 $s, t \in k$에서
$$
\begin{aligned}
&G(se_1 + t\hat{w}) \\
&\quad = st\,\ell(w) + t^2Q(w) = 0
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[차수가 작을 때의 수]
(1)과 (2)의 수를 적으면 다음과 같습니다.

| $d$ | $N$ | $\dim \mathcal{I}_d$ | $\mathcal{F}_d$ |
|---|---|---|---|
| $1$ | $3$ | $5$ | 전체 |
| $2$ | $9$ | $10$ | 전체 |
| $3$ | $19$ | $19$ | 이 항목으로는 정해지지 않음 |
| $4$ | $34$ | $33$ | 전체가 아님 |
| $5$ | $55$ | $53$ | 전체가 아님 |

$d = 1$이면 평면마다 그 위의 직선 전체가 $2$차원이므로 $5 = 3 + 2$입니다. $d = 2$이면 $\dim \mathcal{I}_2$가 $N$보다 $1$ 큽니다.
:::

:::example[표수가 2 여도 되는 이차곡면]
$F = X_1X_4 - X_2X_3$이고 $P = [1 : 0 : 0 : 0]$이라 합시다. $F = X_1\ell + Q$에서 $\ell = X_4$, $Q = -X_2X_3$입니다. $\ell(w) = 0$인 $w = (w_2, w_3, 0)$ 가운데 $w_2w_3 = 0$인 것은 상수배를 빼면 $(1, 0, 0)$과 $(0, 1, 0)$입니다. 그래서 $P$를 지나고 이 곡면에 포함되는 직선은 $X_3 = X_4 = 0$과 $X_2 = X_4 = 0$ 둘입니다. 이 계산은 $k$의 표수와 관계없습니다.
:::

:::counterexample[4차 곡면에도 직선을 품는 것이 있다]
(3)은 직선을 품지 않는 곡면이 있다는 말이지, 차수가 $4$ 이상인 곡면이 모두 그렇다는 말이 아닙니다. $F = X_1^4 - X_2^4 + X_3^4 - X_4^4$는 $X_1 = X_2$, $X_3 = X_4$인 직선 위에서 $0$입니다.
:::

:::counterexample[실수체에서는 이차곡면에 직선이 없을 수 있다]
(4)에서 $k$가 대수적으로 닫혀 있다는 조건을 뺄 수 없습니다. $\mathbb{R}$ 위에서 $X_1^2 + X_2^2 + X_3^2 + X_4^2$의 영점은 $\mathbb{P}^3(\mathbb{R})$에 하나도 없습니다. $X_1^2 + X_2^2 + X_3^2 - X_4^2$은 영점이 있지만 직선을 품지 않습니다. $\mathbb{R}^4$의 $2$차원 부분공간은 $X_4 = 0$인 부분공간과 $0$이 아닌 벡터에서 만나고, 거기서 값이 $0$보다 크기 때문입니다.
:::

## 확인 질문

:::check[짝 전체를 곡면 쪽이 아니라 직선 쪽으로 내리면 무엇이 보이나?]
첫째 성분만 남기면 $\operatorname{Gr}(2, 4)$ 전체가 나옵니다. $L$ 하나 위에 놓인 짝은 $L$ 위에서 $0$인 $F$에 대한 $[F]$들이고, 이것은 $N - d - 1$차원 사영 부분공간입니다. $L$이 무엇이든 차원이 같으므로 전체의 차원은 $4 + (N - d - 1)$입니다. 곡면 쪽으로 내리면 곡면마다 품는 직선이 얼마나 많은지가 다를 수 있어서 이렇게 바로 셀 수 없습니다.
:::

:::check[(3)의 증명은 직선이 없는 4차 곡면을 하나라도 보여 주나?]
아닙니다. 차원을 견주어 그런 곡면이 있다는 것만 알 수 있고, 구체적인 방정식은 나오지 않습니다. 대신 그런 $[F]$ 전체가 조밀한 열린집합이라는 더 강한 결론을 줍니다. $\mathbb{P}(S_4)$에서 직선을 품는 $[F]$는 차원이 $33$ 이하인 닫힌집합 안에 모두 들어갑니다.
:::
