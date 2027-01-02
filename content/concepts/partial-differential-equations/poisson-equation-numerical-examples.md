---
title: 푸아송 방정식의 수치 계산 예
title_en: Numerical Examples for the Poisson Equation
aliases: [정사각형과 L자 영역의 푸아송 방정식, L자 영역, 들어간 꼭짓점과 수치 오차, Poisson equation on the square, L-shaped domain, convergence tables]
kind: proposition
field: partial-differential-equations
msc: ["65N30", "65N06", "35J05"]
level: grad
summary: "정사각형과 L자 영역에서 오른쪽이 1 인 푸아송 방정식을 5점 차분법과 일차 유한요소로 풀어 오차를 표로 본다. 오차의 에너지를 답의 합 하나로 셈하는 식을 증명하고, 들어간 꼭짓점이 있으면 표의 오차가 더 천천히 줄어드는 것을 확인한다."
requires: [five-point-scheme, error-of-the-five-point-scheme, linear-finite-elements-on-triangles, finite-element-error-for-the-poisson-equation, reentrant-corner-example, weak-solution-of-the-dirichlet-problem, galerkin-method-and-cea-lemma, dirichlet-eigenvalues-of-a-bounded-open-set, orthonormal-basis-of-a-hilbert-space, l2-space-of-an-open-set, finite-sum-of-reals, interior-and-closure, boundary, vector-fields-and-forms]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "6 Error estimates for the finite element approximation, Theorem 6.1 (p.46), Theorem 6.2 (p.47); 2 Variational theory of elliptic PDEs, Theorem 2.10 과 그 뒤의 설명 (p.23)"
    checked: original
    note: "출처의 두 정리는 해가 H² 이상에 들 때의 오차의 차수를 준다. 이 항목의 정사각형의 표는 그 차수와 맞고, L자 영역은 그 가정을 쓸 수 없는 경우이다. 출처는 Theorem 2.10 의 뒤에서 볼록하지 않은 다각형의 들어간 꼭짓점이 유한요소의 정확도를 떨어뜨린다고 말로 설명한다. 표의 수는 출처에서 옮긴 것이 아니라 이 사이트가 프로그램으로 셈한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
격자 영역, $\mathsf{L}_h$와 5점 차분법의 답은 [[five-point-scheme|5점 차분법]], 격자 삼각형 분할과 유한요소의 답은 [[linear-finite-elements-on-triangles|삼각형의 일차 유한요소]], 약한 해는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이다.

$Q = (0, 1)^2$이고, **L자 영역**은
$$
\begin{aligned}
\Omega_{\mathrm{L}} = \{(x, y) :{} &{-1} < x, y < 1, \\
&x < 0 \text{이거나 } y > 0\}
\end{aligned}
$$
이다. 원점은 $\Omega_{\mathrm{L}}$의 경계에 있고 거기서 영역이 벌어진 각은 $\frac{3\pi}{2}$이다. $\Omega$는 $Q$나 $\Omega_{\mathrm{L}}$이고 $f = J_\Omega1$이며, $u$는 $-\operatorname{lap} u = f$의 디리클레 문제의 약한 해이다. $\nu \ge 2$는 자연수이고 $h = 1/\nu$이다. $u_h$는 간격 $h$의 격자 삼각형 분할에서 얻은 유한요소의 답, $U$는 $\Omega$에 드는 격자점의 집합 $G$에서 $\mathsf{L}_hU = 1$이고 가장자리에서 $U = 0$인 5점 차분법의 답이다.

다음이 성립한다.

1. (오차를 셈하는 식) 격자점에서 $u_h$의 값은 $U$이고
   $$
   \begin{gathered}
   \lVert \mathsf{D}u_h \rVert^2 = h^2\sum_{(i,j) \in G}U_{i,j}, \\
   \lVert \mathsf{D}(u - u_h) \rVert^2 \\
   = \lVert \mathsf{D}u \rVert^2 - h^2\sum_{(i,j) \in G}U_{i,j}
   \end{gathered}
   $$
   이다.
2. (정사각형의 참값) $\Omega = Q$이면
   $$
   \lVert \mathsf{D}u \rVert^2 = \sum_{m, k}\frac{64}{\pi^6m^2k^2(m^2 + k^2)}
   $$
   이고, $u$를 주는 연속함수의 $(\frac{1}{2}, \frac{1}{2})$에서의 값은
   $$
   \sum_{m, k}\frac{16\sin\frac{\pi m}{2}\sin\frac{\pi k}{2}}{\pi^4mk(m^2 + k^2)}
   $$
   이다. 두 합은 홀수인 자연수 $m$, $k$ 전체에 걸치고 절대수렴한다. 이때 $\lVert \mathsf{D}(u - u_h) \rVert \le Ch$이고 $C \approx 0.5177$은 [[finite-element-error-for-the-poisson-equation|푸아송 방정식의 유한요소 오차]]의 것이다.
