---
title: 공의 헬름홀츠 방정식과 공의 고윳값
title_en: The Helmholtz Equation and the Eigenvalues of a Ball
aliases: [공의 디리클레 고윳값, 공의 노이만 고윳값, 둥근 방의 음, Dirichlet eigenvalues of a ball, Helmholtz equation in a ball]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35P05", "33C55"]
level: grad
summary: 3차원 공의 디리클레 고윳값과 노이만 고윳값을 구면 베셀 함수와 그 도함수의 영점으로 모두 적고 고유함수에 빠진 것이 없음을 증명한다. 구면의 경계값을 구면조화함수로 펼쳐 헬름홀츠 방정식을 급수로 푼다.
requires: [separation-for-the-helmholtz-equation, interior-helmholtz-problem-and-resonance, analyticity-of-helmholtz-solutions, plane-wave-expansion, bessel-recurrence-relations, zeros-of-bessel-functions, orthogonality-of-bessel-functions, fourier-bessel-expansion, orthogonality-of-spherical-harmonics, explicit-spherical-harmonics, completeness-of-spherical-harmonics, stone-weierstrass-theorem, polar-coordinates-in-rn, spherical-mean-in-rn, dirichlet-eigenvalues-of-a-bounded-open-set, neumann-eigenvalues, classical-and-weak-solutions, divergence-theorem-on-smooth-domains, boundary-trace-on-smooth-domains, smoothness-of-eigenfunctions, l2-space-of-an-open-set, weierstrass-m-test, waves-in-a-ball]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Laplace Equation 장, Eigenvalue Problems for the Laplacian Operator 절의 머리말, laplace.tex:5745–5777; Eigenvalue Problem in a Ball 소절, laplace.tex:6197–6337"
    checked: original
    note: "공에서 경계값이 0 인 고윳값 문제를 변수분리로 풀어 차수가 n + 1/2 인 베셀 함수의 영점과 구면조화함수로 고윳값과 고유함수를 적는다. 출처는 이 절을 형식적인 설명이라 밝히고, 고유공간의 차원을 (1)과 달리 2n+1 로 적는다. 다른 차수의 영점이 겹칠 때까지 더한 (1)의 꼴과 완비성의 증명, (2)–(4)는 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이다. $R > 0$, $\Omega = B(0, R) \subset \mathbb{R}^3$, $r = \lVert x \rVert$이고 $k > 0$이다. $x \ne 0$이면 $\hat{x} = x/r$로 쓴다. $b_l$은 [[plane-wave-expansion|평면파의 르장드르 전개]]의 계수, $\mathscr{Y}_l$은 $l$차 [[orthogonality-of-spherical-harmonics|구면조화함수]]의 공간, $\widehat{\mathsf{Y}}_{l,m}$($-l \le m \le l$)은 [[explicit-spherical-harmonics|구면조화함수의 명시적 기저]]의 (4)의 것이고 $\mathsf{m}$은 [[spherical-mean-in-rn|구면 위의 평균]]이다. $x_{l,i}$를 $b_l$의 $i$번째 양의 영점이라 한다. $x_{l,i} = j_{l+1/2,i}$이다. $b_l(\kappa r)Y(\hat{x})$ 꼴의 함수의 원점에서의 값은 [[separation-for-the-helmholtz-equation|헬름홀츠 방정식의 변수분리]]의 (1)의 (iii)처럼 정한다.

다음이 성립한다.

1. (**디리클레 고윳값**) $0$ 이상인 정수 $l$, 자연수 $i$, $-l \le m \le l$인 정수 $m$에 대하여 $\psi_{l,i,m}(x) = b_l\bigl(x_{l,i}\frac rR\bigr)\widehat{\mathsf{Y}}_{l,m}(\hat{x})$라 하자.
   - (i) $\Omega$의 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]] 전체는 수 $\frac{x_{l,i}^2}{R^2}$ 전체이다. 고윳값 $\lambda$의 고유공간은 $x_{l,i}^2 = \lambda R^2$인 $\psi_{l,i,m}$들을 기저로 갖는다. 그 차원은 $x_{l,i}^2 = \lambda R^2$인 짝 $(l, i)$마다 $2l + 1$을 더한 수이다.
   - (ii) $\psi_{l,i,m}$이 주는 원소들은 $\mathbf{L}^2(\Omega)$에서 둘씩 직교하고, 그 생성은 조밀하며, $\int_\Omega\psi_{l,i,m}^2 = 2\pi R^3b_{l+1}(x_{l,i})^2$이다.
   - (iii) 가장 작은 고윳값은 $\frac{\pi^2}{R^2}$이고 그 고유공간의 차원은 $1$이다.
