---
title: 고유함수의 매끄러움
title_en: Smoothness of Eigenfunctions
aliases: [고유벡터는 매끄러운 함수가 준다, 헬름홀츠 방정식의 약한 해, 고유함수, smoothness of eigenfunctions, interior regularity of eigenfunctions, Helmholtz equation]
kind: theorem
field: partial-differential-equations
msc: ["35B65", "35J05", "35P05"]
level: undergrad
summary: "방정식 −lap u = λu 를 시험함수로 하는 약한 뜻으로 만족하는 𝐋² 의 원소는 매끄러운 함수가 주는 원소이고, 그 함수는 모든 점에서 방정식을 만족한다. 변수를 하나 늘려 조화함수로 바꾸어 증명한다. 콤팩트 집합 위에서 모든 편도함수가 𝐋² 의 노름으로 눌리고, 이 어림은 λ 가 유계인 범위에 있는 동안 고르다."
requires: [open-set-in-metric-space, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, weak-derivative, sobolev-space-h1, vector-fields-and-forms, dirichlet-eigenvalues-of-a-bounded-open-set, mollification-in-l2, harmonic-function-in-rn, iterated-integrals-on-open-sets, interior-estimates-for-harmonic-functions, restriction-and-zero-extension-in-l2, smooth-bump-functions, classical-and-weak-solutions]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 5, Dirichlet Laplacian, 고유함수의 정칙성에 관한 문단 (p.34)"
    checked: original
    note: "디리클레 고유함수가 안쪽에서 매끄럽다는 것을 타원형 정칙성 이론을 인용하여 적고 증명하지 않는다. 이 항목은 변수를 하나 늘려 조화함수의 안쪽 어림에서 증명하고, 경계에서의 매끄러움은 다루지 않는다. 경계가 매끄러운 유계 열린집합에서 디리클레 고유함수가 경계까지 매끄럽다는 것은 항목 '경계까지의 정칙성'의 (3)에 있다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절 A review on the Laplace equation, Corollary 1.12 (p.14)"
    checked: original
    note: "𝐇¹ 의 원소가 약한 뜻으로 조화이면 안에서 매끄럽다는 것과 편도함수의 어림이다. 이 항목의 λ = 0 인 경우에 해당하고, 다른 λ 는 변수를 하나 늘려 이 경우로 옮긴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 유계가 아니어도 된다. $\mathcal{R}^2(\Omega)$와 $C_c^\infty(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 것이고 $\langle \mathsf{D}v, \mathsf{D}u \rangle = \sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{D}_ju \rangle$이다. $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $\lambda$는 실수이고 음수이거나 $0$이어도 된다.

1. (매끄러움) $u \in \mathbf{L}^2(\Omega)$가 모든 $\varphi \in C_c^\infty(\Omega)$에서
   $$
   \langle u, J_\Omega(\operatorname{lap}\varphi + \lambda\varphi) \rangle = 0
   $$
   을 만족한다고 하자. 그러면 $u = J_\Omega U$인 매끄러운 함수 $U \in \mathcal{R}^2(\Omega)$가 정확히 하나 있고, $\Omega$의 모든 점에서 $-\operatorname{lap}U = \lambda U$이다. 거꾸로 두 번 연속미분가능한 $U \in \mathcal{R}^2(\Omega)$가 $\Omega$의 모든 점에서 $-\operatorname{lap}U = \lambda U$이면 $u = J_\Omega U$는 이 가정을 만족한다.
