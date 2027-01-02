---
title: 헬름홀츠 방정식의 반복법
title_en: Iterative Methods for the Helmholtz Equation
aliases: [부정부호 연립방정식의 반복법, 흡수를 넣은 전처리, 밀린 라플라시안, shifted Laplacian preconditioner, preconditioning with absorption, indefinite linear systems]
kind: method
field: numerical-analysis
msc: ["65F10", "65F08", "65N22"]
level: grad
summary: "차분법이 만드는 헬름홀츠 연립방정식은 파수가 크면 부정부호이다. 이때 켤레기울기 방법은 멈출 수 있고 야코비 방법과 리처드슨 방법은 수렴하지 않는다. 정규방정식으로 바꾸는 방법과 흡수를 넣은 행렬로 나누는 방법이 무엇을 얻고 무엇을 잃는지 고윳값으로 계산한다."
requires: [finite-differences-for-the-helmholtz-equation, pollution-effect, solving-the-five-point-equations, five-point-scheme, positive-definite-matrix, spectral-theorem, condition-number, splitting-iteration, jacobi-and-gauss-seidel-methods, spectral-radius, conjugate-gradient-method, conjugate-gradient-error-bound, standard-complex-inner-product, modulus-of-complex-number, lax-milgram-theorem, hilbert-space, complex-l2-and-sobolev-spaces, distance-to-a-set, trigonometric-addition-formulas, finite-sums-in-a-ring]
sources:
  - ref: graham-spence-vainikko-absorption
    loc: "1절 식 (1.3), (1.4)와 그 아래의 조건 (i), (ii), p.2; 1.1절, p.2–3; 보조정리 2.4와 그 증명, p.6"
    checked: original
    note: "출처는 흡수를 넣은 문제의 행렬의 어림 역행렬로 본래의 연립방정식을 전처리하는 것을 다룬다. 흡수가 작아야 좋은 전처리가 되고 흡수가 커야 그 문제를 풀기 쉽다는 두 요구가 서로 어긋난다고 적는다. (4)와 (5)는 그 어긋남을 정사각형의 5점 행렬의 고윳값으로 계산한 것이다. 보조정리 2.4는 경계에서 임피던스 조건을 준 형식이 |ε|/k² 의 상수배로 강압적이라는 것이고, 이 항목의 (6)은 경계에서 0 인 경우를 다른 증명으로 적었다. 나머지 진술과 증명은 이 사이트에서 썼다."
  - ref: diwan-moiola-spence-coercive-formulations
    loc: "1절, p.1; 2.1.2절, p.4"
    checked: original
    note: "출처는 k 가 충분히 크면 보통의 형식이 강압적이 아니고 이 성질이 갤러킨 연립방정식에 이어진다는 것, 그래서 GMRES 같은 일반적인 반복법을 쓰게 되는데 전처리 없이는 k 가 클 때 잘 되지 않는다는 것을 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N \ge 2$는 자연수, $h = \frac{1}{N}$, $n = (N - 1)^2$이고 $k > 0$, $t = kh$이다. $A$는 단위 정사각형의 [[five-point-scheme|5점 차분법]]의 행렬이고 $\lambda_{m,l}$($1 \le m, l \le N - 1$)은 [[solving-the-five-point-equations|5점 차분법의 연립방정식 풀기]]의 (1)에 있는 그 고윳값이다. $\lambda_{\min} = \lambda_{1,1}$이 가장 작은 고윳값, $\lambda_{\max} = \lambda_{N-1,N-1}$이 가장 큰 고윳값이다. $B = A - k^2I_n$으로 두고 $b \in \mathbb{R}^n$에 대하여
$$
Bx = b
$$
를 푼다. [[finite-differences-for-the-helmholtz-equation|헬름홀츠 방정식의 차분법]]의 (6)의 연립방정식이다. 모든 $\lambda_{m,l}$이 $k^2$과 다르다고 하자. 그러면 $B$는 가역이다. $\lVert \cdot \rVert$는 유클리드 노름, $\operatorname{cond}$는 [[condition-number|조건수]], $\operatorname{spr}$는 [[spectral-radius|스펙트럼 반지름]]이다.

**쓸 수 있는 때.** 미지수가 많아 소거법으로 풀기 어려운 때에 반복법을 쓴다. 어느 반복법을 쓸 수 있는지는 $B$의 고윳값의 부호가 정한다.

**절차.**

