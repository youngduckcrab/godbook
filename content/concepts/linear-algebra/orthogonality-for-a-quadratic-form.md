---
title: 이차형식에 관한 직교와 쪼개기
title_en: Orthogonality with Respect to a Quadratic Form
aliases: [이차형식에 관한 직교 여공간, 이차형식의 쪼개기, orthogonal complement with respect to a quadratic form, orthogonal splitting]
kind: theorem
field: linear-algebra
msc: ["11E04", "15A63"]
level: undergrad
summary: 이차형식을 부분공간 W 로 제한한 것이 비퇴화이면 전체 공간은 W 와, W 의 모든 벡터와 쌍선형 범함수의 값이 0 인 벡터 전체로 쪼개진다. 값이 0 이 아닌 벡터 하나로도 이렇게 쪼갤 수 있다. 두 조각이 각각 동치이면 전체도 동치이다.
proof: full
requires: [linear-maps-over-a-field, field, characteristic-of-a-ring, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, bilinear-map-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, basis-extension-over-a-field, subspace-sum-over-a-field, standard-inner-product, orthogonal-complement]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "1.1절 Quadratic Spaces and Modules, 1.1.2소절 Quadratic Modules, Example 1.20 앞의 본문, p.8; 1.2절 Orthogonal splittings and orthogonal groups, Definition 1.25, Lemma 1.27, Lemma 1.28, Theorem 1.29, Example 1.30, p.9–10"
    checked: original
    note: "p.8 의 본문과 Definition 1.25 의 b)가 이 항목의 Orth_q(W) 이고(출처는 b 에 관한 orthogonal complement 라 하고 위첨자 ⟂ 로 쓴다), (2)는 Theorem 1.29 의 c)를 체 위의 유한차원 공간에 쓴 것이다. 증명의 길도 Theorem 1.29 의 b)와 같다. (4)는 Lemma 1.28 과 겹친다. 출처는 Lemma 1.28 의 증명을 연습으로 남긴다. (7)은 Lemma 1.27 의 사상을 두 조각에서 만드는 방법과 같다. Theorem 1.29 의 d)는 q 가 비퇴화이면 모든 W 에서 두 차원의 합이 전체의 차원이라는 것이고, 이 항목은 그것을 싣지 않는다. 반례 '쪼개지지 않는 부분공간' 은 Example 1.30 이 적는 부분공간과 같은 현상이다."
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms 절, Orthogonality 소절, Definition ortho_compl, Proposition ortho_compl_properties 의 (iv), blueprint/src/quadratic_forms.tex:60–64, 111–127"
    checked: original
    note: "Proposition ortho_compl_properties 는 전체가 비퇴화라는 가정 아래에서 q|_W 가 비퇴화인 것과 q|_Orth 가 비퇴화인 것이 같고, 그때 공간이 쪼개진다고 적는다((2), (4)). 증명은 다른 책을 인용한다."
  - ref: mathlib4-quadratic-forms
    loc: "orthogonal, isCompl_span_singleton_orthogonal, isCompl_orthogonal_of_restrict_nondegenerate, restrict_nondegenerate_orthogonal_spanSingleton, LinearAlgebra/BilinearForm/Orthogonal.lean:105, 143–147, 268–271, 319–323"
    checked: original
    note: "isCompl_orthogonal_of_restrict_nondegenerate 가 (2), isCompl_span_singleton_orthogonal 이 (5), restrict_nondegenerate_orthogonal_spanSingleton 이 (4)를 (5)의 W 에 쓴 것에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $V$는 $F$ 위의 유한차원 벡터공간이며 $q$는 $V$ 위의 이차형식이다. 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 생성 $\operatorname{span}_F$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 이차형식, $b_q$, 제한 $q|_W$는 [[quadratic-form-over-a-field|체 위의 이차형식]]의 것이고, 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 부분공간의 합 $W + U$는 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 것이다.

$x, y \in V$가 **$q$에 관하여 직교한다**(orthogonal with respect to $q$)는 것은 정확히 $b_q(x, y) = 0$일 때이다. $V$의 부분공간 $W$에 대하여
$$
\begin{aligned}
&\operatorname{Orth}_q(W) \\
&\quad = \{v \in V : \text{모든 } w \in W\text{에서} \\
&\qquad\quad b_q(v, w) = 0\}
\end{aligned}
$$
으로 쓴다. 다음이 성립한다. $W$는 $V$의 부분공간이다.

