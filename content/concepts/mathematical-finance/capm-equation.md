---
title: 자본자산가격결정모형의 등식
title_en: The Equation of the Capital Asset Pricing Model
aliases: [자본자산가격결정모형, CAPM, 베타, capital asset pricing model, beta]
kind: theorem
field: mathematical-finance
msc: ["91G10", "91B50"]
level: undergrad
summary: 공분산행렬이 양의 정부호이고 초과수익이 모두 0 은 아닐 때, 자산마다 초과수익이 기준 벡터의 초과수익에 베타를 곱한 것이라는 등식은, 기준 벡터가 샤프 비율의 크기를 가장 크게 하는 방향에 있다는 것과 같은 말이다. 평균과 분산의 이차식을 가장 크게 하는 여러 사람의 선택을 더한 벡터는 이 등식을 만족한다.
requires: [tangency-portfolio, portfolio-mean-and-variance, positive-definite-matrix, invertible-matrix, minimum-of-a-convex-function, standard-inner-product, matrix-vector-product, matrix, self-adjoint-map, covariance-and-correlation, finite-sum-of-reals, finite-sum-of-vectors]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MeanVariance-CAPM.pdf, 2 The Capital Asset Pricing Model (CAPM), (6)–(10), pp.6–7"
    checked: original
    note: "(6)이 CAPM 의 등식이고 (7)–(10)이 그 증명이다. 출처는 시장 포트폴리오가 접점 포트폴리오라는 것에서, 자산 하나와 섞은 비중의 곡선이 직선에 접한다는 것으로 등식을 얻는다. 이 항목의 (1)은 등식과 방향의 조건이 같은 말임을 일차방정식으로 보인다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Choice/Portfolio/CAPMEquilibrium.lean, CAPM_from_market_equilibrium 83행, isMaxOn_meanVariance_iff 163행, exists_meanVariance_clearing_iff 187행, meanVariance_equilibrium_iff 203행, capm_of_market_clearing 238행"
    checked: original
    note: "83행은 (1)에서 ν 가 𝖢z 와 비례하면 등식이 성립한다는 방향, 163행은 (2), 187행과 203행은 (3)의 둘째 문장, 238행은 (3)의 첫 문장에 해당한다. 출처는 γ 의 역수를 위험 허용도로 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$이 자연수이고 $\mathsf{C}$가 [[positive-definite-matrix|양의 준정부호]]인 $n \times n$ [[self-adjoint-map|대칭행렬]]이며 $\nu \in \mathbb{R}^n$이라 하자. $z \in \mathbb{R}^n$은 $\langle \mathsf{C}z, z \rangle > 0$인 벡터이고,
$$
\begin{aligned}
\nu_z &= \langle \nu, z \rangle, \\
\beta_i &= \frac{(\mathsf{C}z)_i}{\langle \mathsf{C}z, z \rangle} \quad (1 \le i \le n)
\end{aligned}
$$
로 둔다. $(\mathsf{C}z)_i$는 $\mathsf{C}z$의 $i$번째 값이다. $\beta_i$를 $z$에 관한 자산 $i$의 **베타**(beta)라 한다. $\mathsf{C}$가 수익 $R_1, \dots, R_n$의 [[portfolio-mean-and-variance|공분산행렬]]이면 $\beta_i = \operatorname{Cov}(R_i, R_z) / \operatorname{Var}(R_z)$이다. $\nu$는 [[tangency-portfolio|접점 포트폴리오]]에서처럼 평균벡터에서 무위험자산의 수익을 뺀 벡터로 읽는다. 다음이 성립한다.

1. (**CAPM 의 등식**) 모든 $i \in \{1, \dots, n\}$에서
   $$
   \nu_i = \beta_i\,\nu_z
   $$
   인 것은 정확히 $\nu = s\mathsf{C}z$인 실수 $s$가 있을 때이다. 이때 $s = \nu_z / \langle \mathsf{C}z, z \rangle$이다. $\mathsf{C}$가 양의 정부호이고 $\nu \ne 0$이면, 이것은 $z = r\mathsf{C}^{-1}\nu$인 실수 $r$이 있다는 것과도 같은 말이다.
