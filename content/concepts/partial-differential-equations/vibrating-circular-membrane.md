---
title: 원형 막의 진동
title_en: Vibrations of a Circular Membrane
aliases: [원형 북의 진동, "vibrating circular membrane", "circular drum", "vibrating drum"]
kind: proposition
field: partial-differential-equations
msc: ["35L05", "35P05", "33C10", "74K15"]
level: undergrad
summary: "가장자리를 붙잡은 반지름 1 의 둥근 막의 파동방정식을 푼다. 원판의 고유함수마다 한 진동수로 떨리는 해가 있고, 에너지가 보존되므로 처음 위치와 속도가 해를 정한다. 작은 진동수의 차례와 비의 범위를 구하고, 움직이지 않는 점이 이루는 원과 지름을 찾는다."
requires: [laplacian-eigenvalues-on-a-disc, zeros-of-bessel-functions, partial-derivative, second-partial-derivatives, integral-over-a-jordan-measurable-set, parameter-integral-on-an-open-set, integral-in-spherical-coordinates, leibniz-integral-rule, symmetry-of-mixed-partial-derivatives, polar-cylindrical-and-spherical-cubes, boundary-of-a-cube, green-identities, uniqueness-for-the-dirichlet-problem, interlacing-of-bessel-zeros]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 1, Example 1.2 — wave equation (p.13); Chapter 2, Two dimensions, 2. Disk (p.17)"
    checked: original
    note: "p.13 은 파동방정식의 변수를 나누어 고윳값의 제곱근이 진동수라는 것을 적고, p.17 은 원판의 고유함수를 적는다. 둘을 합치면 (1)의 해이다. 출처는 해의 유일성과 마디를 이 자리에서 다루지 않는다."
  - ref: lebl-diffyqs
    loc: "7.3.3소절 Bessel functions (p.350)"
    checked: original
    note: "베셀 방정식이 둥근 북의 기본 진동을 구할 때 나온다고 한 문장으로 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$D = C(0, 1)$, $B = B(0, 1)$과 함수 $\Phi^{\mathrm{c}}_{m,k}$, $\Phi^{\mathrm{s}}_{m,k} : \mathbb{R}^2 \to \mathbb{R}$는 [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 것이다. 영점 $j_{m,k}$는 [[zeros-of-bessel-functions|베셀 함수의 영점]], 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]], 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $D$ 위의 적분은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. $c$는 양수이고, $m$은 $0$ 이상인 정수, $k$는 자연수이다.

**막의 해.** $(x, t) = (x_1, x_2, t)$를 $\mathbb{R}^3$의 점으로 본다. $R_0 > 1$인 실수 $R_0$과 두 번 연속미분가능한 함수 $u : B(0, R_0) \times \mathbb{R} \to \mathbb{R}$가 다음을 만족할 때 $u$를 속도가 $c$인 **막의 해**라 한다.

- $x \in D$이고 $t$가 실수이면
  $$
  \begin{aligned}
  &\partial_3\partial_3u(x, t) \\
  &\ = c^2\bigl(\partial_1\partial_1u + \partial_2\partial_2u\bigr)(x, t)
  \end{aligned}
  $$
  이다.
- $\lVert x \rVert = 1$이고 $t$가 실수이면 $u(x, t) = 0$이다.

1. (**한 진동수로 떨리는 해**) $\Phi$가 $\Phi^{\mathrm{c}}_{m,k}$이거나 $m \ge 1$인 $\Phi^{\mathrm{s}}_{m,k}$이고 $\alpha$, $\beta$가 실수이면
   $$
   \begin{aligned}
   &u(x, t) = \bigl(\alpha\cos(cj_{m,k}t) \\
   &\qquad + \beta\sin(cj_{m,k}t)\bigr)\,\Phi(x)
   \end{aligned}
   $$
   는 막의 해이다. 이런 해의 유한 개의 합도 막의 해이다.
2. (**에너지와 유일성**) $u$가 막의 해이면
   $$
   \begin{aligned}
   &\frac{1}{2}\int_D \Bigl((\partial_3u)^2 \\
   &\quad + c^2(\partial_1u)^2 + c^2(\partial_2u)^2\Bigr) \\
   &\qquad (x, t)\,dx
   \end{aligned}
   $$
   는 $t$에 따라 달라지지 않는다. $u$와 $\tilde{u}$가 속도가 같은 막의 해이고 모든 $x \in D$에서 $u(x, 0) = \tilde{u}(x, 0)$, $\partial_3u(x, 0) = \partial_3\tilde{u}(x, 0)$이면, 모든 $x \in D$와 실수 $t$에서 $u(x, t) = \tilde{u}(x, t)$이다.