2. (**경계값이 주어진 문제**) $g : \partial\Omega \to \mathbb{C}$가 연속이고, $\omega$에서의 값이 $g(R\omega)$인 함수의 $\mathscr{Y}_l$-성분을 $g_l$이라 하자. 곧
   $$
   \begin{aligned}
   g_l &= \sum_{m=-l}^{l}\mathsf{m}_\omega\bigl(g(R\omega)\widehat{\mathsf{Y}}_{l,m}(\omega)\bigr) \\
   &\qquad \cdot \widehat{\mathsf{Y}}_{l,m}
   \end{aligned}
   $$
   이다. $\overline{\Omega}$에서 연속이고 $\Omega$에서 $\operatorname{lap} u + k^2u = 0$의 해이며 $\partial\Omega$에서 $u = g$인 $u$를 찾는다.
   - (i) $\sum_l\max_{\mathbb{S}^2}|g_l| < \infty$이고 $g_l \ne 0$인 모든 $l$에서 $b_l(kR) \ne 0$이면
     $$
     u(x) = \sum_{l : g_l \ne 0}\frac{b_l(kr)}{b_l(kR)}\,g_l(\hat{x})
     $$
     가 그런 함수이고, 급수는 $\overline{\Omega}$에서 고르게 절대수렴한다.
   - (ii) $b_l(kR) = 0$이고 $g_l \ne 0$인 $l$이 있으면 그런 $u$는 없다.
   - (iii) 그런 $u$가 있으면, 하나뿐인 것은 정확히 모든 $l$에서 $b_l(kR) \ne 0$일 때이다.
3. (**노이만 고윳값**) $\kappa > 0$이라 하자. $\kappa^2$이 $\Omega$의 [[neumann-eigenvalues|노이만 고윳값]]인 것은 정확히 $b_l'(\kappa R) = 0$인 $l$이 있을 때이고, 그때 고유공간은 이런 $l$마다의 $b_l(\kappa r)Y(\hat{x})$($Y \in \mathscr{Y}_l$)가 생성한다. 이런 $l$은 유한 개이다.
4. (**고른 원천**) $-\operatorname{lap} u - k^2u = 1$이고 $\partial\Omega$에서 $u = 0$인, $\overline{\Omega}$에서 연속이고 $\Omega$에서 두 번 연속미분가능한 $u$를 찾는다. $\sin kR \ne 0$이면
   $$
   \begin{aligned}
   u(x) &= \frac{1}{k^2}\Bigl(\frac{b_0(kr)}{b_0(kR)} - 1\Bigr), \\
   b_0(s) &= \frac{\sin s}{s}
   \end{aligned}
   $$
   가 그런 함수이다. $\sin kR = 0$이면 없다.
:::

:::english
The space dimension is $3$. Let $R > 0$, $\Omega = B(0, R) \subset \mathbb{R}^3$, $r = \lVert x \rVert$, $\hat{x} = x/r$ for $x \ne 0$, and $k > 0$. Let $b_l$ be the coefficients of the plane wave expansion, $\mathscr{Y}_l$ the space of spherical harmonics of degree $l$, $\widehat{\mathsf{Y}}_{l,m}$ ($-l \le m \le l$) its explicit orthonormal basis and $\mathsf{m}$ the mean over the sphere. Let $x_{l,i}$ be the $i$-th positive zero of $b_l$, so $x_{l,i} = j_{l+1/2,i}$.

