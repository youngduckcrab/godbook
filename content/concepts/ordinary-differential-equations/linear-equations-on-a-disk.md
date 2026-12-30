---
title: 원판 위의 선형 미분방정식
title_en: Linear Differential Equations on a Disk
aliases: [복소 변수의 선형 미분방정식, 원판 위의 선형 연립방정식, linear differential equation on a disk]
kind: theorem
field: ordinary-differential-equations
msc: ["34M03", "30B10"]
level: undergrad
summary: 계수가 원판 위의 정칙함수인 선형 연립 미분방정식은 중심에서의 값마다 그 원판 전체에서 정칙인 해를 정확히 하나 갖는다. 해의 멱급수 계수를 점화식으로 구하고 크기를 어림해 수렴을 보인다. 작은 원판에서 구한 해는 큰 원판의 해로 늘어난다.
requires: [complex-derivative, complex-plane-as-metric-space, complex-power-series, radius-of-convergence-of-complex-power-series, complex-power-series-is-holomorphic, holomorphic-functions-have-power-series, taylor-coefficients-of-complex-power-series, cauchy-product-of-complex-series, zero-derivative-on-a-region, identity-theorem, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, recursion-theorem]
proof: full
sources:
  - ref: dyckerhoff-inverse-differential-galois
    loc: "2절 Basic Picard-Vessiot theory, Theorem 2.8 의 증명, 식 (2), pp.7–8"
    checked: original
    note: "출처는 형식적 멱급수의 환에서 같은 꼴의 점화식 (2)로 기본해 행렬을 만들고, 수렴은 다루지 않는 자리이다. 이 항목은 계수가 복소평면의 원판에서 정칙인 경우에 그 점화식의 해가 같은 원판에서 수렴한다는 것을 계수의 어림으로 증명한다."
  - ref: khovanskii-comments-on-ritt
    loc: "2.2.3절, p.5"
    checked: original
    note: "출처는 선형 미분방정식의 해의 싹이 계수의 극을 지나지 않는 길을 따라 해석적으로 연장된다는 것을 증명 없이 적는다. (3)과 (4)의 (ii)는 길 대신 원판에서 이 사실을 말한다."
  - ref: singer-differential-galois
    loc: "1.4절, Example 1.4.4 (Airy Equation), p.28"
    checked: original
    note: "예시 'y'' = zy 의 계수'의 방정식이다. 출처는 무한대에서의 형식적인 해를 다루고, 이 항목은 0 을 중심으로 한 멱급수를 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토(줄 단위 재독, 인용 번호 대조, 경계값 대입)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
정칙함수, 정함수, $f'$은 [[complex-derivative|복소 미분]]의 것이고, 열린 공 $B(a, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 행렬과 열은 [[matrix-over-a-ring|환 위의 행렬]], 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다. $n$은 자연수이고 $a$는 복소수이다. $B$는 $R > 0$인 실수 $R$에 대한 $B(a, R)$이거나 $\mathbb{C}$이다. 두 경우 모두 $B$를 $a$를 **중심으로 하는 원판**이라 부른다.

열린집합 $U \subseteq \mathbb{C}$에서 $M_{n \times n}(\mathbb{C})$나 $\mathbb{C}^n$으로 가는 함수는 모든 성분이 $U$ 위의 정칙함수일 때 **정칙**이라 하고, 성분마다 미분한 함수를 $Y'$으로 쓴다. $A : B \to M_{n \times n}(\mathbb{C})$가 정칙이라 하자. $U \subseteq B$가 열린집합일 때, $U$ 위의 $Y' = AY$의 **해**는 모든 $z \in U$에서 $Y'(z) = A(z)Y(z)$인 정칙인 $Y : U \to \mathbb{C}^n$이다.

다음이 성립한다.