3. (**작은 진동수**) $j_{0,1} < j_{1,1} < j_{2,1}$이고, 다른 모든 $j_{m,k}$는 $j_{2,1}$보다 크다. 또
   $$
   \begin{aligned}
   1.58 &< \frac{j_{1,1}}{j_{0,1}} < 1.60, \\
   2.12 &< \frac{j_{2,1}}{j_{0,1}} < 2.15, \\
   2.28 &< \frac{j_{0,2}}{j_{0,1}} < 2.31
   \end{aligned}
   $$
   이다.
4. (**마디**) $x \in B$이고 $r = \lVert x \rVert$이며 $x = (r\cos\theta, r\sin\theta)$라 하자.
   - (i) $\Phi^{\mathrm{c}}_{0,k}(x) = 0$인 것은 정확히 $r$이 $\frac{j_{0,i}}{j_{0,k}}$($1 \le i < k$) 가운데 하나일 때이다.
   - (ii) $m \ge 1$이면 $\Phi^{\mathrm{c}}_{m,k}(x) = 0$인 것은 정확히 $r$이 $\frac{j_{m,i}}{j_{m,k}}$($1 \le i < k$) 가운데 하나이거나, $x$가 원점을 지나고 방향이 $(\cos\omega, \sin\omega)$인 $m$개의 지름 가운데 하나 위에 있을 때이다. 여기서 $\omega = \frac{(2i - 1)\pi}{2m}$($1 \le i \le m$)이다. $\Phi^{\mathrm{s}}_{m,k}$에서는 $\omega = \frac{(i - 1)\pi}{m}$로 바꾸면 된다.
:::

:::english
$D = C(0, 1)$, $B = B(0, 1)$ and the functions $\Phi^{\mathrm{c}}_{m,k}$, $\Phi^{\mathrm{s}}_{m,k} : \mathbb{R}^2 \to \mathbb{R}$ are those of the entry on eigenvalues of the Laplacian on a disc. The zeros $j_{m,k}$, partial derivatives, twice continuously differentiable functions, and integrals over $D$ are those of their entries. Here $c$ is positive, $m$ is an integer at least $0$, and $k$ is a natural number.

**Membrane solutions.** Regard $(x, t) = (x_1, x_2, t)$ as a point of $\mathbb{R}^3$. Let $R_0 > 1$ be real and let $u : B(0, R_0) \times \mathbb{R} \to \mathbb{R}$ be twice continuously differentiable. We call $u$ a **membrane solution** with speed $c$ if the following hold.

- For $x \in D$ and real $t$
  $$
  \begin{aligned}
  &\partial_3\partial_3u(x, t) \\
  &\ = c^2\bigl(\partial_1\partial_1u + \partial_2\partial_2u\bigr)(x, t) .
  \end{aligned}
  $$
- For $\lVert x \rVert = 1$ and real $t$, $u(x, t) = 0$.

1. (**Solutions vibrating at one frequency**) If $\Phi$ is $\Phi^{\mathrm{c}}_{m,k}$, or $\Phi^{\mathrm{s}}_{m,k}$ with $m \ge 1$, and $\alpha$, $\beta$ are real, then
   $$
   \begin{aligned}
   &u(x, t) = \bigl(\alpha\cos(cj_{m,k}t) \\
   &\qquad + \beta\sin(cj_{m,k}t)\bigr)\,\Phi(x)
   \end{aligned}
   $$
   is a membrane solution. So is a sum of finitely many of them.
2. (**Energy and uniqueness**) If $u$ is a membrane solution, then
   $$
   \begin{aligned}
   &\frac{1}{2}\int_D \Bigl((\partial_3u)^2 \\
   &\quad + c^2(\partial_1u)^2 + c^2(\partial_2u)^2\Bigr) \\
   &\qquad (x, t)\,dx
   \end{aligned}
   $$
   does not depend on $t$. If $u$ and $\tilde{u}$ are membrane solutions with the same speed and $u(x, 0) = \tilde{u}(x, 0)$, $\partial_3u(x, 0) = \partial_3\tilde{u}(x, 0)$ for every $x \in D$, then $u(x, t) = \tilde{u}(x, t)$ for every $x \in D$ and every real $t$.
