---
title: 𝐋² 의 원소를 매끄럽게 하기
title_en: Mollification in L²
aliases: [몰리파이어, 매끄럽게 하는 핵, 시험함수로 하는 판정, mollifier, mollification, approximate identity]
kind: theorem
field: functional-analysis
msc: ["46E30", "26B40"]
level: undergrad
summary: 좁은 공 밖에서 0 이고 적분이 1 인 매끄러운 함수와의 내적으로 𝐋² 의 원소에서 매끄러운 함수를 만든다. 공을 줄이면 이 함수가 원래의 원소로 수렴한다는 것을 보이고, 매끄러운 시험함수가 조밀하다는 것과 시험함수와의 내적이 모두 0 인 원소는 0 이라는 판정을 얻는다.
requires: [square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, smooth-bump-functions, smooth-map-on-a-subset, k-times-continuously-differentiable, partial-derivative, mean-value-theorem, continuous-on-compact-is-uniformly-continuous, distance-to-a-set, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, orthogonal-decomposition-of-a-hilbert-space, closed-box-in-rn, volume-of-the-n-ball]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1 Preliminaries: Sobolev and Hölder spaces, Corollary 1.2 (p.4)"
    checked: original
    note: "Corollary 1.2 는 모든 시험함수와의 적분이 0 인 함수는 0 이라는 것이고 (5)의 판정에 해당한다. 출처는 L¹ 의 함수에서 말하고, 르베그 미분 정리인 Theorem 1.1 의 결과라고만 적는다. 이 항목의 증명은 직교여공간을 쓴다."
  - ref: dionne-partial-differential-equations
    loc: "Dense Subsets 절, 보조정리 sob_denselem2 (sobolev.tex:538–569)와 그 각주 (sobolev.tex:571–581), 보조정리 sob_denselem5 (sobolev.tex:991–1009)"
    checked: original
    note: "출처는 함수를 0 으로 늘인 뒤 매끄러운 함수와 합성곱하고, 폐포가 콤팩트인 열린집합에서 수렴한다는 것을 소볼레프 공간에서 말한다. (3)은 도함수가 없는 경우이다. 각주가 드는 함수, 곧 단위공에서 e^{−1/(1−‖x‖²)} 의 상수배인 함수는 ε = 1 일 때의 핵과 같은 대상이다. ℝⁿ 전체에서 합성곱이 수렴한다는 뒤의 보조정리는 (2)의 수렴에 해당한다. 출처는 Lᵖ 와 르베그 적분을 쓰고, 이 항목은 합성곱 대신 내적으로 값을 정한다. 진술과 증명은 이 강의의 정의에 맞추어 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 열린집합이다. $\mathcal{R}^2(\Omega)$, $C_c(\Omega)$, $C_c^k(\Omega)$, $C_c^\infty(\Omega)$, $\lVert f \rVert_\Omega$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이고, $\mathbf{L}^2(\Omega)$와 $J_\Omega f$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이다. 닫힌 공 $C(p, r)$은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 것이고, $\lambda$는 [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (1)의 함수이다.

**매끄럽게 하는 핵.** $\int_{\mathbb{R}^n} \lambda(1 - \lVert z \rVert^2)\,dz$는 양수이다. 그 역수를 $c_n$이라 하고 $\varepsilon > 0$에 대하여
$$
\varrho_\varepsilon(z) = \frac{c_n}{\varepsilon^n}\,\lambda\Bigl(1 - \frac{\lVert z \rVert^2}{\varepsilon^2}\Bigr)
$$
로 둔다. $\varrho_\varepsilon : \mathbb{R}^n \to \mathbb{R}$는 매끄럽고 $0 \le \varrho_\varepsilon$이며, $\varrho_\varepsilon(-z) = \varrho_\varepsilon(z)$이고, $C(0, \varepsilon)$ 밖에서 $0$이며, $\int_{\mathbb{R}^n} \varrho_\varepsilon = 1$이다.

**매끄럽게 한 함수.** $\Omega_{[\varepsilon]} = \{x \in \mathbb{R}^n : C(x, \varepsilon) \subseteq \Omega\}$로 둔다. $x \in \Omega_{[\varepsilon]}$이면 $y$에서의 값이 $\varrho_\varepsilon(x - y)$인 함수 $\varrho_\varepsilon(x - \cdot)$은 $C_c^\infty(\Omega)$의 원소이다. $u \in \mathbf{L}^2(\Omega)$에 대하여 함수 $u^{[\varepsilon]} : \Omega_{[\varepsilon]} \to \mathbb{R}$를
$$
u^{[\varepsilon]}(x) = \langle u, J_\Omega(\varrho_\varepsilon(x - \cdot)) \rangle
$$
로 정한다. 연속함수 $f : \Omega \to \mathbb{R}$에 대하여 $x \in \Omega_{[\varepsilon]}$에서
$$
f^{[\varepsilon]}(x) = \int_\Omega \varrho_\varepsilon(x - y)f(y)\,dy
$$
로 둔다. $f \in C_c(\Omega)$이면 같은 식으로 $\Omega$의 모든 점에서 $f^{[\varepsilon]}(x)$를 정한다. $f \in \mathcal{R}^2(\Omega)$이면 $(J_\Omega f)^{[\varepsilon]}(x)$는 위의 적분과 같다.