1. (초깃값 하나에 해 하나) $v \in \mathbb{C}^n$이면 $B$ 위의 $Y' = AY$의 해 $Y$로서 $Y(a) = v$인 것이 정확히 하나 있다.
2. (기본해 행렬) 정칙인 $F : B \to M_{n \times n}(\mathbb{C})$로서 모든 $z \in B$에서 $F'(z) = A(z)F(z)$이고 $F(a) = I_n$인 것이 정확히 하나 있다. 모든 $z \in B$에서 $F(z)$는 가역이다. $B$ 위의 해는 정확히, $v \in \mathbb{C}^n$에 대하여 $z$에서의 값이 $F(z)v$인 함수이다.
3. (작은 원판에서 큰 원판으로) $s > 0$이고 $B_1 = B(b, s) \subseteq B$이며 $Y_1$이 $B_1$ 위의 $Y' = AY$의 해이면, 모든 $z \in B_1$에서 $Y(z) = Y_1(z)$인 $B$ 위의 해 $Y$가 정확히 하나 있다. 특히 $A$의 성분이 모두 정함수이면 작은 원판의 해는 $\mathbb{C}$ 전체의 해의 제한이다.
4. ($n$계 방정식) $a_0, \dots, a_{n-1} : B \to \mathbb{C}$가 정칙함수라 하고, 열린집합 $U \subseteq B$ 위의 정칙함수 $y$에 대한 방정식
   $$
   \begin{aligned}
   &y^{(n)} + a_{n-1}y^{(n-1)} \\
   &\quad + \cdots + a_0y = 0
   \end{aligned}
   $$
   을 생각하자.
   - (i) $v_0, \dots, v_{n-1} \in \mathbb{C}$이면 $0 \le k \le n - 1$인 모든 $k$에서 $y^{(k)}(a) = v_k$인 $B$ 위의 해 $y$가 정확히 하나 있다.
   - (ii) $B_1$이 (3)의 것이고 $y_1$이 $B_1$ 위의 해이면, $B_1$에서 $y_1$과 같은 $B$ 위의 해가 정확히 하나 있다.
:::

:::english
Let $n$ be a natural number and $a$ a complex number. Let $B$ be $B(a, R)$ for a real number $R > 0$, or $\mathbb{C}$; in both cases $B$ is called a **disk centred at** $a$.

A function from an open set $U \subseteq \mathbb{C}$ to $M_{n \times n}(\mathbb{C})$ or $\mathbb{C}^n$ is **holomorphic** if all its components are holomorphic on $U$, and $Y'$ is the function obtained by differentiating each component. Let $A : B \to M_{n \times n}(\mathbb{C})$ be holomorphic. For an open set $U \subseteq B$, a **solution** of $Y' = AY$ on $U$ is a holomorphic $Y : U \to \mathbb{C}^n$ with $Y'(z) = A(z)Y(z)$ for all $z \in U$.

The following hold.

1. (One solution for each initial value) If $v \in \mathbb{C}^n$, there is exactly one solution $Y$ of $Y' = AY$ on $B$ with $Y(a) = v$.
2. (Fundamental solution matrix) There is exactly one holomorphic $F : B \to M_{n \times n}(\mathbb{C})$ with $F'(z) = A(z)F(z)$ for all $z \in B$ and $F(a) = I_n$. The matrix $F(z)$ is invertible for all $z \in B$. The solutions on $B$ are exactly the functions with value $F(z)v$ at $z$, for $v \in \mathbb{C}^n$.
3. (From a small disk to a large one) If $s > 0$, $B_1 = B(b, s) \subseteq B$ and $Y_1$ is a solution of $Y' = AY$ on $B_1$, there is exactly one solution $Y$ on $B$ with $Y(z) = Y_1(z)$ for all $z \in B_1$. In particular, if all entries of $A$ are entire, a solution on a small disk is the restriction of a solution on all of $\mathbb{C}$.
4. (Equations of order $n$) Let $a_0, \dots, a_{n-1} : B \to \mathbb{C}$ be holomorphic and consider, for a holomorphic function $y$ on an open set $U \subseteq B$, the equation
   $$
   \begin{aligned}
   &y^{(n)} + a_{n-1}y^{(n-1)} \\
   &\quad + \cdots + a_0y = 0.
   \end{aligned}
   $$
   - (i) If $v_0, \dots, v_{n-1} \in \mathbb{C}$, there is exactly one solution $y$ on $B$ with $y^{(k)}(a) = v_k$ for all $k$ with $0 \le k \le n - 1$.
   - (ii) If $B_1$ is as in (3) and $y_1$ is a solution on $B_1$, there is exactly one solution on $B$ equal to $y_1$ on $B_1$.
