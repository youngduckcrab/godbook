---
title: 공간 𝐇¹₀(Ω)
title_en: The Space H¹₀(Ω)
aliases: [경계에서 0 인 원소, 시험함수의 폐포, H10, Sobolev space with zero boundary values]
kind: definition
field: partial-differential-equations
msc: ["46E35", "35A15"]
level: undergrad
summary: "매끄러운 시험함수가 주는 원소들의 𝐇¹(Ω) 에서의 폐포를 𝐇¹₀(Ω) 로 정하고, 경계에서 0 이라는 말을 이 공간에 든다는 뜻으로 쓴다. 연속미분가능한 시험함수로 시작해도 같은 공간이고, 콤팩트 집합 밖에서 0 인 원소는 모두 여기에 들며, 경계의 항이 없는 부분적분이 성립한다. Ω 가 유계이고 공집합이 아니면 상수 1 은 이 공간에 들지 않는다."
requires: [open-set-in-metric-space, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, weak-derivative, sobolev-space-h1, interior-and-closure, separable-normed-space, hilbert-space, product-and-change-of-variables-in-h1, lipschitz-functions-of-l2-elements, mollification-in-l2, weak-derivatives-of-classical-functions, local-approximation-in-h1, attained-limits-in-closed-convex-sets, hyperbolic-cosine-and-sine]
sources:
  - ref: dionne-partial-differential-equations
    loc: "The W^{k,p}_0 spaces 절의 정의 (sobolev.tex:1590–1603), 명제 sob_w0_trad1 (sobolev.tex:1715–1722), 상수 1 이 들지 않는다는 예 (sobolev.tex:1879–1929), Dense Subsets 절, 명제 DDRRnDWkpV2 (sobolev.tex:1047–1050)와 유계 열린집합의 예 (sobolev.tex:952–984), Sobolev Spaces on Manifolds 절, 명제 sob_cv 의 둘째 부분 (sobolev.tex:2162–2173)"
    checked: original
    note: "출처는 매끄러운 시험함수의 폐포로 정의한다. 상수 1 에 관한 예를 출처는 적분의 수렴으로 보이고, 이 항목은 부분적분 (5)에서 얻는다. 명제 sob_w0_trad1 은 (1)의 (ii)에, 명제 sob_cv 의 둘째 부분은 (4)에 해당한다. 예시 'ℝⁿ 전체에서는 두 공간이 같다'는 명제 DDRRnDWkpV2 와 같은 대상이고, (7)의 마지막 문장은 유계 열린집합의 예에 해당한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1 Preliminaries: Sobolev and Hölder spaces, 성질 (S7) (p.5)"
    checked: original
    note: "출처는 매끄러운 시험함수의 폐포로 정의하고, 영역이 유계이고 립시츠이면 경계 자취가 0 인 원소 전체와 같다는 것을 증명 없이 적는다. 이 항목은 경계 자취를 쓰지 않는다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 5, Dirichlet Laplacian (pp.33–34)"
    checked: original
    note: "출처는 H¹₀(Ω) 를 경계의 둘레에서 0 인 매끄러운 함수의 공간을 같은 내적으로 완비화한 것으로 정하고, L² 에서 조밀하다고 적는다. (2)의 뒤의 문장에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 공집합이어도 된다. $C_c^1(\Omega)$와 $C_c^\infty(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{M}_\eta$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 것이다. 약한 도함수 $\mathsf{D}_ju$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$와 그 노름 $\lVert \cdot \rVert_{\mathbf{H}^1}$은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 것이다.

**공간 $\mathbf{H}^1_0(\Omega)$.** $\varphi \in C_c^\infty(\Omega)$가 주는 원소 $J_\Omega\varphi$ 전체의 집합의 $\mathbf{H}^1(\Omega)$에서의 [[interior-and-closure|폐포]]를 $\mathbf{H}^1_0(\Omega)$로 쓴다. 곧 $u \in \mathbf{H}^1(\Omega)$가 $\mathbf{H}^1_0(\Omega)$의 원소인 것은 정확히 모든 양수 $\varepsilon$에 대하여 $\lVert u - J_\Omega\varphi \rVert_{\mathbf{H}^1} < \varepsilon$인 $\varphi \in C_c^\infty(\Omega)$가 있을 때이다. 이때 $u$가 **$\Omega$의 경계에서 $0$이다**라고 말한다. 이 말은 경계의 점에서 $u$의 값을 읽는다는 뜻이 아니다.

