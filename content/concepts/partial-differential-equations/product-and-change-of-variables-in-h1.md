---
title: 약한 도함수의 곱과 변수변환
title_en: Products and Change of Variables in H¹
aliases: [약한 도함수의 곱의 법칙, 소볼레프 공간의 좌표변환, 디리클레 에너지의 등각 불변, product rule for weak derivatives, coordinate transformation in Sobolev spaces, conformal invariance of the Dirichlet energy]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "35A30"]
level: undergrad
summary: 𝐇¹ 의 원소에 도함수가 유계인 함수를 곱하거나 좌표를 바꾸면 다시 𝐇¹ 의 원소가 되고 보통의 공식이 성립한다. 좌표를 바꿀 때 에너지의 계수 행렬이 어떻게 바뀌는지 계산하고, 직교변환과 늘이기와 평면의 등각사상에서 에너지가 어떻게 되는지 본다.
requires: [weak-derivative, weak-derivatives-of-classical-functions, sobolev-space-h1, local-approximation-in-h1, mollification-in-l2, multiplication-operators-on-l2-of-an-open-set, change-of-variables-in-l2, restriction-and-zero-extension-in-l2, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, integral-on-an-open-set, change-of-variables-on-open-sets, diffeomorphism-of-open-sets, chain-rule-for-total-derivative, jacobian-matrix, determinant, determinant-of-product, transpose, invertible-matrix, orthogonal-matrix, rules-for-k-times-continuously-differentiable-maps, matrix-vector-product]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "2.1 Function spaces, Theorem 2.2 (pp.15–16)"
    checked: original
    note: "Theorem 2.2 는 도함수가 유계인 미분동형이 소볼레프 공간 사이의 유계인 전단사를 준다는 것이고 (2)에 해당한다. 출처는 증명을 다른 책에 미루고, 도함수의 연쇄법칙은 보통의 것에서 조밀성으로 얻을 수 있다고만 적는다."
  - ref: dionne-partial-differential-equations
    loc: "Sobolev Spaces on Manifolds 절, 명제 sob_cv (sobolev.tex:2150–2175), W^{k,p} spaces 절의 Dense Subsets 소절, 명제 sob_T_dd_wkp (sobolev.tex:1153–1162)"
    checked: original
    note: "명제 sob_cv 의 둘째 부분은 유계 열린집합 사이의 k번 연속미분가능한 미분동형에서, k번 이하의 편도함수가 모두 유계이면 W^{k,p} 사이의 동형이 된다는 것이다. 출처는 증명을 다른 책에 미룬다. 이 항목은 k = 1, p = 2 인 경우를 유계가 아닐 수도 있는 열린집합에서 말하고, 매끄럽게 한 함수를 변환한 뒤 극한을 취해 증명한다. 명제 sob_T_dd_wkp 는 매끄러운 시험함수를 곱하는 사상이 W^{k,p} 에서 유계라는 것이고, (1)은 k = 1, p = 2 인 경우를 유계인 연속미분가능한 함수로 넓힌 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $\Omega'$은 $\mathbb{R}^n$의 열린집합이다. $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathsf{D}_j u$와 $\mathsf{D}u$는 [[weak-derivative|약한 도함수]], $\mathsf{M}_g$와 행렬값 함수를 곱하는 작용소 $\mathsf{M}_A$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]], $J_\Omega f$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이다. 직선 조건은 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 것이고, 당김 $T^*$와 $|\det DT|$는 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 것이다. $DT(x)$는 $(i, j)$ 성분이 $\partial_j T_i(x)$인 [[jacobian-matrix|야코비 행렬]]이고, 전치를 $DT(x)^T$, 역행렬을 $DT(x)^{-1}$, 역행렬의 전치를 $DT(x)^{-T}$로 쓴다.