1. (매끄러움) $\Omega_{[\varepsilon]}$은 열린집합이고 $\Omega$에 포함된다. $\varepsilon' < \varepsilon$이면 $\Omega_{[\varepsilon]} \subseteq \Omega_{[\varepsilon']}$이고, $\Omega$에 포함되는 모든 콤팩트 집합은 어떤 $\varepsilon > 0$에서 $\Omega_{[\varepsilon]}$에 포함된다. $u \in \mathbf{L}^2(\Omega)$이면 $u^{[\varepsilon]}$은 매끄럽고, $\Omega_{[\varepsilon]}$의 모든 점 $x$에서
   $$
   \begin{gathered}
   \partial_j u^{[\varepsilon]}(x) = \langle u, J_\Omega((\partial_j \varrho_\varepsilon)(x - \cdot)) \rangle, \\
   |u^{[\varepsilon]}(x)| \le \lVert \varrho_\varepsilon \rVert_{\mathbb{R}^n} \lVert u \rVert
   \end{gathered}
   $$
   이다. 더 높은 편도함수도 $\varrho_\varepsilon$의 같은 편도함수로 같은 꼴의 식을 만족한다. $u^{[\varepsilon]}$은 $u$에 대하여 선형이다.
2. ($\Omega = \mathbb{R}^n$) $u \in \mathbf{L}^2(\mathbb{R}^n)$이면 $u^{[\varepsilon]} \in \mathcal{R}^2(\mathbb{R}^n)$이고 $\lVert u^{[\varepsilon]} \rVert_{\mathbb{R}^n} \le \lVert u \rVert$이며, $\varepsilon \to 0$일 때 $J_{\mathbb{R}^n}(u^{[\varepsilon]})$은 $\mathbf{L}^2(\mathbb{R}^n)$에서 $u$로 수렴한다.
3. (안쪽에서의 수렴) $u \in \mathbf{L}^2(\Omega)$이고 $V \subseteq \Omega_{[\varepsilon]}$이 열린집합이면 $u^{[\varepsilon]}|_V \in \mathcal{R}^2(V)$이고 $\lVert u^{[\varepsilon]}|_V \rVert_V \le \lVert u \rVert$이다. $V$가 열린집합이고 그 폐포가 $\Omega$에 포함되는 콤팩트 집합이면, 충분히 작은 $\varepsilon$에서 $V \subseteq \Omega_{[\varepsilon]}$이고 $\varepsilon \to 0$일 때 $J_V(u^{[\varepsilon]}|_V)$는 $\mathbf{L}^2(V)$에서 $\operatorname{res}_V u$로 수렴한다.
4. (연속함수) $f : \Omega \to \mathbb{R}$가 연속이면 $f^{[\varepsilon]}$은 $\Omega_{[\varepsilon]}$에서 매끄럽다.
   - (i) $K \subseteq \Omega$가 콤팩트이면 $\varepsilon \to 0$일 때 $f^{[\varepsilon]}$은 $K$ 위에서 $f$로 고르게 수렴한다.
   - (ii) $k$가 자연수이고 $f$가 $k$번 연속미분가능하면 $\Omega_{[\varepsilon]}$에서 $\partial_j(f^{[\varepsilon]}) = (\partial_j f)^{[\varepsilon]}$이다. 따라서 $f$를 $k$번 이하로 잇달아 편미분한 모든 함수에서 (i)의 수렴이 성립한다.
   - (iii) $f \in C_c(\Omega)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이면, 어떤 $\varepsilon_0 > 0$과 콤팩트 집합 $K' \subseteq \Omega$가 있어 $0 < \varepsilon \le \varepsilon_0$인 모든 $\varepsilon$에서 $f^{[\varepsilon]} \in C_c^\infty(\Omega)$이고 $f^{[\varepsilon]}$은 $K'$ 밖에서 $0$이다. $f^{[\varepsilon]}$은 $\Omega$에서 $f$로 고르게 수렴하고, $f \in C_c^k(\Omega)$이면 $k$번 이하로 잇달아 편미분한 함수들도 그렇다. $0 \le f$이면 $0 \le f^{[\varepsilon]}$이고, $|f| \le M$이면 $|f^{[\varepsilon]}| \le M$이다.
