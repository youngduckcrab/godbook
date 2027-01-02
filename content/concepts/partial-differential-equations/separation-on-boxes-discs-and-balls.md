---
title: 상자·원판·공의 변수분리
title_en: Separation of Variables on Boxes, Discs and Balls
aliases: [열방정식의 변수분리법, 원판의 냉각, 공의 냉각, 푸리에–베셀 급수로 푸는 열방정식, separation of variables for the heat equation, cooling of a disc, cooling of a ball]
kind: method
field: partial-differential-equations
msc: ["35K20", "35C10", "35K05"]
level: grad
summary: "영역의 경계가 좌표 하나의 등위면으로 이루어지고 경계 온도가 0이면, 시각의 지수함수와 공간의 고유함수의 곱을 더해 열방정식을 푼다. 상자는 사인의 곱, 원판은 베셀 함수, 삼차원 공은 사인을 반지름으로 나눈 함수를 쓴다. 공의 가운데 온도는 짧은 시간에 잘 맞는 다른 급수로도 적는다."
requires: [euclidean-metric-on-rn, heat-equation-in-n-variables, smooth-map-on-a-subset, l2-space-of-an-open-set, iterated-integrals-on-open-sets, polar-coordinates-in-rn, harmonic-function-in-rn, orthonormal-basis-of-a-hilbert-space, dirichlet-eigenvalues-of-a-bounded-open-set, first-dirichlet-eigenfunction, classical-and-weak-solutions, bounds-for-dirichlet-eigenfunctions, dirichlet-heat-problem-on-a-domain, bessel-function, zeros-of-bessel-functions, fourier-bessel-expansion, integrals-of-bessel-functions, laplacian-eigenvalues-on-a-disc, theta-function, theta-transformation-formula]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Separation of Variables 절 (heat.tex:1062–1791), Eigenvalue Problems for the Laplacian Operator 절의 Rectangle, Disk, Ball 소절 (laplace.tex:5779–6337)"
    checked: original
    note: "출처는 구간과 정사각형의 문제를 변수분리로 풀고, 원기둥과 공에서는 바탕이 되는 곱해를 적으며, 직사각형과 원판과 공에서 라플라시안의 고유함수를 변수분리로 얻는다. 절차의 틀은 이것을 따르고, 초깃값의 전개와 수렴의 증명, (5)의 두 급수는 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "10.2.2 Heat conduction in a finite rod (pp.137–138)"
    checked: original
    note: "출처는 구간에서 끝 온도가 0 인 문제를 변수분리로 풀어 사인 급수와 계수의 식을 얻는다. (2)의 n = 1 인 경우이다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.5.7 Spherically-symmetric diffusion 의 Discretization in Cartesian coordinates 문단 (pp.302–303)"
    checked: original
    note: "출처는 수치 계산을 위해 v = ru 로 두어 공에서 방사형인 열방정식을 구간의 것으로 바꾼다. 예시 '처음부터 끝까지: 찬물에 넣은 공'은 같은 치환을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합이고 $h \in \mathbf{L}^2(\Omega)$이다. $\partial_tu = \operatorname{lap}u$이고 $\partial\Omega$에서 온도가 $0$이며 처음 온도가 $h$인 문제를 푼다. 여기서 답은 [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (5)의 뜻의 $h$의 열흐름이다. $h$가 경계까지 연속이고 경계에서 $0$이며 바깥 공 조건이 있으면 그 항목의 (1)의 뜻의 해이기도 하다. 열방정식의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], 매끄럽다는 것은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. $J_\Omega$와 $\mathbf{L}^2(\Omega)$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $E_\mu(\Omega)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 것이다.

**쓸 수 있는 때.** 좌표를 알맞게 잡으면 영역이 좌표마다의 구간의 곱이 되고, 라플라시안이 그 좌표에서 나뉘며, 경계 조건이 동차이고 시각에 따르지 않을 때이다. 상자, 원판, 공, 원기둥, 고리, 부채꼴이 그렇다.