3. (L자 영역의 수렴) $\Omega = \Omega_{\mathrm{L}}$이면, 간격을 $h$에서 $h/2$로 줄일 때 $h^2\sum_GU$는 줄지 않고, $h = 2^{-1}, 2^{-2}, 2^{-3}, \dots$을 따라 $\lVert \mathsf{D}u \rVert^2$으로 수렴한다. 모든 $h$에서 $h^2\sum_GU \le \lVert \mathsf{D}u \rVert^2$이다.
4. (들어간 꼭짓점의 조화함수) $0 < \rho$이고 $0 \le \theta \le \frac{3\pi}{2}$일 때
   $$
   w(\rho\cos\theta, \rho\sin\theta) = \rho^{2/3}\sin\frac{2\theta}{3}
   $$
   이고 $w(0, 0) = 0$인 함수 $w$는 $\overline{\Omega_{\mathrm{L}}}$에서 연속이고 $\Omega_{\mathrm{L}}$에서 조화이며, 원점에서 만나는 두 변에서 $0$이다. $\Omega_{\mathrm{L}}$의 점에서 $\lVert \operatorname{grad} w \rVert = \frac{2}{3}\rho^{-1/3}$이므로 기울기는 원점의 둘레에서 유계가 아니다.
:::

:::english
Grid domains, $\mathsf{L}_h$ and the answer of the five-point scheme are those of the entry on the five-point scheme; uniform triangulations and finite element answers are those of the entry on linear finite elements on triangles; weak solutions and $J_\Omega$ are as in their entries.

Let $Q = (0, 1)^2$, and let the **L-shaped domain** be
$$
\begin{aligned}
\Omega_{\mathrm{L}} = \{(x, y) :{} &{-1} < x, y < 1, \\
&x < 0 \text{ or } y > 0\} .
\end{aligned}
$$
The origin lies on the boundary of $\Omega_{\mathrm{L}}$, where the domain opens with angle $\frac{3\pi}{2}$. Let $\Omega$ be $Q$ or $\Omega_{\mathrm{L}}$, let $f = J_\Omega1$, and let $u$ be the weak solution of the Dirichlet problem for $-\operatorname{lap} u = f$. Let $\nu \ge 2$ be a natural number and $h = 1/\nu$. Let $u_h$ be the finite element answer on the uniform triangulation of spacing $h$, and let $U$ be the answer of the five-point scheme with $\mathsf{L}_hU = 1$ on the set $G$ of grid points in $\Omega$ and $U = 0$ on the edge.

The following hold.

1. (Formula for the error) The values of $u_h$ at grid points are $U$, and
   $$
   \begin{gathered}
   \lVert \mathsf{D}u_h \rVert^2 = h^2\sum_{(i,j) \in G}U_{i,j}, \\
   \lVert \mathsf{D}(u - u_h) \rVert^2 \\
   = \lVert \mathsf{D}u \rVert^2 - h^2\sum_{(i,j) \in G}U_{i,j} .
   \end{gathered}
   $$
2. (True values on the square) If $\Omega = Q$, then
   $$
   \lVert \mathsf{D}u \rVert^2 = \sum_{m, k}\frac{64}{\pi^6m^2k^2(m^2 + k^2)} ,
   $$
   and the value at $(\frac{1}{2}, \frac{1}{2})$ of the continuous function giving $u$ is
   $$
   \sum_{m, k}\frac{16\sin\frac{\pi m}{2}\sin\frac{\pi k}{2}}{\pi^4mk(m^2 + k^2)} .
   $$
   Both sums run over all odd natural numbers $m$, $k$ and converge absolutely. Here $\lVert \mathsf{D}(u - u_h) \rVert \le Ch$, where $C \approx 0.5177$ is the constant of the entry on the finite element error.
