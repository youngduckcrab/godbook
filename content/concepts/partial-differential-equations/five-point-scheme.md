---
title: 5점 차분법
title_en: The Five-Point Scheme
aliases: [5점 차분, 유한차분법으로 푸는 푸아송 방정식, 이산 라플라시안, 이산 최대 원리, five-point stencil, finite difference method for the Poisson equation, discrete maximum principle]
kind: method
field: partial-differential-equations
msc: ["65N06", "65N12", "35J05"]
level: grad
summary: "격자점마다 가운데 값과 이웃 넷의 평균의 차로 라플라시안을 바꾸어 푸아송 방정식을 연립일차방정식으로 만든다. 이 연립방정식에도 최대 원리가 있고, 그것에서 해의 유일성과 격자 간격에 기대지 않는 안정성이 나온다."
requires: [order-properties-of-reals, absolute-value, maximum-of-finite-set, finite-sum-of-reals, matrix-vector-product, invertible-matrix, injective-iff-surjective-equal-dimension, self-adjoint-map, positive-definite-matrix, second-partial-derivatives, vector-fields-and-forms, maximum-principle-on-a-compact-set, reentrant-corner-example]
sources:
  - ref: dionne-numerical-analysis
    loc: "Elliptic Equations, finite_diff.tex:693–957; Dirichlet Equation 절의 최대 원리와 유일성, finite_diff.tex:4096–4219, 안정성, finite_diff.tex:4309–4405"
    checked: original
    note: "출처는 방정식을 lap u = f 로 적고, 두 방향의 간격이 다를 수 있는 직사각형에서 같은 차분을 세운 뒤 미지수를 줄마다 늘어놓아 연립방정식의 행렬과 오른쪽 벡터를 적는다. 이 항목은 부호를 바꾸어 행렬이 양의 정부호가 되게 하고, 두 간격이 같은 경우만 다룬다. (1)의 이산 최대 원리와 (3)의 유일성은 출처가 직사각형의 격자에서 증명한다. (2)에 해당하는 부등식도 출처에 있으며, 비교함수가 x²/2 이고 한 변의 길이가 a 일 때의 상수가 a²/2 이다. 단위 정사각형에서 이 항목의 상수는 1/8 이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$h > 0$이다. 정수의 쌍 $(i, j)$에 평면의 점 $(ih, jh)$를 대응시키고 이것을 간격이 $h$인 **격자점**이라 한다. $(i, j)$의 **이웃**은 $(i + 1, j)$, $(i - 1, j)$, $(i, j + 1)$, $(i, j - 1)$의 넷이다.

**격자 영역.** $\mathbb{Z}^2$의 공집합이 아닌 유한 부분집합 $G$를 **격자 영역**이라 하고, $G$의 원소를 안쪽 점이라 한다. $G$에 들지 않으면서 $G$의 어떤 점의 이웃인 점 전체를 $G$의 **가장자리** $\Gamma_G$라 한다. $G$가 이웃으로 이어져 있지 않아도 된다. $N \ge 2$가 자연수이고 $h = 1/N$일 때 단위 정사각형의 격자 영역은
$$
G_N = \{(i, j) : 1 \le i, j \le N - 1\}
$$
이다. 이때 가장자리는 네 변 위의 격자점 가운데 꼭짓점 넷을 뺀 것이다.

**5점 차분.** 함수 $W : G \cup \Gamma_G \to \mathbb{R}$의 $(i, j)$에서의 값을 $W_{i,j}$로 쓰고, $(i, j) \in G$에서
$$
\begin{aligned}
&(\mathsf{L}_hW)_{i,j} = \frac{1}{h^2}\bigl(4W_{i,j} \\
&\quad - W_{i+1,j} - W_{i-1,j} \\
&\quad - W_{i,j+1} - W_{i,j-1}\bigr)
\end{aligned}
$$
로 둔다. 격자점에서의 함숫값으로 $-\operatorname{lap}$을 흉내 낸 것이다. $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

**쓸 수 있는 때.** $\Omega$가 평면의 유계 열린집합이고 안쪽 점이 $\Omega$에, 가장자리의 점이 경계 $\partial\Omega$에 놓이도록 격자를 맞출 수 있을 때, 경계에서 $u = g$인 $-\operatorname{lap} u = f$를 푼다. 변이 좌표축에 나란하고 꼭짓점이 모두 격자점인 다각형이 그런 영역이다. 해가 경계까지 네 번 미분가능하고 도함수가 유계일 때 오차가 $h^2$의 크기로 줄어든다.