1. (**Dirichlet eigenvalues**) Put $\psi_{l,i,m}(x) = b_l(x_{l,i}r/R)\widehat{\mathsf{Y}}_{l,m}(\hat{x})$. (i) The Dirichlet eigenvalues of $\Omega$ are exactly the numbers $x_{l,i}^2/R^2$. The eigenspace of $\lambda$ has as a basis the $\psi_{l,i,m}$ with $x_{l,i}^2 = \lambda R^2$. Its dimension is the sum of $2l + 1$ over the pairs $(l, i)$ with $x_{l,i}^2 = \lambda R^2$. (ii) The elements given by the $\psi_{l,i,m}$ are pairwise orthogonal in $\mathbf{L}^2(\Omega)$ and have dense span, and $\int_\Omega\psi_{l,i,m}^2 = 2\pi R^3b_{l+1}(x_{l,i})^2$. (iii) The smallest eigenvalue is $\pi^2/R^2$, with eigenspace of dimension $1$.
2. (**Given boundary values**) Let $g : \partial\Omega \to \mathbb{C}$ be continuous and let $g_l$ be the $\mathscr{Y}_l$-component of $g(R\omega)$. We look for $u$ continuous on $\overline{\Omega}$, a solution of $\operatorname{lap} u + k^2u = 0$ in $\Omega$, with $u = g$ on $\partial\Omega$. (i) If $\sum_l\max|g_l| < \infty$ and $b_l(kR) \ne 0$ whenever $g_l \ne 0$, then $u(x) = \sum_{l : g_l \ne 0}\frac{b_l(kr)}{b_l(kR)}g_l(\hat{x})$ is such a function, and the series converges absolutely and uniformly on $\overline{\Omega}$. (ii) If $b_l(kR) = 0$ and $g_l \ne 0$ for some $l$, there is none. (iii) If there is one, it is unique exactly when $b_l(kR) \ne 0$ for all $l$.
3. (**Neumann eigenvalues**) Let $\kappa > 0$. Then $\kappa^2$ is a Neumann eigenvalue of $\Omega$ exactly when $b_l'(\kappa R) = 0$ for some $l$, and the eigenspace is spanned by the functions $b_l(\kappa r)Y(\hat{x})$, $Y \in \mathscr{Y}_l$, for these $l$. There are finitely many such $l$.
4. (**Uniform source**) We look for $u$ continuous on $\overline{\Omega}$ and twice continuously differentiable in $\Omega$ with $-\operatorname{lap} u - k^2u = 1$ and $u = 0$ on $\partial\Omega$. If $\sin kR \ne 0$, then $u(x) = k^{-2}(b_0(kr)/b_0(kR) - 1)$, $b_0(s) = \sin s/s$, is one. If $\sin kR = 0$, there is none.
:::

## 직관

둥근 방의 소리는 중심까지의 거리에 따르는 부분과 방향에 따르는 부분으로 나뉩니다. 방향에 따르는 모양은 구면조화함수이고 번호 $l$은 방향을 따라 얼마나 잘게 바뀌는지를 잽니다. $l$을 정하면 거리에 따르는 부분은 $b_l(kr)$ 하나로 정해집니다. 벽에서 이 값이 $0$이 되게 하는 $k$가 방의 음입니다.

[[waves-in-a-ball|공 안의 반지름 파동]]에서는 방향에 따르지 않는 소리만 보았고 그 음은 $\pi/R$의 자연수배로 고르게 놓였습니다. 그것이 $l = 0$입니다. 나머지 $l$의 음은 그 사이사이에 끼어듭니다.

이런 목록을 적을 때 가장 어려운 물음은 빠진 것이 없는가입니다. 나누어서 얻은 음이 많다고 해서 나누어지지 않는 음이 없다고 할 수는 없습니다. 증명은 다항식에서 시작합니다. 어떤 소리도 다항식으로 어림할 수 있고, 다항식은 구면조화함수로 나뉘며, 거리에 따르는 부분은 푸리에–베셀 급수로 펼쳐집니다. 그러므로 나뉜 것들만으로 모든 소리를 어림할 수 있습니다.

## 증명

:::idea
(1)은 나뉜 고유함수의 생성이 조밀하다는 것만 보이면 고윳값 목록을 알아보는 정리에서 나온다. 다항식을 구면조화함수로 나누고 반지름의 함수에는 차수가 $l + \frac12$인 푸리에–베셀 전개를 쓴다. (3)은 벽에서 도함수가 $0$인 시험함수 $\psi(r)Y(\hat{x})$를 약한 꼴에 넣어 $b_l'(\kappa R)$만 남긴다.
:::

