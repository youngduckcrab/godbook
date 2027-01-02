---
title: 디리클레 고유함수의 크기와 경계
title_en: Size and Boundary Values of Dirichlet Eigenfunctions
aliases: [고유함수의 최댓값 어림, 고유함수의 경계값, 고유함수 급수의 고른 수렴, sup norm bound for eigenfunctions, boundary continuity of eigenfunctions]
kind: theorem
field: partial-differential-equations
msc: ["35P20", "35B45", "35J05"]
level: grad
summary: "유계 영역의 디리클레 고유함수의 최댓값은 고윳값의 거듭제곱으로 눌리고, 바깥에서 공이 닿는 경계점에서는 고유함수가 0으로 간다. 그래서 콤팩트 집합 밖에서 0인 매끄러운 함수의 고유함수 급수는 영역 전체에서 고르게 수렴한다. 열방정식의 급수해를 경계와 처음 시각까지 다루는 데 쓴다."
requires: [euclidean-metric-on-rn, open-set-in-metric-space, interior-and-closure, boundary, vector-fields-and-forms, smooth-map-on-a-subset, volume-of-the-n-ball, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, integral-on-an-open-set, iterated-integrals-on-open-sets, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, lipschitz-functions-of-l2-elements, mollification-in-l2, sobolev-space-h1-zero, sobolev-space-h1, product-and-change-of-variables-in-h1, chain-rule-in-h1, weak-derivatives-of-classical-functions, dirichlet-eigenvalues-of-a-bounded-open-set, smoothness-of-eigenfunctions, min-max-and-domain-monotonicity, boundary-continuity-by-barriers, divergence-theorem-on-balls-in-rn, weierstrass-m-test, uniform-limit-of-continuous-maps, logarithmic-cutoffs-at-a-point, laplacian-eigenvalues-on-a-disc]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Eigenvalue Problems for the Laplacian Operator 절의 첫머리와 Rectangle, Disk 소절 (laplace.tex:5745–6062), Eigenvalue Problems for the Laplacian Operator (continued) 절의 약한 꼴 (elliptic.tex:3094–3141)"
    checked: original
    note: "출처는 경계가 충분히 매끄러운 영역에서 −lap 의 디리클레 고유함수를 정하고, 뒤에서 이것을 H¹₀ 의 약한 꼴로 다시 적는다. 예시 '구간과 상자'와 '원판의 가운데에서는 커진다'의 고유함수는 출처의 Rectangle, Disk 소절과 같은 대상이다. 진술의 틀은 고유함수의 크기와 경계값에 관한 표준적인 것이고, 상수를 드러낸 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이다. 연결이 아니어도 된다. 폐포 $\overline{\Omega}$와 경계 $\partial\Omega$는 [[interior-and-closure|내부와 폐포]]와 [[boundary|경계]], $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $C_c^\infty(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]]의 것, 곧 반지름이 $1$인 공의 부피이다. 매끄럽다는 것은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 바깥 공 조건은 [[boundary-continuity-by-barriers|장벽함수와 경계까지의 연속성]]의 것이다.