2. (평균과 분산의 이차식) $\mathsf{C}$가 양의 정부호이고 $\gamma > 0$이 실수이면, $x \in \mathbb{R}^n$에서의 값이
   $$
   J_\gamma(x) = \langle \nu, x \rangle - \frac{\gamma}{2}\langle \mathsf{C}x, x \rangle
   $$
   인 함수는 $x = \frac{1}{\gamma}\mathsf{C}^{-1}\nu$에서만 최댓값을 갖는다.
3. (여러 사람의 선택의 합) $\mathsf{C}$가 양의 정부호이고 $N$이 자연수이며 $\gamma_1, \dots, \gamma_N$이 양의 실수라 하자. $x^{(j)}$를 $J_{\gamma_j}$가 최댓값을 갖는 벡터라 하고
   $$
   \begin{aligned}
   z &= x^{(1)} + \cdots + x^{(N)}, \\
   T &= \frac{1}{\gamma_1} + \cdots + \frac{1}{\gamma_N}
   \end{aligned}
   $$
   로 두면 $z = T\,\mathsf{C}^{-1}\nu$이고, $\nu \ne 0$이면 $\langle \mathsf{C}z, z \rangle > 0$이며 모든 $i$에서 $\nu_i = \beta_i\nu_z$이다. 또 $\gamma_1, \dots, \gamma_N$과 $\mathsf{C}$와 벡터 $z' \in \mathbb{R}^n$이 주어졌을 때, $x^{(1)} + \cdots + x^{(N)} = z'$이 되게 하는 $\nu$는 $\frac{1}{T}\mathsf{C}z'$ 하나이다.
:::

:::english
Let $n$ be a natural number, $\mathsf{C}$ a positive semidefinite symmetric $n \times n$ matrix and $\nu \in \mathbb{R}^n$. Let $z \in \mathbb{R}^n$ satisfy $\langle \mathsf{C}z, z \rangle > 0$ and put
$$
\begin{aligned}
\nu_z &= \langle \nu, z \rangle, \\
\beta_i &= \frac{(\mathsf{C}z)_i}{\langle \mathsf{C}z, z \rangle} \quad (1 \le i \le n),
\end{aligned}
$$
where $(\mathsf{C}z)_i$ is the $i$-th value of $\mathsf{C}z$. The number $\beta_i$ is called the beta of asset $i$ with respect to $z$. If $\mathsf{C}$ is the covariance matrix of returns $R_1, \dots, R_n$, then $\beta_i = \operatorname{Cov}(R_i, R_z) / \operatorname{Var}(R_z)$. As in the item on the tangency portfolio, $\nu$ is read as the mean vector minus the return of the risk-free asset. The following hold.

1. (The CAPM equation) One has
   $$
   \nu_i = \beta_i\,\nu_z
   $$
   for all $i \in \{1, \dots, n\}$ if and only if $\nu = s\mathsf{C}z$ for some real $s$; then $s = \nu_z / \langle \mathsf{C}z, z \rangle$. If $\mathsf{C}$ is positive definite and $\nu \ne 0$, this is also equivalent to $z = r\mathsf{C}^{-1}\nu$ for some real $r$.
2. (A quadratic expression in mean and variance) If $\mathsf{C}$ is positive definite and $\gamma > 0$ is real, the function whose value at $x \in \mathbb{R}^n$ is
   $$
   J_\gamma(x) = \langle \nu, x \rangle - \frac{\gamma}{2}\langle \mathsf{C}x, x \rangle
   $$
   attains a maximum at $x = \frac{1}{\gamma}\mathsf{C}^{-1}\nu$ and nowhere else.