:::hint[1]
$r^2b_l(x_{l,i}r/R)b_l(x_{l,q}r/R)$의 적분은 어떤 베셀 함수의 직교성인가?
:::

:::hint[2]
(3)에서 $\kappa^2$의 고유함수의 $\mathscr{Y}_l$-성분은 변수분리의 (4)의 (iii)에 의해 이미 $b_l(\kappa r)$의 상수배이다.
:::

:::proof
**준비.** $\nu = l + \frac12$이면 $b_l(s) = \sqrt{\pi/(2s)}\,\operatorname{J}_\nu(s)$이므로 $b_l$의 양의 영점은 $\operatorname{J}_\nu$의 양의 영점이다. $0 < \lVert x \rVert < R$에서 연속이고 절대적분가능한 $F$에 대하여 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)에 의해
$$
\begin{aligned}
&\int_\Omega F \\
&= 4\pi\int_0^R r^2\,\mathsf{m}_\omega(F(r\omega))\,dr \quad (\mathrm{P})
\end{aligned}
$$
이다. $3\kappa_3 = 4\pi$이기 때문이다.

**1의 증명.** (고유벡터) 변수분리의 (1)의 (iii)에 의해 $\psi = \psi_{l,i,m}$은 $\mathbb{R}^3$에서 매끄럽고 $-\operatorname{lap}\psi = \frac{x_{l,i}^2}{R^2}\psi$이며 $r = R$에서 $0$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega\psi$는 $\mathbf{H}^1_0(\Omega)$의 원소이고 고윳값 $x_{l,i}^2/R^2$의 고유벡터이다.

(직교와 크기) $(l, m) \ne (l', m')$이면 $\mathsf{m}(\widehat{\mathsf{Y}}_{l,m}\widehat{\mathsf{Y}}_{l',m'}) = 0$이므로 (P)에 의해 직교한다. $(l, m)$이 같고 $i$, $q$가 다르면 $r = Rs$로 바꾸어
$$
\begin{aligned}
&\int_0^R r^2b_l\Bigl(x_{l,i}\frac rR\Bigr)b_l\Bigl(x_{l,q}\frac rR\Bigr)dr \\
&= \frac{\pi R^3}{2\sqrt{x_{l,i}x_{l,q}}} \\
&\quad \cdot \int_0^1 s\operatorname{J}_\nu(x_{l,i}s)\operatorname{J}_\nu(x_{l,q}s)\,ds
\end{aligned}
$$
이고 [[orthogonality-of-bessel-functions|베셀 함수의 직교성]]의 (3)에 의해 이것은 $0$이다. $i = q$이면 같은 (3)에 의해 오른쪽은
$$
\frac{\pi R^3}{2x_{l,i}}\cdot\frac{\operatorname{J}_{\nu+1}(x_{l,i})^2}{2} = \frac{R^3}{2}b_{l+1}(x_{l,i})^2
$$
이고, $\mathsf{m}(\widehat{\mathsf{Y}}_{l,m}^2) = 1$이므로 (P)에서 적은 크기를 얻는다.