다음이 성립한다.

1. (시험함수)
   - (i) $\varphi \in C_c^1(\Omega)$이면 $J_\Omega\varphi \in \mathbf{H}^1_0(\Omega)$이다. 따라서 $\mathbf{H}^1_0(\Omega)$는 $\varphi \in C_c^1(\Omega)$가 주는 원소 전체의 집합의 폐포이기도 하다.
   - (ii) $u \in \mathbf{H}^1(\Omega)$이고 $\Omega$에 포함되는 콤팩트 집합 $K$가 있어 $\operatorname{res}_{\Omega - K}u = 0$이면 $u \in \mathbf{H}^1_0(\Omega)$이다.
2. (힐베르트 공간) $\mathbf{H}^1_0(\Omega)$는 $\mathbf{H}^1(\Omega)$의 닫힌 부분공간이고, $\mathbf{H}^1(\Omega)$의 내적으로 [[separable-normed-space|가분]]인 [[hilbert-space|힐베르트 공간]]이다. $\mathbf{H}^1_0(\Omega)$는 $\mathbf{L}^2(\Omega)$에서 조밀하다.
3. (곱) 
   - (i) $\eta : \Omega \to \mathbb{R}$가 연속미분가능하고 $\eta$와 모든 $\partial_j\eta$가 유계이면, $u \in \mathbf{H}^1_0(\Omega)$일 때 $\mathsf{M}_\eta u \in \mathbf{H}^1_0(\Omega)$이다.
   - (ii) $\eta \in C_c^1(\Omega)$이면, $u \in \mathbf{H}^1(\Omega)$일 때 $\mathsf{M}_\eta u \in \mathbf{H}^1_0(\Omega)$이다.