**절차.**

- 첫째, 간격 $h$를 정하고 $\Omega$에 드는 격자점의 집합 $G$와 가장자리 $\Gamma_G$를 적는다.
- 둘째, 가장자리의 점마다 $U_{i,j} = g(ih, jh)$로 둔다.
- 셋째, 안쪽 점마다 식 $(\mathsf{L}_hU)_{i,j} = f(ih, jh)$를 하나씩 적는다.
- 넷째, 아는 값을 오른쪽으로 옮겨 안쪽 점의 값이 미지수인 연립일차방정식을 풀고, 그 답 $U_{i,j}$를 $u(ih, jh)$의 어림으로 쓴다.
- 다섯째, $h$를 반으로 줄여 다시 풀고 같은 점에서의 값의 차가 약 $4$분의 $1$로 줄어드는지 본다.

**안 되는 때.** 경계가 격자에 맞지 않으면 가장자리의 점이 $\partial\Omega$에서 벗어난다. 이때 가까운 경계점의 값을 그대로 옮겨 쓰면 오차가 $h$의 크기에 머물 수 있다. $\pi$보다 큰 각으로 벌어진 꼭짓점이 있으면 해의 기울기부터 유계가 아닐 수 있고([[reentrant-corner-example|안으로 꺾인 모서리]]의 (2)), 그러면 위의 $h^2$의 근거가 없다. 계수가 뛰는 방정식 $-\operatorname{div}(\gamma\operatorname{grad} u) = f$에는 이 식을 그대로 쓰지 못한다.

다음이 성립한다. $G$는 격자 영역이고 $W : G \cup \Gamma_G \to \mathbb{R}$이며, $\max_G|V|$는 $G$의 점에서의 $|V|$의 값 가운데 가장 큰 수이다.

1. (이산 최대 원리) $G$의 모든 점에서 $\mathsf{L}_hW \le 0$이면 $G \cup \Gamma_G$에서의 $W$의 최댓값은 $\Gamma_G$의 어떤 점에서 나온다.
2. (**안정성**) $G = G_N$이고 $h = 1/N$이면
   $$
   \begin{aligned}
   &\max_G|W| \le \max_{\Gamma_G}|W| \\
   &\quad + \frac{1}{8}\max_G|\mathsf{L}_hW|
   \end{aligned}
   $$
   이다. 상수 $\frac{1}{8}$은 $N$에 기대지 않는다.
3. (연립방정식) 함수 $F : G \to \mathbb{R}$와 $g : \Gamma_G \to \mathbb{R}$마다, $G$에서 $\mathsf{L}_hU = F$이고 $\Gamma_G$에서 $U = g$인 $U : G \cup \Gamma_G \to \mathbb{R}$가 정확히 하나 있다. 안쪽 점의 값을 미지수로 하는 연립방정식의 행렬은 대칭이고 [[positive-definite-matrix|양의 정부호]]이다. $F \ge 0$이고 $g \ge 0$이면 $U \ge 0$이다.
4. (일반 격자 영역의 안정성) $p \in \mathbb{R}^2$이고 $\rho > 0$이며, $G \cup \Gamma_G$의 모든 점 $(i, j)$에서 $(ih, jh)$가 $p$를 중심으로 하고 반지름이 $\rho$인 닫힌 원판에 들면
   $$
   \begin{aligned}
   &\max_G|W| \le \max_{\Gamma_G}|W| \\
   &\quad + \frac{\rho^2}{4}\max_G|\mathsf{L}_hW|
   \end{aligned}
   $$
   이다.
5. (정확한 다항식) $u(x, y)$가 $0 \le a, b \le 3$인 단항식 $x^ay^b$의 실수배의 합이면, 모든 격자점에서 $\mathsf{L}_hu$의 값은 $-\operatorname{lap} u$의 값과 같다. 따라서 해가 이런 다항식이면 (3)의 $U$는 격자점에서 $u$와 같다.
:::

:::english
Let $h > 0$. To a pair $(i, j)$ of integers we assign the point $(ih, jh)$ of the plane and call it a **grid point** of spacing $h$. The **neighbours** of $(i, j)$ are $(i + 1, j)$, $(i - 1, j)$, $(i, j + 1)$ and $(i, j - 1)$.