5. (시험함수) $\{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega)\}$는 $\mathbf{L}^2(\Omega)$에서 조밀하다. 따라서 $u \in \mathbf{L}^2(\Omega)$가 모든 $\varphi \in C_c^\infty(\Omega)$에서 $\langle u, J_\Omega\varphi \rangle = 0$이면 $u = 0$이다. 이것을 **시험함수로 하는 판정**이라 한다.
6. (대칭) $u \in \mathbf{L}^2(\Omega)$이고 $\varphi \in C_c(\Omega)$가 $\Omega_{[\varepsilon]}$에 포함되는 콤팩트 집합 밖에서 $0$이면 $\varphi^{[\varepsilon]} \in C_c^\infty(\Omega)$이고
   $$
   \int_{\Omega_{[\varepsilon]}} u^{[\varepsilon]}\varphi = \langle u, J_\Omega(\varphi^{[\varepsilon]}) \rangle
   $$
   이다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$. The notations $\mathcal{R}^2(\Omega)$, $C_c(\Omega)$, $C_c^k(\Omega)$, $C_c^\infty(\Omega)$, $\lVert f \rVert_\Omega$ are as in the entry on square-integrable functions on an open set, $\mathbf{L}^2(\Omega)$ and $J_\Omega f$ as in the entry on the space $\mathbf{L}^2$ of an open set, and $\operatorname{res}_V$ as in the entry on restriction and extension by zero. Closed balls $C(p, r)$ are as in the entry on the Heine–Borel theorem in $\mathbb{R}^n$, and $\lambda$ is the function in (1) of the entry on smooth bump functions.

**The smoothing kernel.** The integral $\int_{\mathbb{R}^n} \lambda(1 - \lVert z \rVert^2)\,dz$ is positive. Let $c_n$ be its reciprocal, and for $\varepsilon > 0$ put
$$
\varrho_\varepsilon(z) = \frac{c_n}{\varepsilon^n}\,\lambda\Bigl(1 - \frac{\lVert z \rVert^2}{\varepsilon^2}\Bigr).
$$
The function $\varrho_\varepsilon : \mathbb{R}^n \to \mathbb{R}$ is smooth, $0 \le \varrho_\varepsilon$, $\varrho_\varepsilon(-z) = \varrho_\varepsilon(z)$, it vanishes outside $C(0, \varepsilon)$, and $\int_{\mathbb{R}^n} \varrho_\varepsilon = 1$.

**The mollified function.** Put $\Omega_{[\varepsilon]} = \{x \in \mathbb{R}^n : C(x, \varepsilon) \subseteq \Omega\}$. If $x \in \Omega_{[\varepsilon]}$, then the function $\varrho_\varepsilon(x - \cdot)$ with value $\varrho_\varepsilon(x - y)$ at $y$ is an element of $C_c^\infty(\Omega)$. For $u \in \mathbf{L}^2(\Omega)$ define $u^{[\varepsilon]} : \Omega_{[\varepsilon]} \to \mathbb{R}$ by
$$
u^{[\varepsilon]}(x) = \langle u, J_\Omega(\varrho_\varepsilon(x - \cdot)) \rangle.
$$
For a continuous function $f : \Omega \to \mathbb{R}$ and $x \in \Omega_{[\varepsilon]}$ put
$$
f^{[\varepsilon]}(x) = \int_\Omega \varrho_\varepsilon(x - y)f(y)\,dy.
$$
If $f \in C_c(\Omega)$, the same formula defines $f^{[\varepsilon]}(x)$ at all points of $\Omega$. If $f \in \mathcal{R}^2(\Omega)$, then $(J_\Omega f)^{[\varepsilon]}(x)$ equals the integral above.

1. (Smoothness) The set $\Omega_{[\varepsilon]}$ is open and contained in $\Omega$. If $\varepsilon' < \varepsilon$, then $\Omega_{[\varepsilon]} \subseteq \Omega_{[\varepsilon']}$, and every compact set contained in $\Omega$ is contained in $\Omega_{[\varepsilon]}$ for some $\varepsilon > 0$. If $u \in \mathbf{L}^2(\Omega)$, then $u^{[\varepsilon]}$ is smooth, and at every point $x$ of $\Omega_{[\varepsilon]}$
   $$
   \begin{gathered}
   \partial_j u^{[\varepsilon]}(x) = \langle u, J_\Omega((\partial_j \varrho_\varepsilon)(x - \cdot)) \rangle, \\
   |u^{[\varepsilon]}(x)| \le \lVert \varrho_\varepsilon \rVert_{\mathbb{R}^n} \lVert u \rVert.
   \end{gathered}
   $$
   Higher partial derivatives satisfy a formula of the same form with the same partial derivative of $\varrho_\varepsilon$. The function $u^{[\varepsilon]}$ is linear in $u$.