- 첫째, $k^2$과 $\lambda_{\min}$을 견준다. $k^2 < \lambda_{\min}$이면 $B$는 양의 정부호이므로 [[conjugate-gradient-method|켤레기울기 방법]]을 쓰고 끝낸다.
- 둘째, $k^2 > \lambda_{\min}$이면 켤레기울기 방법, 야코비 방법, 리처드슨 방법을 $B$에 그대로 쓰지 않는다. 정사각형처럼 고유벡터를 아는 영역이면 사인 변환으로 바로 푼다.
- 셋째, 그럴 수 없으면 $B^2x = Bb$에 켤레기울기 방법을 쓰거나((3)),
- 넷째, $\beta > 0$을 골라 $P = A - (1 + i\beta)k^2I_n$을 만들고, $P$의 연립방정식을 거듭 풀어 $x$를 고친다((4)). $i$는 허수단위이다.
- 다섯째, 어느 방법이든 잔차 $b - Bx$의 크기를 보고 멈춘다.

**안 되는 때.** $k^2$이 어떤 $\lambda_{m,l}$에 아주 가까우면 $\operatorname{cond}(B)$가 크고, $\beta$를 그만큼 줄이지 않는 한 (4)의 $q$는 $1$에 가깝다. 넷째는 $P$의 연립방정식을 싸게 풀 수 있을 때만 뜻이 있다. 정사각형이 아닌 영역에서 그것이 싸다는 것을 여기서 증명하지는 않는다.

다음이 성립한다.

1. (부정부호와 켤레기울기 방법) $\lambda_{\min} < k^2 < \lambda_{\max}$이면 $B$는 [[positive-definite-matrix|부정부호]]이다. 이때 $\langle Bb, b \rangle = 0$인 $b \ne 0$이 있고, 그런 $b$로 $0$에서 출발하여 켤레기울기 방법의 식을 그대로 쓰면 첫 걸음에서 $0$으로 나누게 된다. 또 $\operatorname{cond}(B)$는 $|\lambda_{m,l} - k^2|$의 최댓값을 최솟값으로 나눈 수이다.
2. (단순한 반복법) $t \ne 2$이면 $B$에 대한 [[jacobi-and-gauss-seidel-methods|야코비 방법]]의 반복 행렬의 스펙트럼 반지름은
   $$
   \frac{4\cos(\pi h)}{|4 - t^2|}
   $$
   이다. 야코비 방법이 모든 출발점에서 수렴하는 것은 정확히 $B$나 $-B$가 양의 정부호일 때이다. $\lambda_{\min} < k^2 < \lambda_{\max}$이면, 실수 $\omega \ne 0$을 어떻게 골라도 $x_{m+1} = x_m + \omega(b - Bx_m)$으로 정한 열이 수렴하지 않는 출발점이 있다.
3. (정규방정식) $B^2$은 대칭이고 양의 정부호이며, $B^2x = Bb$의 해는 $Bx = b$의 해와 같다. $\operatorname{cond}(B^2) = \operatorname{cond}(B)^2$이다.
4. (**흡수를 넣은 행렬로 나누기**) $\beta > 0$이라 하고 $P = A - (1 + i\beta)k^2I_n$을 $\mathbb{C}^n$의 행렬로 본다. $P$는 가역이고, $P^{-1}B$의 고윳값은 모두 $\bigl| z - \frac{1}{2} \bigr| = \frac{1}{2}$인 복소수 $z$이다. $x_* = B^{-1}b$이고
   $$
   \begin{aligned}
   &x_{m+1} = x_m + P^{-1}(b - Bx_m), \\
   &q = \max_{m',l'}\frac{\beta k^2}{\sqrt{(\lambda_{m',l'} - k^2)^2 + \beta^2k^4}}
   \end{aligned}
   $$
   라 하면 $q < 1$이고, 모든 $x_0 \in \mathbb{C}^n$과 $m \ge 0$에서
   $$
   \lVert x_m - x_* \rVert \le q^m\lVert x_0 - x_* \rVert
   $$
   이다. 등호가 모든 $m$에서 성립하는 $x_0 \ne x_*$가 있다.