**Grid domains.** A nonempty finite subset $G$ of $\mathbb{Z}^2$ is called a **grid domain**, and its elements are called interior points. The set of all points that are not in $G$ but are neighbours of some point of $G$ is called the **edge** $\Gamma_G$ of $G$. The set $G$ need not be connected through neighbours. If $N \ge 2$ is a natural number and $h = 1/N$, the grid domain of the unit square is
$$
G_N = \{(i, j) : 1 \le i, j \le N - 1\} .
$$
Its edge consists of the grid points on the four sides except the four corners.

**Five-point difference.** For a function $W : G \cup \Gamma_G \to \mathbb{R}$ with value $W_{i,j}$ at $(i, j)$, put, for $(i, j) \in G$,
$$
\begin{aligned}
&(\mathsf{L}_hW)_{i,j} = \frac{1}{h^2}\bigl(4W_{i,j} \\
&\quad - W_{i+1,j} - W_{i-1,j} \\
&\quad - W_{i,j+1} - W_{i,j-1}\bigr) .
\end{aligned}
$$
It imitates $-\operatorname{lap}$ using values at grid points.

**When it applies.** Let $\Omega$ be a bounded open set in the plane such that the grid can be fitted with the interior points in $\Omega$ and the edge points on the boundary $\partial\Omega$. We solve $-\operatorname{lap} u = f$ with $u = g$ on the boundary. Polygons whose sides are parallel to the axes and whose vertices are all grid points are such domains. If the solution is four times differentiable up to the boundary with bounded derivatives, the error decreases like $h^2$.

**Procedure.**

- First, fix the spacing $h$ and list the set $G$ of grid points in $\Omega$ and the edge $\Gamma_G$.
- Second, put $U_{i,j} = g(ih, jh)$ at each edge point.
- Third, write one equation $(\mathsf{L}_hU)_{i,j} = f(ih, jh)$ for each interior point.
- Fourth, move the known values to the right, solve the linear system whose unknowns are the values at interior points, and use $U_{i,j}$ as an approximation of $u(ih, jh)$.
- Fifth, halve $h$, solve again, and see whether the differences of the values at common points shrink by a factor of about $4$.

**When it fails.** If the boundary does not fit the grid, edge points lie off $\partial\Omega$; if the value at a nearby boundary point is simply moved there, the error may stay of size $h$. If there is a corner with opening angle greater than $\pi$, even the gradient of the solution may be unbounded (part (2) of the entry on the re-entrant corner), and the reason for $h^2$ above is gone. The formula cannot be used as it stands for an equation $-\operatorname{div}(\gamma\operatorname{grad} u) = f$ with a jumping coefficient.

The following hold. Here $G$ is a grid domain, $W : G \cup \Gamma_G \to \mathbb{R}$, and $\max_G|V|$ is the largest value of $|V|$ at the points of $G$.

1. (Discrete maximum principle) If $\mathsf{L}_hW \le 0$ at all points of $G$, then the maximum of $W$ over $G \cup \Gamma_G$ is attained at some point of $\Gamma_G$.
2. (**Stability**) If $G = G_N$ and $h = 1/N$, then
   $$
   \begin{aligned}
   &\max_G|W| \le \max_{\Gamma_G}|W| \\
   &\quad + \frac{1}{8}\max_G|\mathsf{L}_hW| .
   \end{aligned}
   $$
   The constant $\frac{1}{8}$ does not depend on $N$.
3. (Linear system) For all functions $F : G \to \mathbb{R}$ and $g : \Gamma_G \to \mathbb{R}$ there is exactly one $U : G \cup \Gamma_G \to \mathbb{R}$ with $\mathsf{L}_hU = F$ on $G$ and $U = g$ on $\Gamma_G$. The matrix of the linear system whose unknowns are the values at interior points is symmetric and positive definite. If $F \ge 0$ and $g \ge 0$, then $U \ge 0$.
4. (Stability on general grid domains) If $p \in \mathbb{R}^2$, $\rho > 0$, and for all $(i, j)$ in $G \cup \Gamma_G$ the point $(ih, jh)$ lies in the closed disc with centre $p$ and radius $\rho$, then
   $$
   \begin{aligned}
   &\max_G|W| \le \max_{\Gamma_G}|W| \\
   &\quad + \frac{\rho^2}{4}\max_G|\mathsf{L}_hW| .
   \end{aligned}
   $$
5. (Exact polynomials) If $u(x, y)$ is a sum of real multiples of monomials $x^ay^b$ with $0 \le a, b \le 3$, then at every grid point the value of $\mathsf{L}_hu$ equals that of $-\operatorname{lap} u$. Hence if the solution is such a polynomial, the $U$ of (3) agrees with $u$ at the grid points.
:::

