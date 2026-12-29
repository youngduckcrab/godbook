---
title: LLL 의 응용
title_en: Applications of LLL Reduction
aliases: [LLL 의 응용, 정수 관계 찾기, 동시 근사의 계산, 두 제곱수의 합의 계산, integer relation finding, simultaneous Diophantine approximation by LLL]
kind: theorem
field: number-theory
msc: ["11Y16", "11J13", "11H55"]
level: undergrad
summary: "문제마다 격자를 하나 만들어 LLL 축소 기저의 첫 벡터를 읽으면 여러 실수를 한꺼번에 유리수로 어림하고, 실수들 사이의 정수 계수 관계의 후보를 찾고, 수를 두 제곱수의 합으로 쓸 수 있다."
proof: full
requires: [lll-reduced-basis, lll-algorithm, floor-function, real-power, minkowski-theorem-examples, determinant-of-triangular-matrix, lattice-in-rn, lattice-in-a-subspace, cauchy-schwarz-inequality]
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장 δ-reduced bases 절, chapter02-basis-reduction.tex:518–540; 1장, chapter01-basics.tex:423–426, 450–465"
    checked: original
    note: "2장은 증명이 쓰는 LLL 축소 기저의 성질이다. 1장은 두 제곱수의 합과 동시 디오판토스 근사를 격자의 짧은 벡터의 문제로 소개한다. LLL 축소 기저로 두 제곱수의 합을 찾는 (3)과 정수 관계에 대한 (2)는 이 사이트가 단계를 적었다."
  - ref: schulze-pillot-quadratic-forms
    loc: "3.5절 The LLL algorithm, Theorem 3.48, p.54–55"
    checked: original
    note: "(1)과 겹친다. LLL 축소 기저의 첫 벡터로 유리수들의 동시 근사를 얻는 정리이고, ε = 1/Q 로 두면 분모와 오차의 한계가 (1)의 것과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
"첫 벡터"는 [[lll-reduced-basis|LLL 축소 기저]] $b_1, \dots, b_k$의 $b_1$이다. LLL 축소 기저가 언제나 있다는 것은 [[lll-algorithm|LLL 알고리즘]]의 (2)이다. $\lfloor \cdot \rfloor$는 [[floor-function|바닥 함수]]이고, $e_1, e_2, \dots$는 표준기저이다. $2^{n(n+1)/4}$은 [[real-power|실수 지수의 거듭제곱]]이다.

1. (동시 근사) $n$은 자연수, $\theta_1, \dots, \theta_n$은 실수, $Q > 1$은 실수이고 $\varepsilon = 2^{-n(n+1)/4}Q^{-(n+1)}$이다. $\mathbb{R}^{n+1}$의 벡터 $e_1, \dots, e_n$과 $(-\theta_1, \dots, -\theta_n, \varepsilon)$을 $\mathbb{Z}$-기저로 하는 격자의 어느 LLL 축소 기저에서도, 첫 벡터를
   $$
   (p_1 - q\theta_1, \dots, p_n - q\theta_n, q\varepsilon)
   $$
   ($p_1, \dots, p_n, q \in \mathbb{Z}$)로 쓰면
   $$
   \begin{aligned}
   1 &\le |q| \le 2^{n(n+1)/4}Q^n, \\
   |q\theta_i - p_i| &\le \frac{1}{Q} \quad (1 \le i \le n)
   \end{aligned}
   $$
   이다.