5. (서로 어긋나는 두 요구) (4)의 $q$는 $\beta$에 대하여 순증가하고 $\beta \to \infty$일 때 $1$로 수렴한다. $P$의 고윳값의 절댓값 가운데 가장 큰 것을 가장 작은 것으로 나눈 수는 $\beta$에 대하여 단조감소하고 $\beta \to \infty$일 때 $1$로 수렴한다.
6. (흡수가 있으면 강압적이다) $d$는 자연수, $\Omega \subseteq \mathbb{R}^d$는 공집합이 아닌 유계 열린집합이고 $0 < \varepsilon \le k^2$이라 하자. $V = \mathbf{H}^1_0(\Omega; \mathbb{C})$는 [[complex-l2-and-sobolev-spaces|복소수값 소볼레프 공간]]의 것이다. $u, v \in V$에 대하여
   $$
   \begin{aligned}
   &a_\varepsilon(u, v) = \sum_{j=1}^{d}\langle \mathsf{D}_ju, \mathsf{D}_jv \rangle \\
   &\quad - (k^2 + i\varepsilon)\langle u, v \rangle, \\
   &\lVert v \rVert_k^2 = \sum_{j=1}^{d}\lVert \mathsf{D}_jv \rVert^2 + k^2\lVert v \rVert^2
   \end{aligned}
   $$
   로 두면
   $$
   |a_\varepsilon(v, v)| \ge \frac{\varepsilon}{3k^2}\lVert v \rVert_k^2
   $$
   이다. 따라서 $V$의 모든 닫힌 부분공간 $W$와 유계인 켤레선형 함수 $\ell : V \to \mathbb{C}$에 대하여, 모든 $w \in W$에서 $a_\varepsilon(u_W, w) = \ell(w)$인 $u_W \in W$가 정확히 하나 있다. $W = V$일 때의 것을 $u$라 하면
   $$
   \begin{aligned}
   &\lVert u - u_W \rVert_k \\
   &\quad \le 3\sqrt{2}\,\frac{k^2}{\varepsilon}\inf_{w \in W}\lVert u - w \rVert_k
   \end{aligned}
   $$
   이다.
:::

:::english
Let $N \ge 2$ be a natural number, $h = \frac{1}{N}$, $n = (N - 1)^2$, $k > 0$ and $t = kh$. Let $A$ be the matrix of the five-point scheme on the unit square and let $\lambda_{m,l}$, $1 \le m, l \le N - 1$, be its eigenvalues as in part (1) of the entry on solving the five-point equations. The smallest is $\lambda_{\min} = \lambda_{1,1}$ and the largest is $\lambda_{\max} = \lambda_{N-1,N-1}$. Put $B = A - k^2I_n$; for $b \in \mathbb{R}^n$ we solve
$$
Bx = b .
$$
This is the linear system in part (6) of the entry on finite differences for the Helmholtz equation. Assume that all $\lambda_{m,l}$ differ from $k^2$. Then $B$ is invertible. Here $\lVert \cdot \rVert$ is the Euclidean norm, $\operatorname{cond}$ the condition number and $\operatorname{spr}$ the spectral radius.

**When it applies.** Iterative methods are used when there are too many unknowns for elimination. Which iterative method can be used is decided by the signs of the eigenvalues of $B$.

**Procedure.**

- First, compare $k^2$ with $\lambda_{\min}$. If $k^2 < \lambda_{\min}$, then $B$ is positive definite; use the conjugate gradient method and stop here.
- Second, if $k^2 > \lambda_{\min}$, do not apply the conjugate gradient, Jacobi or Richardson method to $B$ as it stands. On a domain with known eigenvectors, such as the square, solve directly with the sine transform.
- Third, if that is impossible, apply the conjugate gradient method to $B^2x = Bb$ (see (3)), or
- fourth, choose $\beta > 0$, form $P = A - (1 + i\beta)k^2I_n$, and correct $x$ by solving linear systems with $P$ repeatedly (see (4)). Here $i$ is the imaginary unit.
- Fifth, with either method, stop according to the size of the residual $b - Bx$.

**When it fails.** If $k^2$ is very close to some $\lambda_{m,l}$, then $\operatorname{cond}(B)$ is large, and the $q$ of (4) is close to $1$ unless $\beta$ is reduced accordingly. The fourth step makes sense only if linear systems with $P$ can be solved cheaply. We do not prove here that they can on domains other than the square.

The following hold.