3. (Convergence on the L-shaped domain) If $\Omega = \Omega_{\mathrm{L}}$, then $h^2\sum_GU$ does not decrease when the spacing goes from $h$ to $h/2$, and along $h = 2^{-1}, 2^{-2}, 2^{-3}, \dots$ it converges to $\lVert \mathsf{D}u \rVert^2$. For every $h$ we have $h^2\sum_GU \le \lVert \mathsf{D}u \rVert^2$.
4. (A harmonic function at the re-entrant corner) The function $w$ with $w(0, 0) = 0$ and
   $$
   w(\rho\cos\theta, \rho\sin\theta) = \rho^{2/3}\sin\frac{2\theta}{3}
   $$
   for $0 < \rho$ and $0 \le \theta \le \frac{3\pi}{2}$ is continuous on $\overline{\Omega_{\mathrm{L}}}$, harmonic in $\Omega_{\mathrm{L}}$, and $0$ on the two sides that meet at the origin. At points of $\Omega_{\mathrm{L}}$ we have $\lVert \operatorname{grad} w \rVert = \frac{2}{3}\rho^{-1/3}$, so the gradient is unbounded near the origin.
:::

## 직관

오차를 표로 만들려면 참값이 있어야 합니다. 정사각형에서는 급수가 참값을 줍니다. 그런데 기울기의 오차를 정의대로 셈하려면 삼각형마다 급수의 도함수를 적분해야 해서 번거롭습니다. (1)은 그 일을 덜어 줍니다. 유한요소의 답은 참된 해의 직교사영이므로 피타고라스의 정리처럼 오차의 제곱이 두 에너지의 차가 되고, 답의 에너지는 격자점의 값의 합에 $h^2$을 곱한 것입니다.

L자 영역에서는 참값을 적는 식을 쓰지 않습니다. 대신 (3)에 의해 계산한 에너지가 아래에서 참값으로 올라간다는 것을 압니다. 이런 영역의 해는 들어간 꼭짓점 둘레에서 (4)의 $w$와 비슷한 모양의 항을 가질 수 있고, 그 기울기가 유계가 아니라서 둘째 도함수나 넷째 도함수를 쓰는 오차의 어림이 적용되지 않습니다.

## 증명

:::idea
(1)은 두 방법의 행렬이 같다는 것과 갤러킨 직교성이다. (2)는 사인 급수의 계수를 셈한 것이고, (3)은 잘게 나눈 분할의 공간이 앞의 공간을 포함한다는 것이다.
:::

:::hint
$\lVert \mathsf{D}u_h \rVert^2 = \langle u_h, f \rangle$이고 모자 함수의 적분은 $h^2$이다.
:::

:::proof
**(1).** 두 영역은 간격 $h$의 정사각형 칸의 합집합의 꼴이고 경계는 칸의 변의 합집합이다. $\nu \ge 2$이므로 $\Omega$에 드는 격자점이 있다. 삼각형의 일차 유한요소의 (4)에 의해 안쪽 꼭짓점에서 $u_h$의 값은 $U$이고 하중벡터의 성분은 $h^2$이다. 그 항목의 (2)의 등식에 $v = u_h$를 넣으면 $\lVert \mathsf{D}u_h \rVert^2 = \langle u_h, f \rangle = h^2\sum_GU$이다. 둘째 식은 [[galerkin-method-and-cea-lemma|갤러킨 방법과 세아의 보조정리]]의 (3)의 (ii)이다.