2. (정수 관계) $d$와 $N$은 자연수이고 $\theta_0, \dots, \theta_d$는 실수이다. $m \in \mathbb{Z}^{d+1}$의 성분을 $m_0, \dots, m_d$로 쓰고, $m_0\theta_0 + \cdots + m_d\theta_d = 0$이고 $m \ne 0$인 $m$을 $\theta_0, \dots, \theta_d$의 **정수 관계**라 한다. $a_j = \bigl\lfloor N\theta_j + \frac{1}{2} \bigr\rfloor$로 두고, $\mathbb{R}^{d+1}$의 표준기저의 $j + 1$번째 벡터 뒤에 $a_j$를 붙인 $\mathbb{R}^{d+2}$의 벡터를 $g_j$라 하자($0 \le j \le d$). $M_N = \{m_0g_0 + \cdots + m_dg_d : m \in \mathbb{Z}^{d+1}\}$은 $g_0, \dots, g_d$가 생성하는 부분공간의 격자이다. $M_N$의 LLL 축소 기저의 첫 벡터를 $b_1 = (m, s)$($m \in \mathbb{Z}^{d+1}$, $s \in \mathbb{Z}$)로 쓰면 $m \ne 0$이고 다음이 성립한다.
   - (i) $|m_0\theta_0 + \cdots + m_d\theta_d| \le \dfrac{1}{N}\sqrt{1 + \dfrac{d+1}{4}}\,\lVert b_1 \rVert$이다.
   - (ii) $r$가 정수 관계이면 $\lVert b_1 \rVert^2 \le 2^d\bigl(1 + \frac{d+1}{4}\bigr)\lVert r \rVert^2$이다.
   - (iii) 정수 관계가 있으면 자연수 $N_0$이 있어, $N \ge N_0$인 모든 $N$과 $M_N$의 모든 LLL 축소 기저에서 $m$은 정수 관계이다.
3. (두 제곱수의 합) $m$은 자연수이고 $u$는 $u^2 + 1$이 $m$의 배수인 정수이다. [[minkowski-theorem-examples|합동식이 정하는 격자]] $\mathfrak{L}_{m,u} = \{x \in \mathbb{Z}^2 : x_1 \equiv ux_2 \pmod m\}$의 어느 LLL 축소 기저에서도 첫 벡터 $(x_1, x_2)$는 $x_1^2 + x_2^2 = m$을 만족한다.
:::

:::english
The "first vector" means $b_1$ of an LLL-reduced basis $b_1, \dots, b_k$. That LLL-reduced bases always exist is (2) of the entry on the LLL algorithm. $\lfloor \cdot \rfloor$ is the floor function, and $e_1, e_2, \dots$ is the standard basis. $2^{n(n+1)/4}$ is a power with real exponent.

1. (Simultaneous approximation) Let $n$ be a natural number, $\theta_1, \dots, \theta_n$ real numbers, $Q > 1$ a real number and $\varepsilon = 2^{-n(n+1)/4}Q^{-(n+1)}$. For any LLL-reduced basis of the lattice with $\mathbb{Z}$-basis $e_1, \dots, e_n$ and $(-\theta_1, \dots, -\theta_n, \varepsilon)$ in $\mathbb{R}^{n+1}$, if the first vector is written as
   $$
   (p_1 - q\theta_1, \dots, p_n - q\theta_n, q\varepsilon)
   $$
   ($p_1, \dots, p_n, q \in \mathbb{Z}$), then
   $$
   \begin{aligned}
   1 &\le |q| \le 2^{n(n+1)/4}Q^n, \\
   |q\theta_i - p_i| &\le \frac{1}{Q} \quad (1 \le i \le n).
   \end{aligned}
   $$
2. (Integer relations) Let $d$ and $N$ be natural numbers and $\theta_0, \dots, \theta_d$ real numbers. Write the entries of $m \in \mathbb{Z}^{d+1}$ as $m_0, \dots, m_d$, and call $m \ne 0$ with $m_0\theta_0 + \cdots + m_d\theta_d = 0$ an **integer relation** of $\theta_0, \dots, \theta_d$. Put $a_j = \bigl\lfloor N\theta_j + \frac{1}{2} \bigr\rfloor$, and let $g_j \in \mathbb{R}^{d+2}$ be the $(j+1)$st standard basis vector of $\mathbb{R}^{d+1}$ followed by $a_j$ ($0 \le j \le d$). $M_N = \{m_0g_0 + \cdots + m_dg_d : m \in \mathbb{Z}^{d+1}\}$ is a lattice in the subspace spanned by $g_0, \dots, g_d$. If the first vector of an LLL-reduced basis of $M_N$ is written as $b_1 = (m, s)$ ($m \in \mathbb{Z}^{d+1}$, $s \in \mathbb{Z}$), then $m \ne 0$ and the following hold.
   - (i) $|m_0\theta_0 + \cdots + m_d\theta_d| \le \dfrac{1}{N}\sqrt{1 + \dfrac{d+1}{4}}\,\lVert b_1 \rVert$.
   - (ii) If $r$ is an integer relation, then $\lVert b_1 \rVert^2 \le 2^d\bigl(1 + \frac{d+1}{4}\bigr)\lVert r \rVert^2$.
   - (iii) If an integer relation exists, there is a natural number $N_0$ such that for every $N \ge N_0$ and every LLL-reduced basis of $M_N$, $m$ is an integer relation.