3. (The sum of several choices) Let $\mathsf{C}$ be positive definite, $N$ a natural number and $\gamma_1, \dots, \gamma_N$ positive real numbers. Let $x^{(j)}$ be the vector at which $J_{\gamma_j}$ attains its maximum and put
   $$
   \begin{aligned}
   z &= x^{(1)} + \cdots + x^{(N)}, \\
   T &= \frac{1}{\gamma_1} + \cdots + \frac{1}{\gamma_N} .
   \end{aligned}
   $$
   Then $z = T\,\mathsf{C}^{-1}\nu$, and if $\nu \ne 0$ then $\langle \mathsf{C}z, z \rangle > 0$ and $\nu_i = \beta_i\nu_z$ for all $i$. Moreover, given $\gamma_1, \dots, \gamma_N$, $\mathsf{C}$ and a vector $z' \in \mathbb{R}^n$, the only $\nu$ for which $x^{(1)} + \cdots + x^{(N)} = z'$ is $\frac{1}{T}\mathsf{C}z'$.
:::

## 직관

등식 $\nu_i = \beta_i\nu_z$는 자산 $i$의 초과수익을 기준 벡터 $z$의 초과수익과 견주는 자를 줍니다. 자의 눈금이 베타이고, 베타는 자산 $i$의 수익이 $z$의 수익과 함께 움직이는 크기입니다. 자산 $i$ 자신의 분산은 $z_i$를 곱한 만큼만 베타에 들어갑니다.

여럿이 짐을 나누어 드는 일을 떠올려 봅시다. 한 사람이 받는 값을 그 사람의 힘이 아니라 전체 무게에 보탠 몫으로 정하는 규칙과 비슷합니다. 사람이 자산, 전체 무게가 $\operatorname{Var}(R_z)$, 보탠 몫이 $z_i\beta_i$입니다. 실제로 $z_1\beta_1 + \cdots + z_n\beta_n = 1$입니다.

(1)은 이 등식이 특별한 $z$에서만 성립한다는 것을 분명히 합니다. 아무 벡터나 기준으로 삼으면 등식이 깨질 수 있고, $\mathsf{C}$가 양의 정부호이고 $\nu \ne 0$이면, 모든 자산에서 성립하는 것은 정확히 $z$가 $\mathsf{C}^{-1}\nu$의 실수배일 때입니다.

(3)은 그런 $z$가 나오는 모형 하나를 적습니다. 모두가 같은 $\mathsf{C}$와 $\nu$를 보고 저마다의 $\gamma$로 (2)의 식을 가장 크게 하면, 선택은 모두 $\mathsf{C}^{-1}\nu$의 양수배이고 그 배수만 다를 수 있습니다. 그래서 그 합도 같은 방향입니다. 이 모형에서 합 $z$를 시장에 있는 자산 전체로 읽은 것이 자본자산가격결정모형입니다.

이 정리는 가정과 등식이 같은 말임을 보이는 것이며, 실제 시장의 수익이 이 등식을 만족한다는 주장이 아닙니다.

## 증명

:::idea
등식을 벡터로 적으면 $\nu = \frac{\nu_z}{\langle \mathsf{C}z, z \rangle}\mathsf{C}z$입니다. 곧 $\nu$가 $\mathsf{C}z$의 실수배라는 말입니다. 나머지는 $\mathsf{C}^{-1}$을 곱하는 것과 이차함수의 최댓값입니다.
:::

:::hint
$\nu = s\mathsf{C}z$의 양변과 $z$의 내적을 구하면 $s$가 나옵니다.
:::

:::proof
**(1)의 증명.** 모든 $i$에서 $\nu_i = \beta_i\nu_z$이면 $\nu = s\mathsf{C}z$이고 $s = \nu_z / \langle \mathsf{C}z, z \rangle$이다. 거꾸로 $\nu = s\mathsf{C}z$이면 $\nu_z = \langle \nu, z \rangle = s\langle \mathsf{C}z, z \rangle$이므로 $s = \nu_z / \langle \mathsf{C}z, z \rangle$이고, $\nu_i = s(\mathsf{C}z)_i = \beta_i\nu_z$이다.

$\mathsf{C}$가 양의 정부호이고 $\nu \ne 0$이라 하자. $\nu = s\mathsf{C}z$이면 $s \ne 0$이고 $z = \frac{1}{s}\mathsf{C}^{-1}\nu$이다. 거꾸로 $z = r\mathsf{C}^{-1}\nu$이면 $z \ne 0$이므로 $r \ne 0$이고 $\nu = \frac{1}{r}\mathsf{C}z$이다.