1. (Indefiniteness and the conjugate gradient method) If $\lambda_{\min} < k^2 < \lambda_{\max}$, then $B$ is indefinite. In this case there is $b \ne 0$ with $\langle Bb, b \rangle = 0$, and for such $b$ the formulas of the conjugate gradient method, used as they stand and started at $0$, divide by $0$ in the first step. Moreover $\operatorname{cond}(B)$ is the maximum of $|\lambda_{m,l} - k^2|$ divided by its minimum.
2. (Simple iterations) If $t \ne 2$, the spectral radius of the iteration matrix of the Jacobi method for $B$ is
   $$
   \frac{4\cos(\pi h)}{|4 - t^2|} .
   $$
   The Jacobi method converges from every starting point exactly when $B$ or $-B$ is positive definite. If $\lambda_{\min} < k^2 < \lambda_{\max}$, then for every choice of a real number $\omega \ne 0$ there is a starting point for which the sequence $x_{m+1} = x_m + \omega(b - Bx_m)$ does not converge.
3. (Normal equations) $B^2$ is symmetric and positive definite, and the solution of $B^2x = Bb$ is that of $Bx = b$. We have $\operatorname{cond}(B^2) = \operatorname{cond}(B)^2$.
4. (**Dividing by a matrix with absorption**) Let $\beta > 0$ and regard $P = A - (1 + i\beta)k^2I_n$ as a matrix on $\mathbb{C}^n$. Then $P$ is invertible, and all eigenvalues of $P^{-1}B$ are complex numbers $z$ with $\bigl| z - \frac{1}{2} \bigr| = \frac{1}{2}$. Let $x_* = B^{-1}b$ and
   $$
   \begin{aligned}
   &x_{m+1} = x_m + P^{-1}(b - Bx_m), \\
   &q = \max_{m',l'}\frac{\beta k^2}{\sqrt{(\lambda_{m',l'} - k^2)^2 + \beta^2k^4}} .
   \end{aligned}
   $$
   Then $q < 1$, and for all $x_0 \in \mathbb{C}^n$ and $m \ge 0$
   $$
   \lVert x_m - x_* \rVert \le q^m\lVert x_0 - x_* \rVert .
   $$
   There is $x_0 \ne x_*$ for which equality holds for all $m$.
5. (Two conflicting demands) The $q$ of (4) is strictly increasing in $\beta$ and tends to $1$ as $\beta \to \infty$. The largest absolute value of an eigenvalue of $P$ divided by the smallest is decreasing in $\beta$ and tends to $1$ as $\beta \to \infty$.
6. (With absorption the form is coercive) Let $d$ be a natural number, $\Omega \subseteq \mathbb{R}^d$ a nonempty bounded open set and $0 < \varepsilon \le k^2$. Let $V = \mathbf{H}^1_0(\Omega; \mathbb{C})$ be the complex Sobolev space. For $u, v \in V$ put
   $$
   \begin{aligned}
   &a_\varepsilon(u, v) = \sum_{j=1}^{d}\langle \mathsf{D}_ju, \mathsf{D}_jv \rangle \\
   &\quad - (k^2 + i\varepsilon)\langle u, v \rangle, \\
   &\lVert v \rVert_k^2 = \sum_{j=1}^{d}\lVert \mathsf{D}_jv \rVert^2 + k^2\lVert v \rVert^2 .
   \end{aligned}
   $$
   Then
   $$
   |a_\varepsilon(v, v)| \ge \frac{\varepsilon}{3k^2}\lVert v \rVert_k^2 .
   $$
   Hence for every closed subspace $W$ of $V$ and every bounded conjugate-linear $\ell : V \to \mathbb{C}$ there is exactly one $u_W \in W$ with $a_\varepsilon(u_W, w) = \ell(w)$ for all $w \in W$. If $u$ denotes the one for $W = V$, then
   $$
   \begin{aligned}
   &\lVert u - u_W \rVert_k \\
   &\quad \le 3\sqrt{2}\,\frac{k^2}{\varepsilon}\inf_{w \in W}\lVert u - w \rVert_k .
   \end{aligned}
   $$
:::

## 직관

양의 정부호인 연립방정식을 푸는 것은 그릇의 바닥을 찾는 일과 같습니다. 어느 쪽에서 출발해도 내려가면 바닥에 이릅니다. 켤레기울기 방법, 야코비 방법, 리처드슨 방법은 모두 내려가는 방법입니다. $k^2$을 빼면 고윳값 가운데 몇이 음수가 되고 그릇은 말안장이 됩니다. 답은 안장의 한가운데인데, 거기서는 한쪽으로는 내려가고 다른 쪽으로는 올라가야 합니다. 내려가기만 하는 방법은 미끄러져 떨어집니다.

