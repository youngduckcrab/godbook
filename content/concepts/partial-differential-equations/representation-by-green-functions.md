---
title: 그린 함수로 적은 해
title_en: Representation of Solutions by Green's Functions
aliases: [그린 표현 공식, 그린 함수의 대칭성, 푸아송 공식, Green representation formula, symmetry of Green's function]
kind: theorem
field: partial-differential-equations
msc: ["35J08", "35J25", "35C15"]
level: grad
summary: "유계 열린집합의 그린 함수를 알면 푸아송 방정식의 해를 적분 하나로 적을 수 있다는 것을 증명한다. 오른쪽이 유계이고 국소적으로 횔더 연속이면 경계에서 0 인 해가 정확히 하나 있고 그것이 그린 함수를 곱해 적분한 것이다. 같은 계산에서 그린 함수의 대칭성이 나온다. 경계가 매끄럽고 그린 함수가 경계까지 한 번 연속미분가능하면, 조화함수는 경계값에 그린 함수의 법선도함수를 곱해 적분한 것이다."
requires: [green-function-of-a-bounded-domain, fundamental-solution-of-the-laplacian, newtonian-potential, newtonian-potential-of-bounded-data, hoelder-continuous-data-for-the-poisson-equation, maximum-principle-on-a-compact-set, classical-and-weak-solutions, weak-solution-of-the-dirichlet-problem, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, mollification-in-l2, weyl-lemma, integral-on-an-open-set, bounded-domain-with-smooth-boundary, surface-integral-on-a-smooth-boundary, divergence-theorem-on-smooth-domains, harmonic-function-in-rn, boundary-continuity-by-barriers, interior-and-closure, boundary, open-ball, vector-fields-and-forms]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Green’s Functions 절, 대칭성(label GxyGyx) laplace.tex:1307–1587, 적분 표현(label laplace_dirichlet1) laplace.tex:1596–1704, 경계값의 식(label laplace_dirichlet2) laplace.tex:1747–1767 과 그 뒤의 계산 1769–1945; Existence of Green’s Functions 절, 경계값의 식의 증명 elliptic.tex:6337–6388"
    checked: original
    note: "출처는 두 극의 둘레에서 작은 공을 떼어 내고 그린 항등식을 써서 대칭성을 얻는다. 경계값의 식은 해가 C¹(Ω̄)에 들 때 laplace.tex 에서 셈하고, 경계값이 연속이기만 한 경우는 elliptic.tex 에서 다항식으로 고르게 어림해 증명한다. 이 항목은 극을 매끄러운 방사형 밀도로 번지게 한 뒤 약한 꼴의 대칭성을 쓰므로, 적분 표현과 대칭성에는 경계의 매끄러움이 필요하지 않다. 이 항목의 경계값의 식은 그린 함수가 경계까지 한 번 연속미분가능하다고 가정하고 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $w_y$, 그린 함수 $\mathfrak{G}_\Omega$는 [[green-function-of-a-bounded-domain|유계 열린집합의 그린 함수]]의 것이다. 곧 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합이고 $\partial\Omega$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족한다. $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]], $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], $\operatorname{lap}$과 $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], $\int_\Omega$는 [[integral-on-an-open-set|열린집합 위의 적분]]이다.

**국소적으로 횔더 연속**이라는 말은 [[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]]의 것이고 지수는 점마다 달라도 된다. 연속미분가능한 함수는 국소적으로 횔더 연속이다.

1. (**적분으로 적은 해**) $f : \Omega \to \mathbb{R}$가 유계이고 국소적으로 횔더 연속이라 하자. $\overline{\Omega}$에서 연속이고 $\Omega$에서 두 번 연속미분가능하며
   $$
   \begin{aligned}
   \operatorname{lap} u_f(x) &= f(x) & &(x \in \Omega), \\
   u_f(x) &= 0 & &(x \in \partial\Omega)
   \end{aligned}
   $$
   인 함수 $u_f : \overline{\Omega} \to \mathbb{R}$가 정확히 하나 있다. 모든 $x \in \Omega$에서 $y$의 함수 $\mathfrak{G}_\Omega(x, y)f(y)$는 $\Omega - \{x\}$에서 절대적분가능하고
   $$
   u_f(x) = \int_\Omega \mathfrak{G}_\Omega(x, y)f(y)\,dy
   $$
   이다. 적분에서 한 점 $y = x$는 뺀다.
2. (**대칭성**) $x, y \in \Omega$이고 $x \ne y$이면 $\mathfrak{G}_\Omega(x, y) = \mathfrak{G}_\Omega(y, x)$이다.
3. (크기와 부호) (1)에서 $\Omega \subseteq C(p, \rho)$이고 $\Omega$에서 $|f| \le M$이면 $\overline{\Omega}$에서
   $$
   |u_f| \le \frac{M\rho^2}{2n}
   $$
   이다. $\Omega$에서 $f \ge 0$이면 $\overline{\Omega}$에서 $u_f \le 0$이다.
4. (**경계값으로 적은 해**) $\Omega$가 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고, 모든 $x \in \Omega$에서 $w_x$가 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 $C^1(\overline{\Omega})$에 든다고 하자. $x \in \Omega$, $y \in \partial\Omega$에 대하여 $\mathfrak{G}_\Omega(x, \cdot)$의 바깥 법선 방향 미분을
   $$
   \begin{aligned}
   &\partial_{\nu, y}\mathfrak{G}_\Omega(x, y) \\
   &\ = \langle \operatorname{grad}\mathfrak{v}(y - x), \nu(y) \rangle \\
   &\qquad - \partial_\nu w_x(y)
   \end{aligned}
   $$
   로 정한다. $\mathfrak{v}$는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], $\nu$는 바깥쪽 단위법벡터이다. 이 값은 $0$ 이상이고, $\int_{\partial\Omega}$가 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]일 때
   $$
   \int_{\partial\Omega}\partial_{\nu, y}\mathfrak{G}_\Omega(x, y)\,d\sigma(y) = 1
   $$
   이다. $g : \partial\Omega \to \mathbb{R}$가 연속이고 $u$가 경계값이 $g$인 조화함수라 하자. 다음 (i)이나 (ii)이면 모든 $x \in \Omega$에서
   $$
   \begin{aligned}
   &u(x) \\
   &\ = \int_{\partial\Omega} g(y)\,\partial_{\nu, y}\mathfrak{G}_\Omega(x, y)\,d\sigma(y)
   \end{aligned}
   $$
   이다.
   - (i) $u \in C^1(\overline{\Omega})$이다.
   - (ii) $g$는 $\partial\Omega$에서 연속함수의 열 $(g_k)$의 고른 극한이고, 경계값이 $g_k$인 조화함수는 모두 $C^1(\overline{\Omega})$에 든다.