**(2)의 증명.** $-J_\gamma(x) = \langle \frac{\gamma}{2}\mathsf{C}x, x \rangle + \langle -\nu, x \rangle$이고 $\frac{\gamma}{2}\mathsf{C}$는 양의 정부호인 대칭행렬이다. [[minimum-of-a-convex-function|볼록함수의 최솟값]]의 (4)의 (ii)에 의해 $-J_\gamma$가 최솟값을 갖는 점은 정확히 하나 있고, 그것은 $2 \cdot \frac{\gamma}{2}\mathsf{C}x - \nu = 0$인 $x$, 곧 $x = \frac{1}{\gamma}\mathsf{C}^{-1}\nu$이다.

**(3)의 증명.** (2)에 의해 $x^{(j)} = \frac{1}{\gamma_j}\mathsf{C}^{-1}\nu$이므로 $z = T\mathsf{C}^{-1}\nu$이다. $T > 0$이다. $\nu \ne 0$이면 $z \ne 0$이므로 $\langle \mathsf{C}z, z \rangle > 0$이고, (1)에 의해 모든 $i$에서 $\nu_i = \beta_i\nu_z$이다. 끝으로 $T\mathsf{C}^{-1}\nu = z'$인 것은 정확히 $\nu = \frac{1}{T}\mathsf{C}z'$일 때이다.
:::

## 예시와 반례

:::example[두 자산의 베타]
$\mathsf{C} = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, $\nu = (1, 2)$이고 $z = \left(\frac{1}{2}, \frac{1}{2}\right)$이라 합시다. $\mathsf{C}z = \left(\frac{1}{2}, 1\right)$이고 $\langle \mathsf{C}z, z \rangle = \frac{3}{4}$이므로 $\beta_1 = \frac{2}{3}$, $\beta_2 = \frac{4}{3}$입니다. $\nu_z = \frac{3}{2}$이므로 $\beta_1\nu_z = 1$, $\beta_2\nu_z = 2$이고 등식이 두 자산에서 모두 성립합니다.
:::

:::example[두 사람의 선택을 더하기]
위의 $\mathsf{C}$와 $\nu$에서 $\gamma_1 = 2$, $\gamma_2 = 4$라 합시다. $\mathsf{C}^{-1}\nu = (1, 1)$이므로 $x^{(1)} = \left(\frac{1}{2}, \frac{1}{2}\right)$, $x^{(2)} = \left(\frac{1}{4}, \frac{1}{4}\right)$이고 합은 $z = \left(\frac{3}{4}, \frac{3}{4}\right)$입니다. 베타는 $z$를 양수배하여도 그 역수배가 될 뿐이고 $\nu_z$는 그만큼 커지므로 등식은 그대로 성립합니다.
:::

:::counterexample[기준 벡터를 바꾸면 등식이 깨질 수 있다]
같은 $\mathsf{C}$와 $\nu$에서 $z = (1, 0)$을 기준으로 삼으면 $\beta_1 = 1$, $\beta_2 = 0$이고 $\nu_z = 1$입니다. $\beta_2\nu_z = 0$인데 $\nu_2 = 2$이므로 자산 $2$에서 등식이 성립하지 않습니다.
:::

## 확인 질문

:::check[$z_1\beta_1 + \cdots + z_n\beta_n = 1$임을 확인하세요.]
왼쪽은 $\frac{\langle \mathsf{C}z, z \rangle}{\langle \mathsf{C}z, z \rangle} = 1$입니다. 그래서 (1)의 등식에 $z_i$를 곱해 더하면 $\nu_z = \nu_z$라는 늘 참인 식이 됩니다.
:::

:::check[$\nu = 0$이면 (1)의 등식은 어떤 $z$에서 성립하나요?]
$\langle \mathsf{C}z, z \rangle > 0$인 모든 $z$에서 성립합니다. $\nu_z = 0$이므로 양쪽이 모두 $0$입니다. 그래서 (1)의 마지막 문장에는 $\nu \ne 0$이라는 가정이 있습니다.
:::