한 파장에 칸이 넉넉하면 음수인 고윳값은 미지수의 수에 견주어 적습니다. 아래의 예에서는 $3969$개 가운데 $26$개입니다. 그래도 반복법에는 하나만 있어도 문제가 됩니다. 걸음의 부호를 바꾸어도 소용없습니다. 음수인 쪽이 줄어들게 하면 양수인 쪽이 커집니다.

(3)은 두 번 곱하여 음수를 없앱니다. 확실하지만 조건수가 제곱이 됩니다. [[conjugate-gradient-error-bound|켤레기울기 방법의 오차]]의 (4)에서 필요한 걸음의 수는 조건수의 제곱근에 비례하여 어림되므로, 여기서는 $\operatorname{cond}(B)$에 비례하게 됩니다.

(4)는 파동을 조금 흡수하는 매질의 방정식을 풀어 본래의 답을 고쳐 나가는 것입니다. 흡수가 있으면 고윳값이 실수축에서 $-\beta k^2$만큼 떨어져 $0$에 가까운 것이 없어집니다. 흡수가 작으면 본래의 문제와 비슷하므로 몇 번만 고치면 되지만 그 문제를 푸는 일이 본래만큼 어렵습니다. 흡수가 크면 풀기는 쉬워도 본래의 문제와 멀어져 여러 번 고쳐야 합니다. (5)가 이 맞바꿈입니다.

실제 계산에서는 $P^{-1}$을 정확히 곱하는 대신 싸게 어림하고, 고치는 일도 단순한 반복 대신 GMRES라는 방법에 맡깁니다. 이 사이트는 그 방법의 수렴을 증명하지 않습니다.

## 왜 올바른가

:::idea
$A$의 고유벡터가 $B$, $B^2$, $P$, 야코비 방법의 반복 행렬의 고유벡터이기도 하므로 (1)–(5)는 모두 고윳값을 계산하는 일이다. (6)은 기울기의 제곱의 합과 $k^2\lVert v \rVert^2$ 가운데 어느 쪽이 얼마나 큰지에 따라 실수부나 허수부를 쓰는 것이다.
:::

:::hint
양수인 고윳값과 음수인 고윳값의 고유벡터를 알맞은 비율로 더하여 $\langle Bb, b \rangle = 0$이 되게 하라.
:::

:::hint
$\mu = \lambda_{m,l} - k^2$, $\sigma = \beta k^2$이면 $P^{-1}B$의 고윳값은 $\frac{\mu}{\mu - i\sigma}$이다. $\frac{1}{2}$을 빼고 절댓값을 계산하라.
:::

:::hint
$X = \sum_j\lVert \mathsf{D}_jv \rVert^2$, $Z = k^2\lVert v \rVert^2$으로 두고 $X > 2Z$인 경우와 아닌 경우를 나누어라.
:::

:::proof
5점 차분법의 연립방정식 항목의 (1)에 의해 $A$의 고유벡터 $s^{m,l}$은 $\mathbb{R}^n$의 직교하는 기저이다. 길이를 $1$로 맞춘 것을 $e_{m,l}$이라 하자. $Be_{m,l} = \mu_{m,l}e_{m,l}$, $\mu_{m,l} = \lambda_{m,l} - k^2 \ne 0$이다. $e_{m,l}$은 $\mathbb{C}^n$의 [[standard-complex-inner-product|표준내적]]에 대해서도 정규직교이고 $\mathbb{C}^n$의 기저이다.

**(1).** 부정부호라는 것은 차분법 항목의 (6)이다. $\mu_- < 0 < \mu_+$인 두 고윳값의 길이가 $1$인 고유벡터를 $e_-$, $e_+$라 하고 $b = \sqrt{\mu_+}\,e_- + \sqrt{-\mu_-}\,e_+$로 두면 $b \ne 0$이고
$$
\langle Bb, b \rangle = \mu_+\mu_- + (-\mu_-)\mu_+ = 0
$$
이다. 켤레기울기 방법을 $x_0 = 0$에서 시작하면 $p_0 = r_0 = b$이고 첫 걸음의 길이의 분모가 $\langle Bp_0, p_0 \rangle = 0$이다. 조건수는 조건수 항목의 (2)의 (ii)이다.