3. (Sums of two squares) Let $m$ be a natural number and $u$ an integer such that $u^2 + 1$ is a multiple of $m$. For any LLL-reduced basis of the lattice $\mathfrak{L}_{m,u} = \{x \in \mathbb{Z}^2 : x_1 \equiv ux_2 \pmod m\}$, the first vector $(x_1, x_2)$ satisfies $x_1^2 + x_2^2 = m$.
:::

## 직관

세 문제는 모두 "작아야 하는 것들을 좌표로 늘어놓는" 방식으로 격자의 문제가 됩니다. 동시 근사에서는 오차 $p_i - q\theta_i$와 분모 $q$가 함께 작아야 합니다. 분모는 오차보다 훨씬 커도 되므로 작은 수 $\varepsilon$을 곱해 같은 무게로 만듭니다. 정수 관계에서는 계수 $m_j$와 결합의 값이 함께 작아야 하고, 이번에는 값에 큰 수 $N$을 곱해 무게를 둡니다.

[[dirichlet-simultaneous-approximation|디리클레의 동시 근사]]는 같은 문제를 볼록집합의 정리로 풀어 더 좋은 한계를 줍니다. 그러나 그 정리는 $q$가 있다는 것을 말할 뿐 어떻게 찾는지는 말하지 않습니다. (1)은 한계가 $2^{n(n+1)/4}$배 나빠지는 대신 유한 번의 계산으로 $q$를 찾아 줍니다.

(2)의 첫 벡터는 후보일 뿐입니다. 값이 매우 작다는 것과 $0$이라는 것은 다르므로, 찾은 $m$이 정말 관계인지는 따로 확인해야 합니다. (iii)은 $N$이 충분히 크면 후보가 언제나 옳다고 말하지만 $N_0$을 주지는 않습니다.

(3)에서는 어림이 정확한 답을 줍니다. $\mathfrak{L}_{m,u}$의 원소의 노름의 제곱은 $m$의 배수이므로, $2m$보다 작다는 것만 알면 $m$일 수밖에 없습니다.

## 증명

:::idea
(1)과 (3)은 첫 벡터의 길이를 여부피로 어림하는 부등식에, (2)의 (ii)는 가장 짧은 벡터와 견주는 부등식에 격자를 넣은 것입니다.
:::

:::hint
(1)에서 $q = 0$이면 첫 벡터는 정수벡터입니다. 그 길이는 얼마 이하입니까?
:::

:::hint
(2)에서 $r$가 정수 관계이면 $r_0a_0 + \cdots + r_da_d = r_0(a_0 - N\theta_0) + \cdots + r_d(a_d - N\theta_d)$입니다.
:::

:::proof
"축소 (2)"는 [[lll-reduced-basis|LLL 축소 기저]]의 (2)이다.