(4)의 $u$는 유계 열린집합의 그린 함수의 (6)에 의해 정확히 하나 있다.
:::

:::english
$\Omega$, $w_y$ and the Green's function $\mathfrak{G}_\Omega$ are those of the entry on the Green's function of a bounded open set; thus $\Omega$ is a nonempty bounded open subset of $\mathbb{R}^n$ satisfying the exterior ball condition at every point of $\partial\Omega$. $\overline{\Omega}$ is the closure, $\partial\Omega$ the boundary, $B(p, r)$ and $C(p, r)$ are the open and closed balls, $\operatorname{lap}$ and $\operatorname{grad}$ are those of the entry on vector fields and forms, harmonic functions are those of the entry on harmonic functions on $\mathbb{R}^n$, and $\int_\Omega$ is the integral on an open set.

**Locally Hölder continuous** is used in the sense of the entry on Hölder continuous data for the Poisson equation, and the exponent may vary from point to point. Continuously differentiable functions are locally Hölder continuous.

1. (**The solution as an integral**) Let $f : \Omega \to \mathbb{R}$ be bounded and locally Hölder continuous. There is exactly one function $u_f : \overline{\Omega} \to \mathbb{R}$ that is continuous on $\overline{\Omega}$, twice continuously differentiable in $\Omega$, and satisfies $\operatorname{lap} u_f = f$ in $\Omega$ and $u_f = 0$ on $\partial\Omega$. For every $x \in \Omega$ the function $\mathfrak{G}_\Omega(x, y)f(y)$ of $y$ is absolutely integrable on $\Omega - \{x\}$, and $u_f(x) = \int_\Omega \mathfrak{G}_\Omega(x, y)f(y)\,dy$, where the single point $y = x$ is omitted from the integral.
2. (**Symmetry**) If $x, y \in \Omega$ and $x \ne y$, then $\mathfrak{G}_\Omega(x, y) = \mathfrak{G}_\Omega(y, x)$.
3. (Size and sign) In (1), if $\Omega \subseteq C(p, \rho)$ and $|f| \le M$ in $\Omega$, then $|u_f| \le \frac{M\rho^2}{2n}$ on $\overline{\Omega}$. If $f \ge 0$ in $\Omega$, then $u_f \le 0$ on $\overline{\Omega}$.
4. (**The solution from boundary values**) Let $\Omega$ be a bounded open set with smooth boundary, and suppose that for every $x \in \Omega$ the function $w_x$ belongs to the space $C^1(\overline{\Omega})$ of the entry on the divergence theorem with smooth boundary. For $x \in \Omega$ and $y \in \partial\Omega$ define the derivative of $\mathfrak{G}_\Omega(x, \cdot)$ in the direction of the outward normal by $\partial_{\nu, y}\mathfrak{G}_\Omega(x, y) = \langle \operatorname{grad}\mathfrak{v}(y - x), \nu(y) \rangle - \partial_\nu w_x(y)$, where $\mathfrak{v}$ is the fundamental solution of the Laplacian and $\nu$ is the outward normal. This value is at least $0$, and $\int_{\partial\Omega}\partial_{\nu, y}\mathfrak{G}_\Omega(x, y)\,d\sigma(y) = 1$, where $\int_{\partial\Omega}$ is the integral over a smooth boundary. Let $g : \partial\Omega \to \mathbb{R}$ be continuous and let $u$ be the harmonic function with boundary values $g$. Under (i) or (ii) below, $u(x) = \int_{\partial\Omega} g(y)\,\partial_{\nu, y}\mathfrak{G}_\Omega(x, y)\,d\sigma(y)$ for every $x \in \Omega$.
   - (i) $u \in C^1(\overline{\Omega})$.
   - (ii) $g$ is the uniform limit on $\partial\Omega$ of a sequence $(g_k)$ of continuous functions, and the harmonic functions with boundary values $g_k$ all belong to $C^1(\overline{\Omega})$.