**절차.**

- 첫째, 경계 온도가 $0$이 아니거나 열원이 있으면 먼저 빼서 없앤다.
- 둘째, $u = X(x)e^{-\lambda t}$을 넣는다. $-\operatorname{lap}X = \lambda X$이고 경계에서 $X = 0$인 고윳값 문제가 남는다.
- 셋째, $X$를 다시 좌표마다의 함수의 곱으로 두어 상미분방정식들로 나누고, 경계 조건과 가운데에서 매끄럽다는 조건으로 $\lambda$를 정한다.
- 넷째, 얻은 고유함수의 직교성으로 처음 온도의 계수를 구한다.
- 다섯째, 빠진 고유함수가 없는지, 곧 처음 온도가 정말 그 급수인지 확인하고 아래 (1)로 마친다.

**안 되는 때.** L 자 영역이나 기울어진 변이 있는 다각형은 좌표의 곱이 아니다. 경계 조건의 계수가 시각에 따라 변하면(이를테면 변하는 상수를 가진 로뱅 조건) 둘째 걸음에서 $X$의 조건이 시각에 따라 바뀌어 고윳값 문제 하나로 모이지 않는다. 시각이 아주 짧으면 급수는 맞지만 많은 항이 필요하다.

다음이 성립한다. $j_k = j_{0,k}$는 [[bessel-function|베셀 함수]] $\operatorname{J}_0$의 $k$번째 양의 [[zeros-of-bessel-functions|영점]]이다.

1. (**직교하는 고유함수로 적기**) $A$가 자연수의 집합이거나 자연수의 열의 집합이고, $\alpha \in A$마다 매끄러운 함수 $V_\alpha : \Omega \to \mathbb{R}$와 실수 $\mu_\alpha$가 있어 $J_\Omega V_\alpha$가 $E_{\mu_\alpha}(\Omega)$의 $0$이 아닌 원소이고 $\alpha \ne \beta$이면 $\langle J_\Omega V_\alpha, J_\Omega V_\beta \rangle = 0$이라 하자. $b_\alpha = \langle h, J_\Omega V_\alpha \rangle/\lVert J_\Omega V_\alpha \rVert^2$으로 두고, $h$가 $\{J_\Omega V_\alpha : \alpha \in A\}$의 생성의 폐포에 든다고 하자. 그러면 $h$의 열흐름은
   $$
   u(x, t) = \sum_{\alpha \in A} b_\alpha e^{-\mu_\alpha t}V_\alpha(x)
   $$
   이고, 합은 모든 $\tau > 0$에서 $\Omega \times [\tau, \infty)$ 위에서 절대수렴하고 고르게 수렴한다.
2. (**상자**) $\Omega = \{x : 0 < x_j < \ell_j\}$이고 $S_m(x) = \prod_{j=1}^{n}\sin(\pi m_jx_j/\ell_j)$라 하면, 자연수의 열 $m$ 전체에 대하여
   $$
   \begin{aligned}
   &u(x, t) = \sum_m b_m\,S_m(x) \\
   &\qquad \cdot \exp\Bigl(-\pi^2t\sum_{j=1}^{n}\frac{m_j^2}{\ell_j^2}\Bigr), \\
   &b_m = \frac{2^n}{\ell_1 \cdots \ell_n}\langle h, J_\Omega S_m \rangle
   \end{aligned}
   $$
   이다. $h$가 유계인 연속함수 $h_j : (0, \ell_j) \to \mathbb{R}$의 곱 $h_1(x_1) \cdots h_n(x_n)$으로 주어지면 $u(x, t) = u_1(x_1, t) \cdots u_n(x_n, t)$이다. 여기서 $u_j$는 구간 $(0, \ell_j)$에서 $h_j$의 열흐름이다.