## 직관

식 $\mathsf{L}_hU = f$를 가운데 값에 대하여 풀면 $U_{i,j}$는 이웃 넷의 평균에 $\frac{h^2}{4}f$를 더한 것입니다. $f = 0$이면 안쪽의 값은 모두 이웃의 평균입니다. 조화함수의 값이 둘레의 평균과 같다는 성질을 격자 위로 옮긴 것이고, 그래서 최대 원리도 함께 옮겨 옵니다. 이웃의 평균인 점이 이웃보다 모두 클 수는 없기 때문입니다.

계산을 믿으려면 두 가지가 있어야 합니다. 하나는 참된 해를 차분식에 넣었을 때 남는 것이 작다는 것이고, 다른 하나는 남은 것이 작으면 값의 오차도 작다는 것입니다. 둘째 것이 안정성이며 (2)와 (4)가 그것입니다. 상수가 $h$에 기대지 않는다는 것이 요점입니다. 격자를 잘게 하면 미지수는 늘어나지만 식의 오차가 값으로 옮겨 올 때 커지는 배수는 그대로입니다.

(4)의 상수는 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (5)에서 $n = 2$일 때의 $\frac{\rho^2}{2n}$과 같습니다. 증명도 같은 이차식을 씁니다.

## 왜 올바른가

:::idea
(1)은 최댓값을 가지는 안쪽 점의 이웃도 모두 최댓값을 가진다는 데서 나온다. (4)는 $\mathsf{L}_h\varphi = -1$인 이차식 $\varphi$를 더해 (1)을 쓰는 것이고, (2)는 (4)의 특별한 경우이다. (3)의 양의 정부호는 $\mathsf{L}_h$의 이차형식을 이웃한 값의 차의 제곱의 합으로 적으면 보인다.
:::

:::hint
$W$의 최댓값을 가지는 안쪽 점 가운데 첫째 좌표가 가장 큰 것을 고르고 그 오른쪽 이웃을 보라.
:::

:::proof
**(1).** $G \cup \Gamma_G$는 유한집합이므로 $W$의 최댓값 $\mu$가 있다. 최댓값이 $\Gamma_G$에서 나오지 않는다고 하자. 그러면 $W_{i,j} = \mu$인 안쪽 점이 있고, 그 가운데 $i$가 가장 큰 것을 $(i, j)$라 한다. $\mathsf{L}_hW \le 0$이므로
$$
\begin{aligned}
4\mu \le{}& W_{i+1,j} + W_{i-1,j} \\
&+ W_{i,j+1} + W_{i,j-1}
\end{aligned}
$$
이고 오른쪽의 네 수는 모두 $\mu$ 이하이다. 따라서 네 수는 모두 $\mu$이다. 특히 $W_{i+1,j} = \mu$이다. $(i + 1, j)$는 $i$를 고른 방법에 의해 $G$의 점이 아니므로 $\Gamma_G$의 점이고, 이것은 가정과 모순이다.

**(5).** $a \in \{0, 1, 2, 3\}$이고 $q(x) = x^a$이면
$$
\begin{aligned}
&q(x + h) - 2q(x) + q(x - h) \\
&\quad = h^2q''(x)
\end{aligned}
$$
이다. $a = 0, 1$이면 양쪽이 $0$이고, $a = 2$이면 $2h^2$, $a = 3$이면 $6xh^2$이다. $y$에 대하여도 같으므로 $u = x^ay^b$에서 $\mathsf{L}_hu = -\operatorname{lap} u$이고, 양쪽은 $u$에 대하여 선형이다. 뒤의 문장은 (3)의 유일성에서 나온다.

**(4).** $M = \max_G|\mathsf{L}_hW|$, $\beta = \max_{\Gamma_G}|W|$로 두고 $p = (p_1, p_2)$라 하자.
$$
\varphi(x, y) = \frac{(x - p_1)^2 + (y - p_2)^2}{4}
$$
로 두면 (5)의 앞부분에 의해 $\mathsf{L}_h\varphi = -1$이고, $G \cup \Gamma_G$의 점에서 $0 \le \varphi \le \frac{\rho^2}{4}$이다. $\mathsf{L}_h(W + M\varphi) = \mathsf{L}_hW - M \le 0$이므로 (1)에 의해 $G$의 모든 점에서
$$
\begin{aligned}
W &\le W + M\varphi \\
&\le \max_{\Gamma_G}(W + M\varphi) \\
&\le \beta + \frac{M\rho^2}{4}
\end{aligned}
$$
이다. $-W$에도 같은 것을 쓰면 $|W|$의 어림을 얻는다.