3. (**Low frequencies**) $j_{0,1} < j_{1,1} < j_{2,1}$, and every other $j_{m,k}$ is larger than $j_{2,1}$. Moreover
   $$
   \begin{aligned}
   1.58 &< \frac{j_{1,1}}{j_{0,1}} < 1.60, \\
   2.12 &< \frac{j_{2,1}}{j_{0,1}} < 2.15, \\
   2.28 &< \frac{j_{0,2}}{j_{0,1}} < 2.31 .
   \end{aligned}
   $$
4. (**Nodes**) Let $x \in B$, $r = \lVert x \rVert$ and $x = (r\cos\theta, r\sin\theta)$.
   - (i) $\Phi^{\mathrm{c}}_{0,k}(x) = 0$ exactly when $r$ is one of $\frac{j_{0,i}}{j_{0,k}}$ ($1 \le i < k$).
   - (ii) If $m \ge 1$, then $\Phi^{\mathrm{c}}_{m,k}(x) = 0$ exactly when $r$ is one of $\frac{j_{m,i}}{j_{m,k}}$ ($1 \le i < k$) or $x$ lies on one of the $m$ diameters through the origin with direction $(\cos\omega, \sin\omega)$, where $\omega = \frac{(2i - 1)\pi}{2m}$ ($1 \le i \le m$). For $\Phi^{\mathrm{s}}_{m,k}$ replace this by $\omega = \frac{(i - 1)\pi}{m}$.
:::

## 직관

북의 가죽은 가장자리가 고정되어 있고, 작은 떨림의 높이 $u$는 파동방정식을 만족한다고 봅니다. $c$는 가죽의 장력과 무게로 정해지는 상수입니다. 줄에서는 $\sin(n\pi x)\cos(cn\pi t)$ 꼴의 해가 기본이었습니다. 막에서는 사인의 자리에 원판의 고유함수가 들어가고 $n\pi$의 자리에 영점 $j_{m,k}$가 들어갑니다.

줄과 북의 소리가 다르게 들리는 까닭도 여기 있습니다. 줄의 진동수는 가장 낮은 것의 $2$배, $3$배, $4$배, …로 늘어섭니다. 북에서는 (3)의 세 비가 $1.59$, $2.14$, $2.30$쯤이고, 이 셋은 정수가 아닙니다.

**마디**는 그 떨림에서 계속 움직이지 않는 점입니다. 한 진동수로 떨리는 해는 시간의 함수와 $\Phi$의 곱이므로 $\Phi(x) = 0$인 점은 언제나 $0$에 머뭅니다. $m$은 마디가 되는 지름의 수이고 $k - 1$은 안쪽에 생기는 마디 원의 수입니다. 원점에서의 거리에만 달린 모양으로 막을 누르면, 그 모양은 $m \ge 1$인 고유함수와 모두 직교합니다.

(2)는 답이 하나라는 보장입니다. 에너지가 변하지 않는데 처음에 $0$이면 언제까지나 $0$이므로, 처음 모습이 같은 두 해의 차는 움직이지 않습니다.

## 증명

:::idea
(1)은 대입으로, (3)과 (4)는 영점의 차례로 얻는다. (2)에서는 에너지를 $t$로 미분해 그린의 첫째 항등식을 쓴다. 가장자리에서 $u$가 늘 $0$이므로 $\partial_3u$도 $0$이고 경계의 적분이 사라진다.
:::

:::hint
에너지의 도함수의 피적분함수는 $\partial_3u\,\partial_3\partial_3u + c^2\langle \operatorname{grad} v, \operatorname{grad} w \rangle$ 꼴이다. $v$와 $w$는 무엇인가?
:::

:::hint
(3)에서 $m \ge 3$인 것과 $k \ge 2$인 것을 나누어, 앞의 것은 $j_{2,1}$과, 뒤의 것은 $j_{0,2}$와 견주어 보자.
:::

:::proof
**1의 증명.** $j = j_{m,k}$, $g(t) = \alpha\cos(cjt) + \beta\sin(cjt)$로 쓰면 $g'' = -c^2j^2g$이다. 원판의 고윳값의 (1)에 의해 $\Phi$는 $\mathbb{R}^2$에서 두 번 연속미분가능하고 $\operatorname{lap}\Phi = -j^2\Phi$이므로
$$
\begin{aligned}
\partial_3\partial_3u(x, t) &= -c^2j^2g(t)\,\Phi(x) \\
&= c^2g(t)\operatorname{lap}\Phi(x)
\end{aligned}
$$
이고, $\lVert x \rVert = 1$이면 $\Phi(x) = 0$이다. 두 조건은 합에서도 유지된다.