3. (**원판**) $\Omega = B(0, R) \subset \mathbb{R}^2$이고 $h$가 연속함수 $\varphi : [0, R] \to \mathbb{R}$에 대한 함수 $\varphi(\lVert x \rVert)$로 주어지면
   $$
   \begin{aligned}
   &u(x, t) = \sum_{k=1}^{\infty} b_ke^{-j_k^2t/R^2} \\
   &\qquad \cdot \operatorname{J}_0\Bigl(\frac{j_k\lVert x \rVert}{R}\Bigr), \\
   &b_k = \frac{2}{R^2\operatorname{J}_1(j_k)^2} \\
   &\qquad \cdot \int_0^R r\,\varphi(r)\operatorname{J}_0\Bigl(\frac{j_kr}{R}\Bigr)\,dr
   \end{aligned}
   $$
   이다. $\varphi = 1$이면 $b_k = \dfrac{2}{j_k\operatorname{J}_1(j_k)}$이다.
4. (**삼차원 공**) $\Omega = B(0, R) \subset \mathbb{R}^3$이라 하자. $\Phi_k(x) = \dfrac{\sin(k\pi\lVert x \rVert/R)}{\lVert x \rVert}$($x \ne 0$), $\Phi_k(0) = \dfrac{k\pi}{R}$로 정한 $\Phi_k$는 $\mathbb{R}^3$에서 매끄럽고 고윳값 $k^2\pi^2/R^2$의 고유함수를 준다. $h$가 연속함수 $\varphi : [0, R] \to \mathbb{R}$에 대한 함수 $\varphi(\lVert x \rVert)$로 주어지면
   $$
   \begin{aligned}
   &u(x, t) = \sum_{k=1}^{\infty} b_ke^{-k^2\pi^2t/R^2}\Phi_k(x), \\
   &b_k = \frac{2}{R}\int_0^R r\,\varphi(r)\sin\frac{k\pi r}{R}\,dr
   \end{aligned}
   $$
   이다.
5. (**공의 가운데 온도**) (4)에서 $\varphi = 1$이면 $b_k = \dfrac{2R(-1)^{k+1}}{k\pi}$이고, 가운데의 온도는 모든 $t > 0$에서
   $$
   \begin{aligned}
   &u(0, t) = 2\sum_{k=1}^{\infty} (-1)^{k+1}e^{-k^2\pi^2t/R^2} \\
   &\ = 1 - \frac{2R}{\sqrt{\pi t}}\sum_{j=0}^{\infty} e^{-(2j+1)^2R^2/(4t)}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^n$ and $h \in \mathbf{L}^2(\Omega)$. We solve $\partial_tu = \operatorname{lap}u$ with temperature $0$ on $\partial\Omega$ and initial temperature $h$; the answer is the heat flow of $h$ in the sense of part (5) of the entry on the Dirichlet problem on a bounded domain.

**When it applies.** In suitable coordinates the domain is a product of intervals, the Laplacian separates, and the boundary condition is homogeneous and independent of time: boxes, discs, balls, cylinders, annuli, sectors.

**Procedure.** First, remove nonzero boundary data and sources by subtraction. Second, insert $u = X(x)e^{-\lambda t}$, which leaves the eigenvalue problem $-\operatorname{lap}X = \lambda X$ with $X = 0$ on the boundary. Third, write $X$ as a product of functions of one coordinate each, and find $\lambda$ from the boundary condition and smoothness at the centre. Fourth, find the coefficients of the initial temperature by orthogonality. Fifth, check that no eigenfunction is missing, and conclude by (1).

**When it fails.** L-shaped domains and polygons with slanted sides are not products of coordinate intervals. If the coefficients of the boundary condition vary in time (for example a Robin condition with a varying constant), the second step does not lead to a single eigenvalue problem. For very small times the series is correct but needs many terms.

Let $j_k$ be the $k$th positive zero of $\operatorname{J}_0$.