2. ($\Omega = \mathbb{R}^n$) If $u \in \mathbf{L}^2(\mathbb{R}^n)$, then $u^{[\varepsilon]} \in \mathcal{R}^2(\mathbb{R}^n)$, $\lVert u^{[\varepsilon]} \rVert_{\mathbb{R}^n} \le \lVert u \rVert$, and $J_{\mathbb{R}^n}(u^{[\varepsilon]})$ converges to $u$ in $\mathbf{L}^2(\mathbb{R}^n)$ as $\varepsilon \to 0$.
3. (Convergence in the interior) If $u \in \mathbf{L}^2(\Omega)$ and $V \subseteq \Omega_{[\varepsilon]}$ is open, then $u^{[\varepsilon]}|_V \in \mathcal{R}^2(V)$ and $\lVert u^{[\varepsilon]}|_V \rVert_V \le \lVert u \rVert$. If $V$ is open and its closure is a compact set contained in $\Omega$, then $V \subseteq \Omega_{[\varepsilon]}$ for sufficiently small $\varepsilon$, and $J_V(u^{[\varepsilon]}|_V)$ converges to $\operatorname{res}_V u$ in $\mathbf{L}^2(V)$ as $\varepsilon \to 0$.
4. (Continuous functions) If $f : \Omega \to \mathbb{R}$ is continuous, then $f^{[\varepsilon]}$ is smooth on $\Omega_{[\varepsilon]}$.
   - (i) If $K \subseteq \Omega$ is compact, then $f^{[\varepsilon]}$ converges to $f$ uniformly on $K$ as $\varepsilon \to 0$.
   - (ii) If $k$ is a natural number and $f$ is $k$ times continuously differentiable, then $\partial_j(f^{[\varepsilon]}) = (\partial_j f)^{[\varepsilon]}$ on $\Omega_{[\varepsilon]}$. Hence the convergence in (i) holds for all functions obtained from $f$ by at most $k$ successive partial differentiations.
   - (iii) If $f \in C_c(\Omega)$ vanishes outside a compact set $K \subseteq \Omega$, there are $\varepsilon_0 > 0$ and a compact set $K' \subseteq \Omega$ such that for all $\varepsilon$ with $0 < \varepsilon \le \varepsilon_0$ we have $f^{[\varepsilon]} \in C_c^\infty(\Omega)$ and $f^{[\varepsilon]}$ vanishes outside $K'$. The functions $f^{[\varepsilon]}$ converge to $f$ uniformly on $\Omega$, and if $f \in C_c^k(\Omega)$, so do the functions obtained by at most $k$ successive partial differentiations. If $0 \le f$, then $0 \le f^{[\varepsilon]}$, and if $|f| \le M$, then $|f^{[\varepsilon]}| \le M$.
5. (Test functions) The set $\{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega)\}$ is dense in $\mathbf{L}^2(\Omega)$. Hence if $u \in \mathbf{L}^2(\Omega)$ satisfies $\langle u, J_\Omega\varphi \rangle = 0$ for all $\varphi \in C_c^\infty(\Omega)$, then $u = 0$. We call this the **criterion by test functions**.
6. (Symmetry) If $u \in \mathbf{L}^2(\Omega)$ and $\varphi \in C_c(\Omega)$ vanishes outside a compact set contained in $\Omega_{[\varepsilon]}$, then $\varphi^{[\varepsilon]} \in C_c^\infty(\Omega)$ and
   $$
   \int_{\Omega_{[\varepsilon]}} u^{[\varepsilon]}\varphi = \langle u, J_\Omega(\varphi^{[\varepsilon]}) \rangle.
   $$
:::

## 직관

$\mathbf{L}^2(\Omega)$의 원소에는 한 점에서의 값이 없습니다. 그러나 점 $x$ 둘레의 작은 공에서 평균을 내는 일은 할 수 있습니다. 평균은 내적 하나로 정해지기 때문입니다. $\varrho_\varepsilon(x - \cdot)$은 $x$에서 가장 무겁고 반지름 $\varepsilon$인 공 밖에서는 무게가 없는 가중치이고, 전체 무게는 $1$입니다.

점 $x$를 조금 옮기면 가중치가 매끄럽게 바뀝니다. 그래서 평균도 매끄럽게 바뀌고, 원소가 아무리 거칠어도 $u^{[\varepsilon]}$은 매끄러운 함수입니다. 공을 줄이면 평균은 원래의 원소로 돌아갑니다. 경계에서 $\varepsilon$보다 가까운 점에서는 공이 $\Omega$ 밖으로 나가므로 평균을 낼 수 없고, 그래서 $\Omega_{[\varepsilon]}$에서만 정합니다.

이 도구가 있으면 미분할 수 없는 원소에 관한 주장을 매끄러운 함수에서 확인하고 극한으로 옮길 수 있습니다.

## 증명

:::idea
미분은 가중치 $\varrho_\varepsilon(x - \cdot)$에만 걸린다. 수렴은 연속함수에서 고른 연속으로 보이고, 노름이 커지지 않는다는 (2)의 부등식으로 모든 원소에 넘긴다. 그 부등식은 가중치를 반씩 나눈 코시–슈바르츠 부등식에서 나온다.
:::

:::hint
$\varrho_\varepsilon f = \sqrt{\varrho_\varepsilon} \cdot \sqrt{\varrho_\varepsilon}f$로 나누면 $f^{[\varepsilon]}(x)^2 \le \int \varrho_\varepsilon(x - y)f(y)^2\,dy$이다.
:::