2. (약한 기울기로)
   - (i) $u \in \mathbf{H}^1(\Omega)$이면 (1)의 가정은 정확히 모든 $\varphi \in C_c^\infty(\Omega)$에서 $v = J_\Omega\varphi$가 $\langle \mathsf{D}v, \mathsf{D}u \rangle = \lambda\langle v, u \rangle$를 만족한다는 것이다.
   - (ii) (디리클레 고윳값) $\Omega$가 공집합이 아닌 유계 열린집합이고 $u$가 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 $E_\lambda(\Omega)$의 원소이면 (1)의 매끄러운 함수 $U$가 있다. $u \ne 0$일 때 이 $U$를 $\lambda$의 **고유함수**(eigenfunction)라 한다.
   - (iii) (부분공간) $\Omega$가 (ii)와 같고 $W$가 $\mathbf{H}^1_0(\Omega)$의 $\{0\}$이 아닌 닫힌 부분공간이며 $u \in E_\lambda(W)$라 하자. 열린집합 $V \subseteq \Omega$가, $V$에 포함되는 콤팩트 집합 밖에서 $0$인 모든 $\varphi \in C_c^\infty(\Omega)$에서 $J_\Omega\varphi \in W$를 만족하면, $V$ 위의 매끄러운 함수 $U$가 있어 $\operatorname{res}_Vu = J_VU$이고 $V$에서 $-\operatorname{lap}U = \lambda U$이다.
3. (안쪽 어림) $d > 0$, $\Lambda \ge 0$이고 $j_1, \dots, j_k \in \{1, \dots, n\}$($k \ge 0$)이라 하자. $n$, $d$, $\Lambda$와 $j_1, \dots, j_k$만으로 정해지는 실수 $C$가 있어, $|\lambda| \le \Lambda$이고 $u$와 $U$가 (1)과 같으며 $B(x, d) \subseteq \Omega$이면
   $$
   |\partial_{j_1}\cdots\partial_{j_k}U(x)| \le C\lVert u \rVert
   $$
   이다. $k = 0$이면 왼쪽은 $|U(x)|$이다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$, not necessarily bounded, $\langle \mathsf{D}v, \mathsf{D}u \rangle = \sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{D}_ju \rangle$, and $\lambda$ a real number, which may be negative or $0$.

1. (Smoothness) Let $u \in \mathbf{L}^2(\Omega)$ satisfy
   $$
   \langle u, J_\Omega(\operatorname{lap}\varphi + \lambda\varphi) \rangle = 0
   $$
   for every $\varphi \in C_c^\infty(\Omega)$. Then there is exactly one smooth $U \in \mathcal{R}^2(\Omega)$ with $u = J_\Omega U$, and $-\operatorname{lap}U = \lambda U$ at every point of $\Omega$. Conversely, if a twice continuously differentiable $U \in \mathcal{R}^2(\Omega)$ satisfies $-\operatorname{lap}U = \lambda U$ at every point of $\Omega$, then $u = J_\Omega U$ satisfies the hypothesis.
2. (In terms of weak gradients)
   - (i) If $u \in \mathbf{H}^1(\Omega)$, the hypothesis of (1) says exactly that $v = J_\Omega\varphi$ satisfies $\langle \mathsf{D}v, \mathsf{D}u \rangle = \lambda\langle v, u \rangle$ for every $\varphi \in C_c^\infty(\Omega)$.
   - (ii) (Dirichlet eigenvalues) If $\Omega$ is a non-empty bounded open set and $u \in E_\lambda(\Omega)$ in the sense of the Dirichlet eigenvalue theorem, then the smooth function $U$ of (1) exists. When $u \ne 0$ it is called an **eigenfunction** for $\lambda$.
   - (iii) (Subspaces) Let $\Omega$ be as in (ii), $W \ne \{0\}$ a closed subspace of $\mathbf{H}^1_0(\Omega)$ and $u \in E_\lambda(W)$. If an open set $V \subseteq \Omega$ is such that $J_\Omega\varphi \in W$ for every $\varphi \in C_c^\infty(\Omega)$ that vanishes outside a compact subset of $V$, then there is a smooth function $U$ on $V$ with $\operatorname{res}_Vu = J_VU$ and $-\operatorname{lap}U = \lambda U$ on $V$.
3. (Interior estimate) Let $d > 0$, $\Lambda \ge 0$ and $j_1, \dots, j_k \in \{1, \dots, n\}$ with $k \ge 0$. There is a real $C$ determined by $n$, $d$, $\Lambda$ and $j_1, \dots, j_k$ alone such that, if $|\lambda| \le \Lambda$, $u$ and $U$ are as in (1), and $B(x, d) \subseteq \Omega$, then
   $$
   |\partial_{j_1}\cdots\partial_{j_k}U(x)| \le C\lVert u \rVert.
   $$
   For $k = 0$ the left side is $|U(x)|$.