1. (부분공간) $\operatorname{Orth}_q(W)$는 $V$의 부분공간이다. $W = \operatorname{span}_F(w_1, \dots, w_r)$이면 $v \in \operatorname{Orth}_q(W)$인 것은 정확히 모든 $j \in \{1, \dots, r\}$에서 $b_q(v, w_j) = 0$일 때이다. $\operatorname{Orth}_q(\{0_V\}) = V$이고, $q$가 비퇴화인 것은 정확히 $\operatorname{Orth}_q(V) = \{0_V\}$일 때이다.
2. (쪼개기) $q|_W$가 비퇴화이면 $W \cap \operatorname{Orth}_q(W) = \{0_V\}$이고 $W + \operatorname{Orth}_q(W) = V$이다. 따라서 모든 $v \in V$는 $v = w + u$($w \in W$, $u \in \operatorname{Orth}_q(W)$)로 한 가지로만 쓰이고,
   $$
   \begin{aligned}
   &\dim_F \operatorname{Orth}_q(W) \\
   &\quad = \dim_F V - \dim_F W
   \end{aligned}
   $$
   이다.
3. (값) $w \in W$이고 $u \in \operatorname{Orth}_q(W)$이면 $q(w + u) = q(w) + q(u)$이다.
4. (남은 조각) $q|_W$가 비퇴화이면, $q$가 비퇴화인 것은 정확히 $q$를 $\operatorname{Orth}_q(W)$로 제한한 것이 비퇴화일 때이다.
5. (벡터 하나) $v \in V$이고 $q(v) \ne 0$이면, $W = \operatorname{span}_F(v)$는 $1$차원이고 $q|_W$는 비퇴화이다. 따라서 (2)–(4)가 이 $W$에 성립하고, $\dim_F \operatorname{Orth}_q(W) = \dim_F V - 1$이다. $x \in V$를 (2)와 같이 쪼갤 때 $W$의 원소는 $q(v)^{-1} b_q(x, v)\, v$이다.
6. (동형사상) $q'$이 $F$ 위의 유한차원 벡터공간 $V'$ 위의 이차형식이고, $T : V' \to V$가 모든 $x \in V'$에서 $q(Tx) = q'(x)$인 동형사상이라 하자. $W'$이 $V'$의 부분공간이고 $W = \{Tx : x \in W'\}$이면
   $$
   \begin{aligned}
   &\operatorname{Orth}_q(W) \\
   &\quad = \{Tx : x \in \operatorname{Orth}_{q'}(W')\}
   \end{aligned}
   $$
   이다. 따라서 $q|_W$는 $q'|_{W'}$과 동치이고, $q$를 $\operatorname{Orth}_q(W)$로 제한한 것은 $q'$을 $\operatorname{Orth}_{q'}(W')$으로 제한한 것과 동치이다.
7. (조각의 동치 붙이기) $q'$이 $F$ 위의 유한차원 벡터공간 $V'$ 위의 이차형식이라 하자. $W$, $U$가 $V$의 부분공간이고 $W'$, $U'$이 $V'$의 부분공간이며 다음을 만족한다고 하자.
   - $W \cap U = \{0_V\}$, $W + U = V$이고 $U \subseteq \operatorname{Orth}_q(W)$이다.
   - $W' \cap U' = \{0_{V'}\}$, $W' + U' = V'$이고 $U' \subseteq \operatorname{Orth}_{q'}(W')$이다.
   - $q|_W$와 $q'|_{W'}$이 동치이고, $q|_U$와 $q'|_{U'}$이 동치이다.

   그러면 $q$와 $q'$은 동치이다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$, let $V$ be a finite-dimensional vector space over $F$ and let $q$ be a quadratic form on $V$.

Vectors $x, y \in V$ are **orthogonal with respect to $q$** if and only if $b_q(x, y) = 0$. For a subspace $W$ of $V$ we write
$$
\begin{aligned}
&\operatorname{Orth}_q(W) \\
&\quad = \{v \in V : b_q(v, w) = 0 \\
&\qquad\quad \text{for all } w \in W\}.
\end{aligned}
$$
The following hold. Here $W$ is a subspace of $V$.

1. (Subspace) $\operatorname{Orth}_q(W)$ is a subspace of $V$. If $W = \operatorname{span}_F(w_1, \dots, w_r)$, then $v \in \operatorname{Orth}_q(W)$ if and only if $b_q(v, w_j) = 0$ for all $j \in \{1, \dots, r\}$. We have $\operatorname{Orth}_q(\{0_V\}) = V$, and $q$ is nondegenerate if and only if $\operatorname{Orth}_q(V) = \{0_V\}$.
2. (Splitting) If $q|_W$ is nondegenerate, then $W \cap \operatorname{Orth}_q(W) = \{0_V\}$ and $W + \operatorname{Orth}_q(W) = V$. Hence every $v \in V$ is written in exactly one way as $v = w + u$ with $w \in W$ and $u \in \operatorname{Orth}_q(W)$, and
   $$
   \begin{aligned}
   &\dim_F \operatorname{Orth}_q(W) \\
   &\quad = \dim_F V - \dim_F W.
   \end{aligned}
   $$
3. (Values) If $w \in W$ and $u \in \operatorname{Orth}_q(W)$, then $q(w + u) = q(w) + q(u)$.
4. (The remaining piece) If $q|_W$ is nondegenerate, then $q$ is nondegenerate if and only if the restriction of $q$ to $\operatorname{Orth}_q(W)$ is nondegenerate.
5. (One vector) If $v \in V$ and $q(v) \ne 0$, then $W = \operatorname{span}_F(v)$ is one-dimensional and $q|_W$ is nondegenerate. Hence (2)–(4) hold for this $W$, and $\dim_F \operatorname{Orth}_q(W) = \dim_F V - 1$. When $x \in V$ is split as in (2), the element of $W$ is $q(v)^{-1} b_q(x, v)\, v$.
6. (Isomorphisms) Let $q'$ be a quadratic form on a finite-dimensional vector space $V'$ over $F$ and let $T : V' \to V$ be an isomorphism with $q(Tx) = q'(x)$ for all $x \in V'$. If $W'$ is a subspace of $V'$ and $W = \{Tx : x \in W'\}$, then
   $$
   \begin{aligned}
   &\operatorname{Orth}_q(W) \\
   &\quad = \{Tx : x \in \operatorname{Orth}_{q'}(W')\}.
   \end{aligned}
   $$
   Hence $q|_W$ is equivalent to $q'|_{W'}$, and the restriction of $q$ to $\operatorname{Orth}_q(W)$ is equivalent to the restriction of $q'$ to $\operatorname{Orth}_{q'}(W')$.
7. (Gluing equivalences of pieces) Let $q'$ be a quadratic form on a finite-dimensional vector space $V'$ over $F$. Let $W$, $U$ be subspaces of $V$ and $W'$, $U'$ subspaces of $V'$ satisfying the following.
   - $W \cap U = \{0_V\}$, $W + U = V$ and $U \subseteq \operatorname{Orth}_q(W)$.
   - $W' \cap U' = \{0_{V'}\}$, $W' + U' = V'$ and $U' \subseteq \operatorname{Orth}_{q'}(W')$.
   - $q|_W$ and $q'|_{W'}$ are equivalent, and $q|_U$ and $q'|_{U'}$ are equivalent.

   Then $q$ and $q'$ are equivalent.
:::

## 직관

평면에서 직선 하나를 정하면 그 직선에 수직인 직선이 있고, 모든 벡터를 두 방향으로 쪼갤 수 있습니다. 내적 대신 $b_q$를 써서 수직을 정해도 거의 같은 일이 됩니다. 다만 $q$의 값은 $0$이나 음수일 수도 있고 순서가 없는 체의 원소일 수도 있어서, $0$이 아닌데도 자기 자신과 수직인 벡터가 생길 수 있습니다. $x_1^2 - x_2^2$에서 $(1, 1)$이 그렇습니다. 그런 벡터로 만든 직선은 자기의 수직 방향 안에 들어가 버려 쪼개기에 쓸 수 없습니다.

(2)는 이 문제가 없을 조건을 말합니다. $q$를 $W$로 제한한 것이 비퇴화이면 됩니다. $v$를 쪼개려면 $W$ 안에서 $v$의 그림자 노릇을 할 $w$를 찾아야 합니다. $W$의 벡터가 보기에 $w$와 $v$가 똑같으면, 곧 모든 $z \in W$에서 $b_q(w, z) = b_q(v, z)$이면 됩니다. $q|_W$가 비퇴화이면 그런 $w$가 꼭 하나 있습니다.

(7)은 거꾸로 붙이는 쪽입니다. 서로 간섭하지 않는 두 조각에서 따로 변수를 바꾼 것을 합치면 전체의 변수 바꾸기가 됩니다.

## 증명

:::idea
$v$를 쪼개려면 $W$ 위의 범함수 $b_q(v, \cdot)$를 $W$의 벡터로 나타내면 된다. 비퇴화 이차형식의 (4)가 그 벡터를 준다. 나머지는 이 쪼개기에서 나온다.
:::

:::hint
$W$의 벡터 $z$에서의 값이 $b_q(v, z)$인 함수는 $W$ 위의 선형 범함수이다. $q|_W$가 비퇴화이면 이것을 어떻게 쓸 수 있는가?
:::

:::hint
(4)에서는 $x = w + u$로 쪼개고, $W$의 벡터와 짝지은 값과 $\operatorname{Orth}_q(W)$의 벡터와 짝지은 값을 따로 본다.
:::

:::proof
"이차형식의 ($n$)"은 [[quadratic-form-over-a-field|체 위의 이차형식]]의 번호이고, "비퇴화의 ($n$)"은 [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 번호이다. $U_0 = \operatorname{Orth}_q(W)$로 쓴다. 부분공간은 모두 유한차원이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)).