:::

## 직관

멱급수로 해를 찾는 일은 사다리를 오르는 것과 비슷합니다. $Y' = AY$에 멱급수를 넣으면 $k + 1$번째 계수가 그 앞의 계수들로 정해집니다. 첫 계수, 곧 중심에서의 값만 주면 나머지는 하나씩 저절로 나옵니다.

남는 물음은 이렇게 만든 멱급수가 어디까지 수렴하느냐입니다. 비선형 방정식 $y' = y^2$의 해 $\dfrac{1}{1 - z}$은 방정식에 아무 나쁜 점이 없는데도 $z = 1$에서 무너집니다. 선형 방정식에서는 그런 일이 없고, 해는 계수 $A$가 정칙인 원판 전체에서 정칙입니다. 까닭은 점화식의 왼쪽에 있는 $k + 1$입니다. $k$가 커지면 이 수가 $A$의 크기에서 오는 상수를 이깁니다.

(3)은 해가 원판 안의 작은 원판에서만 주어져도 이미 전체가 정해져 있다는 말입니다.

## 증명

:::idea
$A$와 $Y$를 $a$를 중심으로 멱급수로 펴면 $Y' = AY$는 계수의 점화식이 된다. 유일성은 계수의 유일성이다. 존재는 점화식으로 만든 계수의 크기를 귀납법으로 어림해 멱급수가 $B$에서 수렴하는 것을 보이면 된다. (2)와 (3)은 유일성을 중심이 다른 원판에 써서 얻는다.
:::

:::hint
$0 < \rho < r$이고 $A$의 $j$번째 계수가 $Mr^{-j}$ 이하라 합시다. $k$번째까지의 계수가 $c\rho^{-k}$ 이하일 때 $k + 1$번째 계수를 어림해 보세요. $k$가 얼마나 크면 같은 꼴의 어림이 이어질까요?
:::

:::proof
$v \in \mathbb{C}^n$과 $M \in M_{n \times n}(\mathbb{C})$의 성분의 절댓값의 합을 $|v|$, $|M|$으로 쓴다. $|v + w| \le |v| + |w|$이고 $|Mv| \le |M||v|$이다.

[[holomorphic-functions-have-power-series|정칙함수의 멱급수 전개]]의 (2)와 (3)에 의해 $A_0, A_1, \dots \in M_{n \times n}(\mathbb{C})$가 있어 모든 $z \in B$에서 성분마다 $A(z) = \sum_{k=0}^{\infty} A_k(z - a)^k$이다.

**1.** *점화식.* $B$ 위의 정칙인 $Y$도 같은 항목에 의해 $Y(z) = \sum_{k=0}^{\infty} y_k(z - a)^k$, $y_k \in \mathbb{C}^n$으로 쓴다. [[complex-power-series-is-holomorphic|복소 멱급수의 항별 미분]]의 (2)에 의해 $Y'(z) = \sum_{k=0}^{\infty} (k + 1)y_{k+1}(z - a)^k$이다. 두 멱급수는 $B$의 점마다 절대수렴하므로([[radius-of-convergence-of-complex-power-series|복소 멱급수의 수렴 반지름]]의 (1), (3)), [[cauchy-product-of-complex-series|복소 급수의 코시 곱]]의 (3)을 성분마다 쓰면 $A(z)Y(z)$는 $k$번째 계수가 $\sum_{j=0}^{k} A_jy_{k-j}$인 멱급수의 합이다. [[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (5)의 (ii)에 의해, $Y$가 해인 것은 정확히 $0$ 이상인 모든 $k$에서
$$
(k + 1)y_{k+1} = \sum_{j=0}^{k} A_jy_{k-j}
$$
일 때이다. $y_0 = Y(a)$이므로 모든 $y_k$가 $Y(a)$로 정해진다. 이것이 유일성이다.