(조밀) $\overline{\Omega}$에서 연속인 함수가 주는 원소는 $\mathbf{L}^2(\Omega)$에서 조밀하다([[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]). [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)의 (i)에 의해 그런 함수는 다항식으로 $\overline{\Omega}$에서 고르게 어림되고, $\Omega$가 유계이므로 $\mathbf{L}^2$의 노름으로도 어림된다. 그러므로 동차다항식이 주는 원소가 $\psi_{l,i,m}$의 생성의 폐포에 든다는 것을 보이면 된다. $p$가 $d$차 동차다항식이면 구면조화함수와 직교성의 (4)의 (i)에 의해 $\mathbb{S}^2$에서 $p = Y_0 + \dots + Y_d$, $Y_l \in \mathscr{Y}_l$이므로 $x \ne 0$에서
$$
p(x) = \sum_{l=0}^{d} r^dY_l(\hat{x})
$$
이다. $l$ 하나를 고정하고 $\phi(s) = s(Rs)^d$라 하자. $\phi$는 $[0, 1]$에서 연속이므로 [[fourier-bessel-expansion|푸리에–베셀 전개]]의 (1)을 $\nu = l + \frac12$로 쓰면 그 $e_{\nu,i}$의 유한 일차결합이 $\int_0^1|\cdot|^2$의 뜻으로 $\phi$에 수렴한다. $e_{\nu,i}(s)$는 $\sqrt{s}\operatorname{J}_\nu(x_{l,i}s)$의 상수배, 곧 $s\,b_l(x_{l,i}s)$의 상수배이다. 그러므로 실수 $c_1, c_2, \dots$가 있어
$$
\int_0^1 s^2\Bigl((Rs)^d - \sum_{i=1}^{N} c_ib_l(x_{l,i}s)\Bigr)^2ds
$$
는 $N$이 커질 때 $0$으로 수렴한다. $r = Rs$로 바꾸고 (P)를 쓰면 $r^dY_l(\hat{x})$와 $\sum_{i \le N}c_ib_l(x_{l,i}r/R)Y_l(\hat{x})$의 차의 $\mathbf{L}^2(\Omega)$ 노름의 제곱은 $4\pi R^3\mathsf{m}(Y_l^2)$에 이 적분을 곱한 것이므로 $0$으로 수렴한다. $Y_l$은 $\widehat{\mathsf{Y}}_{l,m}$의 일차결합이므로 근사하는 함수는 $\psi_{l,i,m}$의 생성에 든다.

이제 디리클레 고윳값의 (4)에 의해 (i)이 성립하고, (ii)는 위에서 보였다.

(iii) $l = 0$이면 $b_0(s) = \sin s/s$이므로 $x_{0,1} = \pi$, $x_{0,2} = 2\pi$이다. $l \ge 1$이면 [[zeros-of-bessel-functions|베셀 함수의 영점]]의 (2)의 (i)에 의해 $x_{l,1} > 2\sqrt{l + \frac32} \ge \sqrt{10} > \pi$이다. 그러므로 가장 작은 것은 $x_{0,1}$ 하나뿐이다.

**2의 증명.** (i) 변수분리의 (5)에 의해 $l + \frac32 \ge (kR)^2$이면 비의 절댓값은 $2$ 이하이고 나머지 $l$은 유한 개이므로, 가정과 [[weierstrass-m-test|바이어슈트라스 판정법]]에 의해 급수는 $\overline{\Omega}$에서 고르게 절대수렴한다. 항은 변수분리의 (1)의 (iii)에 의해 연속인 해이므로 합은 연속이고 [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (3)에 의해 $\Omega$에서 해이다. $r = R$에서 합은 $\sum_lg_l$이고, 이것은 고르게 수렴하므로 [[completeness-of-spherical-harmonics|구면조화함수의 완비성]]의 (6)을 실수부와 허수부에 쓰면 $g(R\omega)$이다.

(ii) $u$가 그런 함수이고 $Y \in \mathscr{Y}_l$이면 변수분리의 (4)의 (iii)에 의해 $\mathsf{m}_\omega(u(r\omega)Y(\omega)) = c\,b_l(kr)$인 $c$가 있다. $r \to R$로 보내면
$$
\mathsf{m}_\omega(g(R\omega)Y(\omega)) = c\,b_l(kR)
$$
이다. $b_l(kR) = 0$이면 모든 $Y \in \mathscr{Y}_l$에서 왼쪽이 $0$이므로 $g_l = 0$이다.

(iii) 모든 $b_l(kR) \ne 0$이면 (1)에 의해 $k^2$은 디리클레 고윳값이 아니므로 [[interior-helmholtz-problem-and-resonance|유계 영역의 헬름홀츠 방정식과 공명]]의 (5)에 의해 $u$는 하나뿐이다. $b_l(kR) = 0$이면 $b_l(kr)\widehat{\mathsf{Y}}_{l,0}(\hat{x})$를 더한 것도 그런 함수이다.

**3의 증명.** $b_l'(\kappa R) = 0$이고 $Y \in \mathscr{Y}_l$이면 $w = b_l(\kappa r)Y(\hat{x})$는 $\mathbb{R}^3$에서 매끄럽고 $-\operatorname{lap} w = \kappa^2w$이며 $\partial\Omega$에서 $\partial_\nu w = \kappa b_l'(\kappa R)Y = 0$이다. 그린의 첫째 항등식([[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (3))과 조밀성에 의해 $J_\Omega w$는 노이만 고윳값 $\kappa^2$의 고유공간에 든다. $b_l$은 $(0, \infty)$의 어떤 구간에서도 영함수가 아니므로 $Y \ne 0$이면 $w \ne 0$이다.

거꾸로 $e$가 노이만 고윳값 $\kappa^2$의 고유공간의 원소라 하자. [[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (1)과 (2)에 의해 $e$는 $\Omega$에서 매끄러운 해 $U$가 주는 원소이다. $Y \in \mathscr{Y}_l$을 잡으면 변수분리의 (4)의 (iii)에 의해 $h(r) = \mathsf{m}_\omega(U(r\omega)Y(\omega)) = c\,b_l(\kappa r)$이다. $\chi : [0, R] \to \mathbb{R}$를 매끄럽고 $r \le \frac R3$에서 $0$, $r \ge \frac{2R}{3}$에서 $1$인 함수로 잡고 $v = \chi(r)Y(\hat{x})$라 하자. $v \in C^\infty(\overline{\Omega})$이고 $\partial\Omega$에서 $\partial_\nu v = 0$이므로 [[boundary-trace-on-smooth-domains|매끄러운 경계에서의 경계 자취]]의 (3)에 의해
$$
\kappa^2\langle v, e \rangle = \langle \mathsf{D}v, \mathsf{D}e \rangle = -\langle \operatorname{lap} v, e \rangle
$$
이다. 변수분리의 (6)을 $n = 3$으로 쓰면 $\operatorname{lap} v = \bigl(\chi'' + \frac2r\chi' - \frac{l(l+1)}{r^2}\chi\bigr)Y(\hat{x})$이므로 (P)에 의해
$$
\begin{aligned}
&\int_0^R r^2\Bigl(\chi'' + \frac2r\chi' \\
&\quad + \Bigl(\kappa^2 - \frac{l(l+1)}{r^2}\Bigr)\chi\Bigr)h\,dr = 0
\end{aligned}
$$
이다. $h$는 $b_l(\kappa r)$의 상수배이므로 같은 (6)에 의해 $h'' + \frac2rh' + \bigl(\kappa^2 - \frac{l(l+1)}{r^2}\bigr)h = 0$이다. 이것에 $r^2\chi$를 곱해 적분한 것을 빼면 피적분함수는 $\bigl(r^2(\chi'h - \chi h')\bigr)'$이 되고, $\chi(R) = 1$, $\chi'(R) = 0$이며 $\chi$는 $0$의 근처에서 $0$이므로
$$
0 = -R^2h'(R) = -R^2c\,\kappa\,b_l'(\kappa R)
$$
이다. 그러므로 $b_l'(\kappa R) \ne 0$인 $l$에서는 $U$의 성분이 모두 $0$이다. $e \ne 0$이면 구면조화함수의 완비성의 (5)에 의해 $b_l'(\kappa R) = 0$인 $l$이 있다. 노이만 고윳값의 (1)에 의해 고유공간은 유한차원이고 이런 $l$마다의 함수들은 일차독립이므로 이런 $l$은 유한 개이다. $U$에서 이 유한 개의 성분을 뺀 것은 모든 성분이 $0$이므로 $0$이다. 곧 $U$는 적은 함수들의 일차결합이다.

**4의 증명.** [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (4)에 의해 $b_0(s) = \sin s/s$이다. $b_0(kr)$는 $\operatorname{lap} u + k^2u = 0$의 해이므로, $\sin kR \ne 0$일 때 적은 $u$는 $-\operatorname{lap} u - k^2u = 1$이고 $r = R$에서 $0$이다. $\sin kR = 0$이고 $u$가 있다고 하자. $\operatorname{lap} u = -1 - k^2u$는 유계이므로 고전적 해와 약한 해의 (1)에 의해 $J_\Omega u$는 오른쪽이 $J_\Omega1$이고 $\mu = k^2$인 약한 해이고, 디리클레 고윳값의 (7)의 (ii)에 의해 고유함수 $b_0(kr)$와 $1$의 내적이 $0$이어야 한다. 그러나
$$
\begin{aligned}
\int_\Omega b_0(kr) &= \frac{4\pi}{k}\int_0^R r\sin kr\,dr \\
&= -\frac{4\pi R\cos kR}{k^2} \ne 0
\end{aligned}
$$
이므로 모순이다. 적분에서 $\sin kR = 0$을 썼다.
:::

## 예시와 반례

:::example[반지름이 1 인 공의 처음 몇 음]
$R = 1$일 때 디리클레 고윳값을 작은 것부터 적으면 $\pi^2 \approx 9.870$이 한 번, $x_{1,1}^2 \approx 4.4934^2 \approx 20.19$가 세 번, $x_{2,1}^2 \approx 5.7635^2 \approx 33.22$가 다섯 번, $4\pi^2 \approx 39.48$이 한 번, $x_{3,1}^2 \approx 6.9879^2 \approx 48.83$이 일곱 번입니다. $l = 0$의 둘째 음이 $l = 2$의 첫 음보다 높습니다. 반지름이 $3\,\mathrm{m}$이고 벽에서 압력이 $0$인 방이라면, $c = 340\,\mathrm{m/s}$일 때 가장 낮은 음은 $\frac{c}{2\pi}\cdot\frac{\pi}{3} \approx 56.7\,\mathrm{Hz}$입니다.
:::

:::example[벽이 단단하면 가장 낮은 음은 중심에 대해 대칭이 아니다]
$R = 1$일 때 $b_l'$의 첫 양의 영점은 $l = 1$에서 약 $2.0816$, $l = 2$에서 약 $3.3421$, $l = 0$에서 약 $4.4934$, $l = 3$에서 약 $4.5141$입니다. 상수함수의 고윳값 $0$을 빼면 단단한 방의 가장 낮은 음은 $l = 1$이고, 공기가 한쪽에서 다른 쪽으로 출렁이는 모양이 셋(방향이 셋)입니다. 중심에 대해 대칭인 음은 세 번째에야 나옵니다. $b_0' = -b_1$이므로 그 값은 $l = 1$의 디리클레 쪽 수 $x_{1,1}$과 같습니다.
:::

:::counterexample[고른 원천은 어떤 공명은 건드리고 어떤 공명은 건드리지 않는다]
$R = 1$이고 $k = x_{1,1} \approx 4.4934$이면 $k^2$은 디리클레 고윳값입니다. 그래도 $\sin k \approx -0.976 \ne 0$이므로 (4)의 식은 해를 줍니다. $l = 1$의 모양은 한쪽에서 양수, 반대쪽에서 음수여서 고른 원천이 하는 일이 모두 지워지기 때문입니다. 이때 $b_1(kr)Y(\hat{x})$를 더한 것도 해이므로 해는 하나뿐이지 않습니다. 공명이라는 말이 곧 해가 없다는 말은 아닙니다.
:::

:::counterexample[경계값을 조금 바꾸었는데 안쪽이 크게 바뀐다]
$R = 1$, $k = 3.14$라 합니다. 경계값이 상수 $1$이면 해는 $b_0(kr)/b_0(k)$이고 가운데의 값은 $\frac{k}{\sin k} \approx 1972$입니다. 경계값이 $0$이면 해는 $0$입니다. 그러므로 안쪽의 값을 경계값의 최댓값으로 누르는, $k$에 따르지 않는 상수는 없습니다.
:::

## 확인 질문

:::check[서로 다른 l 의 영점이 겹치면 (1)은 어떻게 읽는가?]
(1)은 겹치는지 아닌지를 묻지 않고 적은 것입니다. 같은 고윳값을 주는 짝 $(l, i)$가 둘이면 두 $2l + 1$을 더합니다. 겹치는 일이 실제로 있는지는 이 항목에서 다루지 않습니다. 한 $l$ 안에서는 영점이 모두 다르므로 겹칠 수 있는 것은 다른 $l$끼리입니다.
:::

:::check[가운데에서 나는 소리는 어떤 음만 울리게 하는가?]
$\psi_{l,i,m}$ 가운데 원점에서 $0$이 아닌 것은 $l = 0$의 것뿐입니다. $l \ge 1$이면 $b_l(0) = 0$입니다. 그래서 원점에만 놓인 원천은 $l = 0$의 음, 곧 $\frac{\pi}{R}$의 자연수배인 파수에서만 크게 울립니다. 다른 음으로 울리게 하려면 원천을 중심에서 옮겨야 합니다.
:::