**(2).** $p = (\frac{1}{2}, \frac{1}{2})$이고 $\rho^2 = \frac{1}{2}$이면 단위 정사각형의 모든 점이 $p$에서 거리 $\rho$ 안에 있다. (4)의 상수는 $\frac{1}{8}$이다.

**(3).** $G$의 점을 한 줄로 늘어놓아 $G$ 위의 함수를 $\mathbb{R}^n$의 벡터로 본다. $n$은 $G$의 원소의 개수이다. 아는 값 $g$를 오른쪽으로 옮기면 연립방정식은 $Ax = b$의 꼴이다. $A$의 대각성분은 $\frac{4}{h^2}$이고, 서로 이웃인 두 점에 해당하는 성분은 $-\frac{1}{h^2}$이며 나머지는 $0$이다. 이웃이라는 관계는 두 점을 바꾸어도 그대로이므로 $A$는 [[self-adjoint-map|대칭행렬]]이다.

$x$가 $G$ 위의 함수이면 $G$ 밖의 $\mathbb{Z}^2$의 점에서 값을 $0$으로 두어 늘이고 값을 $x_P$로 쓴다. 서로 이웃인 점의 순서쌍 $(P, P')$ 전체에 대한 합을 $\sum_{P \sim P'}$로 쓰면, $0$이 아닌 항은 유한 개이고
$$
\begin{aligned}
h^2\langle Ax, x \rangle &= \sum_{P \sim P'}x_P(x_P - x_{P'}) \\
&= \frac{1}{2}\sum_{P \sim P'}(x_P - x_{P'})^2 \\
&\ge 0
\end{aligned}
$$
이다. 둘째 등호는 $P$와 $P'$의 이름을 바꾼 합과 평균을 낸 것이다. $\langle Ax, x \rangle = 0$이면 이웃한 두 점에서 $x$의 값이 같다. $G$의 점에서 오른쪽 이웃으로 거듭 옮겨 가면 $G$가 유한하므로 언젠가 $G$ 밖의 점에 이르고, 거기서 값은 $0$이다. 따라서 $x = 0$이다. 곧 $A$는 양의 정부호이다.

$Ax = 0$이면 $\langle Ax, x \rangle = 0$이므로 $x = 0$이다. 따라서 $x$를 $Ax$로 보내는 사상은 단사이고, [[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]에 의해 전단사이다. 모든 $F$와 $g$에서 $U$가 정확히 하나 있다.

$F \ge 0$이고 $g \ge 0$이면 $\mathsf{L}_h(-U) = -F \le 0$이므로 (1)에 의해 $-U$의 최댓값은 $\Gamma_G$에서의 $-g$의 값 가운데 하나이고 $0$ 이하이다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 정사각형에서 $-\operatorname{lap} u = 1$]
단위 정사각형에서 $-\operatorname{lap} u = 1$이고 경계에서 $u = 0$인 문제를 $N = 4$로 풉시다.

첫째, $h = \frac{1}{4}$이고 안쪽 점은 $9$개입니다. 둘째, 가장자리의 값은 모두 $0$입니다.

셋째, 식을 적습니다. 문제가 대각선과 가운데 선에 대하여 대칭이고 해가 하나이므로 값도 대칭입니다. 그래서 미지수는 가운데 값 $a$, 그 상하좌우의 값 $b$, 대각선 쪽의 값 $c$의 셋뿐입니다. $h^2 = \frac{1}{16}$을 곱한 식은
$$
\begin{aligned}
4a - 4b &= h^2, \\
4b - a - 2c &= h^2, \\
4c - 2b &= h^2
\end{aligned}
$$
입니다.

넷째, 풉니다. 첫 식에서 $a = b + \frac{h^2}{4}$, 셋째 식에서 $c = \frac{b}{2} + \frac{h^2}{4}$입니다. 둘째 식에 넣으면 $2b = \frac{7}{4}h^2$이므로
$$
\begin{aligned}
b &= \tfrac{7}{8}h^2 \approx 0.05469, \\
a &= \tfrac{9}{8}h^2 \approx 0.07031, \\
c &= \tfrac{11}{16}h^2 \approx 0.04297
\end{aligned}
$$
입니다.