1. (**Orthogonal eigenfunctions**) Let $A$ be a set of natural numbers or of sequences of natural numbers, and for $\alpha \in A$ let $V_\alpha$ be smooth on $\Omega$ with $J_\Omega V_\alpha$ a nonzero element of $E_{\mu_\alpha}(\Omega)$, pairwise orthogonal. Put $b_\alpha = \langle h, J_\Omega V_\alpha \rangle/\lVert J_\Omega V_\alpha \rVert^2$ and suppose that $h$ lies in the closure of the span of the $J_\Omega V_\alpha$. Then the heat flow of $h$ is $u(x, t) = \sum_\alpha b_\alpha e^{-\mu_\alpha t}V_\alpha(x)$, and the sum converges absolutely and uniformly on $\Omega \times [\tau, \infty)$ for every $\tau > 0$.
2. (**Box**) For $\Omega = \{x : 0 < x_j < \ell_j\}$ and $S_m(x) = \prod_j\sin(\pi m_jx_j/\ell_j)$ we have $u(x, t) = \sum_m b_m\exp(-\pi^2t\sum_jm_j^2/\ell_j^2)S_m(x)$ with $b_m = 2^n(\ell_1 \cdots \ell_n)^{-1}\langle h, J_\Omega S_m \rangle$. If $h$ is given by a product $h_1(x_1) \cdots h_n(x_n)$ of bounded continuous functions, then $u$ is the product of the heat flows $u_j$ of $h_j$ on $(0, \ell_j)$.
3. (**Disc**) For $\Omega = B(0, R) \subset \mathbb{R}^2$ and $h$ given by $\varphi(\lVert x \rVert)$ with $\varphi$ continuous on $[0, R]$, we have $u(x, t) = \sum_k b_ke^{-j_k^2t/R^2}\operatorname{J}_0(j_k\lVert x \rVert/R)$ with $b_k = 2R^{-2}\operatorname{J}_1(j_k)^{-2}\int_0^R r\varphi(r)\operatorname{J}_0(j_kr/R)\,dr$. For $\varphi = 1$, $b_k = 2/(j_k\operatorname{J}_1(j_k))$.
4. (**Ball in three dimensions**) Let $\Omega = B(0, R) \subset \mathbb{R}^3$. The functions $\Phi_k(x) = \sin(k\pi\lVert x \rVert/R)/\lVert x \rVert$, with $\Phi_k(0) = k\pi/R$, are smooth on $\mathbb{R}^3$ and give eigenfunctions with eigenvalue $k^2\pi^2/R^2$. If $h$ is given by $\varphi(\lVert x \rVert)$ with $\varphi$ continuous on $[0, R]$, then $u(x, t) = \sum_k b_ke^{-k^2\pi^2t/R^2}\Phi_k(x)$ with $b_k = (2/R)\int_0^R r\varphi(r)\sin(k\pi r/R)\,dr$.
5. (**Temperature at the centre of the ball**) For $\varphi = 1$ in (4) we have $b_k = 2R(-1)^{k+1}/(k\pi)$, and for all $t > 0$
   $$
   \begin{aligned}
   &u(0, t) = 2\sum_{k=1}^{\infty} (-1)^{k+1}e^{-k^2\pi^2t/R^2} \\
   &\ = 1 - \frac{2R}{\sqrt{\pi t}}\sum_{j=0}^{\infty} e^{-(2j+1)^2R^2/(4t)} .
   \end{aligned}
   $$
:::

## 직관

변수분리는 "모양이 변하지 않고 크기만 줄어드는 온도 분포"를 모두 찾아 그것들로 처음 온도를 짜 맞추는 방법입니다. 이런 분포가 고유함수입니다. 영역이 좌표의 곱이면 고유함수를 좌표마다 따로 찾을 수 있습니다.

