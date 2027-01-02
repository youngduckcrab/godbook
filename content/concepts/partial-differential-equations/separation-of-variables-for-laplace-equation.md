---
title: 라플라스 방정식의 변수분리
title_en: Separation of Variables for Laplace's Equation
aliases: [변수분리법, 변수분리, 푸리에의 방법, 직사각형의 노이만 문제, separation of variables, Fourier's method]
kind: method
field: partial-differential-equations
msc: ["35J05", "35C10", "42A16"]
level: grad
summary: "상자나 원기둥이나 공처럼 좌표마다의 구간의 곱인 영역에서 경계 자료를 한 면씩 떼어 내고, 변수마다 나뉜 해를 더해 라플라스 방정식을 푸는 절차이다. 자료를 나뉜 해의 유한 합으로 고르게 어림할 수 있으면 급수가 정말 해라는 것을 최대 원리로 증명하고, 직사각형의 디리클레 문제와 노이만 문제, 모서리에서 자료가 뛰는 문제에 쓴다."
requires: [maximum-principle-on-a-compact-set, poisson-kernel-of-a-ball, spherical-mean-in-rn, divergence-theorem-on-balls-in-rn, dirichlet-problem-on-a-rectangle, fourier-series-and-dirichlet-problem, fourier-cosine-and-sine-series, termwise-partial-differentiation-of-series, iterated-integrals-on-a-box, fundamental-theorem-of-calculus-second-form, zero-derivative-on-connected-open-set, continuous-on-compact-is-uniformly-continuous, harmonic-function-in-rn, absolutely-summable-scalar-function, orthogonal-projection, distance-to-a-set, hyperbolic-cosine-and-sine, natural-logarithm, vector-fields-and-forms, interior-and-closure, boundary, compact-space, norm-in-inner-product-space]
sources:
  - ref: dionne-partial-differential-equations
    loc: "변수분리의 절차 laplace.tex:4259–4265, 직사각형의 예와 네 변으로 나누기 laplace.tex:4269–5064, 노이만 문제의 예 laplace.tex:5066–5303"
    checked: original
    note: "출처는 계산이 형식적이라고 밝히고 급수의 수렴은 다루지 않는다. (2)에서 네 변의 자료를 변마다 나누고 일차식과 xy 의 합 ℓ 로 꼭짓점의 값을 맞추는 것은 출처의 설명(laplace.tex:4987–5064)과 같다. 예시 '노이만 자료'는 출처의 노이만 문제의 예(변이 π 인 정사각형, 윗변의 자료 x − π/2)이다. 이 항목은 고른 근사로 하는 정당화 (1), 계수의 합이 절대수렴할 때의 (3), 자료가 뛰는 문제의 (4)를 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $K$는 $\mathbb{R}^n$의 공집합이 아닌 [[compact-space|콤팩트]] 부분집합, $O = \operatorname{Int}K$는 그 [[interior-and-closure|내부]], $\partial K$는 [[boundary|경계]]이다. $C(\partial K)$와 $C(K)$는 연속인 실숫값 함수 전체의 공간이고, $\max|\varphi|$는 $\varphi \in C(\partial K)$의 절댓값의 최댓값이다. 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], 디리클레 문제와 그 해는 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 것이다. $\varphi \in C(\partial K)$가 **풀린다**는 것은 $K$에서 경계값이 $\varphi$인 디리클레 문제의 해가 있다는 뜻이고, 하나뿐인 그 해를 $u_\varphi$로 쓴다. 집합 위의 합은 [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수와 유한 부분합]]의 것이다.

**변수분리**는 경계 조건을 한 면씩 떼어 내고, 변수마다 나뉜 해를 더해 라플라스 방정식을 푸는 다음 절차이다.

- **쓸 수 있는 때.** 영역이 직교좌표, 원기둥좌표, 구면좌표 가운데 하나에서 좌표마다의 구간의 곱이고(상자, 원기둥, 공, 껍질, 부채꼴 따위), 방정식이 $\operatorname{lap}u = 0$이며, 면마다 경계 조건의 종류가 하나일 때.
- **첫째 단계.** 자료가 $0$이 아닌 면마다 문제를 나눈다. 나뉜 문제에서는 한 면의 자료만 $0$이 아니다. 답은 나뉜 해의 합이다.
- **둘째 단계.** 면이 만나는 곳에서 자료가 $0$이 아니면, 그곳의 값을 맞추는 간단한 조화함수(직사각형에서는 $\alpha + \beta x + \gamma y + \delta xy$)를 먼저 빼거나, 유계인 해로 읽는다((4)).
- **셋째 단계.** $u = X(x)Y(y)$처럼 한 변수씩의 곱을 방정식에 넣어, 한 변수만의 식이 상수와 같다는 상미분방정식으로 나눈다.
- **넷째 단계.** 조건이 모두 $0$인 방향의 상미분방정식을 먼저 푼다. 이것은 고유값 문제이고, 상수로 될 수 있는 값과 고유함수를 준다.
- **다섯째 단계.** 그 상수를 넣어 나머지 방향의 상미분방정식을 풀고, 자료가 있는 면의 맞은편 조건을 맞춘다. 자료가 있는 면에서 값이 고유함수가 되도록 상수배를 정한다.
- **여섯째 단계.** 남은 면의 자료를 고유함수로 전개해 계수를 적분으로 구하고, 그 계수로 나뉜 해를 더한다.
- **일곱째 단계.** 더한 것이 해인지 (1)이나 (3)으로 확인한다.
- **안 되는 때.** 영역이 좌표마다의 구간의 곱이 아닐 때(L자 영역), 한 면의 가운데에서 경계 조건의 종류가 바뀔 때, 방정식의 오른쪽이 $0$이 아닐 때(특수해를 먼저 빼야 한다), 계수가 섞여 변수가 나뉘지 않을 때.

다음이 성립한다.

1. (**유한 합으로 하는 정당화**) $\varphi \in C(\partial K)$라 하자.
   - (i) 모든 양수 $\varepsilon$에 대하여, 풀리는 $\psi \in C(\partial K)$가 있어 $\max|\varphi - \psi| \le \varepsilon$이라 하자. 그러면 $\varphi$는 풀리고, 풀리는 모든 $\psi$에서 $K$의 모든 점에서 $|u_\varphi - u_\psi| \le \max|\varphi - \psi|$이다.
   - (ii) $A$가 집합이고, $m \in A$마다 $O$에서 조화인 $v_m \in C(K)$와 선형사상 $L_m : C(\partial K) \to \mathbb{R}$, 실수 $c_m \ge 0$이 있어 모든 $\psi \in C(\partial K)$에서 $|L_m(\psi)| \le c_m\max|\psi|$이고, $v_m$의 경계값에서 $L_m$의 값은 $1$, $l \ne m$일 때 $v_l$의 경계값에서 $L_m$의 값은 $0$이라 하자. 모든 양수 $\varepsilon$에 대하여 $v_m$들의 경계값의 유한 일차결합 $\psi$가 있어 $\max|\varphi - \psi| \le \varepsilon$이라 하자. 그러면 $\varphi$는 풀린다. 또 공집합이 아닌 $D \subseteq K$가
     $$
     T_D = \sum_{m \in A} c_m\sup_D|v_m| < \infty
     $$
     를 만족하면, $D$의 모든 점에서 절대수렴하는 합
     $$
     u_\varphi = \sum_{m \in A} L_m(\varphi)\,v_m
     $$
     이 성립하고, 모든 유한집합 $F \subseteq A$에서
     $$
     \begin{aligned}
     &\sup_D\Bigl|u_\varphi - \sum_{m \in F}L_m(\varphi)v_m\Bigr| \\
     &\ \le \max|\varphi| \\
     &\qquad \cdot \sum_{m \in A - F}c_m\sup_D|v_m|
     \end{aligned}
     $$
     이다.
   - (iii) (ii)에서 $D \subseteq O$가 열린집합이고 $(F_i)$가 $A$의 유한 부분집합의 열로 $F_i \subseteq F_{i+1}$이며 합집합이 $A$이면, $\sum_{m \in F_i}L_m(\varphi)v_m$을 몇 번이든 편미분한 것은 $D$에 포함되는 모든 콤팩트 집합에서 $u_\varphi$의 같은 편도함수로 고르게 수렴한다.
2. (**직사각형, 네 변의 자료**) $a$, $c$가 양수이고 $K = [0, a] \times [0, c]$라 하자. 모든 $\psi \in C(\partial K)$는 풀린다. $\ell(x, y) = \alpha + \beta x + \gamma y + \delta xy$가 네 꼭짓점에서 $\psi$와 같은 함수이면, $u_\psi$는 $\ell$과, 경계값이 한 변에서 $\psi - \ell$이고 나머지 세 변에서 $0$인 네 해의 합이다. 윗변 $y = c$의 자료가 $h(x) = \psi(x, c) - \ell(x, c)$인 해는, $|h| \le B$이고 $q_m = \frac{2}{a}\int_0^ah(x)\sin\frac{m\pi x}{a}\,dx$일 때 $0 \le y < c$에서
   $$
   \sum_{m=1}^{\infty} q_m\,\frac{\sinh(m\pi y/a)}{\sinh(m\pi c/a)}\sin\frac{m\pi x}{a}
   $$
   이고, $M$번째 항까지의 합과의 차의 크기는 $q = \exp(-\pi(c - y)/a)$일 때 $2Bq^{M+1}/(1 - q)$ 이하이다.
3. (**직사각형의 노이만 문제**) $a$, $b$가 양수이고 $R = (0, a) \times (0, b)$, $h : [0, a] \to \mathbb{R}$가 연속이라 하자. $\overline{R}$에서 연속이고 $R$에서 조화이며 일계 편도함수가 $\overline{R}$의 연속함수로 늘어나고(늘인 것도 $\partial_xu$, $\partial_yu$로 쓴다)
   $$
   \begin{aligned}
   \partial_xu(0, y) &= \partial_xu(a, y) = 0, \\
   \partial_yu(x, 0) &= 0, \\
   \partial_yu(x, b) &= h(x)
   \end{aligned}
   $$
   인 $u$를 구하는 문제를 생각한다.
   - (i) 그런 $u$가 있으면 $\int_0^ah = 0$이다. 두 해의 차는 상수이다.
   - (ii) $h_m = \frac{2}{a}\int_0^ah(x)\cos\frac{m\pi x}{a}\,dx$라 하자. $h_0 = 0$이고 $\sum_{m=1}^{\infty}|h_m| < \infty$이면 해 전체는, $C$가 실수일 때
     $$
     \begin{aligned}
     &u(x, y) = C \\
     &\ + \sum_{m=1}^{\infty}\frac{a\,h_m}{m\pi} \\
     &\quad \cdot \frac{\cosh(m\pi y/a)}{\sinh(m\pi b/a)} \\
     &\quad \cdot \cos\frac{m\pi x}{a}
     \end{aligned}
     $$
     이다. 이 급수와 항마다 한 번 편미분한 급수는 $\overline{R}$에서 고르게 절대수렴한다.
4. (**자료가 뛰는 문제**) $n \ge 2$이고 $A_1, \dots, A_q$는 $\mathbb{R}^n$의 $n - 2$차원 아핀 부분공간($n = 2$이면 한 점), $A = A_1 \cup \dots \cup A_q$이며 $A \cap O = \emptyset$이라 하자. $d_i(x)$는 $x$에서 $A_i$까지의 [[distance-to-a-set|거리]]이고, 양수 $d$는 $K$의 모든 점과 모든 $i$에서 $d_i \le d$를 만족한다. $x \in K - A$에서 $V(x) = \sum_{i=1}^{q}\ln(d/d_i(x))$로 둔다.
   - (i) $u, w : K - A \to \mathbb{R}$가 유계이고 연속이며 $O$에서 조화이고 $\partial K - A$에서 같으면 $K - A$에서 $u = w$이다.
   - (ii) $C(\partial K)$의 모든 원소가 풀린다고 하자. $\psi : \partial K - A \to \mathbb{R}$가 연속이고 $|\psi| \le B$이면, $K - A$에서 유계이고 연속이며 $O$에서 조화이고 $\partial K - A$에서 $\psi$와 같은 함수 $u$가 정확히 하나 있고 $|u| \le B$이다. 이 $u$를 자료 $\psi$의 **유계인 해**라 한다.
   - (iii) (ii)에서 $0 < \delta < d$이고 $\varphi \in C(\partial K)$가 $|\varphi| \le B$이며 모든 $i$에서 $d_i(y) \ge \delta$인 $\partial K$의 모든 점 $y$에서 $\varphi(y) = \psi(y)$이면, $K - A$에서
     $$
     |u_\varphi - u| \le \frac{2B}{\ln(d/\delta)}\,V
     $$
     이다.
:::

:::english
Let $n$ be a natural number, $K$ a nonempty compact subset of $\mathbb{R}^n$, $O = \operatorname{Int}K$ its interior and $\partial K$ its boundary. $C(\partial K)$ and $C(K)$ are the spaces of continuous real-valued functions, and $\max|\varphi|$ is the largest absolute value of $\varphi \in C(\partial K)$. Harmonic functions and the Dirichlet problem are those of the corresponding entries. We say that $\varphi \in C(\partial K)$ is **solvable** if the Dirichlet problem on $K$ with boundary values $\varphi$ has a solution; the unique solution is written $u_\varphi$.

**Separation of variables** is the following procedure, which splits the boundary conditions face by face and solves Laplace's equation by adding solutions that are products of functions of one variable.

- **When it applies.** In Cartesian, cylindrical or spherical coordinates the domain is a product of intervals, one for each coordinate (boxes, cylinders, balls, shells, sectors and so on), the equation is $\operatorname{lap}u = 0$, and each face carries one type of boundary condition.
- **First step.** Split the problem according to the faces with nonzero data. In each part only one face has nonzero data. The answer is the sum of the parts.
- **Second step.** If the data are not zero where faces meet, first subtract a simple harmonic function with the right values there (on a rectangle, $\alpha + \beta x + \gamma y + \delta xy$), or read the problem as one for bounded solutions, see (4).
- **Third step.** Insert a product such as $u = X(x)Y(y)$ into the equation and split it into ordinary differential equations by noting that an expression in one variable alone equals a constant.
- **Fourth step.** Solve first the ordinary differential equation in the direction where all conditions are zero. This is an eigenvalue problem; it gives the admissible constants and the eigenfunctions.
- **Fifth step.** With that constant, solve the equation in the remaining direction, satisfy the condition on the face opposite to the data, and normalise so that the value on the face with data is the eigenfunction.
- **Sixth step.** Expand the data on the remaining face in the eigenfunctions, compute the coefficients as integrals, and add the separated solutions with these coefficients.
- **Seventh step.** Check with (1) or (3) that the sum is a solution.
- **When it fails.** The domain is not a product of intervals in the coordinates (an L-shaped domain); the type of boundary condition changes in the middle of a face; the right-hand side of the equation is not zero (subtract a particular solution first); the coefficients mix the variables.

The following hold.

1. (**Justification by finite sums**) Let $\varphi \in C(\partial K)$.
   - (i) Suppose that for every $\varepsilon > 0$ there is a solvable $\psi \in C(\partial K)$ with $\max|\varphi - \psi| \le \varepsilon$. Then $\varphi$ is solvable, and $|u_\varphi - u_\psi| \le \max|\varphi - \psi|$ on $K$ for every solvable $\psi$.
   - (ii) Let $A$ be a set and suppose that for each $m \in A$ there are $v_m \in C(K)$ harmonic in $O$, a linear map $L_m : C(\partial K) \to \mathbb{R}$ and a real number $c_m \ge 0$ such that $|L_m(\psi)| \le c_m\max|\psi|$ for all $\psi \in C(\partial K)$, and such that $L_m$ takes the value $1$ at the boundary values of $v_m$ and $0$ at those of $v_l$ for $l \ne m$. Suppose that for every $\varepsilon > 0$ some finite linear combination $\psi$ of the boundary values of the $v_m$ satisfies $\max|\varphi - \psi| \le \varepsilon$. Then $\varphi$ is solvable. If moreover a nonempty $D \subseteq K$ satisfies $T_D = \sum_{m \in A} c_m\sup_D|v_m| < \infty$, then $u_\varphi = \sum_{m \in A} L_m(\varphi)v_m$ at every point of $D$, with absolute convergence, and $\sup_D|u_\varphi - \sum_{m \in F}L_m(\varphi)v_m| \le \max|\varphi|\sum_{m \in A - F}c_m\sup_D|v_m|$ for every finite $F \subseteq A$.
   - (iii) If in (ii) $D \subseteq O$ is open and $(F_i)$ is an increasing sequence of finite subsets of $A$ with union $A$, then the partial derivatives of any order of $\sum_{m \in F_i}L_m(\varphi)v_m$ converge to those of $u_\varphi$ uniformly on every compact subset of $D$.
2. (**Rectangle with data on four sides**) Let $a, c > 0$ and $K = [0, a] \times [0, c]$. Every $\psi \in C(\partial K)$ is solvable. If $\ell(x, y) = \alpha + \beta x + \gamma y + \delta xy$ agrees with $\psi$ at the four corners, then $u_\psi$ is the sum of $\ell$ and the four solutions whose boundary values are $\psi - \ell$ on one side and $0$ on the other three. For the data $h(x) = \psi(x, c) - \ell(x, c)$ on the top side $y = c$, with $|h| \le B$ and $q_m = \frac{2}{a}\int_0^ah(x)\sin\frac{m\pi x}{a}\,dx$, the solution for $0 \le y < c$ is $\sum_{m=1}^{\infty} q_m\frac{\sinh(m\pi y/a)}{\sinh(m\pi c/a)}\sin\frac{m\pi x}{a}$, and it differs from the sum of the first $M$ terms by at most $2Bq^{M+1}/(1 - q)$ with $q = \exp(-\pi(c - y)/a)$.
3. (**Neumann problem on a rectangle**) Let $a, b > 0$, $R = (0, a) \times (0, b)$ and let $h : [0, a] \to \mathbb{R}$ be continuous. Consider functions $u$ that are continuous on $\overline{R}$ and harmonic in $R$, whose first partial derivatives extend continuously to $\overline{R}$, and which satisfy $\partial_xu(0, y) = \partial_xu(a, y) = 0$, $\partial_yu(x, 0) = 0$, $\partial_yu(x, b) = h(x)$.
   - (i) If such a $u$ exists, then $\int_0^ah = 0$. Two solutions differ by a constant.
   - (ii) Let $h_m = \frac{2}{a}\int_0^ah(x)\cos\frac{m\pi x}{a}\,dx$. If $h_0 = 0$ and $\sum_{m=1}^{\infty}|h_m| < \infty$, then the solutions are exactly $u(x, y) = C + \sum_{m=1}^{\infty}\frac{a\,h_m}{m\pi}\cdot\frac{\cosh(m\pi y/a)}{\sinh(m\pi b/a)}\cos\frac{m\pi x}{a}$ with $C$ real. This series and the series of its first partial derivatives converge absolutely and uniformly on $\overline{R}$.
4. (**Data with jumps**) Let $n \ge 2$, let $A_1, \dots, A_q$ be affine subspaces of $\mathbb{R}^n$ of dimension $n - 2$ (points if $n = 2$), $A = A_1 \cup \dots \cup A_q$, and $A \cap O = \emptyset$. Let $d_i(x)$ be the distance from $x$ to $A_i$ and let $d > 0$ satisfy $d_i \le d$ on $K$ for all $i$. For $x \in K - A$ put $V(x) = \sum_{i=1}^{q}\ln(d/d_i(x))$.
   - (i) If $u, w : K - A \to \mathbb{R}$ are bounded and continuous, harmonic in $O$, and equal on $\partial K - A$, then $u = w$ on $K - A$.
   - (ii) Suppose that every element of $C(\partial K)$ is solvable. If $\psi : \partial K - A \to \mathbb{R}$ is continuous with $|\psi| \le B$, there is exactly one function $u$ that is bounded and continuous on $K - A$, harmonic in $O$, and equal to $\psi$ on $\partial K - A$; it satisfies $|u| \le B$. It is called the **bounded solution** with data $\psi$.
   - (iii) In (ii), if $0 < \delta < d$ and $\varphi \in C(\partial K)$ satisfies $|\varphi| \le B$ and $\varphi(y) = \psi(y)$ at every $y \in \partial K$ with $d_i(y) \ge \delta$ for all $i$, then $|u_\varphi - u| \le \frac{2B}{\ln(d/\delta)}V$ on $K - A$.
:::

## 직관

직사각형 $[0, a] \times [0, c]$의 윗변에만 자료가 있고 나머지 세 변에서 $0$이라 합시다. $u = X(x)Y(y)$를 방정식에 넣고 $XY$로 나누면 $X''/X = -Y''/Y$입니다. 왼쪽은 $x$만의 식이고 오른쪽은 $y$만의 식이므로 둘은 상수여야 합니다. 이 상수를 $-\lambda$라 하면 $X'' = -\lambda X$, $Y'' = \lambda Y$입니다.

어느 쪽을 먼저 풀까요? 두 끝의 조건이 모두 $0$인 $x$ 방향입니다. $X(0) = X(a) = 0$이고 $0$이 아닌 $X$는 $\lambda = (m\pi/a)^2$일 때의 $\sin(m\pi x/a)$뿐입니다. $y$ 방향은 아래 끝의 조건만 $0$이므로 $Y$는 $\sinh(m\pi y/a)$의 상수배입니다. 자료가 있는 방향을 먼저 풀려고 하면 상수를 정할 조건이 모자랍니다.

이 계산은 해의 후보를 찾아 줄 뿐입니다. 나뉜 해를 무한히 더한 것이 윗변에서 정말 $h$와 같은지가 남습니다. 연속이기만 한 $h$의 사인 급수는 점마다 수렴하지 않을 수도 있어서, 급수에 $y = c$를 넣어서는 확인할 수 없습니다. 그래서 순서를 바꿉니다. 먼저 $h$를 사인의 **유한 합** $\psi$로 고르게 어림합니다. 유한 합의 해는 눈으로 확인됩니다. 경계에서 $\varepsilon$만큼 가까우면 최대 원리에 의해 안에서도 $\varepsilon$만큼 가까우므로 극한이 해이고, 그 극한의 계수는 $h$의 계수입니다. 이것이 (1)이고, 상자와 원기둥과 공에서 그대로 되풀이해 씁니다.

자료가 모서리에서 뛰면 경계까지 연속인 해는 없습니다. 그래도 유계인 해는 하나뿐입니다. 평면의 점 하나, 공간의 직선 하나처럼 차원이 둘 낮은 집합은, 유계인 조화함수가 알아차리기에 너무 작기 때문입니다. 그것을 재는 도구가 그 집합에서 무한히 커지는 조화함수 $\ln(1/d_i)$입니다.

## 왜 올바른가

풀리는 함수의 일차결합은 풀리고, $u_{\alpha\varphi + \beta\psi} = \alpha u_\varphi + \beta u_\psi$입니다. 또 풀리는 $\psi$, $\chi$에서 콤팩트 집합의 최대 원리의 (4)에 의해 $|u_\psi - u_\chi| \le \max|\psi - \chi|$입니다.

**(1)의 (i).** 풀리는 함수 전체의 집합을 $\mathcal{S}$라 하고, $\psi \in \mathcal{S}$에서 $\eta(\psi) = \max|\varphi - \psi|$라 합시다. $x \in K$에서
$$
u(x) = \sup_{\psi \in \mathcal{S}}\bigl(u_\psi(x) - \eta(\psi)\bigr)
$$
로 둡니다. $\chi \in \mathcal{S}$를 하나 고정하면 모든 $\psi \in \mathcal{S}$에서
$$
\begin{aligned}
&u_\psi(x) - \eta(\psi) \\
&\ \le u_\chi(x) + \max|\psi - \chi| - \eta(\psi) \\
&\ \le u_\chi(x) + \eta(\chi)
\end{aligned}
$$
이므로 상한은 유한하고 $u(x) \le u_\chi(x) + \eta(\chi)$입니다. $\psi = \chi$로 두면 $u(x) \ge u_\chi(x) - \eta(\chi)$입니다. 따라서 모든 $\chi \in \mathcal{S}$에서
$$
\sup_K|u - u_\chi| \le \eta(\chi) \qquad (\mathrm{A})
$$
입니다. 가정에 의해 $\eta(\chi)$는 얼마든지 작게 할 수 있습니다. $u$는 연속함수로 고르게 어림되므로 연속이고, $\partial K$에서 $|u - \varphi| \le 2\eta(\chi)$이므로 $u = \varphi$입니다. $C(p, r) \subseteq O$, $r > 0$이면 $u_\chi$의 평균값 성질([[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (3))과 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (1)에서 $|u(p) - M_{u,p}(r)| \le 2\eta(\chi)$이므로 $u(p) = M_{u,p}(r)$입니다. [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (4)에 의해 $u$는 $O$에서 조화입니다. 곧 $u = u_\varphi$이고, (A)가 구하는 어림입니다.

**(1)의 (ii).** $v_m$의 경계값은 풀리고 그 해는 $v_m$이므로 (i)에 의해 $\varphi$는 풀립니다. $T_D < \infty$라 합시다. $|L_m(\varphi)v_m| \le \max|\varphi|\,c_m\sup_D|v_m|$이므로 합은 $D$의 모든 점에서 절대수렴합니다. $\varepsilon > 0$에 대하여 유한집합 $G \subseteq A$와 일차결합 $\psi = \sum_{m \in G}t_mv_m|_{\partial K}$를 $\max|\varphi - \psi| \le \varepsilon$이 되게 잡습니다. $L_m(\psi)$는 $m \in G$이면 $t_m$이고 아니면 $0$입니다. $G \subseteq F$인 유한집합 $F$에서 $u_\psi = \sum_{m \in F}L_m(\psi)v_m$이므로 $D$에서
$$
\begin{aligned}
&\Bigl|u_\varphi - \sum_{m \in F}L_m(\varphi)v_m\Bigr| \\
&\le |u_\varphi - u_\psi| + \sum_{m \in F}|L_m(\psi - \varphi)||v_m| \\
&\le \varepsilon + \varepsilon T_D
\end{aligned}
$$
입니다. $F$를 키우면 왼쪽은 $u_\varphi$와 전체 합의 차로 가므로 그 차는 $\varepsilon(1 + T_D)$ 이하이고, $\varepsilon$은 임의입니다. 나머지의 어림은 $m \in A - F$인 항의 크기를 더한 것입니다.

**(1)의 (iii).** $T_D < \infty$이므로 [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수와 유한 부분합]]의 (4)에 의해 (ii)의 나머지의 어림은 $F = F_i$에서 $i$가 커질 때 $0$으로 갑니다. 조화함수의 열이 $D$에서 고르게 수렴하므로 공의 푸아송 핵의 (5)를 씁니다.

**(2) 직사각형.** [[dirichlet-problem-on-a-rectangle|직사각형의 디리클레 문제]]의 (3)에 의해 모든 $\psi$가 풀리고, 그 (4)에 의해 $\ell$이 하나 있습니다. $\psi - \ell$은 네 꼭짓점에서 $0$이므로, 한 변에서 $\psi - \ell$이고 나머지에서 $0$인 함수는 $\partial K$에서 연속입니다. 네 함수의 합은 $\psi - \ell$이고, 경계값이 같은 해는 하나이므로 해의 합도 그렇습니다. 윗변의 식은 그 항목의 (2)를 $(x, y)$ 대신 $(\pi x/a, \pi(c - y)/a)$로 옮긴 것입니다. 상수배와 뒤집기로 옮겨도 조화입니다([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)).

**(3)의 (i).** $u$가 해이고 $0 < s < \frac{1}{2}\min(a, b)$라 합시다. $[s, a - s] \times [s, b - s]$에서 $\partial_x\partial_xu + \partial_y\partial_yu = 0$을 적분합니다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (2)로 첫 항은 $x$부터, 둘째 항은 $y$부터 적분하고 [[fundamental-theorem-of-calculus-second-form|미적분학의 기본정리]]를 쓰면
$$
\begin{aligned}
0 &= \int_s^{b-s}\bigl(\partial_xu(a - s, y) \\
&\qquad\qquad - \partial_xu(s, y)\bigr)dy \\
&\quad + \int_s^{a-s}\bigl(\partial_yu(x, b - s) \\
&\qquad\qquad - \partial_yu(x, s)\bigr)dx
\end{aligned}
$$
입니다. 늘인 편도함수는 콤팩트 집합 $\overline{R}$에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로 $s \to 0$에서 오른쪽은 $\int_0^a h$로 갑니다. 그래서 $\int_0^ah = 0$입니다.

$w$가 두 해의 차라 합시다. $w\operatorname{grad}w$의 발산은 $\lVert\operatorname{grad}w\rVert^2 + w\operatorname{lap}w = \lVert\operatorname{grad}w\rVert^2$입니다. 같은 계산을 하면 작은 직사각형 위의 $\lVert\operatorname{grad}w\rVert^2$의 적분은 네 변의 적분의 합이고, 거기서 적분하는 함수는 $w$와 법선 방향 편도함수의 곱이므로 $s \to 0$에서 $0$으로 갑니다. 한편 이 적분은 $s$가 작아질수록 커지거나 그대로이고 $0$ 이상이므로 모두 $0$입니다. 연속함수 $\lVert\operatorname{grad}w\rVert^2$은 $R$에서 $0$이고, $R$는 연결이므로 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (4)에 의해 $w$는 상수입니다.

**(3)의 (ii).** $\mu = m\pi/a$라 합시다. $0 \le y \le b$에서 $\cosh(\mu y) \le \cosh(\mu b)$, $0 \le \sinh(\mu y) \le \sinh(\mu b)$이고, $\cosh/\sinh$는 $(0, \infty)$에서 감소하므로 $\cosh(\mu b)/\sinh(\mu b) \le \kappa = \cosh(\pi b/a)/\sinh(\pi b/a)$입니다. 그래서 $m$번째 항, 그 $x$에 대한 편도함수, $y$에 대한 편도함수의 크기는 $\overline{R}$에서 차례로
$$
\frac{a\kappa|h_m|}{m\pi}, \qquad \kappa|h_m|, \qquad |h_m|
$$
이하이고, 셋의 급수는 모두 수렴합니다. [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (3)에 의해 합은 $R$에서 연속미분가능하고 항마다 미분해도 됩니다. 미분한 급수도 $\overline{R}$에서 고르게 수렴하므로 그 합이 편도함수를 $\overline{R}$의 연속함수로 늘인 것입니다. 부분합은 조화이므로 공의 푸아송 핵의 (5)에 의해 합은 $R$에서 조화입니다.

$x = 0$과 $x = a$에서는 $\sin(\mu x) = 0$이고, $y = 0$에서는 $\sinh(\mu y) = 0$입니다. $y = b$에서 $y$에 대한 편도함수는 $\sum_{m=1}^{\infty}h_m\cos(m\pi x/a)$입니다. $t \in [0, \pi]$에서 $\tilde{\varphi}(t) = h(at/\pi)$로 두고 짝인 $2\pi$-주기함수로 늘이면 연속이고, [[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]의 (4)에 의해 그 계수는 $h_m$과 $0$입니다. 계수의 급수가 절대수렴하므로 [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 (5)에 의해 합은 $\tilde{\varphi}$이고, $h_0 = 0$이므로 위의 급수는 $h(x)$입니다. 나머지 해는 (i)에 의해 상수만큼 다릅니다.

**(4)의 준비.** $A_i$의 점 $a_i$를 잡고, $A_i$의 방향의 직교여공간(2차원)으로의 [[orthogonal-projection|직교사영]]을 $P$라 하면 $s(x) = d_i(x)^2 = \lVert P(x - a_i)\rVert^2$입니다. $P$는 대칭이고 $P^2 = P$이며 대각합이 $2$이므로 $\operatorname{grad}s = 2P(x - a_i)$, $\lVert\operatorname{grad}s\rVert^2 = 4s$, $\operatorname{lap}s = 4$입니다. 따라서 $A_i$ 밖에서
$$
\begin{aligned}
\operatorname{lap}\ln s &= \frac{\operatorname{lap}s}{s} - \frac{\lVert\operatorname{grad}s\rVert^2}{s^2} \\
&= \frac{4}{s} - \frac{4}{s} = 0
\end{aligned}
$$
이고, $V = \sum_i\bigl(\ln d - \frac{1}{2}\ln d_i^2\bigr)$은 $A$ 밖에서 조화입니다. $K - A$에서 모든 항이 $0$ 이상이므로 $V \ge 0$입니다.

$0 < \eta < d$에 대하여 $K_\eta = \{x \in K : \text{모든 } i\text{에서 } d_i(x) \ge \eta\}$라 합시다. 콤팩트이고 $A$와 만나지 않습니다. $K_\eta$의 점이 $O$의 점이고 모든 $d_i$가 $\eta$보다 크면 $K_\eta$의 내부의 점이므로,
$$
\begin{aligned}
&\partial K_\eta\text{의 점은 } \partial K\text{의 점이거나} \\
&\text{어떤 } d_i = \eta\text{인 점이다} \qquad (\mathrm{B})
\end{aligned}
$$
입니다. 뒤의 경우 $V \ge \ln(d/\eta)$입니다. 또 $K_\eta$의 내부는 $O$에 포함됩니다.

**(4)의 (i).** $|u - w| \le B'$이라 하고 $x_0 \in K - A$를 고정합시다. $x_0 \in K_\eta$인 작은 $\eta$에서 함수 $\pm(u - w) - \frac{B'}{\ln(d/\eta)}V$는 $K_\eta$에서 연속이고 그 내부에서 조화이며, (B)에 의해 $\partial K_\eta$에서 $0$ 이하입니다. 최대 원리에 의해 $|u(x_0) - w(x_0)| \le B'V(x_0)/\ln(d/\eta)$이고, $\eta \to 0$에서 오른쪽은 $0$으로 갑니다.

**(4)의 (ii)와 (iii).** 먼저 비교를 하나 합니다. $\varphi, \chi \in C(\partial K)$의 크기가 $B$ 이하이고, 모든 $d_i(y) \ge \delta$인 $y \in \partial K$에서 $\varphi(y) = \chi(y)$라 합시다. $0 < \eta \le \delta$일 때 $K_\eta$의 경계에서는 $\varphi = \chi$인 $\partial K$의 점이거나 어떤 $d_i \le \delta$이고, 뒤의 경우 $V \ge \ln(d/\delta)$입니다. $|u_\varphi - u_\chi| \le 2B$이므로 (i)과 같은 논법으로, 그리고 $\eta$가 임의로 작으므로 $K - A$ 전체에서
$$
|u_\varphi - u_\chi| \le \frac{2B}{\ln(d/\delta)}V \qquad (\mathrm{C})
$$
입니다.

자연수 $j$와 $y \in \partial K - A$에서
$$
\begin{aligned}
&\varphi_j(y) = \psi(y) \\
&\ \cdot \prod_{i=1}^{q}\min\Bigl(1, \max\Bigl(0, \frac{j\,d_i(y)}{d} - 1\Bigr)\Bigr)
\end{aligned}
$$
로, $\partial K \cap A$에서 $0$으로 둡니다. 어떤 $d_i(y) \le d/j$이면 $\varphi_j(y) = 0$이므로 $\varphi_j$는 $\partial K$에서 연속이고, $|\varphi_j| \le B$이며, 모든 $d_i(y) \ge 2d/j$이면 $\varphi_j(y) = \psi(y)$입니다. $j, l \ge J > 2$이면 (C)를 $\delta = 2d/J$로 써서
$$
|u_{\varphi_j} - u_{\varphi_l}| \le \frac{2B}{\ln(J/2)}V
$$
입니다. $V$는 $K_\eta$마다 유계이므로 $(u_{\varphi_j})$는 $K_\eta$마다 고르게 수렴합니다. $K - A$의 점마다 그 점에 가까운 $K$의 점을 모두 포함하는 $K_\eta$가 있으므로 극한 $u$는 $K - A$에서 연속입니다. $O$에 포함되는 콤팩트 집합은 $A$와 만나지 않아 어떤 $K_\eta$에 들므로 공의 푸아송 핵의 (5)에 의해 $u$는 $O$에서 조화입니다. 최대 원리의 (3)에서 $|u_{\varphi_j}| \le B$이므로 $|u| \le B$이고, $y \in \partial K - A$이면 큰 $j$에서 $\varphi_j(y) = \psi(y)$이므로 $u(y) = \psi(y)$입니다. 유일성은 (i)입니다.

(iii)의 $\varphi$와 $2d/j \le \delta$인 $\varphi_j$는 모든 $d_i(y) \ge \delta$인 점에서 $\psi$와 같으므로 (C)가 성립하고, $j$를 키우면 (iii)입니다.

## 예시와 반례

:::example[처음부터 끝까지 푼 예]
$K = [0, \pi] \times [0, 1]$에서 윗변 $y = 1$의 값이 $x(\pi - x)$이고 나머지 세 변에서 $0$인 해를 구합니다.

첫째, 자료가 있는 면은 하나입니다. 둘째, 윗변의 두 끝에서 자료가 $0$이므로 뺄 것이 없습니다. 셋째, $u = X(x)Y(y)$에서 $X'' = -\lambda X$, $Y'' = \lambda Y$입니다. 넷째, $X(0) = X(\pi) = 0$에서 $\lambda = m^2$, $X = \sin(mx)$입니다. 다섯째, $Y(0) = 0$, $Y(1) = 1$에서 $Y = \sinh(my)/\sinh(m)$입니다. 여섯째, 부분적분을 두 번 하면
$$
\begin{aligned}
q_m &= \frac{2}{\pi}\int_0^\pi x(\pi - x)\sin(mx)\,dx \\
&= \frac{4(1 - (-1)^m)}{\pi m^3}
\end{aligned}
$$
이므로 짝수 $m$은 빠지고
$$
\begin{aligned}
&u(x, y) \\
&\ = \frac{8}{\pi}\sum_{m\text{ 홀수}}\frac{\sinh(my)}{m^3\sinh(m)}\sin(mx)
\end{aligned}
$$
입니다. 일곱째, (2)에 의해 이것이 해입니다. 점 $(\pi/2, 1/2)$에서 첫 항은 $\frac{4}{\pi\cosh(1/2)} \approx 1.1291$이고 둘째 항은 $-\frac{4}{27\pi\cosh(3/2)} \approx -0.0200$입니다. 홀수 넷까지의 합은 약 $1.1105$입니다.
:::

:::example[윗변에서만 1인 정사각형]
$K = [0, 1]^2$의 윗변에서 $1$, 나머지 세 변에서 $0$인 자료는 위쪽 두 꼭짓점에서 뜁니다. $A$를 네 꼭짓점으로 두고 (4)의 유계인 해 $u$를 봅니다. 정사각형을 $90$도씩 돌린 네 해의 합은 꼭짓점을 뺀 경계에서 $1$이고 유계이므로 (4)의 (i)에 의해 상수 $1$입니다. 중심에서는 네 값이 같으므로 $u(\frac{1}{2}, \frac{1}{2}) = \frac{1}{4}$입니다.

급수로도 봅시다. (4)의 (iii)에 의해 연속인 자료 $\varphi_j$의 해는 $u$로 가고, $\varphi_j$의 사인 계수는 $2\int_0^1\sin(m\pi x)\,dx$로 갑니다. 이 값은 홀수 $m$에서 $\frac{4}{m\pi}$이고 짝수 $m$에서 $0$입니다. (2)의 나머지의 어림이 $j$에 상관없으므로 $0 \le y < 1$에서
$$
\begin{aligned}
&u(x, y) \\
&\ = \sum_{m\text{ 홀수}}\frac{4}{m\pi}\cdot\frac{\sinh(m\pi y)}{\sinh(m\pi)}\sin(m\pi x)
\end{aligned}
$$
입니다. 중심에서 첫 항은 약 $0.2537$이고, 더해 가면 $0.25$로 갑니다.
:::

:::example[노이만 자료]
$a = b = \pi$이고 $h(x) = x - \frac{\pi}{2}$라 합시다. $\int_0^\pi h = 0$입니다. 부분적분하면 $h_m = \frac{2}{\pi}\cdot\frac{(-1)^m - 1}{m^2}$이므로 홀수 $m$에서 $-\frac{4}{\pi m^2}$이고 짝수에서 $0$입니다. $\sum|h_m| < \infty$이므로 (3)에 의해
$$
\begin{aligned}
&u(x, y) = C \\
&\ - \frac{4}{\pi}\sum_{m\text{ 홀수}}\frac{\cosh(my)}{m^3\sinh(m\pi)}\cos(mx)
\end{aligned}
$$
입니다. $C = 0$으로 두면 윗변의 두 끝 $(0, \pi)$와 $(\pi, \pi)$에서의 값은 약 $-1.3439$와 $1.3439$입니다. 오른쪽 위로 흘러 들어온 것이 왼쪽 위로 나가므로 값이 왼쪽에서 오른쪽으로 커집니다.
:::

:::counterexample[양립 조건이 깨진 노이만 자료]
같은 정사각형에서 $h = 1$이면 $\int_0^\pi h = \pi \ne 0$이므로 (3)의 (i)에 의해 해가 없습니다. 절차에서는 $m = 0$인 항이 막힙니다. 이때 고유함수는 상수이고 $Y'' = 0$, $Y'(0) = 0$이므로 $Y$도 상수여서, $Y'(\pi) = 1$로 맞출 수 없습니다.
:::

:::counterexample[유계라는 조건을 뺄 때]
$K$가 평면의 닫힌 단위원판이고 $A = \{(1, 0)\}$이라 합시다. 원판의 푸아송 핵
$$
w(x) = \frac{1 - \lVert x \rVert^2}{(x_1 - 1)^2 + x_2^2}
$$
은 안에서 조화이고 원의 나머지 점에서 $0$이지만 $0$이 아닙니다. $(1, 0)$에 가까운 점 $(1 - s, 0)$에서 값이 $\frac{2 - s}{s}$로 커지므로 유계가 아닙니다. (4)의 (i)에서 유계라는 가정이 필요합니다.
:::

:::counterexample[일차원에서는 점이 작지 않다]
$K = [0, 1]$, $A = \{0\}$이면 $0$과 $1 - x$는 모두 $(0, 1]$에서 유계이고 조화이며 $x = 1$에서 $0$입니다. $n = 1$에서는 점의 차원이 하나 낮을 뿐이라 (4)와 같은 진술이 성립하지 않습니다.
:::

:::remark[L자 영역]
정사각형에서 작은 정사각형을 도려낸 L자 영역에서는 안쪽 꼭짓점을 지나는 직선이 영역을 가로지릅니다. $\sin(m\pi x/a)Y(y)$ 꼴의 함수가 도려낸 변의 조건까지 맞추도록 할 수 없으므로 넷째 단계가 시작되지 않습니다. 경계가 좌표면의 조각이라는 것만으로는 모자라고, 영역 전체가 좌표마다의 구간의 곱이어야 합니다.
:::

## 확인 질문

:::check[$[0, \pi] \times [0, 1]$에서 네 변의 자료가 모두 $x + y$이면 급수를 몇 개 더해야 합니까?]
하나도 필요 없습니다. 꼭짓점을 맞추는 $\ell(x, y) = x + y$가 이미 네 변 전체의 자료와 같으므로 $u = x + y$입니다. 둘째 단계를 먼저 하지 않으면 급수 네 개를 계산해 $x + y$를 얻게 됩니다.
:::

:::check[(1)의 (ii)에서 자료가 연속이기만 해도 안쪽에서 급수가 빠르게 수렴하는 까닭은 무엇입니까?]
계수에 대해 아는 것은 $|L_m(\varphi)| \le c_m\max|\varphi|$뿐이어서 계수 자체는 작아지지 않을 수도 있습니다. 작아지는 것은 $v_m$입니다. 자료가 있는 면에서 떨어진 $D$에서는 $v_m$이 지수로 작아져 $T_D$가 유한해집니다. (2)에서는 $\sinh(m\pi y/a)/\sinh(m\pi c/a) \le \exp(-m\pi(c - y)/a)$가 그 구실을 합니다.
:::