*존재.* $y_0 = v$에서 시작해 위의 점화식으로 $y_1, y_2, \dots$를 정한다. 다음 항이 앞의 모든 항으로 정해지므로, 유한 열 $(y_0, \dots, y_k)$를 값으로 하여 [[recursion-theorem|재귀 정리]]를 쓴다. $0 < \rho$이고 $a + \rho \in B$인 실수 $\rho$를 아무것이나 잡는다. $\rho < r$이고 $a + r \in B$인 실수 $r$이 있다. $A$의 성분의 멱급수는 $a + r$에서 수렴하므로 [[complex-power-series|복소 멱급수]]의 (3)의 (ii)에 의해 그 항이 유계이다. 따라서 모든 $j$에서 $|A_j| \le Mr^{-j}$인 실수 $M \ge 0$이 있다. $q = \rho/r < 1$로 두고, $N(1 - q) \ge M\rho$인 자연수 $N$을 잡아
$$
c = \max_{0 \le j \le N} |y_j|\rho^j
$$
로 둔다. $0$ 이상인 모든 $k$에서 $|y_k| \le c\rho^{-k}$라는 것을 귀납법으로 보인다. $k \le N$이면 $c$를 정한 방법이다. $k \ge N$이고 $k$ 이하의 번호에서 성립하면 점화식에서
$$
\begin{aligned}
&(k + 1)|y_{k+1}| \\
&\quad \le \sum_{j=0}^{k} Mr^{-j} \cdot c\rho^{-(k-j)} \\
&\quad = Mc\rho^{-k}\sum_{j=0}^{k} q^j \\
&\quad \le \frac{Mc\rho^{-k}}{1 - q}
\end{aligned}
$$
이고, $M\rho \le N(1 - q) \le (k + 1)(1 - q)$이므로 $|y_{k+1}| \le c\rho^{-(k+1)}$이다.

따라서 $Y$의 성분마다, 계수가 $y_k$의 그 성분이고 중심이 $a$인 멱급수는 $a + \rho$에서 항이 유계이다. 복소 멱급수의 (4)와 복소 멱급수의 수렴 반지름의 (1), (3)에 의해 그 멱급수는 $|z - a| < \rho$인 모든 $z$에서 수렴한다. $B$의 모든 점 $z$에 대하여 $|z - a| < \rho$이고 $a + \rho \in B$인 $\rho$가 있으므로 멱급수는 $B$에서 수렴하고, 항별 미분의 (2)에 의해 그 합 $Y$는 정칙이다. 점화식이 성립하므로 앞의 계산에 의해 $Y$는 해이고 $Y(a) = v$이다.

**2.** $k$번째 열이 $Y(a) = e_k$인 (1)의 해인 행렬을 $F$라 하면 $F' = AF$이고 $F(a) = I_n$이다. 이런 $F$의 $k$번째 열은 $Y(a) = e_k$인 해이므로 하나뿐이다. $v \in \mathbb{C}^n$이면 $z$에서의 값이 $F(z)v$인 함수는 $a$에서의 값이 $v$인 해이고, (1)에 의해 모든 해가 이 꼴이다.

$w \in B$, $v \in \mathbb{C}^n$이고 $F(w)v = 0$이라 하자. $B(w, s) \subseteq B$인 $s > 0$을 잡으면, $z$에서의 값이 $F(z)v$인 함수를 $B(w, s)$로 제한한 것은 중심 $w$에서의 값이 $0$인 해이다. 영함수도 그런 해이므로 (1)에 의해 $B(w, s)$에서 $F(z)v = 0$이다. $B$는 영역이므로([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)) [[identity-theorem|일치 정리]]의 (3)에 의해 $B$ 전체에서 $F(z)v = 0$이고, 특히 $v = F(a)v = 0$이다. 체 위의 가역행렬의 (4)에 의해 $F(w)$는 가역이다.