공에서는 $r$을 곱하는 요령이 일을 줄입니다. $w(r, t) = r\,u$로 두면 삼차원의 방사형 열방정식이 구간 $(0, R)$의 한 변수 열방정식이 됩니다. 가운데 $r = 0$에서는 $w = 0$이 저절로 성립하므로 양 끝이 $0$인 막대의 문제를 푸는 것과 같습니다. 원판에서는 이런 요령이 없어 베셀 함수가 나옵니다.

(5)의 두 급수는 같은 수를 서로 반대쪽에서 봅니다. 앞의 것은 $t$가 크면 한 항으로 충분하고, 뒤의 것은 $t$가 작으면 한 항으로 충분합니다. 뒤의 것의 첫 항이 $1$인 것은, 경계의 소식이 아직 오지 않은 동안 가운데 온도가 처음 그대로라는 뜻입니다.

## 왜 올바른가

:::idea
둘째에서 넷째 걸음은 후보를 만드는 계산이다. 맞다는 것은 (1)이 보장한다. 남는 일은 처음 온도가 찾은 고유함수들의 생성의 폐포에 드는지 확인하는 것이다.
:::

:::hint
(1)에서 $J_\Omega V_\alpha$를 노름으로 나눈 것을 포함하는 고유벡터의 정규직교 기저를 떠올리지 말고, 고유공간마다의 정사영을 견주어 보라.
:::

:::hint
(4)에서 방사형 함수의 $\mathbf{L}^2$ 노름은 $r\varphi(r)$의 구간 위의 노름의 상수배이다.
:::