다섯째, 간격을 바꾸어 견줍니다. 가운데 값은 $N = 2$에서 $\frac{1}{16} = 0.0625$, $N = 4$에서 $0.07031$, $N = 8$에서 $0.07278$입니다. 잇따른 차는 $0.00781$과 $0.00247$이고 둘째 것이 첫째 것의 약 $3.2$분의 $1$입니다. 격자가 아직 거칠어서 $4$에는 못 미칩니다. 참값은 $0.07367$입니다.
:::

:::example[경계값이 있는 조화다항식]
$u(x, y) = x^3 - 3xy^2$은 조화함수이고 (5)의 다항식입니다. 단위 정사각형에서 $f = 0$, 경계값을 $u$로 두고 $N = 2$로 풀면 미지수는 가운데 하나입니다. 이웃 넷의 값은
$$
\begin{gathered}
u(1, \tfrac{1}{2}) = \tfrac{1}{4}, \quad u(0, \tfrac{1}{2}) = 0, \\
u(\tfrac{1}{2}, 1) = -\tfrac{11}{8}, \quad u(\tfrac{1}{2}, 0) = \tfrac{1}{8}
\end{gathered}
$$
이고 합은 $-1$이므로 가운데 값은 $-\frac{1}{4}$입니다. 이것은 $u(\frac{1}{2}, \frac{1}{2}) = \frac{1}{8} - \frac{3}{8}$과 정확히 같습니다.
:::

:::counterexample[경계값을 가까운 격자점으로 옮기면 일차의 오차가 남는 예]
$N$이 짝수이고 $h = \frac{1}{N}$이라 합시다. 직사각형 $0 < x < 1 + \frac{h}{2}$, $0 < y < 1$에서 해가 $u(x, y) = x$인 문제를 풉니다. 오른쪽 변은 격자에 맞지 않습니다. 그래서 가장 오른쪽의 가장자리를 $x = 1$로 잡고 거기에 경계값 $1 + \frac{h}{2}$를 옮겨 적었다고 합시다.

오차 $W = U - u$는 안쪽에서 $\mathsf{L}_hW = 0$이고, 가장자리에서는 오른쪽 변에서만 $\frac{h}{2}$이고 나머지에서 $0$입니다. 네 변의 역할을 돌려 얻은 네 함수를 더하면 가장자리에서 모두 $\frac{h}{2}$이므로 (3)의 유일성에 의해 합은 어디서나 $\frac{h}{2}$입니다. 가운데 점에서는 네 값이 같으므로 $W = \frac{h}{8}$입니다. 해는 일차식이라 차분식에는 오차가 전혀 없는데도, 값의 오차는 $h$에 비례합니다. 경계에 닿는 식을 경계까지의 실제 거리로 고쳐 쓰거나 삼각형을 쓰는 방법으로 바꾸어야 합니다.
:::

:::counterexample[세로 이웃을 빠뜨린 식]
$\mathsf{L}_hW$를 적을 때 세로 이웃 둘을 빠뜨려 $\frac{1}{h^2}(4W_{i,j} - W_{i+1,j} - W_{i-1,j})$로 쓰는 실수가 있습니다. $W = 1$인 상수함수를 넣으면 이 식의 값은 $\frac{2}{h^2}$이고 $0$이 아닙니다. 상수를 넣어 $0$이 나오는지 보는 것은 식을 옮겨 적은 뒤에 할 수 있는 가장 빠른 확인입니다. $x^2$을 넣어 $-2$가 나오는지도 봅니다.
:::

## 확인 질문

:::check[$\mathsf{L}_hW \ge 0$이면 무엇을 말할 수 있는가?]
$-W$에 (1)을 쓰면 $W$의 최솟값이 가장자리의 어떤 점에서 나온다는 것을 얻습니다. $\mathsf{L}_hW = 0$이면 최댓값과 최솟값이 모두 가장자리에서 나옵니다.
:::

:::check[연립방정식의 행렬이 양의 정부호라는 것은 푸는 데 어떤 도움이 되는가?]
해가 하나라는 것을 줄 뿐 아니라, 대칭이고 양의 정부호인 행렬에만 쓸 수 있는 켤레기울기 방법 같은 반복법을 쓸 수 있게 합니다. 부호를 바꾸어 $\operatorname{lap} u$의 차분을 그대로 쓰면 행렬은 음의 정부호이므로 그런 방법을 쓰기 전에 양쪽에 $-1$을 곱해야 합니다.
:::