:::

## 직관

조화함수에 대해서는 이미 좋은 사실을 알고 있습니다. 약한 뜻으로만 조화여도 매끄럽고, 안쪽의 모든 편도함수가 제곱적분의 크기로 눌립니다. 고유함수는 조화함수가 아니지만 변수를 하나 더하면 조화함수가 됩니다.

$-\operatorname{lap}U = \lambda U$이고 $\lambda > 0$이라 합시다. 새 변수 $t$를 두고 $U(x)\cosh(\sqrt\lambda\,t)$를 생각하면, $x$ 쪽의 라플라시안은 $-\lambda$배, $t$ 쪽의 두 번째 도함수는 $\lambda$배를 내어 합이 $0$입니다. 이 조화함수의 $t = 0$인 단면이 바로 $U$입니다. 조화함수가 매끄러우면 그 단면도 매끄럽습니다.

$\lambda$가 음수이면 코사인을, $0$이면 상수 $1$을 쓰면 됩니다. 셋 모두 $c'' = \lambda c$이고 $c(0) = 1$인 함수입니다.

## 증명

:::idea
매끄럽게 한 $u^{[\varepsilon]}$은 방정식을 보통의 뜻으로 만족합니다. 여기에 $c(t)$를 곱하면 한 차원 높은 열린집합의 조화함수가 되고, 𝐋² 에서 수렴하는 조화함수들은 모든 편도함수까지 안쪽에서 고르게 수렴합니다.
:::

:::hint
$x$를 고정하고 $y$에서의 값이 $\varrho_\varepsilon(x - y)$인 함수를 시험함수로 쓰십시오.
:::

:::proof
$c : \mathbb{R} \to \mathbb{R}$를 $\lambda > 0$이면 $c(t) = \cosh(\sqrt\lambda\,t)$, $\lambda = 0$이면 $c(t) = 1$, $\lambda < 0$이면 $c(t) = \cos(\sqrt{-\lambda}\,t)$로 둔다. $c$는 매끄럽고 $c'' = \lambda c$, $c(0) = 1$이며 $|c(t)| \le \exp(\sqrt{|\lambda|}\,|t|)$이다.

**1의 증명.** $\varrho_\varepsilon$, $\Omega_{[\varepsilon]}$, $u^{[\varepsilon]}$은 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 것이다. $x \in \Omega_{[\varepsilon]}$이고 $\varphi(y) = \varrho_\varepsilon(x - y)$이면 $\varphi \in C_c^\infty(\Omega)$이고 $(\operatorname{lap}\varphi)(y) = (\operatorname{lap}\varrho_\varepsilon)(x - y)$이므로, 그 항목의 (1)과 가정에 의해
$$
\begin{aligned}
(\operatorname{lap}u^{[\varepsilon]})(x) &= \langle u, J_\Omega(\operatorname{lap}\varphi) \rangle \\
&= -\lambda\,u^{[\varepsilon]}(x)
\end{aligned}
$$
이다. 따라서 $(x, t)$에서의 값이 $u^{[\varepsilon]}(x)c(t)$인 함수 $h_\varepsilon$은 $\mathbb{R}^{n+1}$의 열린집합 $\Omega_{[\varepsilon]} \times \mathbb{R}$에서 [[harmonic-function-in-rn|조화함수]]이다.