The function $u$ in (4) exists and is unique by (6) of the entry on the Green's function of a bounded open set.
:::

## 직관

$\mathfrak{G}_\Omega(x, y)$는 점 $y$에 놓은 크기 $1$의 자료가 점 $x$에 일으키는 반응입니다. 방정식이 선형이므로 자료 $f$를 잘게 나누어 점마다 $f(y)\,dy$만큼 놓고 반응을 더하면 전체의 반응이 됩니다. (1)의 식이 그것입니다.

대칭성은 "$y$의 자료가 $x$에 일으키는 반응"과 "$x$의 자료가 $y$에 일으키는 반응"이 같다는 뜻입니다. 영역의 모양이 아무리 찌그러져 있어도 성립하며, 까닭은 경계에서 $0$인 두 함수에 대하여 $\int u\operatorname{lap}v = \int v\operatorname{lap}u$라는 것입니다. 점에 놓인 자료를 그대로 넣으면 적분이 뜻을 잃으므로, 증명에서는 자료를 작은 공에 매끄럽게 번지게 하고 씁니다. 방사형으로 번지게 하면 공 밖에서는 반응이 조금도 달라지지 않습니다.

(4)는 자료가 안이 아니라 경계에 있을 때입니다. 벽의 점 $y$에 걸린 값이 안의 점 $x$에 미치는 몫이 그린 함수의 법선도함수이고, 그 몫은 모두 $0$ 이상이며 합이 $1$입니다. 그러니 $u(x)$는 경계값의 무게를 준 평균입니다.

## 증명

:::idea
극 $x$에 놓인 점 자료를 밀도 $\varrho_\varepsilon(\cdot - x)$로 바꾼 해 $v$를 만듭니다. 뉴턴의 정리에 의해 $v$는 $B(x, \varepsilon)$ 밖에서 정확히 $\mathfrak{G}_\Omega(\cdot, x)$입니다. $u_f$와 $v$에 약한 꼴의 대칭성을 쓰고 $\varepsilon \to 0$으로 보내면 적분 표현이 나오고, $f$도 번진 점 자료로 잡으면 대칭성이 나옵니다.
:::

:::hint
해의 존재는 두 걸음입니다. 먼저 경계를 잊고 $\operatorname{lap} u = f$의 해를 하나 만들고, 그 경계값을 조화함수로 지우십시오.
:::

:::hint
(4)에서는 공을 떼어 낼 필요가 없습니다. 번진 자료의 해 $v$는 $\overline{\Omega}$에서 $C^1$이므로 그린의 둘째 항등식을 $\Omega$ 전체에 쓸 수 있습니다.
:::

:::proof
유계 열린집합의 그린 함수의 (7)에 의해 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]를 $K = \overline{\Omega}$로 쓴다.