**(2).** $A$의 대각성분은 $\frac{4}{h^2}$이므로 $B$의 대각성분은 $\frac{4}{h^2} - k^2 = \frac{4 - t^2}{h^2} \ne 0$이다. [[splitting-iteration|행렬의 분리로 만드는 반복법]]의 (1)의 (iii)에 의해 야코비 방법의 반복 행렬은 $I_n - \frac{h^2}{4 - t^2}B$이고, 그 고윳값은
$$
1 - \frac{h^2(\lambda_{m,l} - k^2)}{4 - t^2} = \frac{4 - h^2\lambda_{m,l}}{4 - t^2}
$$
이다. [[trigonometric-addition-formulas|배각 공식]]에 의해 $4 - h^2\lambda_{m,l} = 2\cos(\pi mh) + 2\cos(\pi lh)$이므로 그 절댓값의 최댓값은 $4\cos(\pi h)$이고 $m = l = 1$일 때와 $m = l = N - 1$일 때 나온다. 이것이 스펙트럼 반지름이다.

같은 항목의 (3)에 의해 모든 출발점에서 수렴하는 것은 $4\cos(\pi h) < |4 - t^2|$인 것과 같다. $h^2\lambda_{\min} = 4 - 4\cos(\pi h)$이고 $h^2\lambda_{\max} = 4 + 4\cos(\pi h)$이므로, 이것은 $t^2 < h^2\lambda_{\min}$이거나 $t^2 > h^2\lambda_{\max}$라는 것, 곧 $k^2 < \lambda_{\min}$이거나 $k^2 > \lambda_{\max}$라는 것이다. 앞의 것은 $B$의 고윳값이 모두 양수인 것, 뒤의 것은 모두 음수인 것이고, [[spectral-theorem|실스펙트럼 정리]]에 의해 각각 $B$와 $-B$가 양의 정부호라는 말이다.

셋째 반복은 $M = \frac{1}{\omega}I_n$인 분리이고 반복 행렬은 $I_n - \omega B$, 고윳값은 $1 - \omega\mu_{m,l}$이다. $\mu_{m,l}$에 양수와 음수가 모두 있으므로 $\omega\mu_{m,l} < 0$인 것이 있고, 거기서 고윳값은 $1$보다 크다. 스펙트럼 반지름이 $1$보다 크고 $B$가 가역이므로 같은 항목의 (3)에 의해 수렴하지 않는 출발점이 있다.

**(3).** $B^2$은 대칭이고 $\langle B^2x, x \rangle = \lVert Bx \rVert^2$은 $x \ne 0$이면 양수이다. $B$가 가역이므로 $B^2x = Bb$와 $Bx = b$는 같은 말이다. $B^T = B$이므로 조건수 항목의 (2)의 (iv)에서 $\operatorname{cond}(B^2) = \operatorname{cond}(B)^2$이다.

**(4).** $\sigma = \beta k^2 > 0$으로 두면 $P = B - i\sigma I_n$이고 $Pe_{m,l} = (\mu_{m,l} - i\sigma)e_{m,l}$이다. $\mu_{m,l} - i\sigma \ne 0$이므로 $P$는 가역이다. $P^{-1}B$는 $e_{m,l}$에 $z = \frac{\mu_{m,l}}{\mu_{m,l} - i\sigma}$를 곱하고
$$
\begin{aligned}
\Bigl| z - \frac{1}{2} \Bigr| &= \Bigl| \frac{\mu_{m,l} + i\sigma}{2(\mu_{m,l} - i\sigma)} \Bigr| \\
&= \frac{1}{2}
\end{aligned}
$$
이다. $e_{m,l}$이 기저이므로 고윳값은 이것뿐이다.

$b = Bx_*$이므로 $x_{m+1} - x_* = (I_n - P^{-1}B)(x_m - x_*)$이고, $I_n - P^{-1}B$는 $e_{m',l'}$에 $1 - z = \frac{-i\sigma}{\mu_{m',l'} - i\sigma}$를 곱한다. 그 절댓값은 $\frac{\sigma}{\sqrt{\mu_{m',l'}^2 + \sigma^2}}$이고, $\mu_{m',l'} \ne 0$이므로 $1$보다 작다. 이 가운데 가장 큰 것이 $q$이다. $e_{m',l'}$이 정규직교이므로 계수의 절댓값의 제곱의 합으로 노름을 적으면 한 걸음에 오차의 노름이 $q$배 이하가 된다. $x_0 - x_*$가 $q$를 주는 고유벡터이면 걸음마다 정확히 $q$배가 된다.