$V$를 폐포가 $\Omega$에 포함되는 콤팩트 집합인 열린집합이라 하고 $G = V \times (-1, 1)$이라 하자. 자연수 $m$이 충분히 크면 $V \subseteq \Omega_{[1/m]}$이고, $J_V(u^{[1/m]}|_V)$는 $\mathbf{L}^2(V)$에서 $\operatorname{res}_Vu$로 수렴한다(𝐋² 의 원소를 매끄럽게 하기의 (3)). [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)에 의해 $\int_G(h_{1/m} - h_{1/l})^2$은 $\int_V(u^{[1/m]} - u^{[1/l]})^2$과 $\int_{-1}^1c^2$의 곱이므로, $h_{1/m}$이 주는 원소는 $\mathbf{L}^2(G)$의 코시 수열이다. [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (3)에 의해 $G$ 위의 조화함수 $h$가 있어 모든 편도함수까지 $G$에 포함되는 콤팩트 집합 위에서 $h_{1/m}$이 $h$로 고르게 수렴한다. $t = 0$에서 보면, $V$의 모든 점 $x$에서 $u^{[1/m]}(x)$가 수렴하고 그 극한 $U(x) = h(x, 0)$은 $V$에서 매끄러우며, $u^{[1/m]}$의 편도함수들은 $V$에 포함되는 콤팩트 집합 위에서 $U$의 편도함수로 고르게 수렴한다. 따라서 $V$에서 $-\operatorname{lap}U = \lambda U$이다. 폐포가 $V$에 포함되는 콤팩트 집합인 열린집합 $V'$에서는 고른 수렴에 의해 $J_{V'}(u^{[1/m]}|_{V'})$이 $J_{V'}U$로도 수렴하므로 $\operatorname{res}_{V'}u = J_{V'}U$이다.

$U(x) = \lim u^{[1/m]}(x)$는 $V$와 관계없이 정해지므로, $U$는 $\Omega$의 모든 점에서 정의된 매끄러운 함수이고 $-\operatorname{lap}U = \lambda U$이며, 폐포가 $\Omega$에 포함되는 콤팩트 집합인 모든 열린집합 $V$에서 $\operatorname{res}_Vu = J_VU$이다. 그런 $V$에서 $\int_VU^2 = \lVert \operatorname{res}_Vu \rVert^2 \le \lVert u \rVert^2$이고 $\Omega$에 포함되는 모든 콤팩트 집합은 그런 $V$에 포함되므로 $U \in \mathcal{R}^2(\Omega)$이다. 그런 $V$ 전체의 합집합이 $\Omega$이므로 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (4)에 의해 $u = J_\Omega U$이다. 연속함수는 그것이 주는 원소로 정해지므로 $U$는 하나뿐이다.

거꾸로 $-\operatorname{lap}U = \lambda U$이면, $\varphi \in C_c^\infty(\Omega)$에 대하여 $G = U\operatorname{grad}\varphi - \varphi\operatorname{grad}U$로 둔다. $\operatorname{div}G = U\operatorname{lap}\varphi - \varphi\operatorname{lap}U$이다. $\varphi$가 $0$이 아닌 점을 모두 포함하는 콤팩트 집합의 둘레에서 $1$인 $\psi \in C_c^\infty(\Omega)$를 잡고([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)) [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)를 $\psi$와 $G$에 쓰면, $\operatorname{grad}\psi$는 $G$가 $0$이 아닌 곳에서 $0$이므로 $\int_\Omega\operatorname{div}G = 0$이다. 따라서 $\int_\Omega U\operatorname{lap}\varphi = \int_\Omega\varphi\operatorname{lap}U = -\lambda\int_\Omega U\varphi$이다.

**2의 증명.** (i) $\partial_j\varphi \in C_c^\infty(\Omega)$이므로 약한 도함수의 정의에서 $\langle \mathsf{D}_ju, J_\Omega\partial_j\varphi \rangle = -\langle u, J_\Omega\partial_j\partial_j\varphi \rangle$이다. $j$에 대하여 더하면 $\langle \mathsf{D}v, \mathsf{D}u \rangle = -\langle u, J_\Omega\operatorname{lap}\varphi \rangle$이다. (ii) $J_\Omega\varphi \in \mathbf{H}^1_0(\Omega)$이므로 (i)에서 나온다. (iii) $\psi \in C_c^\infty(V)$를 $\Omega$까지 $0$으로 늘인 함수 $\varphi$는 $J_\Omega\varphi \in W$를 만족하므로 $\langle \mathsf{D}J_\Omega\varphi, \mathsf{D}u \rangle = \lambda\langle J_\Omega\varphi, u \rangle$이고, 이것은 $\operatorname{res}_Vu \in \mathbf{H}^1(V)$가 $V$에서 (i)의 조건을 만족한다는 것이다. (1)을 $V$에서 쓴다.

**3의 증명.** $h(y, t) = U(y)c(t)$는 $\Omega \times \mathbb{R}$에서 조화함수이고, $\mathbb{R}^{n+1}$의 공 $B((x, 0), d)$는 $B(x, d) \times (-d, d)$에 포함된다. 조화함수의 안쪽 어림의 (1)을 $n + 1$차원에서 $x$ 쪽의 편도함수에 쓰면, $n$과 $j_1, \dots, j_k$로 정해지는 $C'$으로
$$
\begin{aligned}
&|\partial_{j_1}\cdots\partial_{j_k}U(x)| \\
&\ \le \frac{C'}{d^{(n+1)/2 + k}}\Bigl(\int_{-d}^{d}c(t)^2\,dt\Bigr)^{1/2}\lVert u \rVert
\end{aligned}
$$
이다. 적분은 $2d\exp(2\sqrt\Lambda\,d)$ 이하이다.
:::

## 예시와 반례

:::example[평면파]
$\xi \in \mathbb{R}^n$이고 $U(x) = \cos\langle \xi, x \rangle$이면 $-\operatorname{lap}U = \lVert \xi \rVert^2U$입니다. $\Omega$가 유계이면 $U$는 (1)의 역의 가정을 만족합니다. 이때 $\lambda = \lVert \xi \rVert^2$은 $0$ 이상인 어떤 수도 될 수 있습니다. (1)의 방정식만으로는 $\lambda$가 제한되지 않습니다. 디리클레 고윳값이 되려면 $J_\Omega U$가 $\mathbf{H}^1_0(\Omega)$의 원소라는 조건도 맞아야 합니다.
:::

:::example[음수인 λ]
$n = 1$이고 $\Omega = (0, 1)$, $\lambda = -1$이면 $\exp(x)$와 $\exp(-x)$가 $-U'' = -U$를 만족합니다. 증명에서 쓴 조화함수는 $\exp(x)\cos t$입니다.
:::

:::counterexample[경계까지는 매끄럽지 않을 수 있다]
$\Omega = \{(r\cos\theta, r\sin\theta) : 0 < r < 1,\ 0 < \theta < \frac{3\pi}{2}\}$에서 $\lambda = 0$이고 $U = r^{2/3}\sin(\frac{2\theta}{3})$라 합시다. $U$는 $\Omega$에서 매끄럽고 조화이며 $\mathcal{R}^2(\Omega)$의 원소입니다. 그런데 $\lVert \operatorname{grad}U \rVert = \frac23r^{-1/3}$은 원점에 다가가면 한없이 커집니다. 이 항목의 결론은 안쪽에 대해서만 말하고, (3)에서도 공 $B(x, d)$가 $\Omega$에 들 만큼 떨어진 점만 다룹니다.
:::

## 확인 질문

:::check[u 를 주는 매끄러운 함수가 있다는 말은 u 를 주는 모든 함수가 매끄럽다는 뜻인가?]
아닙니다. $U$의 값을 한 점에서만 바꾸어도 같은 원소를 줍니다. 바꾼 함수는 그 점에서 연속이 아닙니다. 정리는 $u$를 주는 함수 가운데 매끄러운 것이 정확히 하나 있다고 말합니다.
:::

:::check[고유함수가 Ω 의 공집합이 아닌 열린 부분집합에서 상수 1 일 수 있는가?]
$\lambda = 0$이 아니면 그럴 수 없습니다. 그 부분집합에서 $-\operatorname{lap}U = 0$인데 $\lambda U = \lambda \ne 0$이기 때문입니다. 디리클레 고윳값은 모두 양수이므로 디리클레 고유함수는 어떤 열린 부분집합에서도 $0$이 아닌 상수가 될 수 없습니다.
:::