$(\lambda_k)_{k \in \mathbb{N}}$은 $\Omega$의 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]을 중복도만큼 되풀이하여 작은 것부터 늘어놓은 것이고, $(e_k)$는 그 항목의 (1)의 고유벡터이다. $\{e_k : k \in \mathbb{N}\}$은 $\mathbf{L}^2(\Omega)$의 정규직교 기저이다. $U_k : \Omega \to \mathbb{R}$는 $J_\Omega U_k = e_k$인 매끄러운 함수이고 $\Omega$에서 $-\operatorname{lap}U_k = \lambda_kU_k$이다([[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (2)의 (ii)).

다음이 성립한다.

1. (**최댓값의 어림**) $C_n = \dfrac{2\cosh(1)\,\kappa_n^{1/2}}{\kappa_{n+1}}$이라 하자. $U$가 디리클레 고윳값 $\lambda$의 고유함수이면 $\Omega$의 모든 점 $x$에서
   $$
   |U(x)| \le C_n\,\lambda^{n/4}\,\lVert J_\Omega U \rVert
   $$
   이다. 특히 모든 $k$에서 $|U_k| \le C_n\lambda_k^{n/4}$이다. 상수는 $\Omega$의 크기에도 모양에도 따르지 않는다.
2. (**경계값**) $p \in \partial\Omega$이고 $\Omega$가 $p$에서 바깥 공 조건을 만족하면, $x \in \Omega$가 $p$로 갈 때 모든 고유함수 $U$에서 $U(x)$는 $0$으로 간다. $\partial\Omega$의 모든 점에서 바깥 공 조건이 성립하면, $\partial\Omega$에서 $0$으로 두어 늘인 $U : \overline{\Omega} \to \mathbb{R}$는 연속이다.
3. (**고른 수렴**) $f \in C_c^\infty(\Omega)$이면 모든 자연수 $N$과 $k$에서
   $$
   |\langle J_\Omega f, e_k \rangle| \le \lambda_k^{-N}\,\lVert J_\Omega(\operatorname{lap}^N f) \rVert
   $$
   이다. $\sum_{k=1}^{\infty} |\langle J_\Omega f, e_k \rangle|\sup_\Omega|U_k| < \infty$이고, $\Omega$의 모든 점에서
   $$
   f(x) = \sum_{k=1}^{\infty} \langle J_\Omega f, e_k \rangle\,U_k(x)
   $$
   이다. 급수는 절대수렴하고 $\Omega$에서 고르게 수렴한다.
4. (**지수함수를 곱한 합**) $\alpha \ge 0$과 $\tau > 0$이면 $\sum_{k=1}^{\infty} \lambda_k^{\alpha}e^{-\lambda_k\tau} < \infty$이고 $\sum_{k=1}^{\infty} \lambda_k^{-n} < \infty$이다.
:::

:::english
Let $n$ be a natural number and $\Omega$ a nonempty bounded open subset of $\mathbb{R}^n$, not necessarily connected. Let $\kappa_n$ be the volume of the unit ball in $\mathbb{R}^n$. Let $(\lambda_k)$ be the Dirichlet eigenvalues of $\Omega$ in increasing order, repeated according to multiplicity, $(e_k)$ the corresponding orthonormal basis of $\mathbf{L}^2(\Omega)$ of eigenvectors, and $U_k$ the smooth function on $\Omega$ with $J_\Omega U_k = e_k$; then $-\operatorname{lap}U_k = \lambda_kU_k$ in $\Omega$.

The following hold.

1. (**Sup norm bound**) Let $C_n = 2\cosh(1)\kappa_n^{1/2}/\kappa_{n+1}$. If $U$ is an eigenfunction for the Dirichlet eigenvalue $\lambda$, then $|U(x)| \le C_n\lambda^{n/4}\lVert J_\Omega U \rVert$ for all $x \in \Omega$. In particular $|U_k| \le C_n\lambda_k^{n/4}$ for all $k$. The constant depends neither on the size nor on the shape of $\Omega$.
2. (**Boundary values**) If $\Omega$ satisfies the exterior ball condition at $p \in \partial\Omega$, then $U(x) \to 0$ as $x \in \Omega$ tends to $p$, for every eigenfunction $U$. If the condition holds at every point of $\partial\Omega$, then $U$, extended by $0$ to $\partial\Omega$, is continuous on $\overline{\Omega}$.
3. (**Uniform convergence**) If $f \in C_c^\infty(\Omega)$, then $|\langle J_\Omega f, e_k \rangle| \le \lambda_k^{-N}\lVert J_\Omega(\operatorname{lap}^N f) \rVert$ for all natural numbers $N$ and $k$. We have $\sum_k |\langle J_\Omega f, e_k \rangle|\sup_\Omega|U_k| < \infty$, and $f(x) = \sum_k \langle J_\Omega f, e_k \rangle U_k(x)$ for every $x \in \Omega$; the series converges absolutely, and uniformly on $\Omega$.
4. (**Sums with exponentials**) If $\alpha \ge 0$ and $\tau > 0$, then $\sum_k \lambda_k^{\alpha}e^{-\lambda_k\tau} < \infty$; moreover $\sum_k \lambda_k^{-n} < \infty$.
:::

## 직관

고윳값 $\lambda$의 고유함수는 대략 길이 $\lambda^{-1/2}$마다 한 번씩 오르내립니다. 그래서 높은 봉우리가 하나 있으면 그 둘레 반지름 $\lambda^{-1/2}$인 공 안에서는 계속 높아야 합니다. 제곱의 적분이 $1$로 정해져 있으므로 높이 $M$은 $M^2\lambda^{-n/2}$이 대략 $1$을 넘지 못하게 하는 값, 곧 $\lambda^{n/4}$의 상수배까지입니다. 이것이 (1)입니다.

증명은 변수 $s$를 하나 더해 이 짐작을 평균값 부등식으로 바꿉니다. $U(x)\cosh(\sqrt{\lambda}\,s)$는 $n + 1$개의 변수의 조화함수입니다. 조화함수의 크기는 공 위의 평균을 넘지 않습니다. 경계 가까이에서는 공이 $\Omega$를 벗어나므로, $|U|$를 바깥에서 $0$으로 늘인 함수를 씁니다. 경계에서 $0$인 함수의 절댓값은 바깥의 $0$과 이어 붙여도 아래로 볼록한 쪽으로만 꺾이고, 그래서 부등식이 살아남습니다.

(3)에서 필요한 것은 계수가 작아지는 빠르기입니다. 매끄러운 $f$의 계수는 부분적분할 때마다 $\lambda_k^{-1}$을 하나씩 얻고, 고유함수의 크기는 $\lambda_k^{n/4}$밖에 자라지 않으므로 몇 번만 부분적분하면 합이 수렴합니다.

## 증명

:::idea
(1)은 $|e|$가 $\mathbb{R}^n$ 전체에서 $-\operatorname{lap}|e| \le \lambda|e|$를 약한 뜻으로 만족한다는 것을 보이고, 매끄럽게 한 뒤 변수를 하나 더해 평균값 부등식을 쓴다. (2)는 $-\operatorname{lap}U = \lambda U$의 오른쪽이 유계이므로 장벽함수로 끼운다. (3)은 부분적분과 (1), (4)이다.
:::

:::hint
$\varphi \ge 0$이 $\mathbb{R}^n$의 매끄러운 함수일 때, 고유벡터의 식에 $e$의 부호에 $\varphi$를 곱한 것을 시험원소로 넣고 싶다. 부호를 매끄러운 함수 $s/\sqrt{s^2 + \delta^2}$으로 바꾸면 넣을 수 있는가?
:::

:::hint
$\operatorname{lap}g + \lambda g \ge 0$이고 $g \ge 0$이면 $g(x)\cosh(\sqrt{\lambda}\,s)$의 $n + 1$변수 라플라시안의 부호는 무엇인가? 반지름은 $\lambda^{-1/2}$로 잡아라.
:::

:::hint
(3)에서 $\lambda_k\langle J_\Omega f, e_k \rangle$을 $\operatorname{lap}f$의 계수로 바꾸어라. $\lambda_k$는 $k^{2/n}$의 상수배 이상이다.
:::

:::proof
**(4).** $\Omega$는 유계이므로 변의 길이가 모두 $L$인 열린 상자에 들고, [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (5)에 의해 $c = \pi^2/(4L^2)$로 $\lambda_k \ge ck^{2/n}$이다. 그러므로 $\lambda_k^{-n} \le c^{-n}k^{-2}$이고 둘째 합은 유한하다. $s > 0$에서 $s^{\alpha+n}e^{-\tau s}$은 유계이므로 그 상한을 $B$라 하면 $\lambda_k^\alpha e^{-\lambda_k\tau} \le B\lambda_k^{-n}$이고 첫째 합도 유한하다.

**(1).** 양변이 같은 배로 바뀌므로 $\lVert J_\Omega U \rVert = 1$이라 해도 된다. $e = J_\Omega U$로 쓴다.

아래에서 원소와 함수의 합성 $G_\delta(e)$와 작용소 $\mathsf{M}_{G_\delta'(e)}$는 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 것이다.

*첫째 걸음.* $\varphi : \mathbb{R}^n \to \mathbb{R}$가 매끄럽고 $0$ 이상이며 어떤 콤팩트 집합 밖에서 $0$이면
$$
\int_\Omega (\operatorname{lap}\varphi + \lambda\varphi)\,|U| \ge 0
$$
임을 보인다. $\delta > 0$에 대하여
$$
\begin{aligned}
\Theta_\delta(s) &= \sqrt{s^2 + \delta^2} - \delta, \\
G_\delta(s) &= \Theta_\delta'(s) = \frac{s}{\sqrt{s^2 + \delta^2}}
\end{aligned}
$$
로 둔다. $G_\delta$는 매끄럽고 $|G_\delta| \le 1$이며 $G_\delta'(s) = \delta^2(s^2 + \delta^2)^{-3/2} > 0$과 $G_\delta''$은 유계이다. $\Theta_\delta(0) = G_\delta(0) = 0$이고, $\sqrt{s^2 + \delta^2} - |s| \le \delta$이므로
$$
\begin{gathered}
0 \le |s| - \Theta_\delta(s) \le \delta, \\
0 \le |s| - s\,G_\delta(s) \le \delta
\end{gathered}
$$
이다.

[[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (6)에 의해 $G_\delta(e)$와 $\Theta_\delta(e)$는 $\mathbf{H}^1_0(\Omega)$의 원소이고, (3)의 (i)에 의해 $v = \mathsf{M}_\varphi G_\delta(e)$도 그렇다. [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (1)과 [[chain-rule-in-h1|약한 도함수의 연쇄법칙]]의 (1)에 의해
$$
\begin{aligned}
\mathsf{D}_jv &= \mathsf{M}_\varphi\mathsf{M}_{G_\delta'(e)}\mathsf{D}_je \\
&\quad + \mathsf{M}_{\partial_j\varphi}G_\delta(e)
\end{aligned}
$$
이다. $e$는 $\lambda$의 고유벡터이므로 $\sum_j\langle \mathsf{D}_jv, \mathsf{D}_je \rangle = \lambda\langle v, e \rangle$이다. $U$가 연속이므로 $\mathsf{M}_\varphi\mathsf{M}_{G_\delta'(e)}$는 $0$ 이상인 연속함수 $\varphi \cdot (G_\delta' \circ U)$를 곱하는 작용소이고, [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (3)에 의해 첫 항이 주는 내적은 $0$ 이상이다. 둘째 항은 $G_\delta(e) = J_\Omega(G_\delta \circ U)$이므로 그 항목의 (1)에 의해
$$
\begin{aligned}
&\langle \mathsf{M}_{\partial_j\varphi}G_\delta(e), \mathsf{D}_je \rangle \\
&\quad = \langle J_\Omega\partial_j\varphi, \mathsf{M}_{G_\delta(e)}\mathsf{D}_je \rangle \\
&\quad = \langle J_\Omega\partial_j\varphi, \mathsf{D}_j\Theta_\delta(e) \rangle \\
&\quad = -\langle J_\Omega\partial_j\partial_j\varphi, \Theta_\delta(e) \rangle
\end{aligned}
$$
이다. 둘째 등식은 연쇄법칙이고, 셋째 등식은 𝐇¹₀(Ω) 항목의 (5)이다. $J_\Omega\partial_j\varphi \in \mathbf{H}^1(\Omega)$이고 그 약한 도함수가 $J_\Omega\partial_i\partial_j\varphi$인 것은 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)이다. 더하면
$$
\begin{aligned}
&-\int_\Omega (\operatorname{lap}\varphi)\,(\Theta_\delta \circ U) \\
&\quad \le \lambda\int_\Omega \varphi\,(G_\delta \circ U)\,U
\end{aligned}
$$
이다. $\Omega$는 유계이고 $\varphi$, $\operatorname{lap}\varphi$는 유계이므로, $\delta \to 0$으로 보내면 위의 두 부등식에 의해 $\Theta_\delta \circ U$와 $(G_\delta \circ U)U$를 모두 $|U|$로 바꿀 수 있다.

*둘째 걸음.* $g_0 = \operatorname{ext}_{\mathbb{R}^n}(J_\Omega|U|) \in \mathbf{L}^2(\mathbb{R}^n)$이라 하자. 노름은 $1$이다([[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (2)의 (i)). $\varepsilon > 0$에 대하여 $g = g_0^{[\varepsilon]}$을 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 것이라 하면, 그 항목의 (1)과 (2)에 의해 $g$는 $\mathbb{R}^n$에서 매끄럽고 제곱의 적분이 $1$ 이하이며
$$
\begin{aligned}
g(x) &= \int_\Omega \varrho_\varepsilon(x - y)\,|U(y)|\,dy \\
&\ge 0, \\
\operatorname{lap}g(x) &= \int_\Omega (\operatorname{lap}\varrho_\varepsilon)(x - y) \\
&\qquad \cdot |U(y)|\,dy
\end{aligned}
$$
이다. $y$에서의 값이 $\varrho_\varepsilon(x - y)$인 함수를 첫째 걸음의 $\varphi$로 쓰면 $\mathbb{R}^n$의 모든 점에서 $\operatorname{lap}g + \lambda g \ge 0$이다.

*셋째 걸음.* $\mathbb{R}^{n+1}$의 점을 $(x, s)$로 쓰고 $W(x, s) = g(x)\cosh(\sqrt{\lambda}\,s)$로 둔다. $W$는 매끄럽고 $0$ 이상이며, $n + 1$개의 변수에 대한 라플라시안은
$$
\bigl(\operatorname{lap}g(x) + \lambda g(x)\bigr)\cosh(\sqrt{\lambda}\,s) \ge 0
$$
이다. $x \in \Omega$, $r = \lambda^{-1/2}$이라 하자. [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (3)의 (ii)를 $\mathbb{R}^{n+1}$의 중심 $(x, 0)$, 반지름 $r$인 공에 쓴다. 이 공은 $\lVert y - x \rVert < r$, $|s| < r$인 $(y, s)$의 집합에 들고 거기서 $\cosh(\sqrt{\lambda}\,s) \le \cosh(1)$이므로, 반복적분([[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4))과 코시–슈바르츠 부등식으로
$$
\begin{aligned}
g(x) &= W(x, 0) \\
&\le \frac{2r\cosh(1)}{\kappa_{n+1}r^{n+1}}\int_{B(x, r)} g \\
&\le \frac{2\cosh(1)}{\kappa_{n+1}r^n}(\kappa_nr^n)^{1/2} \\
&= C_n\lambda^{n/4}
\end{aligned}
$$
이다. 마지막으로 $\varepsilon \to 0$이면 $g(x) \to |U(x)|$이다(매끄럽게 하기의 (4)의 (i)을 연속함수 $|U|$와 한 점으로 된 콤팩트 집합 $\{x\}$에 쓴다).

**(2).** $e = J_\Omega U$는 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $\langle \mathsf{D}v, \mathsf{D}e \rangle = \langle v, \lambda e \rangle$을 만족하므로 $-\operatorname{lap}u = J_\Omega(\lambda U)$의 디리클레 문제의 약한 해이다. (1)에 의해 $|\lambda U| \le M_0$인 실수 $M_0$이 있다. 장벽함수 항목의 (3)의 (i)에 의해 $x \to p$일 때 $U(x) \to 0$이다. 모든 경계점에서 그러면, $0$으로 늘인 $U$는 $\partial\Omega$의 점에서도 연속이다.

**(3).** $h \in C_c^\infty(\Omega)$이면 고유벡터의 식에 $v = J_\Omega h$를 넣고 𝐇¹₀(Ω) 항목의 (5)를 써서
$$
\begin{aligned}
\lambda_k\langle J_\Omega h, e_k \rangle &= \sum_{j=1}^{n}\langle J_\Omega\partial_jh, \mathsf{D}_je_k \rangle \\
&= -\langle J_\Omega\operatorname{lap}h, e_k \rangle
\end{aligned}
$$
를 얻는다. $\operatorname{lap}h \in C_c^\infty(\Omega)$이므로 $f$에서 시작해 $N$번 되풀이하면
$$
\lambda_k^N\langle J_\Omega f, e_k \rangle = (-1)^N\langle J_\Omega\operatorname{lap}^Nf, e_k \rangle
$$
이고 $\lVert e_k \rVert = 1$이므로 첫 부등식이 나온다. $N = 2n$으로 쓰면 (1)에 의해
$$
\begin{aligned}
&|\langle J_\Omega f, e_k \rangle|\sup_\Omega|U_k| \\
&\quad \le C_n\lVert J_\Omega(\operatorname{lap}^{2n}f) \rVert\,\lambda_k^{n/4 - 2n}
\end{aligned}
$$
이고, $\lambda_k^{n/4 - 2n} \le \lambda_1^{-3n/4}\lambda_k^{-n}$이므로 (4)에 의해 합이 유한하다. [[weierstrass-m-test|바이어슈트라스 M 판정법]]에 의해 급수는 절대수렴하고 $\Omega$에서 고르게 수렴하며, 합 $S$는 연속이고 유계이다([[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)). $\Omega$가 유계이므로 부분합은 $\mathbf{L}^2(\Omega)$에서 $J_\Omega S$로 수렴한다. 한편 $\{e_k\}$가 정규직교 기저이므로 부분합은 $J_\Omega f$로도 수렴한다. $S$와 $f$는 연속이고 $J_\Omega S = J_\Omega f$이므로 𝐋² 공간 항목의 (2)의 (iii)에 의해 $S = f$이다.
:::

## 예시와 반례

:::example[구간과 상자]
$\Omega = (0, \pi)$이면 $\lambda_k = k^2$이고 $U_k(x) = \sqrt{2/\pi}\sin(kx)$입니다. 최댓값은 모든 $k$에서 $0.798$이고, (1)의 오른쪽은 $C_1 = \sqrt{2}\cdot 2\cosh(1)/\pi = 1.389$로 $1.389\sqrt{k}$입니다. 부등식은 성립하지만 $k$가 크면 넉넉합니다. 상자에서도 사정이 같습니다. 정규화한 고유함수를 사인의 곱으로 잡으면 최댓값은 $k$와 상관없이 $(2^n/\operatorname{vol}(Q))^{1/2}$입니다.
:::

:::example[원판의 가운데에서는 커진다]
$\Omega = B(0, 1) \subset \mathbb{R}^2$이고 $j_k = j_{0,k}$가 베셀 함수 $\operatorname{J}_0$의 $k$번째 영점이면, [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 (1)과 (4)에 의해 노름이 $1$인 방사형 고유함수는
$$
\frac{\operatorname{J}_0(j_k\lVert x \rVert)}{\sqrt{\pi}\,|\operatorname{J}_1(j_k)|}
$$
입니다. 가운데에서의 값은 $k = 1, 2, 3, 4$에서 $1.087$, $1.658$, $2.078$, $2.427$로 커집니다. (1)의 오른쪽 $C_2j_k$는 $3.140$, $7.209$, $11.30$, $15.40$입니다($C_2 = 1.306$). 이렇게 고유함수의 최댓값이 실제로 커지는 영역이 있으므로, 모든 고유함수를 한 상수로 누르는 부등식은 일반의 $\Omega$에서 바랄 수 없습니다.
:::

:::counterexample[구멍이 한 점이면 경계값을 읽지 못한다]
$\Omega = B(0, 1) - \{0\} \subset \mathbb{R}^2$이라 합시다. 원점은 $\partial\Omega$의 점이지만 반지름이 양수인 어떤 공도 원점에 바깥에서 닿지 못합니다. [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해 $\mathbf{H}^1_0(\Omega)$의 원소를 $0$으로 늘이면 원판의 $\mathbf{H}^1_0$ 전체가 나오고, 그래서 두 집합의 디리클레 고윳값은 같고 $\Omega$의 고유함수는 원판의 고유함수를 $\Omega$로 제한한 것입니다. 첫 고유함수는 $\operatorname{J}_0(j_1\lVert x \rVert)$의 상수배이고, 원점으로 갈 때의 극한은 $0$이 아닙니다. (2)에서 바깥 공 조건을 그냥 뺄 수는 없습니다.
:::

## 확인 질문

:::check[(3)에서 f 가 경계에서 0 이 아닌 매끄러운 함수이면 어디가 깨지나요?]
계수를 부분적분하는 걸음입니다. $J_\Omega h$가 $\mathbf{H}^1_0(\Omega)$에 들지 않으면 고유벡터의 식에 시험원소로 넣을 수 없습니다. 실제로 $(0, \pi)$에서 $f = 1$이면 $\langle J_\Omega f, e_k \rangle$은 홀수 $k$에서 $2\sqrt{2/\pi}/k$이고 $k^{-2}$만큼도 작아지지 않습니다. 급수의 모든 항은 경계에서 $0$이므로 급수는 $\Omega$에서 $1$로 고르게 수렴할 수도 없습니다.
:::

:::check[(1)의 지수 n/4 를 크기를 바꾸어 확인해 보세요.]
$\Omega$를 $s$배로 늘인 영역의 고유함수는 $V(x) = s^{-n/2}U(x/s)$로 잡으면 노름이 다시 $1$이고 고윳값은 $s^{-2}\lambda$입니다. 왼쪽의 최댓값은 $s^{-n/2}$배가 되고 오른쪽도 $(s^{-2})^{n/4} = s^{-n/2}$배가 됩니다. 상수가 $\Omega$에 따르지 않으려면 지수는 $n/4$일 수밖에 없습니다.
:::