**(1)** 모든 $w \in W$에서 $b_q(0_V, w) = 0$이고, $b_q(v, w) = b_q(v', w) = 0$이면 $b_q(v + v', w) = 0$, $b_q(cv, w) = 0$이므로 $U_0$은 부분공간이다. $W$의 원소는 $w_1, \dots, w_r$의 일차결합이므로 [[bilinear-map-over-a-field|쌍선형사상]]의 (2)에 의해 둘째 문장이 성립한다. $b_q(v, 0_V) = 0$이므로 $\operatorname{Orth}_q(\{0_V\}) = V$이다. 마지막 문장은 비퇴화의 정의이다.

**(2)** 이차형식의 (6)의 (i)에 의해 $W$ 위에서 $b_{q|_W}$는 $b_q$의 제한이다. $w \in W \cap U_0$이면 모든 $z \in W$에서 $b_q(w, z) = 0$이므로 $q|_W$의 비퇴화성에 의해 $w = 0_V$이다. $v \in V$라 하자. $z \in W$에서의 값이 $b_q(v, z)$인 함수 $f$는 $W$ 위의 선형 범함수이다. 비퇴화의 (4)를 $q|_W$에 쓰면 모든 $z \in W$에서 $b_q(v, z) = b_q(w, z)$인 $w \in W$가 있다. 그러면 모든 $z \in W$에서 $b_q(v - w, z) = 0$이므로 $v - w \in U_0$이고 $v = w + (v - w) \in W + U_0$이다. 한 가지로만 쓰인다는 것과 차원의 식은 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 (4)의 (iii)과 (5)의 (iii)이다.