**(5).** $\mu_0$을 $|\mu_{m,l}|$의 최솟값, $\mu_1$을 최댓값이라 하자. $q = \bigl( 1 + \frac{\mu_0^2}{\beta^2k^4} \bigr)^{-1/2}$이고 $\mu_0 > 0$이므로 $\beta$에 대하여 순증가하고 $1$로 수렴한다. $P$의 고윳값의 절댓값의 비의 제곱은
$$
\frac{\mu_1^2 + \sigma^2}{\mu_0^2 + \sigma^2} = 1 + \frac{\mu_1^2 - \mu_0^2}{\mu_0^2 + \sigma^2}
$$
이고 $\mu_1 \ge \mu_0$이므로 단조감소하고 $1$로 수렴한다.

**(6).** $X = \sum_{j=1}^{d}\lVert \mathsf{D}_jv \rVert^2$, $Z = k^2\lVert v \rVert^2$, $r = \frac{\varepsilon}{k^2} \in (0, 1]$로 두면 $a_\varepsilon(v, v) = X - Z - irZ$이다. $X \le 2Z$이면 허수부를 써서
$$
|a_\varepsilon(v, v)| \ge rZ \ge \frac{r}{3}(X + Z)
$$
이고, $X > 2Z$이면 실수부를 써서
$$
\begin{aligned}
|a_\varepsilon(v, v)| &\ge X - Z \ge \frac{1}{3}(X + Z) \\
&\ge \frac{r}{3}(X + Z)
\end{aligned}
$$
이다. $3(X - Z) - (X + Z) = 2(X - 2Z)$이기 때문이다.

$\lVert \cdot \rVert_k$는 $V$의 본래의 노름과 동치이고 내적에서 나오므로, 이 노름으로 $V$와 그 닫힌 부분공간 $W$는 [[hilbert-space|힐베르트 공간]]이다. $|k^2 + i\varepsilon| \le \sqrt{2}\,k^2$이므로
$$
\begin{aligned}
&|a_\varepsilon(u, v)| \\
&\ \le \Bigl( \sum_{j=1}^{d}\lVert \mathsf{D}_ju \rVert^2 \Bigr)^{1/2}\Bigl( \sum_{j=1}^{d}\lVert \mathsf{D}_jv \rVert^2 \Bigr)^{1/2} \\
&\quad + \sqrt{2}\,k^2\lVert u \rVert\,\lVert v \rVert \\
&\ \le \sqrt{2}\,\lVert u \rVert_k\lVert v \rVert_k
\end{aligned}
$$
이다. 모르는 것이 첫째 자리에 있으므로 자리를 바꾼 형식 $a'(x, y) = \overline{a_\varepsilon(y, x)}$를 쓴다. $a'$은 반쌍선형 형식이고 $a_\varepsilon$과 같은 상수로 유계이고 강압적이다. 모든 $w$에서 $a_\varepsilon(u_W, w) = \ell(w)$인 것은 모든 $w$에서 $a'(w, u_W) = \overline{\ell(w)}$인 것과 같고, 오른쪽은 $w$의 유계인 선형 범함수이다. 따라서 [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)을 $W$에 쓰면 $u_W$가 정확히 하나 있다.

$e = u - u_W$로 두면 모든 $w \in W$에서 $a_\varepsilon(e, w) = 0$이므로 $a_\varepsilon(e, e) = a_\varepsilon(e, u - w)$이고
$$
\frac{\varepsilon}{3k^2}\lVert e \rVert_k^2 \le \sqrt{2}\,\lVert e \rVert_k\lVert u - w \rVert_k
$$
이다. 나누고 $w$에 대한 하한을 취하면 적은 부등식이다.
:::

## 예시와 반례

:::example[파수가 20 인 정사각형]
$N = 64$, $k = 20$이면 미지수는 $n = 3969$개이고 $t = 0.3125$, 한 파장에 약 $20$칸입니다. $\lambda_{\min} = 19.74$, $k^2 = 400$이므로 $B$는 부정부호이고 음수인 고윳값은 $26$개입니다.

- $\operatorname{cond}(A) = 1659$인데 $\operatorname{cond}(B) = 11113$입니다. $|\lambda_{m,l} - 400|$의 최솟값이 $2.91$로 작기 때문입니다.
- 야코비 방법의 스펙트럼 반지름은 $1.024$입니다. 오차가 백 걸음마다 약 $10$배로 커집니다.
- 정규방정식의 조건수는 약 $1.2 \times 10^8$입니다.