**3.** $F$가 (2)의 것일 때 $v = F(b)^{-1}Y_1(b)$로 두고 $z$에서의 값이 $F(z)v$인 함수를 $Y$라 하자. $Y$와 $Y_1$은 $B_1$ 위의 해이고 중심 $b$에서의 값이 같으므로 (1)에 의해 $B_1$에서 같다. $B$ 위의 두 해가 $B_1$에서 같으면 일치 정리의 (3)에 의해 $B$에서 같다.

**4.** $y$가 $U$ 위의 해이면 $Y = (y, y', \dots, y^{(n-1)})$은
$$
A = \begin{pmatrix}
0 & 1 & & \\
& \ddots & \ddots & \\
& & 0 & 1 \\
-a_0 & -a_1 & \cdots & -a_{n-1}
\end{pmatrix}
$$
에 대한 $Y' = AY$의 해이다. 거꾸로 $Y = (Y_1, \dots, Y_n)$이 이 방정식의 해이면 처음 $n - 1$개의 행에서 $Y_{k+1} = Y_1^{(k)}$이고, 마지막 행은 $Y_1$이 $n$계 방정식의 해라는 말이다. 따라서 (i)은 (1)에서, (ii)는 (3)에서 나온다. $n = 1$이면 $A = \begin{pmatrix} -a_0 \end{pmatrix}$이다.
:::

## 예시와 반례

:::example[계수가 상수인 한 변수 방정식]
$n = 1$이고 $A$가 상수 $c$이면 점화식은 $(k + 1)y_{k+1} = cy_k$입니다. $y_0 = 1$이면 $y_k = \dfrac{c^k}{k!}$이고, 해는 $\exp(c(z - a))$입니다. $c = 0$이면 $y_1 = y_2 = \cdots = 0$이고 해는 상수함수입니다.
:::

:::example[y'' = zy 의 계수]
$y'' = zy$를 $a = 0$에서 풀면 $(k + 2)(k + 1)y_{k+2} = y_{k-1}$($k \ge 1$)이고 $y_2 = 0$입니다. $y(0) = 1$, $y'(0) = 0$인 해는
$$
1 + \frac{z^3}{6} + \frac{z^6}{180} + \cdots
$$
로 시작합니다. 계수 $z$가 정함수이므로 (4)에 의해 이 멱급수는 모든 복소수에서 수렴합니다.
:::

:::counterexample[계수가 정칙이 아닌 점을 품는 원판]
$y' = \dfrac{1}{2z}y$를 생각합시다. $a = 1$을 중심으로 하고 $0$을 품지 않는 원판 $B(1, 1)$에서는 (1)에 의해 $y(1) = 1$인 해가 있습니다. $B(1, 2)$에서는 계수가 $0$에서 정해지지 않으므로 (1)을 쓸 수 없습니다. 실제로 $B(1, 2)$ 위의 정칙함수 $y$가 $z \ne 0$에서 $2zy' = y$를 만족하면 $y = 0$입니다. $0$에서의 멱급수의 계수를 $c_k$라 하면 $2kc_k = c_k$이고, $2k = 1$인 정수 $k$는 없기 때문입니다.
:::

## 확인 질문

:::check[중심에서의 값이 0 인 해는 무엇인가?]
영함수뿐입니다. 영함수가 해이고, (1)에 의해 중심에서의 값이 같은 해는 하나뿐입니다.
:::

:::check[두 해가 원판의 어느 한 점에서 같은 값을 가지면 둘은 같은가?]
같습니다. 그 점을 $w$라 하면 두 해는 $F(z)v_1$, $F(z)v_2$의 꼴이고 $F(w)v_1 = F(w)v_2$입니다. $F(w)$가 가역이므로 $v_1 = v_2$입니다.
:::