**해의 존재와 유일성.** $f$는 연속이고 유계이다. [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]의 $\operatorname{New}f$는 횔더 연속인 자료와 푸아송 방정식의 (4)에 의해 $\mathbb{R}^n$에서 연속이고 $\Omega$에서 두 번 연속미분가능하며 $\operatorname{lap}\operatorname{New}f = f$이다. 그린 함수의 항목의 (6)에 의해 $\partial\Omega$에서 $\operatorname{New}f$와 같은 조화함수 $h$가 있고, $u_f = \operatorname{New}f - h$가 구하는 해이다. 유일성은 최대 원리의 (4)이다.

**번진 점 자료.** $x \in \Omega$이고 $C(x, 2\varepsilon) \subseteq \Omega$라 하자. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 핵 $\varrho_\varepsilon$은 매끄럽고 $0$ 이상이며 노름만의 함수이고, $B(0, \varepsilon)$ 밖에서 $0$이며 적분이 $1$이다. $\varphi(z) = \varrho_\varepsilon(z - x)$라 하고 $v = u_\varphi$라 하자. $\lVert z - x \rVert \ge \varepsilon$이면 라플라시안의 기본해의 (5)의 (iii)에 의해 $\operatorname{New}\varphi(z) = \mathfrak{v}(z - x)$이다. 특히 $\partial\Omega$에서 그러하므로 위의 $h$는 $w_x$이고
$$
v = \operatorname{New}\varphi - w_x \qquad (\mathrm{A})
$$
이며, $z \in \overline{\Omega}$이고 $\lVert z - x \rVert \ge \varepsilon$이면 $v(z) = \mathfrak{G}_\Omega(z, x)$이다.