1. (곱) $\eta : \Omega \to \mathbb{R}$가 연속미분가능하고 $\eta$와 $\partial_j\eta$가 유계라 하자. $u \in \mathbf{L}^2(\Omega)$이고 $\mathsf{D}_j u$가 있으면 $\mathsf{D}_j(\mathsf{M}_\eta u)$도 있고
   $$
   \mathsf{D}_j(\mathsf{M}_\eta u) = \mathsf{M}_\eta(\mathsf{D}_j u) + \mathsf{M}_{\partial_j\eta} u
   $$
   이다. 따라서 $\eta$와 모든 편도함수가 유계이면 $\mathsf{M}_\eta$는 $\mathbf{H}^1(\Omega)$에서 자신으로의 유계 작용소이다.
2. (변수변환) $T : \Omega \to \Omega'$이 $1$번 연속미분가능한 미분동형이고 $DT$의 모든 성분이 $\Omega$에서, 역함수 $T^{-1}$의 야코비 행렬 $D(T^{-1})$의 모든 성분이 $\Omega'$에서 유계라 하자. 그러면 $|\det DT|$는 두 양수 사이에 있다. $v \in \mathbf{H}^1(\Omega')$이면 $T^*v \in \mathbf{H}^1(\Omega)$이고
   $$
   \mathsf{D}_i(T^*v) = \sum_{j=1}^{n} \mathsf{M}_{\partial_i T_j} T^*(\mathsf{D}_j v)
   $$
   이다. $T^*$를 성분마다 쓰면 $\mathsf{D}(T^*v) = \mathsf{M}_{DT^T}\,T^*(\mathsf{D}v)$이다. $T^*$는 $\mathbf{H}^1(\Omega')$에서 $\mathbf{H}^1(\Omega)$로의 선형 전단사이고, $T^*$와 그 역 $(T^{-1})^*$은 $\mathbf{H}^1$의 노름에 대하여 유계이다.
3. (에너지의 변환) $T$가 (2)와 같고, $A$의 모든 성분이 $\Omega'$에서 유계이고 상자마다 적분가능한 $n \times n$ 행렬값 함수라 하자. $x \in \Omega$에서
   $$
   \begin{aligned}
   B(x) &= |\det DT(x)|\,DT(x)^{-1} \\
   &\quad \cdot A(T(x))\,DT(x)^{-T}
   \end{aligned}
   $$
   로 두면 $B$의 성분도 유계이고 상자마다 적분가능하며, 모든 $v, w \in \mathbf{H}^1(\Omega')$에서
   $$
   \begin{aligned}
   &\langle \mathsf{M}_A\mathsf{D}v, \mathsf{D}w \rangle \\
   &\quad = \langle \mathsf{M}_B\mathsf{D}(T^*v), \mathsf{D}(T^*w) \rangle
   \end{aligned}
   $$
   이다.
4. (특별한 변환) $T : \Omega \to \Omega'$이 미분동형이고 $v \in \mathbf{H}^1(\Omega')$이라 하자.
   - (i) $Q$가 직교행렬이고 $b \in \mathbb{R}^n$이며 $T(x) = Qx + b$이면 $\lVert \mathsf{D}(T^*v) \rVert = \lVert \mathsf{D}v \rVert$이고 $\lVert T^*v \rVert_{\mathbf{H}^1} = \lVert v \rVert_{\mathbf{H}^1}$이다.
   - (ii) $s > 0$이고 $T(x) = sx + b$이면 $\mathsf{D}_j(T^*v) = s\,T^*(\mathsf{D}_j v)$이고 $\lVert \mathsf{D}(T^*v) \rVert^2 = s^{2-n}\lVert \mathsf{D}v \rVert^2$이다.
   - (iii) $n = 2$이고 $T$가 (2)와 같으며, 모든 $x \in \Omega$에서 $DT(x)^T DT(x) = \mu(x)I_2$인 양수 $\mu(x)$가 있으면 $\lVert \mathsf{D}(T^*v) \rVert = \lVert \mathsf{D}v \rVert$이다.
5. (이은 자리가 있는 함수를 곱하기) $\eta : \Omega \to \mathbb{R}$가 유계인 연속함수이고, $N$이 $\Omega$에서 뺄 수 있는 집합이며 모든 $k$에서 $k$번째 직선 조건을 만족하고, $\eta$가 $\Omega - N$에서 연속미분가능하며 모든 $\partial_k\eta$가 $\Omega - N$에서 유계라 하자. $u \in \mathbf{L}^2(\Omega)$이고 $\mathsf{D}_j u$가 있으면 (1)의 식이 성립한다.
:::

:::english
Let $\Omega$, $\Omega'$ be open subsets of $\mathbb{R}^n$. The space $\mathbf{H}^1(\Omega)$ is as in the entry on the Sobolev space, $\mathsf{D}_j u$ and $\mathsf{D}u$ as in the entry on weak derivatives, $\mathsf{M}_g$ and the operator $\mathsf{M}_A$ of multiplication by a matrix-valued function as in the entry on multiplication by bounded functions, and $J_\Omega f$ as in the entry on the space $\mathbf{L}^2$ of an open set. The line condition is as in the entry on weak derivatives of classical functions, and the pullback $T^*$ and $|\det DT|$ are as in the entry on change of variables in $\mathbf{L}^2$. Let $DT(x)$ be the Jacobian matrix, with $(i, j)$ entry $\partial_j T_i(x)$, and write $DT(x)^T$ for its transpose, $DT(x)^{-1}$ for its inverse and $DT(x)^{-T}$ for the transpose of the inverse.

1. (Products) Let $\eta : \Omega \to \mathbb{R}$ be continuously differentiable with $\eta$ and $\partial_j\eta$ bounded. If $u \in \mathbf{L}^2(\Omega)$ and $\mathsf{D}_j u$ exists, then $\mathsf{D}_j(\mathsf{M}_\eta u)$ exists and
   $$
   \mathsf{D}_j(\mathsf{M}_\eta u) = \mathsf{M}_\eta(\mathsf{D}_j u) + \mathsf{M}_{\partial_j\eta} u.
   $$
   Hence if $\eta$ and all its partial derivatives are bounded, $\mathsf{M}_\eta$ is a bounded operator from $\mathbf{H}^1(\Omega)$ to itself.
2. (Change of variables) Let $T : \Omega \to \Omega'$ be a once continuously differentiable diffeomorphism such that all entries of $DT$ are bounded on $\Omega$ and all entries of the Jacobian matrix $D(T^{-1})$ of the inverse function $T^{-1}$ are bounded on $\Omega'$. Then $|\det DT|$ lies between two positive numbers. If $v \in \mathbf{H}^1(\Omega')$, then $T^*v \in \mathbf{H}^1(\Omega)$ and
   $$
   \mathsf{D}_i(T^*v) = \sum_{j=1}^{n} \mathsf{M}_{\partial_i T_j} T^*(\mathsf{D}_j v).
   $$
   With $T^*$ applied to each component, $\mathsf{D}(T^*v) = \mathsf{M}_{DT^T}\,T^*(\mathsf{D}v)$. The map $T^*$ is a linear bijection from $\mathbf{H}^1(\Omega')$ to $\mathbf{H}^1(\Omega)$, and $T^*$ and its inverse $(T^{-1})^*$ are bounded for the norms of $\mathbf{H}^1$.
3. (Transformation of the energy) Let $T$ be as in (2), and let $A$ be an $n \times n$ matrix-valued function all of whose entries are bounded on $\Omega'$ and integrable on every box. For $x \in \Omega$ put
   $$
   \begin{aligned}
   B(x) &= |\det DT(x)|\,DT(x)^{-1} \\
   &\quad \cdot A(T(x))\,DT(x)^{-T}.
   \end{aligned}
   $$
   Then the entries of $B$ are also bounded and integrable on every box, and for all $v, w \in \mathbf{H}^1(\Omega')$
   $$
   \begin{aligned}
   &\langle \mathsf{M}_A\mathsf{D}v, \mathsf{D}w \rangle \\
   &\quad = \langle \mathsf{M}_B\mathsf{D}(T^*v), \mathsf{D}(T^*w) \rangle.
   \end{aligned}
   $$
4. (Special transformations) Let $T : \Omega \to \Omega'$ be a diffeomorphism and let $v \in \mathbf{H}^1(\Omega')$.
   - (i) If $Q$ is an orthogonal matrix, $b \in \mathbb{R}^n$ and $T(x) = Qx + b$, then $\lVert \mathsf{D}(T^*v) \rVert = \lVert \mathsf{D}v \rVert$ and $\lVert T^*v \rVert_{\mathbf{H}^1} = \lVert v \rVert_{\mathbf{H}^1}$.
   - (ii) If $s > 0$ and $T(x) = sx + b$, then $\mathsf{D}_j(T^*v) = s\,T^*(\mathsf{D}_j v)$ and $\lVert \mathsf{D}(T^*v) \rVert^2 = s^{2-n}\lVert \mathsf{D}v \rVert^2$.
   - (iii) If $n = 2$, $T$ is as in (2), and for every $x \in \Omega$ there is a positive number $\mu(x)$ with $DT(x)^T DT(x) = \mu(x)I_2$, then $\lVert \mathsf{D}(T^*v) \rVert = \lVert \mathsf{D}v \rVert$.
5. (Multiplying by functions with seams) Let $\eta : \Omega \to \mathbb{R}$ be a bounded continuous function, let $N$ be a negligible relatively closed subset of $\Omega$ satisfying the $k$-th line condition for all $k$, and let $\eta$ be continuously differentiable on $\Omega - N$ with all $\partial_k\eta$ bounded on $\Omega - N$. If $u \in \mathbf{L}^2(\Omega)$ and $\mathsf{D}_j u$ exists, then the formula in (1) holds.
:::

## 직관

보통의 미분에서 곱의 법칙과 연쇄법칙을 쓰듯이 약한 도함수에서도 쓰고 싶습니다. 곱에서는 $\eta\varphi$가 다시 시험함수이므로 정의에 바로 넣으면 됩니다.

좌표를 바꿀 때는 조심할 것이 있습니다. 길이를 늘이는 방향에서는 기울기가 줄고, 부피가 늘어난 곳은 더 큰 무게를 갖습니다. 두 효과를 모으면 에너지의 계수가 (3)의 $B$로 바뀝니다. 좌표를 바꾸는 일은 재료를 바꾸는 일과 같다고 읽을 수 있습니다. 균일한 재료도 찌그러진 좌표에서는 방향마다 다른 재료처럼 보입니다.

평면에서는 특별한 일이 생깁니다. 모든 방향을 같은 배율로 늘이는 사상에서는 기울기의 제곱이 줄어드는 만큼 넓이가 늘어 에너지가 그대로입니다. 공간에서는 부피가 더 많이 늘어서 에너지가 바뀝니다. (4)의 (ii)의 $s^{2-n}$이 그 차이입니다.

## 증명

:::idea
(1)은 시험함수 $\eta\varphi$를 쓴다. (2)는 $v$를 매끄럽게 한 함수에서 보통의 연쇄법칙을 쓰고, 시험함수가 $0$이 아닌 곳의 둘레에서만 극한을 취한다.
:::

:::hint
(3)에서 $T^*(\mathsf{D}v) = \mathsf{M}_{DT^{-T}}\mathsf{D}(T^*v)$이다. 여기서 $DT^{-T}$의 $x$에서의 값은 $DT(x)^{-T}$이다.
:::

:::hint
(5)에서는 $\eta\varphi$가 시험함수가 아니지만, 콤팩트 집합 밖에서 $0$인 $\mathbf{H}^1(\Omega)$의 원소를 주므로 매끄러운 시험함수로 어림할 수 있다.
:::

:::proof
**(1).** $\varphi \in C_c^1(\Omega)$이면 $\eta\varphi \in C_c^1(\Omega)$이고 $\eta\partial_j\varphi = \partial_j(\eta\varphi) - \varphi\partial_j\eta$이다. 따라서
$$
\begin{aligned}
&\langle \mathsf{M}_\eta u, J_\Omega(\partial_j\varphi) \rangle = \langle u, J_\Omega(\eta\partial_j\varphi) \rangle \\
&\quad = -\langle \mathsf{D}_ju, J_\Omega(\eta\varphi) \rangle - \langle u, J_\Omega(\varphi\partial_j\eta) \rangle \\
&\quad = -\langle \mathsf{M}_\eta(\mathsf{D}_ju) + \mathsf{M}_{\partial_j\eta}u, J_\Omega\varphi \rangle
\end{aligned}
$$
이다. 유계라는 것은 $\mathsf{M}_\eta$와 $\mathsf{M}_{\partial_j\eta}$의 노름의 어림에서 나온다.

**(5).** $\varphi \in C_c^1(\Omega)$가 콤팩트 집합 $K$ 밖에서 $0$이라 하자. $\eta\varphi$는 $K$ 밖에서 $0$인 연속함수이고 $\Omega - N$에서 연속미분가능하며 편도함수가 유계이므로, 이미 아는 함수의 약한 도함수의 (2)의 (i)에 의해 $\psi = J_\Omega(\eta\varphi)$는 $\mathbf{H}^1(\Omega)$의 원소이고 $\mathsf{D}_j\psi = J_\Omega(\eta\partial_j\varphi) + J_\Omega(\varphi\partial_j\eta)$이다. [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (4)의 (ii)에 의해 $\psi$는 $\mathbf{H}^1(\Omega)$에서 $C_c^\infty(\Omega)$의 함수가 주는 원소로 어림된다. 그런 함수에서 성립하는 식 $\langle u, \mathsf{D}_j\psi \rangle = -\langle \mathsf{D}_ju, \psi \rangle$의 두 쪽은 $\psi$에 대하여 $\mathbf{H}^1(\Omega)$의 노름으로 연속이므로 이 $\psi$에서도 성립한다. 나머지는 (1)의 계산과 같다.

**(2).** 행렬식은 성분의 다항식이므로 $|\det DT|$는 유계이다. [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (1)에 의해 그 역수는 $|\det D(T^{-1})|$의 값이고 역시 유계이다. 그래서 𝐋² 에서의 변수변환의 (2)를 쓸 수 있다.

$\varphi \in C_c^1(\Omega)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. $T(K)$는 콤팩트이므로, $T(K) \subseteq V'$이고 폐포가 $\Omega'$에 포함되는 콤팩트 집합인 열린집합 $V'$이 있다. $V = T^{-1}(V')$으로 두면 $K \subseteq V$이다. $\varepsilon$이 작으면 $g = v^{[\varepsilon]}|_{V'}$은 매끄럽고 $g$와 $\partial_jg$는 $\mathcal{R}^2(V')$의 원소이다. $g \circ T$는 $V$에서 연속미분가능하고 [[chain-rule-for-total-derivative|연쇄법칙]]에 의해 $\partial_i(g \circ T) = \sum_j (\partial_jg \circ T)\partial_iT_j$이며, 오른쪽은 $\mathcal{R}^2(V)$의 원소이다. 이미 아는 함수의 약한 도함수의 (1)의 (i)에 의해
$$
\begin{aligned}
&\langle T_V^*J_{V'}g, J_V(\partial_i\varphi) \rangle \\
&\quad = -\sum_{j=1}^{n} \langle \mathsf{M}_{\partial_iT_j}T_V^*J_{V'}(\partial_jg), J_V\varphi \rangle
\end{aligned}
$$
이다. $T_V : V \to V'$은 $T$의 제한이고 $\varphi$는 $V$로 제한한 것이다. $\varphi$는 $K \subseteq V$ 밖에서 $0$이므로 $V$에서의 내적은 $\Omega$에서의 내적과 같다. $\varepsilon \to 0$으로 보내면 매끄러운 함수로 하는 안쪽 어림의 (2)의 (i)에 의해 $J_{V'}g$와 $J_{V'}(\partial_jg)$는 $\operatorname{res}_{V'}v$와 $\operatorname{res}_{V'}(\mathsf{D}_jv)$로 수렴한다. 변수변환의 (2)의 (iv)에 의해 $T_V^*\operatorname{res}_{V'} = \operatorname{res}_VT^*$이므로, 극한의 식은
$$
\begin{aligned}
&\langle T^*v, J_\Omega(\partial_i\varphi) \rangle \\
&\quad = -\sum_{j=1}^{n} \langle \mathsf{M}_{\partial_iT_j}T^*(\mathsf{D}_jv), J_\Omega\varphi \rangle
\end{aligned}
$$
이다. 이것이 보일 식이다. $T^*$는 $\mathbf{L}^2$에서 유계이고 $\partial_iT_j$는 유계이므로 $T^*$는 $\mathbf{H}^1$의 노름에 대하여 유계이다. $T^{-1}$도 같은 가정을 만족하므로 $(T^{-1})^*$은 $\mathbf{H}^1(\Omega)$를 $\mathbf{H}^1(\Omega')$으로 보내고, 변수변환의 (2)의 (ii)에 의해 $T^*$의 역이다.

**(3).** $DT(x)^{-1}$은 $D(T^{-1})$의 $T(x)$에서의 값이므로 그 성분은 유계인 연속함수이다. 𝐋² 에서의 변수변환의 (2)의 (iii)에 의해 $A \circ T$의 성분은 유계이고 상자마다 적분가능하므로 $B$의 성분도 그렇다. (2)의 식의 양쪽에 $DT^{-T}$를 곱하면 $T^*(\mathsf{D}v) = \mathsf{M}_{DT^{-T}}\mathsf{D}(T^*v)$이다. 변수변환의 (2)의 (i)과 (iii)에 의해
$$
\begin{aligned}
&\langle \mathsf{M}_A\mathsf{D}v, \mathsf{D}w \rangle \\
&\ = \langle \mathsf{M}_{|\det DT|}\mathsf{M}_{A \circ T}T^*(\mathsf{D}v), T^*(\mathsf{D}w) \rangle
\end{aligned}
$$
이고, 이 식을 넣은 뒤 곱하는 작용소의 (5)의 (i)로 $DT^{-T}$를 왼쪽으로 옮기면 $\langle \mathsf{M}_B\mathsf{D}(T^*v), \mathsf{D}(T^*w) \rangle$이 된다.

**(4).** (i) $A = I_n$이면 $B = Q^{-1}Q^{-T} = I_n$이고, 변수변환의 (3)에 의해 $\lVert T^*v \rVert = \lVert v \rVert$이다. (ii) 첫 식은 (2)이고, 변수변환의 (3)에 의해 $\lVert T^*(\mathsf{D}_jv) \rVert^2 = s^{-n}\lVert \mathsf{D}_jv \rVert^2$이다. (iii) $|\det DT(x)|^2 = \det(\mu(x)I_2) = \mu(x)^2$이므로 $|\det DT(x)| = \mu(x)$이고, $DT(x)^{-1}DT(x)^{-T} = (DT(x)^TDT(x))^{-1} = \mu(x)^{-1}I_2$이다. 따라서 $A = I_2$이면 $B = I_2$이다.
:::

## 예시와 반례

:::example[극좌표에서의 에너지]
$T(r, t) = (r\cos t, r\sin t)$를 $\Omega = (1, 2) \times (0, 2\pi)$에서 보고, $v$는 연속미분가능하고 편도함수가 유계인 함수가 준다고 합시다. $|\det DT| = r$이고 $DT^TDT$는 대각성분이 $1$, $r^2$인 대각행렬이므로, $A = I_2$일 때 $B$는 대각성분이 $r$, $1/r$인 대각행렬입니다. 그래서 $f = v \circ T$이면 에너지는
$$
\int_1^2\int_0^{2\pi} \Bigl(r(\partial_rf)^2 + \frac{1}{r}(\partial_tf)^2\Bigr)dt\,dr
$$
입니다. 상상한 재료는 안쪽일수록 회전 방향으로 잘 통하고 반지름 방향으로 잘 통하지 않는 재료입니다.
:::

:::example[고리를 직사각형으로 펴기]
$T(s, t) = (e^s\cos t, e^s\sin t)$는 $(0, \ln 2) \times (0, 2\pi)$에서, 고리 $1 < \lVert x \rVert < 2$에서 선분을 뺀 열린집합으로의 미분동형입니다. $DT^TDT = e^{2s}I_2$이므로 (4)의 (iii)에 의해 에너지가 같습니다. $v(x) = \ln\lVert x \rVert$는 $s$가 되고, 직사각형에서의 에너지는 넓이인 $2\pi\ln 2$입니다. 고리에서 바로 계산해도 $2\pi\int_1^2 \rho^{-2}\rho\,d\rho = 2\pi\ln 2$입니다.
:::

:::example[평면의 반전]
$R > 0$이고 $T(x) = R^2x/\lVert x \rVert^2$이면 $DT(x)^TDT(x) = R^4\lVert x \rVert^{-4}I_2$입니다. $T$는 고리 $R^2/b < \lVert x \rVert < R$을 고리 $R < \lVert x \rVert < b$로 보내고, 에너지를 바꾸지 않습니다. 원 안쪽의 모양과 바깥쪽의 모양을 같은 에너지로 맞바꿉니다.
:::

:::counterexample[도함수가 유계가 아닌 함수를 곱하기]
$\Omega = (0, 1)$이고 $\eta(x) = \sqrt{x}$, $u = J_\Omega 1$이라 합시다. $\eta$는 유계이지만 $\eta'(x) = \frac{1}{2\sqrt{x}}$의 제곱의 적분은 $\infty$이므로 $\mathsf{M}_\eta u$에는 약한 도함수가 없습니다. $\eta'$이 유계라는 가정 없이는 $\mathbf{H}^1(\Omega)$을 벗어날 수 있습니다.
:::

## 확인 질문

:::check[$n = 3$에서 물체를 두 배로 키우면 에너지는 몇 배가 되는가?]
$\Omega' = 2\Omega$이고 $T(x) = 2x$라 합시다. (4)의 (ii)에 의해 $\lVert \mathsf{D}v \rVert^2 = 2^{n-2}\lVert \mathsf{D}(T^*v) \rVert^2$이고 $n = 3$이면 $2$배입니다. 모양의 높이는 그대로 두고 가로로만 늘인 경우입니다.
:::

:::check[$u \in \mathbf{H}^1(\Omega)$이고 $\eta \in C_c^1(\Omega)$이면 $\mathsf{M}_\eta u$는 시험함수로 어림되는가?]
그렇습니다. (1)에 의해 $\mathsf{M}_\eta u \in \mathbf{H}^1(\Omega)$이고, $\eta$가 콤팩트 집합 $K$ 밖에서 $0$이면 $\operatorname{res}_{\Omega - K}(\mathsf{M}_\eta u) = 0$입니다. 매끄러운 함수로 하는 안쪽 어림의 (4)의 (ii)를 쓰면 $C_c^\infty(\Omega)$의 함수가 주는 원소가 $\mathbf{H}^1(\Omega)$에서 $\mathsf{M}_\eta u$로 수렴합니다.
:::