:::hint
$\mathbf{L}^2(\mathbb{R}^n)$의 원소 $u$에서 $u^{[\varepsilon]}$의 제곱의 적분을 어림할 때는 먼저 콤팩트한 상자 위에서만 적분한다. 그 위에서는 $u^{[\varepsilon]}$을 연속함수의 것으로 고르게 어림할 수 있다.
:::

:::proof
열린집합 위의 적분의 번호를 "[[integral-on-an-open-set|적분]] (1)", 제곱적분가능한 함수의 번호를 "제곱 (1)"처럼 적는다.

**핵.** $z$에서의 값이 $\lambda(1 - \lVert z \rVert^2)$인 함수는 범프 함수의 (1)에 의해 매끄럽고 $0$ 이상이며 $0$에서 양수이고, $C(0, 1)$ 밖에서 $0$이므로 적분 (7)의 (i)에 의해 적분은 양수이다. [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)를 $z = \varepsilon z'$에 쓰면 $\int \varrho_\varepsilon = 1$이다.

**집합 $\Omega_{[\varepsilon]}$.** $K$가 공집합이 아닌 콤팩트 집합이고 $K \subseteq \Omega$라 하자. $r \ge 0$에 대하여 $K_r = \{y : \operatorname{dist}(y, K) \le r\}$로 쓴다. [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)에 의해 $K_r$은 닫힌집합이고 유계이므로 콤팩트이다. 어떤 $r > 0$에서 $K_r \subseteq \Omega$임을 보이자. $\Omega = \mathbb{R}^n$이면 분명하다. 아니면 $F = \mathbb{R}^n - \Omega$는 공집합이 아닌 닫힌집합이고, $\operatorname{dist}(\cdot, F)$는 연속이며 $K$에서 양수이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 집합에서 최솟값]] $2r > 0$을 갖는다. $y \in K_r$이면 $\lVert y - x \rVert < 2r$인 $x \in K$가 있으므로 $y \notin F$이다.

$x \in K$이면 $C(x, r) \subseteq K_r \subseteq \Omega$이므로 $K \subseteq \Omega_{[r]}$이다. $x \in \Omega_{[\varepsilon]}$이면 $K = C(x, \varepsilon)$에 위의 $r$을 잡는다. $\lVert x' - x \rVert \le r$이면 $C(x', \varepsilon) \subseteq K_r \subseteq \Omega$이므로 $\Omega_{[\varepsilon]}$은 열린집합이다. 이때 $C(x, \varepsilon + r) \subseteq K_r \subseteq \Omega$이기도 하다. (1)의 나머지 포함 관계는 정의에서 나온다.

**(1).** $\psi : \mathbb{R}^n \to \mathbb{R}$가 매끄럽고 $C(0, \varepsilon)$ 밖에서 $0$이라 하고, $u_\psi(x) = \langle u, J_\Omega(\psi(x - \cdot)) \rangle$로 둔다. $x \in \Omega_{[\varepsilon]}$이고 $r$이 위와 같으며 $0 < |h| \le r$이라 하자. 한 변수의 [[mean-value-theorem|평균값 정리]]를 두 번 쓰면 모든 $y$에서
$$
\begin{aligned}
&\bigl|\psi(x + he_j - y) - \psi(x - y) \\
&\qquad - h\,\partial_j\psi(x - y)\bigr| \\
&\quad \le h^2 \sup|\partial_j\partial_j\psi|
\end{aligned}
$$
이다. 왼쪽은 $y \notin C(x, \varepsilon + r)$이면 $0$이다. $C(x, \varepsilon + r)$은 부피가 $v = (2\varepsilon + 2r)^n$인 닫힌 상자에 포함되므로, 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
&\Bigl|\frac{u_\psi(x + he_j) - u_\psi(x)}{h} - u_{\partial_j\psi}(x)\Bigr| \\
&\quad \le |h|\,\lVert u \rVert\,v^{1/2} \sup|\partial_j\partial_j\psi|
\end{aligned}
$$
이다. 따라서 $\partial_j u_\psi = u_{\partial_j\psi}$이다. 같은 방법으로 $\lVert w \rVert \le r$이면 $|\psi(x + w - y) - \psi(x - y)|$는 $\sum_j \sup|\partial_j\psi| \cdot \lVert w \rVert$ 이하이므로 $u_\psi$는 $x$에서 연속이다. $\partial_j\psi$도 $C(0, \varepsilon)$ 밖에서 $0$인 매끄러운 함수이므로, $k$에 대한 귀납법으로 $u_\psi$는 모든 $k$에서 $k$번 연속미분가능하다. $\psi = \varrho_\varepsilon$로 두면 첫째 식과 높은 편도함수의 식이 나온다. 둘째 식은 코시–슈바르츠 부등식이고, 선형성은 내적의 선형성이다.