**약한 꼴의 대칭성.** $u_f$와 $v$는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$이며, 라플라시안은 연속이고 유계이므로 [[square-integrable-functions-on-an-open-set|제곱적분가능하다]]. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega u_f$와 $J_\Omega v$는 각각 오른쪽이 $J_\Omega(-f)$, $J_\Omega(-\varphi)$인 디리클레 문제의 약한 해이다($J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이다). [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (1)의 (다)에 의해 앞의 식에는 $J_\Omega v$를, 뒤의 식에는 $J_\Omega u_f$를 시험 원소로 넣을 수 있다. 두 식의 왼쪽은 모두 $\langle \mathsf{D}v, \mathsf{D}u_f \rangle$이므로
$$
\int_\Omega u_f\varphi = \int_\Omega fv \qquad (\mathrm{B})
$$
이다.

**(1)의 식에서 변수를 바꾼 꼴.** $|f| \le M$이라 하자. $\mathfrak{v}$는 유계인 공에서 절대적분가능하고(기본해의 (4)) $w_x$는 유계이므로, $z$의 함수 $f(z)\mathfrak{G}_\Omega(z, x)$는 $\Omega - \{x\}$에서 절대적분가능하다. (A)에 의해 $v$와 $\mathfrak{G}_\Omega(\cdot, x)$는 $B(x, \varepsilon)$에서만 다르고 거기서의 차는 $\operatorname{New}\varphi(z) - \mathfrak{v}(z - x)$이다. 따라서
$$
\begin{aligned}
&\Bigl|\int_\Omega fv - \int_\Omega f(z)\mathfrak{G}_\Omega(z, x)\,dz\Bigr| \\
&\quad \le M\int_{B(x, \varepsilon)}|\operatorname{New}\varphi| \\
&\qquad + M\int_{B(0, \varepsilon)}|\mathfrak{v}|
\end{aligned}
$$
이다. $\varrho_\varepsilon(z) = \varepsilon^{-n}\varrho_1(z/\varepsilon)$이므로 $\beta = \max\varrho_1$이라 하면 $\varphi \le \beta\varepsilon^{-n}$이다. $z, y \in B(x, \varepsilon)$이면 $z - y \in B(0, 2\varepsilon)$이므로 $z \in B(x, \varepsilon)$에서
$$
|\operatorname{New}\varphi(z)| \le \frac{\beta}{\varepsilon^n}\int_{B(0, 2\varepsilon)}|\mathfrak{v}|
$$
이고, $B(x, \varepsilon)$의 부피는 $\kappa_n\varepsilon^n$이므로
$$
\begin{aligned}
&\int_{B(x, \varepsilon)}|\operatorname{New}\varphi| \\
&\quad \le \beta\kappa_n\int_{B(0, 2\varepsilon)}|\mathfrak{v}|
\end{aligned}
$$
이다($\kappa_n$은 단위 공의 부피이다). 절대적분가능한 함수의 작은 공 위의 적분은 반지름이 $0$으로 갈 때 $0$으로 가므로, $\varepsilon \to 0$일 때 $\int_\Omega fv$는 $\int_\Omega f(z)\mathfrak{G}_\Omega(z, x)\,dz$로 수렴한다. $\varrho_\varepsilon$은 $0$ 이상이고 적분이 $1$이며 $u_f$는 $x$에서 연속이므로 (B)의 왼쪽은 $u_f(x)$로 수렴한다. 따라서
$$
u_f(x) = \int_\Omega \mathfrak{G}_\Omega(z, x)f(z)\,dz \qquad (\mathrm{C})
$$
이다.

**(2).** $x, y \in \Omega$, $x \ne y$라 하고 $C(y, 2\delta) \subseteq \Omega - \{x\}$이고 $2\delta \le \lVert x - y \rVert$인 $\delta > 0$을 잡는다. $f(z) = \varrho_\delta(z - y)$는 매끄럽고 유계이므로 (C)를 쓸 수 있다. 왼쪽은 번진 점 자료의 해의 $x$에서의 값이고 $\lVert x - y \rVert \ge \delta$이므로 $\mathfrak{G}_\Omega(x, y)$이다. 오른쪽은 $\Omega - \{x\}$에서 조화인 함수 $\mathfrak{G}_\Omega(\cdot, x)$에 $\varrho_\delta(z - y)$를 곱해 적분한 것이므로 [[weyl-lemma|바일의 보조정리]]의 (4)에 의해 $\mathfrak{G}_\Omega(y, x)$이다.

**(1).** (C)에 (2)를 넣으면 (1)의 식이다.

**(3).** 경계에서 $u_f = 0$이므로 앞의 것은 최대 원리의 (5)를 $\beta = 0$으로 쓴 것이다. $f \ge 0$이면 $\operatorname{lap} u_f \ge 0$이므로 최대 원리의 (2)의 (i)에 의해 $u_f$의 최댓값은 경계에서의 값 $0$이다.

**(4).** $x \in \Omega$라 하고 $v$, $\varphi$를 위와 같이 잡는다. [[newtonian-potential|뉴턴 퍼텐셜]]의 (1)에 의해 $\operatorname{New}\varphi$는 $\mathbb{R}^n$에서 매끄러우므로 가정과 (A)에 의해 $v \in C^1(\overline{\Omega})$이다. $\partial\Omega$의 둘레에서 $v(z) = \mathfrak{v}(z - x) - w_x(z)$이므로 $\partial\Omega$에서 $\partial_\nu v(y) = \partial_{\nu, y}\mathfrak{G}_\Omega(x, y)$이다. 오른쪽은 (2)의 대칭성에 의해 실제로 $y$의 함수 $\mathfrak{G}_\Omega(x, y)$의 미분이다.

$y \in \partial\Omega$라 하자. 발산 정리의 항목의 (5)에 의해 $\partial_\nu v(y)$는 $t \to 0+$일 때 $-v(y - t\nu(y))/t$의 극한이다. $t$가 작으면 $y - t\nu(y) \in \Omega$이고 거기서 $v$는 $\mathfrak{G}_\Omega(\cdot, x)$이므로 그 값은 $0$ 이하이다($n \ge 2$이면 그린 함수의 항목의 (2), $n = 1$이면 (5)의 (ii)). 따라서 $\partial_{\nu, y}\mathfrak{G}_\Omega(x, y) \ge 0$이다.

(i)을 보이자. $u \in C^1(\overline{\Omega})$가 조화라 하자. 그린의 둘째 항등식(발산 정리의 항목의 (4))에서 $\operatorname{lap} u = 0$, $\operatorname{lap} v = \varphi$이고 $\partial\Omega$에서 $v = 0$이므로
$$
\int_\Omega u\varphi = \int_{\partial\Omega}u\,\partial_\nu v\,d\sigma
$$
이다. 바일의 보조정리의 (4)에 의해 왼쪽은 $u(x)$이다. 이것이 구하는 식이고, $u = 1$을 넣으면 핵의 적분이 $1$이라는 것도 나온다.

(ii)를 보이자. 경계값이 $g_k$인 조화함수를 $u_k$라 하자. 최대 원리의 (4)에 의해 $|u_k(x) - u(x)| \le \max_{\partial\Omega}|g_k - g|$이고, 핵이 $0$ 이상이고 적분이 $1$이므로 $g_k$와 $g$의 적분의 차도 이 수 이하이다. $u_k$에 대한 (i)의 식에서 $k \to \infty$로 보내면 된다.
:::

## 예시와 반례

:::example[구간에서 직접 적분하기]
$n = 1$, $\Omega = (0, L)$, $f = 1$이라 합시다. [[green-function-of-a-bounded-domain|유계 열린집합의 그린 함수]]의 (5)의 식을 $y < x$와 $y > x$로 나누어 적분하면
$$
\begin{aligned}
u_f(x) &= -\frac{L - x}{L}\int_0^x y\,dy \\
&\quad - \frac{x}{L}\int_x^L (L - y)\,dy \\
&= -\frac{x(L - x)}{2}
\end{aligned}
$$
입니다. 두 번 미분하면 $1$이고 양 끝에서 $0$입니다. 경계값의 식도 볼 수 있습니다. $y = L$에서의 바깥 방향 미분은 $x/L$, $y = 0$에서의 것은 $(L - x)/L$이므로 경계값이 $g(0)$, $g(L)$인 조화함수는 $\frac{L - x}{L}g(0) + \frac{x}{L}g(L)$, 곧 두 값을 잇는 일차함수입니다.
:::

:::example[크기의 어림이 등식이 되는 경우]
$\Omega = B(p, \rho)$이고 $f = M > 0$이 상수이면 $u_f(x) = \frac{M}{2n}(\lVert x - p \rVert^2 - \rho^2)$입니다. 중심에서 $|u_f(p)| = M\rho^2/(2n)$이므로 (3)의 상수는 더 줄일 수 없습니다.

반지름 $\rho$인 공에 드는 어떤 모양의 방에서도, 난로의 세기가 $M$ 이하이고 벽의 온도가 $0$이면 온도의 절댓값은 공 모양 방의 가장 큰 값을 넘지 못합니다.
:::

:::counterexample[연속이기만 한 오른쪽]
$n \ge 2$이고 $f$가 연속이고 유계이기만 하면, (1)의 적분은 여전히 수렴하지만 두 번 연속미분가능한 해가 없을 수 있습니다. [[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]]의 (3)의 함수 $f_0$을 $\Omega = B(0, \frac{1}{2})$에서 생각합시다. 거기서 $|\ln\lVert x \rVert| \ge \ln 2$이므로 $f_0$은 연속이고 유계입니다. 그러나 $0$의 어떤 둘레에도 $\operatorname{lap} u = f_0$인 두 번 연속미분가능한 함수 $u$가 없습니다. $f_0$은 $0$의 어떤 둘레에서도 횔더 연속이 아닙니다.
:::

:::remark[(4)의 가정은 언제 확인되는가]
공에서는 $w_x$를 식으로 적을 수 있고 그 식이 $\overline{\Omega}$의 둘레에서 매끄러우므로 (4)의 가정이 바로 확인됩니다. 식을 모르는 영역에서는 $w_x$가 경계까지 미분가능하다는 것을 따로 증명해야 합니다. 경계에 안쪽으로 꺾인 모서리가 있는 영역에서는 경계값이 매끄러워도 조화함수의 기울기가 모서리 가까이에서 유계가 아닐 수 있습니다.
:::

## 확인 질문

:::check[$\Omega$가 떨어져 있는 두 공의 합집합이고 $f$가 한쪽 공에서만 $0$이 아니면, 다른 쪽 공에서 $u_f$는 얼마입니까?]
$0$입니다. $x$와 $y$가 서로 다른 성분에 있으면 $n \ge 2$에서는 [[green-function-of-a-bounded-domain|그린 함수의 항목]]의 (2)에 의해, $n = 1$에서는 (5)에 의해 $\mathfrak{G}_\Omega(x, y) = 0$이므로 (1)의 적분이 $0$입니다.
:::

:::check[경계가 매끄럽고 (4)의 가정이 성립할 때, 경계의 작은 조각에서만 $1$에 가깝고 나머지에서 $0$인 연속인 경계값 $g$를 가진 조화함수는 음수가 될 수 있습니까? $g \ge 0$이라 합시다.]
될 수 없습니다. 핵 $\partial_{\nu, y}\mathfrak{G}_\Omega(x, y)$가 $0$ 이상이므로, (i)이나 (ii)이면 적분은 $0$ 이상입니다. 이 결론만이라면 최대 원리의 (3)에서도 바로 나오고 (4)의 가정은 필요하지 않습니다.
:::