4. (변수변환) $T : \Omega \to \Omega'$이 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (2)의 가정을 만족하면, $v \in \mathbf{H}^1(\Omega')$에 대하여 $v \in \mathbf{H}^1_0(\Omega')$인 것은 정확히 $T^*v \in \mathbf{H}^1_0(\Omega)$일 때이다.
5. (부분적분) $u \in \mathbf{H}^1_0(\Omega)$이고 $v \in \mathbf{H}^1(\Omega)$이면 모든 $j \in \{1, \dots, n\}$에서
   $$
   \langle \mathsf{D}_ju, v \rangle = -\langle u, \mathsf{D}_jv \rangle
   $$
   이다.
6. (합성) $\theta : \mathbb{R} \to \mathbb{R}$가 연속미분가능하고 $\theta'$이 유계이며 $\theta(0) = 0$이면, $u \in \mathbf{H}^1_0(\Omega)$일 때 $\theta(u) \in \mathbf{H}^1_0(\Omega)$이다. $\theta(u)$는 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (1)의 것이다.
7. (상수는 들지 않는다) $\Omega$가 유계이고 공집합이 아니면, 값이 $1$인 상수함수가 주는 원소 $J_\Omega1$은 $\mathbf{H}^1(\Omega)$의 원소이지만 $\mathbf{H}^1_0(\Omega)$의 원소가 아니다. 따라서 이때 $C_c^\infty(\Omega)$의 원소가 주는 원소 전체는 $\mathbf{H}^1(\Omega)$에서 조밀하지 않다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be open, possibly empty.

**The space $\mathbf{H}^1_0(\Omega)$.** Write $\mathbf{H}^1_0(\Omega)$ for the closure in $\mathbf{H}^1(\Omega)$ of the set of all elements $J_\Omega\varphi$ given by $\varphi \in C_c^\infty(\Omega)$. Thus $u \in \mathbf{H}^1(\Omega)$ belongs to $\mathbf{H}^1_0(\Omega)$ exactly when for every $\varepsilon > 0$ there is $\varphi \in C_c^\infty(\Omega)$ with $\lVert u - J_\Omega\varphi \rVert_{\mathbf{H}^1} < \varepsilon$. We then say that $u$ **is zero on the boundary of $\Omega$**. This does not mean that values of $u$ are read at boundary points.

1. (Test functions)
   - (i) If $\varphi \in C_c^1(\Omega)$, then $J_\Omega\varphi \in \mathbf{H}^1_0(\Omega)$. Hence $\mathbf{H}^1_0(\Omega)$ is also the closure of the set of all elements given by $\varphi \in C_c^1(\Omega)$.
   - (ii) If $u \in \mathbf{H}^1(\Omega)$ and there is a compact set $K \subseteq \Omega$ with $\operatorname{res}_{\Omega - K}u = 0$, then $u \in \mathbf{H}^1_0(\Omega)$.
2. (Hilbert space) $\mathbf{H}^1_0(\Omega)$ is a closed subspace of $\mathbf{H}^1(\Omega)$ and a separable Hilbert space for the inner product of $\mathbf{H}^1(\Omega)$. It is dense in $\mathbf{L}^2(\Omega)$.
3. (Products)
   - (i) If $\eta : \Omega \to \mathbb{R}$ is continuously differentiable and $\eta$ and all $\partial_j\eta$ are bounded, then $\mathsf{M}_\eta u \in \mathbf{H}^1_0(\Omega)$ for $u \in \mathbf{H}^1_0(\Omega)$.
   - (ii) If $\eta \in C_c^1(\Omega)$, then $\mathsf{M}_\eta u \in \mathbf{H}^1_0(\Omega)$ for $u \in \mathbf{H}^1(\Omega)$.
4. (Change of variables) If $T : \Omega \to \Omega'$ satisfies the assumptions of part (2) of the item on products and changes of variables, then for $v \in \mathbf{H}^1(\Omega')$ we have $v \in \mathbf{H}^1_0(\Omega')$ exactly when $T^*v \in \mathbf{H}^1_0(\Omega)$.
5. (Integration by parts) If $u \in \mathbf{H}^1_0(\Omega)$ and $v \in \mathbf{H}^1(\Omega)$, then for every $j \in \{1, \dots, n\}$
   $$
   \langle \mathsf{D}_ju, v \rangle = -\langle u, \mathsf{D}_jv \rangle.
   $$
6. (Composition) If $\theta : \mathbb{R} \to \mathbb{R}$ is continuously differentiable with $\theta'$ bounded and $\theta(0) = 0$, then $\theta(u) \in \mathbf{H}^1_0(\Omega)$ for $u \in \mathbf{H}^1_0(\Omega)$.
7. (Constants are not in it) If $\Omega$ is bounded and nonempty, the element $J_\Omega1$ given by the constant function $1$ belongs to $\mathbf{H}^1(\Omega)$ but not to $\mathbf{H}^1_0(\Omega)$. Hence in this case the elements given by $C_c^\infty(\Omega)$ are not dense in $\mathbf{H}^1(\Omega)$.
:::

## 직관

테두리에 붙여 놓은 막을 떠올려 봅시다. 막의 모양이 연속함수라면 "테두리에서 높이가 $0$"이라는 말에 아무 문제가 없습니다. 그러나 $\mathbf{H}^1(\Omega)$의 원소는 함수가 아니고, 테두리의 점은 $\Omega$에 들지도 않아서 거기서 값을 읽을 길이 없습니다. 그래서 값을 읽는 대신, 테두리 가까이에서 $0$인 모양들을 먼저 모으고 그것으로 얼마든지 가깝게 어림할 수 있는 원소를 "테두리에서 $0$"이라고 부릅니다.

여기서 가깝다는 것은 도함수까지 가깝다는 뜻입니다. 상수 $1$을 테두리 바로 안쪽에서 급히 $0$으로 떨어뜨리면 $\mathbf{L}^2$의 노름으로는 $1$에 얼마든지 가까워집니다. 그래서 (2)처럼 $\mathbf{L}^2(\Omega)$에서는 조밀합니다. 그러나 급한 비탈에서 도함수가 커지고, (7)은 유계인 $\Omega$에서는 그 값을 치르지 않고 내려올 방법이 없다고 말합니다.

(5)는 이 공간이 쓰이는 까닭입니다. 부분적분의 경계 항이 사라지므로, 경계를 모르는 채로 미분을 한쪽에서 다른 쪽으로 옮길 수 있습니다.

## 증명

:::idea
시험함수에서 직접 확인하고 폐포로 넘깁니다. 등식은 양변이 연속이므로 그대로 넘어가고, (6)처럼 도함수의 수렴이 분명하지 않은 것은 노름이 유계라는 것만으로 극한을 얻는 정리를 씁니다.
:::

:::hint
(1)의 (i)에서는 $\varphi$를 매끄럽게 한 함수 $\varphi^{[\varepsilon]}$을 쓰세요. 받침이 $\varepsilon$에 따르지 않는 하나의 콤팩트 집합에 든다는 것이 중요합니다.
:::

:::hint
(7)은 (5)에 $v = J_\Omega x_1$을 넣어 보세요.
:::

:::proof
**1의 증명.** (i) $\varphi \in C_c^1(\Omega)$라 하자. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (4)의 (iii)에 의해 콤팩트 집합 $K' \subseteq \Omega$가 있어, 충분히 작은 $\varepsilon$에서 $\varphi^{[\varepsilon]} \in C_c^\infty(\Omega)$는 $K'$ 밖에서 $0$이고 $\varphi^{[\varepsilon]}$과 $\partial_j\varphi^{[\varepsilon]}$은 $\varphi$와 $\partial_j\varphi$로 고르게 수렴한다. $\varphi$도 그 극한이므로 $K'$ 밖에서 $0$이다. $K'$을 포함하는 닫힌 상자 $Q$를 잡으면, $g$가 이 함수들의 차이일 때 $\lVert g \rVert_\Omega^2 \le (\sup|g|)^2\operatorname{vol}(Q)$이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 $\mathsf{D}_jJ_\Omega\varphi = J_\Omega\partial_j\varphi$이고 $\varphi^{[\varepsilon]}$도 그러하므로 $\lVert J_\Omega\varphi^{[\varepsilon]} - J_\Omega\varphi \rVert_{\mathbf{H}^1} \to 0$이다. 뒤의 말은 $C_c^\infty(\Omega) \subseteq C_c^1(\Omega)$에서 나온다.

(ii) [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (4)의 (ii)이다.

**2의 증명.** 부분공간의 폐포는 부분공간이므로 $\mathbf{H}^1_0(\Omega)$는 $\mathbf{H}^1(\Omega)$의 닫힌 부분공간이다. 소볼레프 공간 𝐇¹(Ω) 의 (1)에 의해 $\mathbf{H}^1(\Omega)$는 가분인 힐베르트 공간이고, [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (5)에 의해 그 닫힌 부분공간도 그렇다. 𝐋² 의 원소를 매끄럽게 하기의 (5)에 의해 $C_c^\infty(\Omega)$가 주는 원소는 이미 $\mathbf{L}^2(\Omega)$에서 조밀하다.

**3의 증명.** (i) 약한 도함수의 곱과 변수변환의 (1)에 의해 $\mathsf{M}_\eta u \in \mathbf{H}^1(\Omega)$이고 $\mathsf{D}_j(\mathsf{M}_\eta u) = \mathsf{M}_\eta\mathsf{D}_ju + \mathsf{M}_{\partial_j\eta}u$이므로, $\mathsf{M}_\eta$는 $\mathbf{H}^1(\Omega)$의 유계 작용소이다. $\varphi \in C_c^1(\Omega)$이면 $\eta\varphi \in C_c^1(\Omega)$이므로 $\mathsf{M}_\eta J_\Omega\varphi = J_\Omega(\eta\varphi) \in \mathbf{H}^1_0(\Omega)$이다. $\mathbf{H}^1_0(\Omega)$가 닫혀 있으므로 연속성에서 결론을 얻는다.

(ii) $\eta$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이면 유계 함수를 곱하는 작용소의 (4)의 (iii)에 의해 $\operatorname{res}_{\Omega - K}(\mathsf{M}_\eta u) = 0$이다. $\eta$와 $\partial_j\eta$는 유계이므로 $\mathsf{M}_\eta u \in \mathbf{H}^1(\Omega)$이고, (1)의 (ii)를 쓴다.

**4의 증명.** $\varphi \in C_c^1(\Omega')$가 콤팩트 집합 $K$ 밖에서 $0$이면 $\varphi \circ T$는 연속미분가능하고 콤팩트 집합 $T^{-1}(K)$ 밖에서 $0$이므로 $T^*J_{\Omega'}\varphi = J_\Omega(\varphi \circ T) \in \mathbf{H}^1_0(\Omega)$이다. $T^* : \mathbf{H}^1(\Omega') \to \mathbf{H}^1(\Omega)$는 연속이므로 $T^*$는 $\mathbf{H}^1_0(\Omega')$를 $\mathbf{H}^1_0(\Omega)$ 안으로 보낸다. $T^{-1}$도 같은 가정을 만족하고 $(T^{-1})^*$은 $T^*$의 역이므로 거꾸로도 성립한다.

**5의 증명.** $u = J_\Omega\varphi$이고 $\varphi \in C_c^1(\Omega)$이면 $\mathsf{D}_ju = J_\Omega\partial_j\varphi$이므로 이 식은 $\mathsf{D}_jv$의 정의이다. $v$를 고정하면 양변은 $u \in \mathbf{H}^1(\Omega)$의 연속함수이므로 폐포에서도 성립한다.

**6의 증명.** $L = \sup|\theta'|$으로 두면 $\theta$는 립시츠 상수가 $L$인 립시츠 함수이고 $|\theta(t)| \le L|t|$이다. $u \in \mathbf{H}^1_0(\Omega)$이고 $\varepsilon > 0$이라 하자. $\lVert u - J_\Omega\varphi \rVert_{\mathbf{H}^1}$이 $1$보다도 $\varepsilon/(L + 1)$보다도 작은 $\varphi \in C_c^1(\Omega)$를 잡는다. $\theta \circ \varphi \in C_c^1(\Omega)$이고 $\partial_j(\theta \circ \varphi) = (\theta' \circ \varphi)\,\partial_j\varphi$이므로
$$
\begin{aligned}
\lVert J_\Omega(\theta \circ \varphi) \rVert_{\mathbf{H}^1} &\le L\lVert J_\Omega\varphi \rVert_{\mathbf{H}^1} \\
&\le L(\lVert u \rVert_{\mathbf{H}^1} + 1)
\end{aligned}
$$
이다. 또 립시츠 함수와의 합성과 부호의 (1)의 (i)에 의해 $\lVert J_\Omega(\theta \circ \varphi) - \theta(u) \rVert \le L\lVert J_\Omega\varphi - u \rVert < \varepsilon$이다. [[attained-limits-in-closed-convex-sets|닫힌 볼록집합에서 극한을 얻기]]의 (1)을 힐베르트 공간 $\mathbf{H}^1_0(\Omega)$와 포함사상 $\mathbf{H}^1_0(\Omega) \to \mathbf{L}^2(\Omega)$에 쓰면 $\theta(u) \in \mathbf{H}^1_0(\Omega)$이다.

**7의 증명.** $\Omega$가 유계이므로 $1$과 $x$에서의 값이 $x_1$인 함수는 유계이고, 이미 아는 함수의 약한 도함수의 (1)에 의해 $J_\Omega1$, $J_\Omega x_1 \in \mathbf{H}^1(\Omega)$이며 $\mathsf{D}_1J_\Omega1 = 0$, $\mathsf{D}_1J_\Omega x_1 = J_\Omega1$이다. $J_\Omega1 \in \mathbf{H}^1_0(\Omega)$라면 (5)에 의해
$$
\begin{aligned}
0 &= \langle \mathsf{D}_1J_\Omega1, J_\Omega x_1 \rangle \\
&= -\langle J_\Omega1, J_\Omega1 \rangle = -\lVert J_\Omega1 \rVert^2
\end{aligned}
$$
인데, $\Omega$가 공집합이 아니므로 열린집합의 𝐋² 공간의 (2)의 (iii)에 의해 $J_\Omega1 \ne 0$이어서 모순이다.
:::

## 예시와 반례

:::example[ℝⁿ 전체에서는 두 공간이 같다]
[[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (2)의 (ii)에 의해 $C_c^\infty(\mathbb{R}^n)$이 주는 원소들은 $\mathbf{H}^1(\mathbb{R}^n)$에서 조밀합니다. 그래서 $\mathbf{H}^1_0(\mathbb{R}^n) = \mathbf{H}^1(\mathbb{R}^n)$입니다. $\mathbb{R}^n$에는 경계가 없고, 상수 $1$은 제곱적분가능하지 않아서 (7)과 어긋나지 않습니다.
:::

:::example[구간에서 상수 1 은 얼마나 떨어져 있는가]
$n = 1$, $\Omega = (0, 1)$이고
$$
w(t) = \frac{\cosh(t - 1/2)}{\cosh(1/2)}
$$
로 둡니다([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]). $w'' = w$이므로 $v \in \mathbf{H}^1_0(\Omega)$이면 (5)에 의해 $\mathbf{H}^1(\Omega)$의 내적으로 $\langle v, J_\Omega w \rangle_{\mathbf{H}^1} = \langle v, J_\Omega w \rangle - \langle v, J_\Omega w'' \rangle = 0$입니다. 한편
$$
\begin{aligned}
\langle J_\Omega1, J_\Omega w \rangle_{\mathbf{H}^1} &= \int_0^1 w = 2\tanh(1/2), \\
\lVert J_\Omega w \rVert_{\mathbf{H}^1}^2 &= w(1)w'(1) - w(0)w'(0) \\
&= 2\tanh(1/2)
\end{aligned}
$$
입니다. 코시–슈바르츠 부등식에서 모든 $v \in \mathbf{H}^1_0(\Omega)$에 대하여
$$
\begin{aligned}
\lVert J_\Omega1 - v \rVert_{\mathbf{H}^1} &\ge \sqrt{2\tanh(1/2)} \\
&> 0.96
\end{aligned}
$$
입니다. 시험함수를 아무리 잘 골라도 이보다 가까이 갈 수 없습니다.
:::

:::counterexample[𝐋² 의 노름만으로는 경계가 보이지 않는다]
$\Omega = (0, 1)$이고 $0 < \delta < 1/2$일 때, $[\delta, 1 - \delta]$에서 $1$이고 양 끝에서 $0$이며 그 사이에서 기울기가 $\pm1/\delta$인 연속함수 $f_\delta$를 생각합니다. $\lVert f_\delta - 1 \rVert_\Omega^2 = 2\delta/3$은 $\delta$와 함께 $0$으로 가지만 도함수의 제곱의 적분은 $2/\delta$로 커집니다. $\mathbf{L}^2(\Omega)$에서의 폐포로 정의했다면 $\mathbf{L}^2(\Omega)$ 전체가 되어 아무 뜻이 없었을 것입니다.
:::

## 확인 질문

:::check[Ω = ∅ 이면 (7)은 왜 성립하지 않는가?]
$\mathbf{L}^2(\emptyset) = \{0\}$이므로 $J_\Omega1 = 0$이고, $0$은 $\mathbf{H}^1_0(\emptyset)$의 원소입니다. (7)의 증명에서 쓴 $J_\Omega1 \ne 0$이 깨집니다.
:::

:::check[u 와 v 가 모두 𝐇¹(Ω) 에만 들면 (5)는 성립하는가?]
성립하지 않을 수 있습니다. $\Omega = (0, 1)$에서 $u = v = J_\Omega f$, $f(t) = t$이면 $\mathsf{D}_1u = J_\Omega1$이므로 $\langle \mathsf{D}_1u, v \rangle = 1/2$이고 $-\langle u, \mathsf{D}_1v \rangle = -1/2$입니다. 차이 $1$은 경계의 항 $f(1)^2 - f(0)^2$입니다.
:::