**(4)의 앞부분과 (i), (ii).** $x_0 \in \Omega_{[\varepsilon]}$이면 위에서처럼 $C(x_0, \varepsilon + 2r) \subseteq \Omega$인 $r > 0$이 있다. $W$를 중심이 $x_0$이고 반지름이 $\varepsilon + 2r$인 열린 공이라 하면 $f|_W$는 유계인 연속함수이므로 $f|_W \in \mathcal{R}^2(W)$이고, $\lVert x - x_0 \rVert < r$이면 $x \in W_{[\varepsilon]}$이며 $f^{[\varepsilon]}(x) = (J_W(f|_W))^{[\varepsilon]}(x)$이다. 따라서 (1)에 의해 $f^{[\varepsilon]}$은 $x_0$의 둘레에서 매끄럽다.

변수 $y = x - z$로 바꾸면 $x \in \Omega_{[\varepsilon]}$에서
$$
f^{[\varepsilon]}(x) = \int_{C(0, \varepsilon)} \varrho_\varepsilon(z)f(x - z)\,dz
$$
이다. (i) $K \ne \emptyset$이라 하고 $K_r \subseteq \Omega$인 $r > 0$을 잡는다. $\eta > 0$이라 하자. $f$는 콤팩트 집합 $K_r$에서 고르게 연속이므로 $\delta \le r$인 $\delta > 0$이 있어 $x \in K$이고 $\lVert z \rVert \le \delta$이면 $|f(x - z) - f(x)| \le \eta$이다. $\int \varrho_\varepsilon = 1$이므로 $\varepsilon \le \delta$이면 $K$에서 $|f^{[\varepsilon]} - f| \le \eta$이다.

(ii) $f$가 연속미분가능하다고 하자. $x \in \Omega_{[\varepsilon]}$이고 $C(x, \varepsilon + r) \subseteq \Omega$라 하자. $0 < |h| \le r$이고 $\lVert z \rVert \le \varepsilon$이면 평균값 정리에 의해 $f(x + he_j - z) - f(x - z) = h\,\partial_jf(x + te_j - z)$인 $t$가 $0$과 $h$ 사이에 있다. $\partial_jf$는 $C(x, \varepsilon + r)$에서 고르게 연속이므로, $\eta > 0$마다 $|h|$가 충분히 작으면 $(f(x + he_j - z) - f(x - z))/h$와 $\partial_jf(x - z)$의 차이는 모든 $z$에서 $\eta$ 이하이다. $\varrho_\varepsilon(z)$를 곱해 적분하면 $\partial_j(f^{[\varepsilon]})(x) = (\partial_jf)^{[\varepsilon]}(x)$이다. $k$번까지 되풀이하고 (i)을 쓴다.

**(iii).** $K = \emptyset$이면 $f = 0$이다. $K \ne \emptyset$이면 $K_{2r} \subseteq \Omega$인 $r > 0$을 잡고 $\varepsilon_0 = r$, $K' = K_r$로 둔다. $f$를 $0$으로 늘인 함수 $\widetilde{f} \in C_c(\mathbb{R}^n)$에 대하여, $\Omega$의 모든 점에서 $f^{[\varepsilon]} = \widetilde{f}^{[\varepsilon]}$이고 오른쪽은 $(\mathbb{R}^n)_{[\varepsilon]} = \mathbb{R}^n$에서 매끄럽다. $\varepsilon \le r$이고 $x \notin K_r$이면 $C(x, \varepsilon)$은 $K$와 만나지 않으므로 $\widetilde{f}^{[\varepsilon]}(x) = 0$이다. 따라서 제곱 (5)에 의해 $f^{[\varepsilon]} \in C_c^\infty(\Omega)$이다. $f$와 $f^{[\varepsilon]}$은 $K_r$ 밖에서 $0$이므로, 고른 수렴은 $\widetilde{f}$와 콤팩트 집합 $K_r$에 (i), (ii)를 쓴 것이다. 부호와 크기는 $0 \le \varrho_\varepsilon$과 $\int \varrho_\varepsilon = 1$에서 나온다.

**(2).** 먼저 $f \in C_c(\mathbb{R}^n)$이 콤팩트 집합 $K \ne \emptyset$ 밖에서 $0$이라 하자. 코시–슈바르츠 부등식을 $\sqrt{\varrho_\varepsilon(x - y)}$와 $\sqrt{\varrho_\varepsilon(x - y)}f(y)$에 쓰면
$$
f^{[\varepsilon]}(x)^2 \le \int_{\mathbb{R}^n} \varrho_\varepsilon(x - y)f(y)^2\,dy
$$
이다. 피적분함수를 $x$와 $y$의 함수로 보면 연속이고, $x \in K_\varepsilon$, $y \in K$가 아니면 $0$이며, $\sup\varrho_\varepsilon \cdot f(y)^2$ 이하이고, $x$의 함수로는 $K_\varepsilon$을 품는 닫힌 상자의 지시함수의 상수배 이하이다. 따라서 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3)에 의해 두 순서 모두 단면 조건을 만족하고, 변수 바꾸기의 (6)의 (ii)로 순서를 바꾸면
$$
\begin{aligned}
&\int_{\mathbb{R}^n} (f^{[\varepsilon]})^2 \\
&\quad \le \int_{\mathbb{R}^n} f(y)^2 \Bigl(\int_{\mathbb{R}^n} \varrho_\varepsilon(x - y)\,dx\Bigr)dy \\
&\quad = \lVert f \rVert_{\mathbb{R}^n}^2
\end{aligned}
$$
이다.