**(2).** $S_{m,k} = 2\sin(\pi mx)\sin(\pi ky)$는 $\mathbf{L}^2(Q)$의 정규직교 기저를 준다([[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (i)). $\int_0^1\sin(\pi mt)\,dt$는 $m$이 홀수이면 $\frac{2}{\pi m}$, 짝수이면 $0$이므로 $c_{m,k} = \langle f, J_QS_{m,k} \rangle$는 $m$, $k$가 모두 홀수이면 $\frac{8}{\pi^2mk}$, 아니면 $0$이다. $J_QS_{m,k} \in \mathbf{H}^1_0(Q)$는 고윳값 $\pi^2(m^2 + k^2)$의 고유벡터이므로
$$
\begin{aligned}
c_{m,k} &= \langle \mathsf{D}J_QS_{m,k}, \mathsf{D}u \rangle \\
&= \pi^2(m^2 + k^2)\langle J_QS_{m,k}, u \rangle
\end{aligned}
$$
이다. 따라서 $u$의 계수는 $b_{m,k} = \frac{c_{m,k}}{\pi^2(m^2 + k^2)}$이고, [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (2)에 의해 $\lVert \mathsf{D}u \rVert^2 = \langle u, f \rangle = \sum b_{m,k}c_{m,k}$이다. 이것이 첫째 식이다.

$m^2 + k^2 \ge 2mk$이므로 $|b_{m,k}S_{m,k}| \le \frac{8}{\pi^4m^2k^2}$이고, 오른쪽의 합은 유한하다. 따라서 $\sum b_{m,k}S_{m,k}$는 $\overline{Q}$에서 절대수렴하고, $m, k \le r$인 항의 합은 $r \to \infty$일 때 고르게 수렴하여 극한은 연속이다. 그 극한이 주는 원소는 $u$이므로 이것이 $u$를 주는 연속함수이다. $(\frac{1}{2}, \frac{1}{2})$을 넣으면 둘째 식이다. 마지막 부등식은 푸아송 방정식의 유한요소 오차의 (2)이고 $\lVert f \rVert = 1$이다.

**(3).** 간격 $h$의 격자 삼각형 분할의 삼각형은 간격 $h/2$의 격자 삼각형 분할의 삼각형 넷으로 나뉜다. 대각선의 방향이 같기 때문이다. 따라서 간격 $h$의 공간은 간격 $h/2$의 공간에 포함된다. 앞의 공간의 답을 $u_h$, 뒤의 공간의 답을 $u_{h/2}$라 하자. 갤러킨 방법과 세아의 보조정리의 (3)의 (i)에 의해 $\lVert \mathsf{D}(u - u_{h/2}) \rVert \le \lVert \mathsf{D}(u - u_h) \rVert$이고, (1)에 의해 이것은 $h^2\sum_GU$가 줄지 않는다는 말이다. 모든 삼각형에 직각이 있으므로 푸아송 방정식의 유한요소 오차의 (5)를 사인의 한계 $1$로 쓸 수 있고, $\lVert \mathsf{D}(u - u_h) \rVert$은 $0$으로 수렴한다. (1)의 둘째 식의 왼쪽은 $0$ 이상이므로 마지막 문장이 성립한다.

**(4).** [[reentrant-corner-example|안으로 꺾인 모서리]]에서 $\omega = \frac{3\pi}{2}$로 두면 $\alpha = \frac{2}{3}$이다. 그 항목의 함수 $r^\alpha\cos(\alpha\vartheta)$는 $|\vartheta| < \pi$인 곳에서 조화이다. $\vartheta = \theta - \frac{3\pi}{4}$로 두면
$$
\begin{aligned}
\cos\Bigl(\frac{2\theta}{3} - \frac{\pi}{2}\Bigr) = \sin\frac{2\theta}{3}
\end{aligned}
$$
이므로 $w$는 그 함수를 $\frac{3\pi}{4}$만큼 돌린 것이다. 회전은 조화함수를 조화함수로 옮기고 기울기의 길이를 바꾸지 않는다. 그 함수의 기울기의 길이는 극좌표에서
$$
\begin{aligned}
&\bigl((\alpha r^{\alpha-1}\cos\alpha\vartheta)^2 \\
&\quad + (\alpha r^{\alpha-1}\sin\alpha\vartheta)^2\bigr)^{1/2} = \alpha r^{\alpha-1}
\end{aligned}
$$
이다. $|w| \le \rho^{2/3}$이므로 원점에서 연속이고, 다른 점에서는 극좌표의 식에서 연속이다. $\theta = 0$과 $\theta = \frac{3\pi}{2}$에서 사인의 값은 $0$이다. 이 두 반직선이 원점에서 만나는 두 변을 품는다.
:::

## 예시와 반례

:::example[정사각형에서 오른쪽이 $1$일 때의 표]
참값은 $\lVert \mathsf{D}u \rVert^2 \approx 0.0351442537$이고 가운데 값은 $0.0736713533$입니다. $h = \frac{1}{\nu}$입니다.

| $\nu$ | 가운데 값 | 가운데의 오차 | $\lVert \mathsf{D}(u - u_h) \rVert$ | $Ch$ |
|---|---|---|---|---|
| $8$ | $0.07278263$ | $8.89 \cdot 10^{-4}$ | $0.04149$ | $0.06471$ |
| $16$ | $0.07344577$ | $2.26 \cdot 10^{-4}$ | $0.02101$ | $0.03235$ |
| $32$ | $0.07361474$ | $5.66 \cdot 10^{-5}$ | $0.01055$ | $0.01618$ |
| $64$ | $0.07365719$ | $1.42 \cdot 10^{-5}$ | $0.00528$ | $0.00809$ |
| $128$ | $0.07366781$ | $3.54 \cdot 10^{-6}$ | $0.00264$ | $0.00404$ |

기울기의 오차는 간격을 반으로 줄일 때 약 반이 됩니다. 이것은 (2)의 어림과 맞습니다. 가운데의 오차는 약 $4$분의 $1$이 되는데, [[error-of-the-five-point-scheme|5점 차분법의 오차]]의 (2)에서 나오는 결론은 아닙니다. 이 문제의 해는 둘째 도함수조차 $\overline{Q}$까지 연속으로 늘일 수 없습니다. 늘일 수 있다면 원점에서 만나는 두 변을 따라 $u = 0$이므로 원점에서 $\partial_1\partial_1u = \partial_2\partial_2u = 0$이 되어 $-\operatorname{lap} u = 1$과 어긋납니다.
:::

:::example[L자 영역에서 오른쪽이 $1$일 때의 표]
참값을 모르므로 $\lVert \mathsf{D}u \rVert^2$ 자리에 $h = \frac{1}{256}$까지의 값을 외삽해 얻은 참고값 $0.2140758$을 썼습니다. 이 수는 증명된 값이 아닙니다. 줄어든 지수는 앞줄과 이번 줄의 오차의 비의 밑이 $2$인 로그입니다.

| $\nu$ | $h^2\sum_GU$ | $\lVert \mathsf{D}(u - u_h) \rVert$ | 줄어든 지수 |
|---|---|---|---|
| $4$ | $0.189101$ | $0.1580$ | |
| $8$ | $0.206638$ | $0.0862$ | $0.87$ |
| $16$ | $0.211807$ | $0.0476$ | $0.86$ |
| $32$ | $0.213352$ | $0.0269$ | $0.82$ |
| $64$ | $0.213833$ | $0.0156$ | $0.79$ |
| $128$ | $0.213991$ | $0.0092$ | $0.75$ |

정사각형에서는 지수가 $1$이었는데 여기서는 간격을 줄일수록 지수가 내려갑니다. (4)의 $\rho^{2/3}$에서 짐작할 수 있는 수 $\frac{2}{3}$으로 가는 것처럼 보이지만, 표는 그것을 증명하지 않습니다.
:::

:::example[들어간 꼭짓점의 조화함수를 5점 차분법으로 풀기]
$\Omega_{\mathrm{L}}$에서 $f = 0$이고 경계값이 (4)의 $w$인 문제를 풀고 격자점에서의 가장 큰 오차를 적었습니다. 이번에는 참된 해를 압니다.

| $\nu$ | 가장 큰 오차 | 줄어든 지수 |
|---|---|---|
| $4$ | $2.956 \cdot 10^{-2}$ | |
| $8$ | $2.011 \cdot 10^{-2}$ | $0.56$ |
| $16$ | $1.303 \cdot 10^{-2}$ | $0.63$ |
| $32$ | $8.298 \cdot 10^{-3}$ | $0.65$ |
| $64$ | $5.250 \cdot 10^{-3}$ | $0.66$ |

매끄러운 해에서의 지수 $2$와 크게 다릅니다. 가장 큰 오차는 다섯 경우 모두 원점에서 한 칸 떨어진 격자점에서 나왔습니다. 방정식의 오른쪽도 경계값도 간단한데 영역의 모양 때문에 느려졌습니다.
:::

:::counterexample[지수를 $2$로 믿고 남은 오차를 어림하는 실수]
오차가 $h^2$의 상수배이면, 간격을 반으로 줄일 때 값이 변한 양의 $3$분의 $1$이 남은 오차입니다. L자 영역의 에너지에 이 규칙을 써 봅시다. $\nu = 64$에서 $128$로 갈 때 값은 $1.58 \cdot 10^{-4}$만큼 늘어났으므로 남은 오차는 $5.3 \cdot 10^{-5}$라고 어림하게 됩니다. 참고값으로 본 남은 오차는 약 $8.5 \cdot 10^{-5}$로 그보다 큽니다. 남은 오차를 어림하려면 표에서 지수를 먼저 확인해야 합니다.
:::

## 확인 질문

:::check[(3)에서 $h^2\sum_GU$가 참값보다 작다는 것을 어디에 쓸 수 있는가?]
계산한 값이 모두 참값의 아래쪽 어림입니다. 반올림 오차를 빼면 $\nu = 128$의 계산만으로 $\lVert \mathsf{D}u \rVert^2 \ge 0.21399$라고 말할 수 있습니다. 위쪽 어림은 이 방법에서 나오지 않습니다.
:::

:::check[L자 영역에서 간격을 고르게 줄이는 것 말고 할 수 있는 일은 무엇인가?]
기울기가 커지는 원점 가까이에서만 삼각형을 더 잘게 나눌 수 있습니다. 푸아송 방정식의 유한요소 오차의 (5)는 분할이 고르지 않아도 되고, 가장 긴 변이 $0$으로 가며 각의 조건만 지키면 수렴을 보장합니다. 5점 차분법의 격자는 이렇게 바꾸기 어렵습니다.
:::