:::proof
**(1).** $v_\alpha = J_\Omega V_\alpha$로 쓴다. $v_\alpha$들은 서로 직교하므로 $\mu_\alpha = \mu$인 $\alpha$는 $\dim E_\mu(\Omega)$개 이하이다. 따라서 $\mu_\alpha$들을 늘어놓은 것은 고윳값의 목록 $(\lambda_k)$의 일부이고, [[bounds-for-dirichlet-eigenfunctions|디리클레 고유함수의 크기와 경계]]의 (1)과 (4), $|b_\alpha|\lVert v_\alpha \rVert \le \lVert h \rVert$에 의해 $t \ge \tau$에서
$$
\begin{aligned}
&\sum_{\alpha \in A} |b_\alpha|e^{-\mu_\alpha t}\sup_\Omega|V_\alpha| \\
&\quad \le \lVert h \rVert\,C_n\sum_{k=1}^{\infty} \lambda_k^{n/4}e^{-\lambda_k\tau} < \infty
\end{aligned}
$$
이다. 그러므로 합은 고르게 수렴하고 연속인 유계함수 $S(\cdot, t)$를 주며, 합은 $\mathbf{L}^2(\Omega)$에서도 수렴한다. 한편 $h$는 $v_\alpha$들의 생성의 폐포에 들므로 $h = \sum_\alpha b_\alpha v_\alpha$이다([[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (5)와 (1)). 고윳값이 다른 고유벡터는 직교하므로, 고윳값 $\mu$의 고유공간에 $h$를 정사영한 것은 $\mu_\alpha = \mu$인 $\alpha$에 대한 $b_\alpha v_\alpha$의 합이다. $h$의 열흐름 $u$에서 $J_\Omega u(\cdot, t)$는 이 정사영들에 $e^{-\mu t}$를 곱해 더한 것이므로 $J_\Omega S(\cdot, t)$와 같다. 두 함수는 연속이므로 $u = S$이다.

**(2).** 디리클레 고윳값 항목의 (5)에 의해 $J_\Omega S_m$은 고유벡터이고 서로 직교하며 생성이 조밀하고 $\lVert J_\Omega S_m \rVert^2 = 2^{-n}\ell_1 \cdots \ell_n$이다. (1)을 쓰면 식이 나온다. $h$가 곱이면 [[iterated-integrals-on-open-sets|반복적분]]의 (4)에 의해 $b_m = \prod_jb^{(j)}_{m_j}$이고, 여기서 $b^{(j)}_i = \frac{2}{\ell_j}\int_0^{\ell_j}h_j(s)\sin(\pi is/\ell_j)\,ds$는 $u_j$의 계수이다. 절대수렴하는 급수들의 곱은 모든 곱항의 합이므로 $u = u_1 \cdots u_n$이다.

**(3).** $V_k(x) = \operatorname{J}_0(j_k\lVert x \rVert/R)$은 [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 (1)의 함수를 $R$배로 늘인 것이므로 $\mathbb{R}^2$에서 매끄럽고, $\lVert x \rVert = R$에서 $0$이며 $-\operatorname{lap}V_k = (j_k/R)^2V_k$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega V_k \in E_\mu(\Omega)$, $\mu = j_k^2/R^2$이다. 방사형 함수의 적분은 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)에 의해 $2\pi\int_0^Rr(\cdot)\,dr$이므로, $r = Rs$로 바꾸면 $V_k$들의 직교성과 $\lVert J_\Omega V_k \rVert^2 = \pi R^2\operatorname{J}_1(j_k)^2$이 원판의 고윳값 항목의 (4)에서 나온다. 그래서 $b_k$는 진술의 것이다. [[fourier-bessel-expansion|푸리에–베셀 전개]]의 (2)를 $\nu = 0$, $g(s) = \varphi(Rs)$에 쓰면
$$
\begin{aligned}
&\Bigl\lVert h - \sum_{k \le N} b_kJ_\Omega V_k \Bigr\rVert^2 \\
&\ = 2\pi R^2\int_0^1 s\Bigl(g(s) \\
&\qquad - \sum_{k \le N} b_k\operatorname{J}_0(j_ks)\Bigr)^2\,ds \to 0
\end{aligned}
$$
이므로 (1)을 쓸 수 있다. $\varphi = 1$이면 [[integrals-of-bessel-functions|베셀 함수가 든 적분]]의 (1)에 의해 $\int_0^Rr\operatorname{J}_0(j_kr/R)\,dr = R^2\operatorname{J}_1(j_k)/j_k$이다.

**(4).** $a = k\pi/R$라 하자. $\sin$의 급수에서
$$
\Phi_k(x) = \sum_{i=0}^{\infty} \frac{(-1)^ia^{2i+1}}{(2i + 1)!}\,\lVert x \rVert^{2i}
$$
이고 $\lVert x \rVert^2$은 좌표의 다항식이므로 $\Phi_k$는 매끄럽다. $r = \lVert x \rVert > 0$에서 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해, $\Phi = w(r)/r$이면
$$
\begin{aligned}
\operatorname{lap}\Phi &= \Bigl(\frac{w}{r}\Bigr)'' + \frac{2}{r}\Bigl(\frac{w}{r}\Bigr)' \\
&= \frac{w''}{r}
\end{aligned}
$$
이므로 $-\operatorname{lap}\Phi_k = a^2\Phi_k$이고, 연속이므로 $x = 0$에서도 그렇다. $r = R$에서 $\Phi_k = 0$이므로 (3)에서처럼 $J_\Omega\Phi_k \in E_{a^2}(\Omega)$이다. $3\kappa_3 = 4\pi$이므로 방사형 함수의 적분은 $4\pi\int_0^Rr^2(\cdot)\,dr$이고
$$
\begin{aligned}
&\langle J_\Omega\Phi_k, J_\Omega\Phi_l \rangle \\
&\quad = 4\pi\int_0^R \sin\frac{k\pi r}{R}\sin\frac{l\pi r}{R}\,dr
\end{aligned}
$$
이다. 이것은 $k \ne l$이면 $0$, $k = l$이면 $2\pi R$이므로 $b_k$는 진술의 것이다. 또
$$
\begin{aligned}
&\Bigl\lVert h - \sum_{k \le N} b_kJ_\Omega\Phi_k \Bigr\rVert^2 \\
&\ = 4\pi\int_0^R \Bigl(r\varphi(r) \\
&\qquad - \sum_{k \le N} b_k\sin\frac{k\pi r}{R}\Bigr)^2\,dr
\end{aligned}
$$
이고, $b_k$는 $r\varphi(r)$의 사인 계수이다. 사인의 생성은 $\mathbf{L}^2$에서 조밀하므로(디리클레 고윳값 항목의 (5)의 (i), $n = 1$) $N \to \infty$일 때 $0$으로 간다. (1)을 쓴다.

**(5).** $\int_0^Rr\sin(k\pi r/R)\,dr = (-1)^{k+1}R^2/(k\pi)$이므로 $b_k$가 나오고, $b_k\Phi_k(0) = 2(-1)^{k+1}$이므로 첫 식이 나온다. [[theta-function|세타 함수]]를 $\mathsf{T}$라 하고 $s = \pi t/R^2$으로 두면, 짝수 번째 항을 모으면 $4s$에서의 값이 되므로
$$
\begin{aligned}
&1 - 2\sum_{k=1}^{\infty} (-1)^{k+1}e^{-\pi k^2s} \\
&\quad = 2\mathsf{T}(4s) - \mathsf{T}(s)
\end{aligned}
$$
이다. [[theta-transformation-formula|세타 함수의 변환식]]의 (2)를 두 항에 쓰면 오른쪽은
$$
\begin{aligned}
&\frac{2}{\sqrt{s}}\sum_{i=1}^{\infty} \bigl(e^{-\pi i^2/(4s)} - e^{-\pi i^2/s}\bigr) \\
&\quad = \frac{2}{\sqrt{s}}\sum_{j=0}^{\infty} e^{-\pi(2j+1)^2/(4s)}
\end{aligned}
$$
이다. 마지막 등식은 $e^{-\pi i^2/s} = e^{-\pi(2i)^2/(4s)}$이 짝수 번째 항을 지우기 때문이다. $s = \pi t/R^2$을 넣으면 둘째 식이다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 찬물에 넣은 공]
온도가 고르게 $1$인 반지름 $R$의 공을 온도 $0$인 물에 넣습니다. 가운데 온도가 처음의 $10\%$가 되는 시각을 구합니다. 확산계수는 $1$로 맞추었습니다.

*첫째.* 경계는 이미 $0$이고 열원도 없습니다. *둘째와 셋째.* 처음 온도가 방사형이므로 $u = w(r, t)/r$로 두면 $\partial_tw = \partial_r\partial_rw$이고 $r = 0$과 $r = R$에서 $w = 0$입니다. 고유함수는 $\sin(k\pi r/R)$, 고윳값은 $k^2\pi^2/R^2$입니다. *넷째.* $w(r, 0) = r$의 사인 계수는 $2R(-1)^{k+1}/(k\pi)$입니다. *다섯째.* (4)가 이 급수가 답이라는 것을 보장합니다.

(5)의 첫 항만 쓰면 $2e^{-\pi^2t/R^2} = 0.1$에서 $t = \dfrac{\ln 20}{\pi^2}R^2 = 0.3035R^2$입니다. 이때 둘째 항은 $2e^{-4\pi^2t/R^2} = 1.25 \times 10^{-5}$이므로 한 항으로 충분했습니다. 시간이 반지름의 제곱에 비례하므로 두 배 큰 공은 네 배 오래 걸립니다.
:::

:::example[두 급수를 언제 쓰나]
$R = 1$인 공의 가운데 온도입니다. 둘째 열과 셋째 열은 저마다 첫 항까지만 쓴 값입니다. 영상 쪽 첫 항은 $1 - \frac{2}{\sqrt{\pi t}}e^{-1/(4t)}$입니다.

| $t$ | 고유함수 첫 항 | 영상 첫 항 | 참값 |
|---|---|---|---|
| $0.05$ | $1.22100$ | $0.965999$ | $0.965999$ |
| $0.1$ | $0.745416$ | $0.707100$ | $0.707100$ |
| $0.2$ | $0.277822$ | $0.277110$ | $0.277078$ |
| $0.5$ | $0.0143838$ | $0.0321171$ | $0.0143838$ |

$t = 0.05$에서 고유함수의 첫 항은 처음 온도보다도 높은 값을 줍니다. 틀린 급수가 아니라 항이 모자란 것입니다. $t$가 $0.2$를 조금 넘는 곳에서 두 어림의 좋고 나쁨이 바뀝니다.
:::

:::example[원판과 정사각형]
반지름이 $1$인 원판의 처음 온도가 $1$이면 (3)의 계수는 $1.60197$, $-1.06480$, $0.85140$으로 시작하고, $t = 0.2$에서 가운데 온도는 $0.50149$입니다(첫 항만 쓰면 $0.50389$). 같은 시각의 공의 $0.27708$보다 높습니다. 원판의 문제는 끝없이 긴 원기둥을 식히는 것과 같고, 공은 위아래로도 열을 잃기 때문입니다.

한 변이 $1$인 정사각형의 처음 온도가 $1$이면 (2)에 의해 답은 막대의 답 둘의 곱입니다. 가운데에서
$$
\begin{aligned}
&u = \Bigl(\frac{4}{\pi}\sum_{i=0}^{\infty} \frac{(-1)^i}{2i + 1} \\
&\qquad \cdot e^{-(2i+1)^2\pi^2t}\Bigr)^2
\end{aligned}
$$
이고 $t = 0.1$에서 $0.22514$입니다.
:::

:::counterexample[L 자 영역]
정사각형에서 작은 정사각형을 떼어 낸 L 자 영역에서는 $X_1(x_1)X_2(x_2)$꼴의 곱이 $0$이 아닌 고유함수가 되려면 안으로 꺾인 두 변에서도 $0$이어야 합니다. 꺾인 변이 $x_1 = a$ 위에 있으면 $X_1(a) = 0$이거나 그 변에 걸친 $x_2$에서 $X_2 = 0$이어야 합니다. 어느 쪽이든 곱은 변을 영역 안으로 늘인 곳이나 변의 옆에서 $0$이 됩니다. [[first-dirichlet-eigenfunction|첫째 고유함수]]는 연결인 영역 안에서 $0$이 되지 않으므로 이 꼴이 아닙니다. 그래도 고유함수 전개 자체는 [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (5)에 의해 맞습니다. 고유함수를 식으로 적지 못할 뿐입니다.
:::

## 확인 질문

:::check[원기둥 {(x, z) : ‖x‖ < R, 0 < z < ℓ} 의 처음 온도가 1 이면 답은 무엇인가요?]
라플라시안이 원판 쪽과 높이 쪽으로 나뉘므로 원판의 답과 막대의 답의 곱입니다. 고유함수는 $\operatorname{J}_0(j_k\lVert x \rVert/R)\sin(m\pi z/\ell)$이고 고윳값은 $j_k^2/R^2 + m^2\pi^2/\ell^2$입니다. 처음 온도가 두 처음 온도의 곱 $1 \cdot 1$이라는 것을 썼습니다.
:::

:::check[(3)에서 처음 온도가 방사형이 아니면 무엇을 더 넣어야 하나요?]
$\operatorname{J}_m(j_{m,k}r/R)\cos(m\theta)$와 $\operatorname{J}_m(j_{m,k}r/R)\sin(m\theta)$를 $m \ge 1$에서도 넣어야 합니다. 이들까지 모으면 원판의 디리클레 고윳값의 목록 전체가 됩니다. (1)은 그때도 그대로 쓸 수 있습니다.
:::