(4)의 방법에서 $\beta$를 바꾼 값은 다음과 같습니다. 셋째 열은 오차를 $10$분의 $1$로 줄이는 데 드는 걸음의 수이고, 넷째 열은 (5)의 고윳값의 비입니다.

| $\beta$ | $q$ | 걸음 | 비 |
|---|---|---|---|
| $0.1$ | $0.99736$ | $872$ | $807$ |
| $0.5$ | $0.99989$ | $21742$ | $162$ |
| $1$ | $0.99997$ | $86958$ | $81$ |

$P$의 연립방정식은 $\beta$가 클수록 순해지지만 단순한 반복은 쓸 수 없을 만큼 느립니다. 걸음의 수를 정하는 것은 $400$에 가장 가까운 고윳값 하나입니다. 나머지 고윳값은 대부분 원 $\bigl| z - \frac{1}{2} \bigr| = \frac{1}{2}$에서 $1$ 가까이에 모여 있으므로, 고윳값의 모임을 더 잘 쓰는 방법이면 훨씬 빠를 여지가 있습니다.
:::

:::counterexample[켤레기울기 방법이 첫 걸음에서 멈추는 연립방정식]
1차원의 3점 차분에서도 같은 일이 생깁니다. $N = 3$, $k^2 = 18$이면 안쪽 점이 둘이고
$$
B = \begin{pmatrix} 0 & -9 \\ -9 & 0 \end{pmatrix}, \quad b = \begin{pmatrix} 1 \\ 0 \end{pmatrix}
$$
입니다. $B$의 고윳값은 $9$와 $-9$입니다. 해는 $\bigl( 0, -\frac{1}{9} \bigr)$로 아무 문제가 없습니다. 켤레기울기 방법을 $0$에서 시작하면 $p_0 = b$이고 $Bp_0 = (0, -9)$이므로 $\langle Bp_0, p_0 \rangle = 0$입니다. 걸음의 길이를 정할 수 없습니다. 반올림 오차 때문에 정확히 $0$이 아니더라도 아주 작은 수로 나누게 됩니다.
:::

:::example[흡수가 파수의 제곱만큼 클 때]
(6)에서 $\varepsilon = k^2$이면 상수는 $3\sqrt{2} = 4.24\dots$이고 $k$와 관계가 없습니다. 어떤 부분공간을 쓰든 갤러킨 해의 오차는 가장 좋은 어림의 $4.3$배를 넘지 않습니다. 흡수가 없을 때의 일차 유한요소에서는 $kh$를 작게 정해 두어도 그런 상수가 없었습니다([[pollution-effect|오염 효과]]의 (4)의 (iii)). $\varepsilon$이 $k^2$보다 훨씬 작으면 상수 $3\sqrt{2}\,k^2/\varepsilon$이 커지고, $\varepsilon \to 0$이면 아무것도 말하지 못합니다.
:::

## 확인 질문

:::check[$k^2 > \lambda_{\max}$이면 야코비 방법은 수렴한다. 이 경우가 쓸모 있는가?]
$\lambda_{\max} < \frac{8}{h^2}$이고 $\lambda_{\max} = \frac{4}{h^2}(1 + \cos(\pi h))$이므로 $N$이 크면 $t^2$이 $8$에 가깝거나 더 크다는 것입니다. $t$가 $2.8$쯤이면 한 파장에 칸이 두 개 남짓입니다. 연립방정식은 잘 풀리지만 그 답은 파동을 나타내지 못합니다.
:::

:::check[$N = 2$이면 (1)과 (2)는 무엇을 말하는가?]
미지수가 하나이고 $A = (16)$, $B = (16 - k^2)$입니다. $\lambda_{\min} = \lambda_{\max} = 16$이므로 $B$는 부정부호일 수 없습니다. 야코비 방법의 스펙트럼 반지름은 $4\cos\frac{\pi}{2} = 0$을 나눈 $0$이고, 한 걸음에 답에 이릅니다.
:::

:::check[(4)에서 $\beta$를 아주 작게 잡으면 $q$가 $0$에 가까워진다. 왜 그렇게 하지 않는가?]
$\beta \to 0$이면 $P$가 $B$에 가까워지고, 걸음마다 $P$의 연립방정식을 푸는 일이 본래의 문제를 푸는 일과 같아집니다. (5)의 비도 $\operatorname{cond}(B)$에 가까워집니다. 고치는 횟수는 줄지만 한 번의 값이 비싸집니다.
:::