$u \in \mathbf{L}^2(\mathbb{R}^n)$이라 하자. $Q$가 비퇴화 닫힌 상자이고 $f \in C_c(\mathbb{R}^n)$이면, (1)에 의해 $|u^{[\varepsilon]} - f^{[\varepsilon]}| \le \lVert \varrho_\varepsilon \rVert_{\mathbb{R}^n}\lVert u - J_{\mathbb{R}^n}f \rVert$이므로
$$
\begin{aligned}
&\Bigl(\int_Q (u^{[\varepsilon]})^2\Bigr)^{1/2} \\
&\quad \le \lVert f \rVert_{\mathbb{R}^n} \\
&\qquad + \lVert \varrho_\varepsilon \rVert_{\mathbb{R}^n}\lVert u - J_{\mathbb{R}^n}f \rVert \operatorname{vol}(Q)^{1/2}
\end{aligned}
$$
이다. $J_{\mathbb{R}^n}f$를 $u$에 얼마든지 가깝게 잡을 수 있으므로 왼쪽은 $\lVert u \rVert$ 이하이다. $\mathcal{K}(\mathbb{R}^n)$의 모든 원소는 닫힌 상자에 포함되므로 $u^{[\varepsilon]} \in \mathcal{R}^2(\mathbb{R}^n)$이고 $\lVert u^{[\varepsilon]} \rVert_{\mathbb{R}^n} \le \lVert u \rVert$이다. $\eta > 0$이라 하고 $\lVert u - J_{\mathbb{R}^n}f \rVert < \eta$인 $f \in C_c(\mathbb{R}^n)$을 잡으면
$$
\lVert J_{\mathbb{R}^n}(u^{[\varepsilon]}) - u \rVert \le 2\eta + \lVert f^{[\varepsilon]} - f \rVert_{\mathbb{R}^n}
$$
이다. (4)의 (iii)에 의해 $f^{[\varepsilon]}$은 한 콤팩트 집합 밖에서 $0$이면서 $f$로 고르게 수렴하므로, 제곱 (4)의 (i)과 같은 어림으로 마지막 항은 $0$으로 수렴한다.

**(3).** $\widetilde{u} = \operatorname{ext}_{\mathbb{R}^n}u$로 둔다. $x \in \Omega_{[\varepsilon]}$이면 제한과 영 연장의 (2)의 (ii)에 의해
$$
\begin{aligned}
\widetilde{u}^{[\varepsilon]}(x) &= \langle u, \operatorname{res}_\Omega J_{\mathbb{R}^n}(\varrho_\varepsilon(x - \cdot)) \rangle \\
&= u^{[\varepsilon]}(x)
\end{aligned}
$$
이다. 따라서 $u^{[\varepsilon]}|_V = \widetilde{u}^{[\varepsilon]}|_V$이고 첫 부분은 (2)와 제곱 (6)의 (i)에서 나온다. 둘째 부분에서 $V \subseteq \Omega_{[\varepsilon]}$인 것은 (1)이고, $J_V(u^{[\varepsilon]}|_V) = \operatorname{res}_V J_{\mathbb{R}^n}(\widetilde{u}^{[\varepsilon]})$은 (2)에 의해 $\operatorname{res}_V\widetilde{u} = \operatorname{res}_V(\operatorname{res}_\Omega\widetilde{u}) = \operatorname{res}_V u$로 수렴한다.

**(5).** $J_\Omega(C_c(\Omega))$가 조밀하므로 $f \in C_c(\Omega)$가 주는 원소를 어림하면 된다. (4)의 (iii)에서 $f^{[\varepsilon]} - f$는 콤팩트 집합 $K'$ 밖에서 $0$이고 $0$으로 고르게 수렴하므로 $\lVert f^{[\varepsilon]} - f \rVert_\Omega$는 $0$으로 수렴한다. 판정은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (5)이다.