**(3)** $b_q(w, u) = 0$이므로 이차형식의 (2)에 의해 $q(w + u) = q(w) + q(u)$이다.

**(4)** $q$가 비퇴화이고 $u \in U_0$이 모든 $u' \in U_0$에서 $b_q(u, u') = 0$이라 하자. 모든 $v \in V$를 (2)에 의해 $v = w + u'$으로 쓰면 $b_q(u, v) = b_q(u, w) + b_q(u, u') = 0$이다. 따라서 $u = 0_V$이고 $q|_{U_0}$은 비퇴화이다. 거꾸로 $q|_{U_0}$이 비퇴화이고 $x \in V$가 모든 $y \in V$에서 $b_q(x, y) = 0$이라 하자. $x = w + u$($w \in W$, $u \in U_0$)로 쓴다. $z \in W$이면 $0 = b_q(x, z) = b_q(w, z)$이므로 $q|_W$의 비퇴화성에 의해 $w = 0_V$이다. $u' \in U_0$이면 $0 = b_q(x, u') = b_q(u, u')$이므로 $u = 0_V$이다. 그래서 $x = 0_V$이다.

**(5)** $q(0_V) = 0$이므로 $v \ne 0_V$이고 $W$는 $1$차원이다([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)과 [[dimension-over-a-field|체 위의 차원]]의 (4)). $W$의 기저 $v$에 관한 $q|_W$의 대칭행렬은 $1 \times 1$ 행렬 $(q(v))$이고 그 행렬식은 $q(v) \ne 0$이므로 비퇴화의 (1)의 (i)에 의해 $q|_W$는 비퇴화이다. $c = q(v)^{-1} b_q(x, v)$이면 $b_q(x - cv, v) = b_q(x, v) - c\,q(v) = 0$이므로 (1)에 의해 $x - cv \in U_0$이다. (2)에 의해 쪼개기는 하나뿐이다.

**(6)** $x \in V'$이라 하자. [[equivalent-quadratic-forms|이차형식의 동치]]의 (2)에 의해 모든 $z \in W'$에서 $b_q(Tx, Tz) = b_{q'}(x, z)$이다. $W$의 원소는 모두 $z \in W'$으로 $Tz$ 꼴이므로 $Tx \in \operatorname{Orth}_q(W)$인 것은 정확히 $x \in \operatorname{Orth}_{q'}(W')$일 때이다. $T$가 전사이므로 식이 성립한다. $T$를 $W'$으로 제한하고 공역을 $W$로 한 것과, $\operatorname{Orth}_{q'}(W')$으로 제한하고 공역을 $\operatorname{Orth}_q(W)$로 한 것은 단사이고 전사인 선형사상이며 $q'$의 값을 $q$의 값으로 옮긴다.

**(7)** $T_1 : W' \to W$와 $T_2 : U' \to U$를 동치를 주는 동형사상이라 하자. $x \in V'$은 체 위의 부분공간의 합과 교집합의 (4)의 (iii)에 의해 $x = w + u$($w \in W'$, $u \in U'$)로 한 가지로만 쓰이므로 $Tx = T_1w + T_2u$로 함수 $T : V' \to V$를 정한다. $x = w + u$, $x' = w' + u'$, $c \in F$이면 $x + x' = (w + w') + (u + u')$, $cx = cw + cu$이므로 $T$는 선형사상이다. $Tx = 0_V$이면 $W \cap U = \{0_V\}$이므로 $T_1w = T_2u = 0_V$이고 $w = u = 0_{V'}$이다. $T_1$과 $T_2$가 전사이고 $W + U = V$이므로 $T$는 전사이다. (3)의 계산에 의해
$$
\begin{aligned}
q(Tx) &= q(T_1w) + q(T_2u) \\
&= q'(w) + q'(u) = q'(x)
\end{aligned}
$$
이다. 둘째 등호는 $T_1$과 $T_2$의 성질이고, 첫째와 셋째는 $T_2u \in \operatorname{Orth}_q(W)$와 $u \in \operatorname{Orth}_{q'}(W')$이다.
:::

## 예시와 반례

:::example[벡터 하나로 쪼개기]
$\mathbb{Q}^2$ 위의 $q(x) = x_1^2 + 6x_1x_2 + 4x_2^2$에서 $v = e_1$이면 $q(v) = 1$이고 $b_q(x, e_1) = x_1 + 3x_2$입니다. 따라서 $\operatorname{Orth}_q(\operatorname{span}_{\mathbb{Q}}(e_1)) = \operatorname{span}_{\mathbb{Q}}((-3, 1))$입니다. $(0, 1) = 3e_1 + (-3, 1)$이고, (3)대로 $q(0, 1) = 4$는 $q(3, 0) + q(-3, 1) = 9 + (-5)$입니다.
:::

:::example[표준내적의 경우]
$F = \mathbb{R}$이고 $q(x) = x_1^2 + \cdots + x_n^2$이면 $b_q$는 [[standard-inner-product|표준내적]]입니다. 이때 $\operatorname{Orth}_q(W)$는 [[orthogonal-complement|직교 여공간]] $W^\perp$와 같습니다. $0$이 아닌 벡터에서 $q$의 값이 모두 양수이므로 모든 부분공간 $W$에서 $q|_W$가 비퇴화이고, (2)를 언제나 쓸 수 있습니다.
:::

:::counterexample[쪼개지지 않는 부분공간]
$F^2$ 위의 $q(x) = x_1^2 - x_2^2$과 $W = \operatorname{span}_F((1, 1))$을 봅시다. $b_q(x, (1, 1)) = x_1 - x_2$이므로 $\operatorname{Orth}_q(W) = W$입니다. $W \cap \operatorname{Orth}_q(W) = W \ne \{0\}$이고 $W + \operatorname{Orth}_q(W) = W \ne F^2$입니다. $q$는 비퇴화이지만 $q|_W$가 퇴화하므로 (2)의 가정이 깨집니다.
:::

## 확인 질문

:::check[$W = V$이거나 $W = \{0_V\}$이면 (2)는 무엇을 말하는가?]
$W = \{0_V\}$이면 $q|_W$는 비퇴화이고 $\operatorname{Orth}_q(W) = V$이므로 $V = \{0_V\} + V$입니다. $W = V$이고 $q$가 비퇴화이면 $\operatorname{Orth}_q(V) = \{0_V\}$이므로 $V = V + \{0_V\}$입니다. 두 경우 모두 새로 얻는 것은 없습니다.
:::

:::check[$q$가 퇴화하고 $q|_W$가 비퇴화이면, $q$가 퇴화하게 하는 벡터는 어디에 있는가?]
$\operatorname{Orth}_q(W)$ 안에 있습니다. 모든 $y \in V$에서 $b_q(x, y) = 0$이면 특히 모든 $w \in W$에서 그렇기 때문입니다. (4)대로 $q$를 $\operatorname{Orth}_q(W)$로 제한한 것도 퇴화합니다.
:::