**1의 증명.** 주어진 $n + 1$개의 벡터를 열로 하는 행렬은 대각성분이 $1, \dots, 1, \varepsilon$인 위삼각행렬이므로 [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (3)에 의해 행렬식이 $\varepsilon \ne 0$이다. [[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (iii)에 의해 이 벡터들은 여부피가 $\varepsilon$인 격자의 $\mathbb{Z}$-기저이고, 원소는 진술의 꼴이다. 축소 (2)의 둘째 부등식에 $k = n + 1$을 넣으면
$$
\begin{aligned}
\lVert b_1 \rVert^{2(n+1)} &\le 2^{n(n+1)/2}\varepsilon^2 \\
&= Q^{-2(n+1)}
\end{aligned}
$$
이므로 $\lVert b_1 \rVert \le \frac{1}{Q}$이다. 성분의 절댓값은 노름 이하이므로 $|q\theta_i - p_i| \le \frac{1}{Q}$이고 $|q|\varepsilon \le \frac{1}{Q}$이다. 뒤의 것에서 $|q| \le \frac{1}{Q\varepsilon} = 2^{n(n+1)/4}Q^n$이다. $q = 0$이면 $b_1 = (p_1, \dots, p_n, 0)$은 $0$이 아닌 정수벡터이므로 노름이 $1$ 이상인데, $\frac{1}{Q} < 1$이므로 모순이다. 따라서 $|q| \ge 1$이다.

**2의 증명.** $g_0, \dots, g_d$는 처음 $d + 1$개의 좌표를 보면 일차독립이므로, [[lattice-in-a-subspace|부분공간의 격자]]의 (1)의 (ii)에 의해 $M_N$은 $g_0, \dots, g_d$를 $\mathbb{Z}$-기저로 하는 $\operatorname{span}(g_0, \dots, g_d)$의 격자이고 이 부분공간의 차원은 $d + 1$이다. $m \in \mathbb{Z}^{d+1}$에 대응하는 원소는 $(m, s)$, $s = m_0a_0 + \cdots + m_da_d$이다. $m = 0$이면 $s = 0$이므로, $0$이 아닌 원소 $b_1$에서는 $m \ne 0$이다.

$\delta_j = a_j - N\theta_j$로 두면 바닥 함수의 (1)에 의해 $|\delta_j| \le \frac{1}{2}$이고, 모든 $m \in \mathbb{Z}^{d+1}$에서
$$
\begin{aligned}
s &= N(m_0\theta_0 + \cdots + m_d\theta_d) \\
&\quad + (m_0\delta_0 + \cdots + m_d\delta_d)
\end{aligned}
$$
이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)에 의해 둘째 괄호의 절댓값은 $\frac{\sqrt{d+1}}{2}\lVert m \rVert$ 이하이다.

(i) 위의 식에서 $N|m_0\theta_0 + \cdots + m_d\theta_d| \le |s| + \frac{\sqrt{d+1}}{2}\lVert m \rVert$이다. 두 벡터 $\bigl(1, \frac{\sqrt{d+1}}{2}\bigr)$과 $(|s|, \lVert m \rVert)$에 코시–슈바르츠 부등식을 쓰면 오른쪽은 $\sqrt{1 + \frac{d+1}{4}}\,\sqrt{s^2 + \lVert m \rVert^2}$ 이하이고, 뒤의 제곱근은 $\lVert b_1 \rVert$이다.

(ii) $r$가 정수 관계이면 대응하는 원소 $(r, s')$은 $0$이 아니고 $|s'| \le \frac{\sqrt{d+1}}{2}\lVert r \rVert$이다. 따라서 그 노름의 제곱은 $\bigl(1 + \frac{d+1}{4}\bigr)\lVert r \rVert^2$ 이하이고, 축소 (2)의 첫 부등식에 $k = d + 1$을 넣는다.

(iii) 정수 관계 $r$를 하나 잡고 $R = 2^d\bigl(1 + \frac{d+1}{4}\bigr)\lVert r \rVert^2$으로 두자. $R$는 $N$에 따르지 않는다. $\lVert m \rVert^2 \le R$인 $m \in \mathbb{Z}^{d+1}$은 유한 개이다. 그 가운데 $m_0\theta_0 + \cdots + m_d\theta_d \ne 0$인 것이 없으면 $N_0 = 1$로 둔다. 있으면 그 절댓값 가운데 가장 작은 것을 $\delta > 0$이라 하고, $N_0\delta > \sqrt{1 + \frac{d+1}{4}}\,\sqrt{R}$인 자연수 $N_0$을 잡는다. $N \ge N_0$이면 (ii)에 의해 $\lVert m \rVert^2 \le \lVert b_1 \rVert^2 \le R$이고, (i)에 의해 $|m_0\theta_0 + \cdots + m_d\theta_d| < \delta$이다. $\delta$를 정한 방법에 의해 $m_0\theta_0 + \cdots + m_d\theta_d = 0$이고, $m \ne 0$이므로 $m$은 정수 관계이다.

**3의 증명.** [[minkowski-theorem-examples|민코프스키 정리의 예]]의 (2)에 의해 $\mathfrak{L}_{m,u}$는 여부피가 $m$인 $\mathbb{R}^2$의 격자이고, 그 원소의 노름의 제곱은 $m$의 배수이다. 축소 (2)의 둘째 부등식에 $k = 2$를 넣으면 $\lVert b_1 \rVert^4 \le 2m^2 < (2m)^2$이므로 $0 < \lVert b_1 \rVert^2 < 2m$이다. $m$의 배수이므로 $\lVert b_1 \rVert^2 = m$이다.
:::

## 예시와 반례

:::example[$29$와 $65$를 두 제곱수의 합으로 쓰기]
$12^2 + 1 = 145 = 5 \cdot 29$이므로 $m = 29$, $u = 12$로 둡니다. $\mathfrak{L}_{29,12}$의 $\mathbb{Z}$-기저 $(29, 0)$, $(12, 1)$에서 시작해 LLL 알고리즘을 쓰면 첫 벡터가 $(5, -2)$가 되고 $29 = 5^2 + 2^2$입니다. $65$는 소수가 아니지만 $8^2 + 1 = 65$이므로 (3)을 쓸 수 있습니다. $(65, 0)$, $(8, 1)$에서 시작하면 첫 벡터는 $(8, 1)$이고 $65 = 8^2 + 1^2$입니다.
:::

:::example[$\sqrt{2}$와 $\sqrt{3}$을 분모가 같은 분수로 어림하기]
$n = 2$, $Q = 5$이면 $\varepsilon = \frac{1}{250\sqrt{2}}$이고 분모의 한계는 $2\sqrt{2} \cdot 25 = 70.7\cdots$입니다. LLL 알고리즘으로 $|q| = 41$을 얻습니다. $41\sqrt{2} = 57.982\cdots$이고 $41\sqrt{3} = 71.014\cdots$이므로 $\frac{58}{41}$과 $\frac{71}{41}$이 어림값입니다. 오차 $|q\theta_i - p_i|$는 모두 $0.02$보다 작아 보장된 $\frac{1}{5}$보다 훨씬 좋습니다.
:::

:::example[$\alpha = \sqrt{3} + \sqrt{5}$를 근으로 하는 정수 계수 다항식]
$\theta_j = \alpha^j$($0 \le j \le 4$)이고 $N = 10^6$이면 $a_0, \dots, a_4$는 $1000000$, $3968119$, $15745967$, $62481866$, $247935467$입니다. 첫 벡터로 $(4, 0, -16, 0, 1, -5)$를 얻고, 여기서 $x^4 - 16x^2 + 4$를 읽습니다. 확인은 따로 합니다. $\alpha^2 = 8 + 2\sqrt{15}$이므로 $(\alpha^2 - 8)^2 = 60$이고, 풀어 쓰면 $\alpha^4 - 16\alpha^2 + 4 = 0$입니다.
:::

:::counterexample[$N$이 작을 때의 거짓 후보 $3 - 16\alpha - 3\alpha^3 + \alpha^4$]
위와 같은 $\alpha$에서 $N = 10^4$으로 하면 첫 벡터로 $(3, -16, 0, -3, 1, 2)$를 얻습니다. 그런데 $3 - 16\alpha - 3\alpha^3 + \alpha^4 = -0.000032\cdots$로 $0$이 아닙니다. 소수점 아래 넷째 자리까지 $0$이어도 관계가 아닐 수 있습니다.
:::

## 확인 질문

:::check[(3)을 $m = 21$에 쓸 수 있는가?]
쓸 수 없습니다. $u^2 + 1$이 $21$의 배수이면 $3$의 배수인데, $u^2$을 $3$으로 나눈 나머지는 $0$ 또는 $1$이므로 $u^2 + 1$은 $3$의 배수가 아닙니다. 실제로 $21$은 두 제곱수의 합이 아닙니다. $21$에서 $0, 1, 4, 9, 16$을 뺀 수 $21, 20, 17, 12, 5$ 가운데 제곱수가 없기 때문입니다.
:::

:::check[(2)에서 정수 관계가 없으면 첫 벡터의 $m$은 무엇을 말하는가?]
관계가 아닌 $m$이 하나 나올 뿐이고, 그것만 보고 관계가 없다고 말할 수는 없습니다. 다만 (ii)를 거꾸로 읽으면 정보가 있습니다. $\lVert b_1 \rVert^2$이 크면, 정수 관계 $r$가 있더라도 $\lVert r \rVert^2$은 $\lVert b_1 \rVert^2$을 $2^d\bigl(1 + \frac{d+1}{4}\bigr)$로 나눈 것 이상이어야 합니다.
:::