**(6).** $\varphi$가 콤팩트 집합 $K \subseteq \Omega_{[\varepsilon]}$ 밖에서 $0$이라 하자. $K = \emptyset$이면 양쪽이 $0$이다. $K \ne \emptyset$이면 $K_\varepsilon$의 점 $y$마다 $\lVert y - x \rVert \le \varepsilon$인 $x \in K$가 있으므로($K$가 콤팩트여서 거리가 실제로 얻어진다) $K_\varepsilon \subseteq \Omega$이다. $\varphi^{[\varepsilon]}$은 $K_\varepsilon$ 밖에서 $0$이므로 $C_c^\infty(\Omega)$의 원소이다. (1)에 의해 등식의 두 쪽은 모두 $u$에 대하여 선형이고 연속이므로 $u = J_\Omega f$, $f \in C_c(\Omega)$에서 확인하면 된다. 이때 $f$와 $\varphi$를 $0$으로 늘이면 두 쪽은
$$
\varphi(x)\,\varrho_\varepsilon(x - y)\,f(y)
$$
를 두 순서로 반복적분한 것이다. 이 함수는 연속이고 콤팩트 집합 밖에서 $0$이므로 (2)의 증명에서처럼 순서를 바꿀 수 있고, $\varrho_\varepsilon(x - y) = \varrho_\varepsilon(y - x)$이다.
:::

## 예시와 반례

:::example[다항식을 매끄럽게 하기]
$\Omega = \mathbb{R}$이고 $f(x) = ax + b$이면 $\varrho_\varepsilon$이 짝함수이므로 $f^{[\varepsilon]} = f$입니다. $f(x) = x^2$이면
$$
\begin{aligned}
f^{[\varepsilon]}(x) &= \int_{-\varepsilon}^{\varepsilon} \varrho_\varepsilon(z)(x - z)^2\,dz \\
&= x^2 + \varepsilon^2\int_{-1}^{1} z^2\varrho_1(z)\,dz
\end{aligned}
$$
입니다. 적분은 $1$보다 작으므로 $f^{[\varepsilon]}$과 $f$의 차이는 모든 점에서 $\varepsilon^2$보다 작습니다.
:::

:::example[뛰는 곳]
$\Omega = \mathbb{R}$에서 $f$가 $(0, 1)$의 지시함수이면 $\varepsilon \le 1$일 때 $(J_{\mathbb{R}}f)^{[\varepsilon]}(0) = \int_{-\varepsilon}^{0} \varrho_\varepsilon(z)\,dz = \frac{1}{2}$입니다. 매끄럽게 한 함수는 $[-\varepsilon, \varepsilon]$과 $[1 - \varepsilon, 1 + \varepsilon]$ 밖에서는 $f$와 같고, 그 안에서는 $0$과 $1$ 사이의 값을 갖습니다. 그래서 차이의 제곱의 적분은 $4\varepsilon$ 이하이고 $0$으로 가지만, $0$의 둘레에서 고르게 수렴하지는 않습니다.
:::

:::counterexample[수렴의 빠르기는 원소에 따라 다르다]
$\varepsilon$을 고정하면 노름이 $1$이면서 $\lVert J_{\mathbb{R}^n}(u^{[\varepsilon]}) - u \rVert$가 $1$에 얼마든지 가까운 $u$가 있습니다. 부피가 $v$인 아주 작은 공 밖에서 $0$인 연속함수 $f$가 $\lVert f \rVert_{\mathbb{R}^n} = 1$이면 코시–슈바르츠 부등식에 의해 $|f^{[\varepsilon]}| \le \sup\varrho_\varepsilon \cdot v^{1/2}$입니다. $f^{[\varepsilon]}$은 크기가 정해진 공 밖에서 $0$이므로, $v$를 줄이면 $\lVert f^{[\varepsilon]} \rVert_{\mathbb{R}^n}$은 $0$으로 갑니다.
:::

:::counterexample[경계까지 수렴하지는 않는다]
$\Omega = (0, 1)$이고 $u = J_\Omega 1$이면 $\Omega_{[\varepsilon]} = (\varepsilon, 1 - \varepsilon)$에서 $u^{[\varepsilon]} = 1$입니다. $u$를 $0$으로 늘인 뒤 매끄럽게 한 함수의 $0$에서의 값은 $\frac{1}{2}$입니다. 함수를 $0$으로 늘이면 경계에 뛰는 곳이 생기므로, 연속함수에서도 경계까지의 고른 수렴은 없습니다.
:::

## 확인 질문

:::check[$\Omega$ 위의 함수가 주지 않는 원소 $u$에서도 $u^{[\varepsilon]}(x)$는 정해지는가?]
정해집니다. $u^{[\varepsilon]}(x)$는 $u$와 $J_\Omega(\varrho_\varepsilon(x - \cdot))$의 내적이고, $u$의 값을 쓰지 않습니다. (1)에 의해 이 함수는 $\Omega_{[\varepsilon]}$에서 매끄럽습니다.
:::

:::check[$u^{[\varepsilon]} = 0$이 모든 작은 $\varepsilon$에서 성립하면 $u = 0$인가?]
그렇습니다. 폐포가 $\Omega$에 포함되는 콤팩트 집합인 열린 공 $V$마다 (3)에 의해 $\operatorname{res}_V u = 0$입니다. 이런 공의 합집합은 $\Omega$이므로 제한과 영 연장의 (4)에 의해 $u = 0$입니다.
:::