**2의 증명.** $u$가 막의 해이고 정의역이 $B(0, R_0) \times \mathbb{R}$라 하자. 에너지의 적분 안의 함수에 $\frac{1}{2}$을 곱한 것을 $e(x, t)$로, 에너지를 $E(t) = \int_D e(x, t)\,dx$로 쓴다. $u$가 두 번 연속미분가능하므로 $e$와 $\partial_3e$는 연속이다.

먼저 $E'(t) = \int_D \partial_3e(x, t)\,dx$임을 보이자. $|\rho| < R_0$인 $\rho$와 실수 $t$에 대하여
$$
\begin{aligned}
&K(\rho, t) = \int_0^{2\pi} \\
&\quad \rho\,e(\rho\cos\theta, \rho\sin\theta, t)\,d\theta
\end{aligned}
$$
로 두면 [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (1)과 (2)에 의해 $K$와 $\partial_2K$는 연속이고, $\partial_2K$는 적분 안에서 $e$를 $\partial_3e$로 바꾼 것이다. [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해 $E(t) = \int_0^1 K(\rho, t)\,d\rho$이므로 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)에 의해 $E'(t) = \int_0^1 \partial_2K(\rho, t)\,d\rho$이고, 같은 (4)에 의해 이것은 $\int_D \partial_3e(x, t)\,dx$이다.

$t$를 고정하고 $x \in B(0, R_0)$에서 $w(x) = u(x, t)$, $v(x) = \partial_3u(x, t)$로 두자. $w$는 두 번 연속미분가능하고 $v$는 연속미분가능하며, [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $i = 1, 2$에서 $\partial_3\partial_iu(x, t) = \partial_iv(x)$이다. $D$에서 $\partial_3\partial_3u = c^2\operatorname{lap} w$이므로
$$
\begin{aligned}
&E'(t) = c^2\int_D \bigl(v\operatorname{lap} w \\
&\qquad + \langle \operatorname{grad} v, \operatorname{grad} w \rangle\bigr)
\end{aligned}
$$
이다. 원판은 [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 $q_{0,1}$이 매개하고, [[boundary-of-a-cube|입방체의 경계]]의 (7)의 (i)에 의해 그 경계는 원을 도는 $1$-입방체와 적분이 같다. [[green-identities|그린의 첫째·둘째 항등식]]의 (1)과 (4)에 의해 위의 적분은 이 원 위의 $v\,{\operatorname{fl}_{\operatorname{grad} w}}$의 적분이다. $\lVert x \rVert = 1$이면 $u(x, t)$는 모든 $t$에서 $0$이므로 $v(x) = 0$이고, 따라서 $E'(t) = 0$이다. $E$는 상수이다.

$u$와 $\tilde{u}$가 둘째 주장의 것이면 두 정의역 가운데 작은 것에서 $w = u - \tilde{u}$는 막의 해이고, $D$에서 $w(x, 0) = 0$이고 $\partial_3w(x, 0) = 0$이다. $B$에서 $\partial_1w(x, 0) = \partial_2w(x, 0) = 0$이고 연속이므로 $D$에서도 그렇다. 그러므로 $w$의 에너지는 $t = 0$에서 $0$이고 언제나 $0$이다. [[uniqueness-for-the-dirichlet-problem|경계값이 조화함수를 정한다]]의 (1)에 의해 모든 $x \in D$와 $t$에서 $\partial_3w(x, t) = 0$이고, $w(x, t) = w(x, 0) = 0$이다.

**3의 증명.** [[interlacing-of-bessel-zeros|베셀 함수의 영점의 엇갈림]]의 (2)에 의해 $j_{0,1} < j_{1,1} < j_{2,1}$이다. 그 밖의 짝 $(m, k)$는 $m \ge 3$이거나 $k \ge 2$이다. $m \ge 3$이면 그 항목의 (4)에 의해 $j_{m,k} \ge j_{m,1} > j_{2,1}$이다. $k \ge 2$이면 $j_{m,k} \ge j_{m,2} \ge j_{0,2}$이고, 베셀 함수의 영점의 (4)에 의해 $j_{0,2} > 5.51 > 5.14 > j_{2,1}$이다. 비의 범위는 같은 (4)의 구간에서
$$
\begin{aligned}
\frac{3.83}{2.41} &> 1.58, & \frac{3.84}{2.40} &= 1.60, \\
\frac{5.13}{2.41} &> 2.12, & \frac{5.14}{2.40} &< 2.15, \\
\frac{5.51}{2.41} &> 2.28, & \frac{5.53}{2.40} &< 2.31
\end{aligned}
$$
이므로 나온다.

**4의 증명.** 원판의 고윳값의 (1)에 의해 $\Phi^{\mathrm{c}}_{m,k}(x) = \operatorname{J}_m(j_{m,k}r)\cos(m\theta)$이다. $0 < r < 1$이면 $0 < j_{m,k}r < j_{m,k}$이므로 $\operatorname{J}_m(j_{m,k}r) = 0$인 것은 정확히 $j_{m,k}r$이 $j_{m,1}, \dots, j_{m,k-1}$ 가운데 하나일 때이다. $r = 0$이면 $\operatorname{J}_0(0) = 1$이고 $m \ge 1$이면 $\operatorname{J}_m(0) = 0$이다. $m = 0$이면 $\cos(m\theta) = 1$이므로 (i)이 나온다.

$m \ge 1$이라 하자. $\cos(m\theta) = 0$인 것은 정확히 $\theta = \frac{(2i - 1)\pi}{2m}$인 정수 $i$가 있을 때이다. $i$에 $m$을 더하면 $\theta$에 $\pi$가 더해져 같은 지름의 반대쪽이 되므로, $r > 0$인 이런 점은 $1 \le i \le m$인 $m$개의 지름 위의 원점이 아닌 점과 같다. 원점은 모든 지름 위에 있고 $\Phi^{\mathrm{c}}_{m,k}(0) = 0$이다. $\sin(m\theta) = 0$인 것은 $\theta = \frac{(i - 1)\pi}{m}$일 때이므로 $\Phi^{\mathrm{s}}_{m,k}$에서도 같다.
:::

## 예시와 반례

:::example[가장 낮은 소리]
$m = 0$, $k = 1$이면 $u(x, t) = \cos(cj_{0,1}t)\operatorname{J}_0(j_{0,1}\lVert x \rVert)$입니다. $B$ 안에 마디가 없고 막 전체가 한꺼번에 오르내립니다. 한 번 떠는 데 걸리는 시간은 $\frac{2\pi}{cj_{0,1}}$이고 $\frac{2.61}{c}$쯤입니다.
:::

:::example[마디 원이 하나인 떨림]
$m = 0$, $k = 2$이면 마디는 반지름이 $\frac{j_{0,1}}{j_{0,2}}$인 원 하나이고, 그 값은 $0.436$쯤입니다. 원의 안쪽과 바깥쪽은 서로 반대로 움직입니다.
:::

:::counterexample[두 진동수를 섞으면 되풀이되지 않을 수 있다]
줄의 떨림은 여러 진동수를 섞어도 가장 낮은 소리의 한 주기마다 처음으로 돌아옵니다. 막에서는 그렇지 않습니다. $T = \frac{2\pi}{cj_{0,1}}$이고
$$
\begin{aligned}
u(x, t) &= \cos(cj_{0,1}t)\,\Phi^{\mathrm{c}}_{0,1}(x) \\
&\quad + \cos(cj_{0,2}t)\,\Phi^{\mathrm{c}}_{0,2}(x)
\end{aligned}
$$
이면 $u(x, T)$에서 둘째 항의 계수는 $\cos\bigl(2\pi\frac{j_{0,2}}{j_{0,1}}\bigr)$입니다. 비가 $2.28$과 $2.31$ 사이이므로 이것은 $1$이 아니고, $u(x, T)$는 $u(x, 0)$과 다릅니다.
:::

## 확인 질문

:::check[처음 모양이 고유함수일 때]
막을 $\Phi^{\mathrm{c}}_{1,1}$의 모양으로 눌렀다가 가만히 놓았습니다. 곧 $u(x, 0) = \Phi^{\mathrm{c}}_{1,1}(x)$, $\partial_3u(x, 0) = 0$입니다. $D$에서 $u$는 무엇입니까?

**답.** $u(x, t) = \cos(cj_{1,1}t)\,\Phi^{\mathrm{c}}_{1,1}(x)$입니다. 이것은 (1)에 의해 막의 해이고 처음 조건에 맞으며, (2)에 의해 $D$에서 다른 해는 없습니다.
:::

:::check[반지름이 두 배인 북]
가죽이 같고 반지름이 $2$인 북의 진동수는 반지름이 $1$인 북과 어떻게 다릅니까? 진동수들의 비는 어떻습니까?

**답.** 반지름이 $R$인 원판의 고윳값은 $\bigl(\frac{j_{m,k}}{R}\bigr)^2$이므로 진동수는 모두 절반이 됩니다. 비는 그대로입니다. 크기를 바꾸어도 (3)의 비는 달라지지 않습니다.
:::
