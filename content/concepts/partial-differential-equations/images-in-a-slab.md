---
title: 판 사이의 영상
title_en: Images Between Two Parallel Planes
aliases: [판의 그린 함수, 평행한 두 평면 사이의 그린 함수, 띠의 그린 함수, 무한히 많은 영상 전하, Green's function of a slab, images between parallel plates]
kind: theorem
field: partial-differential-equations
msc: ["35J08", "31B10", "40A30"]
level: grad
summary: "평행한 두 초평면 사이에서는 반사한 점이 무한히 많다. 대칭인 부분합으로 더하면 급수가 수렴하여 그린 함수를 주고, 두 벽을 따라 멀어질 때 지수로 줄어든다. 판에서 유계이고 벽에서 0 인 조화함수가 0 뿐이라는 것을 홀수 반사로 증명하고, 평면에서는 급수의 합을 쌍곡코사인으로 적는다."
requires: [fundamental-solution-of-the-laplacian, method-of-images, green-function-of-the-half-space, poisson-kernel-of-a-ball, maximum-principle-on-a-compact-set, interior-estimates-for-harmonic-functions, divergence-theorem-on-balls-in-rn, spherical-mean-in-rn, harmonic-function-in-rn, hyperbolic-cosine-and-sine, harmonic-functions-and-holomorphic-functions, riemann-removable-singularity-theorem, derivative-of-complex-exponential, weierstrass-m-test, p-series, vector-fields-and-forms, interior-and-closure, standard-basis]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "벽 하나일 때의 반사(반공간의 그린 함수) laplace.tex:1995–2060"
    checked: original
    note: "출처에서 가져온 것은 벽에 대해 반사한 점에 반대 부호의 기본해를 놓는 생각이다. 두 벽 사이에서 되풀이한 급수의 수렴, 지수 감소, 유계인 해의 유일성, 평면에서의 합의 공식은 이 항목에서 다시 세운 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$, $L > 0$이고 $x \in \mathbb{R}^n$을 $x = (x_1, x')$으로 쓴다. $x' \in \mathbb{R}^{n-1}$이다.
$$
S = \{x \in \mathbb{R}^n : 0 < x_1 < L\}
$$
이고 $\overline{S}$는 그 [[interior-and-closure|폐포]]이며, $x_1 = 0$인 점과 $x_1 = L$인 점을 벽의 점이라 한다. $y = (y_1, y')$에 대하여 $s(y) = (-y_1, y')$이고, $e_1$은 [[standard-basis|표준기저]]의 첫째 벡터이다. 기본해 $\mathfrak{v}$는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다. $y \in S$와 정수 $j$에 대하여
$$
\begin{aligned}
a_j(x) &= \mathfrak{v}(x - y - 2jLe_1) \\
&\quad - \mathfrak{v}(x - s(y) - 2jLe_1)
\end{aligned}
$$
로 쓴다. 벽 $x_1 = 0$과 $x_1 = L$에 대해 $y$를 거듭 반사하면 $y + 2jLe_1$(짝수 번)과 $s(y) + 2jLe_1$(홀수 번)이 나온다. 이 가운데 $\overline{S}$에 있는 것은 $y$뿐이다.

1. (**대칭인 부분합의 수렴**) $P_J(x) = \sum_{j=-J}^{J}a_j(x)$라 하자. 모든 $x \in \overline{S}$, $x \ne y$에서 극한
   $$
   \mathfrak{G}_S(x, y) = \lim_{J \to \infty}P_J(x)
   $$
   가 있다. 이것을 $S$의 **그린 함수**라 한다. $\mathbb{R}^n$의 유계 부분집합 $K$마다 $J_0$이 있어, $J \ge J_0$인 $P_J - P_{J_0}$은 $K$에서 정해지고 $J \to \infty$일 때 $K$에서 고르게 수렴한다.
2. (**그린 함수의 성질**) $x$의 함수 $\mathfrak{G}_S(x, y)$는 $S - \{y\}$에서 조화이고, $\mathfrak{v}(x - y)$와의 차는 $\overline{S}$를 포함하는 열린집합에서 조화이며, 벽의 점에서 $0$이다. $x, y \in S$, $x \ne y$이면 $\mathfrak{G}_S(x, y) = \mathfrak{G}_S(y, x)$이고 $\mathfrak{G}_S(x, y) < 0$이다.
3. (**벽을 따라 지수로 줄어든다**) $n$과 $L$만으로 정해지는 실수 $A$가 있어, $\lVert x' - y' \rVert \ge L$인 모든 $x \in \overline{S}$, $y \in S$에서
   $$
   \begin{aligned}
   &|\mathfrak{G}_S(x, y)| \\
   &\quad \le A\exp\Bigl(-\frac{\pi\lVert x' - y' \rVert}{2L}\Bigr)
   \end{aligned}
   $$
   이다.
4. (**평면의 띠**) $n = 2$이고 $v = x_2 - y_2$라 하면, $x \in \overline{S}$, $x \ne y$에서
   $$
   \begin{aligned}
   &\mathfrak{G}_S(x, y) \\
   &\ = \frac{1}{4\pi}\ln\frac{\cosh\frac{\pi v}{L} - \cos\frac{\pi(x_1 - y_1)}{L}}{\cosh\frac{\pi v}{L} - \cos\frac{\pi(x_1 + y_1)}{L}}
   \end{aligned}
   $$
   이다.
5. (**유일성**) $D : \overline{S} \to \mathbb{R}$가 연속이고 유계이며 $S$에서 조화이고 벽의 점에서 $0$이면 $D = 0$이다. 따라서 $\overline{S} - \{y\}$에서 연속이고 벽의 점에서 $0$이며 $\mathfrak{v}(x - y)$와의 차가 $S$ 위의 조화함수로 넓혀지고 $y$의 어떤 둘레 밖에서 유계인 함수는 $\mathfrak{G}_S(x, y)$뿐이다.
:::

:::english
Let $n \ge 2$ and $L > 0$, and write $x \in \mathbb{R}^n$ as $x = (x_1, x')$ with $x' \in \mathbb{R}^{n-1}$. Put $S = \{x \in \mathbb{R}^n : 0 < x_1 < L\}$ with closure $\overline{S}$; the points with $x_1 = 0$ or $x_1 = L$ are called wall points. For $y = (y_1, y')$ put $s(y) = (-y_1, y')$, and let $e_1$ be the first standard basis vector. The fundamental solution $\mathfrak{v}$ and harmonic functions are those of the corresponding entries. For $y \in S$ and an integer $j$ write $a_j(x) = \mathfrak{v}(x - y - 2jLe_1) - \mathfrak{v}(x - s(y) - 2jLe_1)$. Repeated reflection of $y$ in the walls gives the points $y + 2jLe_1$ (an even number of times) and $s(y) + 2jLe_1$ (an odd number of times). Among these only $y$ lies in $\overline{S}$.

1. (**Convergence of the symmetric partial sums**) Let $P_J(x) = \sum_{j=-J}^{J}a_j(x)$. For every $x \in \overline{S}$, $x \ne y$, the limit $\mathfrak{G}_S(x, y) = \lim_{J \to \infty}P_J(x)$ exists. It is called the **Green's function** of $S$. For each bounded subset $K$ of $\mathbb{R}^n$ there is a $J_0$ such that for $J \ge J_0$ the functions $P_J - P_{J_0}$ are defined on $K$ and converge uniformly on $K$ as $J \to \infty$.
2. (**Properties of the Green's function**) As a function of $x$, $\mathfrak{G}_S(x, y)$ is harmonic in $S - \{y\}$, its difference from $\mathfrak{v}(x - y)$ is harmonic in an open set containing $\overline{S}$, and it vanishes at wall points. If $x, y \in S$ and $x \ne y$, then $\mathfrak{G}_S(x, y) = \mathfrak{G}_S(y, x)$ and $\mathfrak{G}_S(x, y) < 0$.
3. (**Exponential decay along the walls**) There is a real number $A$ depending only on $n$ and $L$ such that $|\mathfrak{G}_S(x, y)| \le A\exp(-\pi\lVert x' - y' \rVert/(2L))$ for all $x \in \overline{S}$, $y \in S$ with $\lVert x' - y' \rVert \ge L$.
4. (**The strip in the plane**) If $n = 2$ and $v = x_2 - y_2$, then for $x \in \overline{S}$, $x \ne y$, $\mathfrak{G}_S(x, y) = \frac{1}{4\pi}\ln\frac{\cosh(\pi v/L) - \cos(\pi(x_1 - y_1)/L)}{\cosh(\pi v/L) - \cos(\pi(x_1 + y_1)/L)}$.
5. (**Uniqueness**) If $D : \overline{S} \to \mathbb{R}$ is continuous and bounded, harmonic in $S$, and zero at wall points, then $D = 0$. Hence $\mathfrak{G}_S(x, y)$ is the only function that is continuous on $\overline{S} - \{y\}$, zero at wall points, differs from $\mathfrak{v}(x - y)$ by a function that extends to a harmonic function in $S$, and is bounded outside some neighbourhood of $y$.
:::

## 직관

거울 두 장을 마주 세우고 그 사이에 촛불을 놓으면 촛불이 끝없이 늘어서 보입니다. [[method-of-images|영상법]]의 절차를 그대로 하면 왼쪽 벽에서 반사한 점을 오른쪽 벽에서 다시 반사하고, 이것이 끝나지 않습니다. 나온 점들은 간격 $2L$로 두 줄을 이룹니다. 하나는 $y$에서 시작하고 부호가 $1$이며, 다른 하나는 $s(y)$에서 시작하고 부호가 $-1$입니다. 점마다 판 밖에 있으므로 둘째 단계는 통과합니다. 남은 물음은 무한히 많은 항을 더할 수 있는가입니다.

기본해 하나는 멀리서 천천히 줄고, $n = 2$이면 오히려 커집니다. 부호가 반대인 두 점을 묶으면 먼 항은 $|j|^{1-n}$의 크기가 됩니다. $n = 2$에서는 이것도 부족합니다. $j$와 $-j$의 항까지 묶으면 한쪽은 밀고 한쪽은 당겨서 $|j|^{-n}$의 크기가 되고, 그제야 모든 $n \ge 2$에서 합이 수렴합니다. 그래서 (1)은 대칭인 부분합을 말합니다.

(3)은 벽이 전하를 가린다는 것입니다. 전하에서 벽을 따라 멀어지면 반대 부호의 전하들이 영향을 거의 모두 지웁니다.

## 증명

:::idea
수렴은 $\mathfrak{v}$의 이계 차분으로 어림합니다. 유일성은 두 벽에서 번갈아 홀수로 반사하여 $\mathbb{R}^n$ 전체의 유계 조화함수를 만들면 리우빌의 정리에서 나옵니다. 지수 감소는 먼저 급수에서 거친 어림을 얻고, 벽에서 양수인 비교함수와 견줍니다.
:::

:::hint
(3)의 비교함수로 $\sin(\pi x_1/L)e^{-\pi\lVert x' - y' \rVert/L}$을 쓰면 벽에서 $0$이라 $\lVert x' - y' \rVert = L$인 곳의 견줌이 벽 가까이에서 까다롭습니다. 사인의 폭을 두 배로 넓히고 가운데로 옮기면 벽에서도 양수가 됩니다.
:::

:::proof
$\mathfrak{v}(x) = \varphi(\lVert x \rVert)$로 쓴다. 기본해의 (1)에 의해 $\varphi'(r) = 1/(n\kappa_nr^{n-1})$이고, $\xi \ne 0$과 단위벡터 $\omega$에 대하여 $t$의 함수 $\mathfrak{v}(\xi + t\omega)$의 $t = 0$에서의 이계 미분계수는
$$
\frac{1}{n\kappa_n\lVert \xi \rVert^n}\Bigl(1 - \frac{n\langle \xi, \omega \rangle^2}{\lVert \xi \rVert^2}\Bigr)
$$
이므로 그 크기는 $\frac{n-1}{n\kappa_n}\lVert \xi \rVert^{-n}$ 이하이다.

**(1).** $\rho \ge \lVert y \rVert$이고 $\lVert x \rVert \le \rho$라 하자. $b = x - y$나 $b = x - s(y)$이면 $\lVert b \rVert \le 2\rho$이다. $j \ge 1$이 $jL \ge 2\rho$를 만족하고 $z = 2jLe_1$이면 $0 \le t \le 1$에서 $\lVert z \pm tb \rVert \ge \lVert z \rVert/2 = jL$이므로, 테일러의 정리에 의해
$$
\begin{aligned}
&|\mathfrak{v}(z + b) + \mathfrak{v}(z - b) - 2\mathfrak{v}(z)| \\
&\quad \le \frac{(n - 1)(2\rho)^2}{n\kappa_n(jL)^n}
\end{aligned}
$$
이다. $\mathfrak{v}(b - z) = \mathfrak{v}(z - b)$이므로 $b = x - y$일 때의 식에서 $b = x - s(y)$일 때의 식을 빼면
$$
|a_j(x) + a_{-j}(x)| \le \frac{8(n - 1)\rho^2}{n\kappa_nL^n}\cdot\frac{1}{j^n}
$$
이다. $n \ge 2$이므로 [[p-series|p-급수]] $\sum j^{-n}$은 수렴하고, [[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (4)에 의해 $J_0L \ge 2\rho$이면 $P_J - P_{J_0}$은 $C(0, \rho)$에서 고르게 수렴한다.

**(2)의 조화와 벽.** $\delta = \min(y_1, L - y_1)$이고 $T = \{x : -\delta < x_1 < L + \delta\}$라 하자. $y$가 아닌 반사점의 첫째 좌표는 $-\delta$ 이하이거나 $L + \delta$ 이상이므로, $y$가 아닌 점에 놓인 항은 모두 $T$에서 조화이다. (1)과 [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (5)에 의해 $\mathfrak{G}_S(x, y) - \mathfrak{v}(x - y)$는 $T$의 유계 열린 부분집합마다 조화이므로 $T$에서 조화이다.

$x_1 = 0$이면 $\lVert x - y - 2jLe_1 \rVert = \lVert x - s(y) + 2jLe_1 \rVert$이므로 $P_J(x)$의 앞의 항들은 뒤의 항들과 $j$를 $-j$로 바꾸어 지워지고 $P_J(x) = 0$이다. $x_1 = L$이면 벽 $x_1 = L$에 대한 반사가 $y + 2jLe_1$을 $s(y) + 2(1 - j)Le_1$로 보내므로, 지워지지 않는 것은 양 끝의 두 항이고
$$
\begin{aligned}
P_J(x) &= \mathfrak{v}(x - s(y) - 2(J + 1)Le_1) \\
&\quad - \mathfrak{v}(x - s(y) + 2JLe_1)
\end{aligned}
$$
이다. 두 벡터의 노름의 차는 $J$에 따르지 않는 수 이하이고 노름은 $J \to \infty$일 때 한없이 커지며 $\varphi'(r) \to 0$이므로, 평균값 정리에 의해 $P_J(x) \to 0$이다.

대칭은 항마다 본다. $\mathfrak{v}(x - y - 2jLe_1) = \mathfrak{v}(y - x + 2jLe_1)$이고, $s$를 씌우면 $\mathfrak{v}(x - s(y) - 2jLe_1) = \mathfrak{v}(y - s(x) - 2jLe_1)$이다. 앞의 것은 $j$와 $-j$의 항을 바꾼 것이므로 $x$와 $y$를 바꾸어도 $P_J$가 같다.

**거친 어림.** $x \in \overline{S}$, $y \in S$이고 $\rho = \lVert x' - y' \rVert \ge L$이라 하자. 실수 $\sigma$에 대하여 $g(\sigma) = \varphi(\sqrt{\sigma^2 + \rho^2})$로 두면 $g$는 짝함수이고
$$
\begin{gathered}
g'(\sigma) = \frac{\sigma}{n\kappa_n(\sigma^2 + \rho^2)^{n/2}}, \\
|g''(\sigma)| \le \frac{n - 1}{n\kappa_n(\sigma^2 + \rho^2)^{n/2}}
\end{gathered}
$$
이다. 또
$$
a_j(x) = -\int_{-y_1}^{y_1}g'(x_1 + \tau - 2jL)\,d\tau
$$
이다. $c = x_1 + \tau$라 하면 $|c| \le 2L$이고, $g'$은 홀함수이므로 $j \ge 1$에서
$$
\begin{aligned}
&|g'(c - 2jL) + g'(c + 2jL)| \\
&\quad = |g'(2jL + c) - g'(2jL - c)| \\
&\quad \le \frac{4(n - 1)L}{n\kappa_n\bigl((2(j - 1)L)^2 + \rho^2\bigr)^{n/2}}
\end{aligned}
$$
이다. $j$에 대해 더하자. $j = 1$인 항의 분모에는 $\rho^n$이 있고, $j \ge 2$인 항은 감소하는 함수의 적분으로 눌리므로
$$
\begin{aligned}
&\sum_{j=1}^{\infty}\frac{1}{\bigl((2(j - 1)L)^2 + \rho^2\bigr)^{n/2}} \\
&\quad \le \frac{1}{\rho^n} + \int_0^\infty\frac{dt}{(4L^2t^2 + \rho^2)^{n/2}} \\
&\quad \le \frac{1}{\rho^n} + \frac{\pi}{4L\rho^{n-1}}
\end{aligned}
$$
이다. 마지막 부등식은 $2Lt = \rho u$로 바꾸고 $(1 + u^2)^{-n/2} \le (1 + u^2)^{-1}$을 쓴 것이다. $|g'(c)| \le 2L/(n\kappa_n\rho^n)$이고 $\rho \ge L$, $2y_1 \le 2L$이므로, $n$과 $L$만으로 정해지는 $A_0$이 있어
$$
|\mathfrak{G}_S(x, y)| \le \frac{A_0}{\rho^{n-1}} \quad (\rho \ge L) \quad (\mathrm{C})
$$
이다.

**(3).** $y$를 고정하고 $\rho = \lVert x' - y' \rVert > 0$인 $x$에 대하여
$$
\begin{gathered}
\Psi(x) = \sin\Bigl(\frac{\pi x_1}{2L} + \frac{\pi}{4}\Bigr)e^{-c\rho}, \\
c = \frac{\pi}{2L}
\end{gathered}
$$
로 두자. $0 \le x_1 \le L$이면 사인의 값은 $1/\sqrt{2}$ 이상이다. $\mathbb{R}^{n-1}$에서 $\rho$만의 함수 $e^{-c\rho}$의 라플라시안은 $(c^2 - c(n - 2)/\rho)e^{-c\rho}$이므로(조화함수의 (5))
$$
\operatorname{lap}\Psi = -\frac{c(n - 2)}{\rho}\Psi \le 0
$$
이다. $A_1 = \sqrt{2}A_0L^{1-n}e^{\pi/2}$으로 두면 $\rho = L$에서 (C)에 의해 $|\mathfrak{G}_S(x, y)| \le A_1\Psi(x)$이다. $\varepsilon > 0$이라 하고, $\rho \ge \rho_1$이면 (C)의 오른쪽이 $\varepsilon$ 이하인 $\rho_1 > L$을 잡는다. 콤팩트 집합 $K = \{x \in \overline{S} : L \le \rho \le \rho_1\}$의 경계에서 $\pm\mathfrak{G}_S(x, y) - A_1\Psi(x) \le \varepsilon$이고 $K$의 내부에서 이 함수들의 라플라시안은 $0$ 이상이다. [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (2)에 의해 $K$에서도 $\varepsilon$ 이하이다. $\rho_1$은 얼마든지 크게 잡을 수 있으므로 $\rho \ge L$인 모든 점에서 $|\mathfrak{G}_S(x, y)| \le A_1\Psi(x) + \varepsilon$이고, $\varepsilon$이 임의이므로 $A = A_1$로 (3)이 성립한다.

**(2)의 부호.** $\varepsilon > 0$이라 하자. $\overline{S}$를 $\lVert x' - y' \rVert \le \rho_1$로 자르고 $y$가 중심인 작은 열린 공을 뺀 콤팩트 집합을 생각하자. $x \to y$이면 $\mathfrak{G}_S(x, y) \to -\infty$이고 (C)가 있으므로, $\rho_1$이 크고 공이 작으면 경계에서 값이 $\varepsilon$ 이하이다. 최대 원리에 의해 $\mathfrak{G}_S(x, y) \le \varepsilon$이고, 따라서 $\le 0$이다. $S$는 볼록하므로, $0$이 되는 점이 없다는 것은 영상법의 (2)의 증명에서와 같이 그 점에서 $y$로 가는 선분을 따라 평균값 성질([[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (3))을 쓰면 나온다.

**(5).** $x \in \overline{S}$와 정수 $j$에 대하여
$$
\begin{aligned}
\tilde{D}(x + 2jLe_1) &= D(x), \\
\tilde{D}(s(x) + 2jLe_1) &= -D(x)
\end{aligned}
$$
로 정한다. 두 식은 $\mathbb{R}^n$을 덮고, 겹치는 점은 첫째 좌표가 $L$의 정수배인 점뿐이며 거기서는 둘 다 $0$이다. 그러므로 $\tilde{D}$는 $\mathbb{R}^n$에서 정해진 유계 연속함수이다. $k$가 정수이면 초평면 $x_1 = kL$에 대한 반사 $\eta$는 $\eta(x) = s(x) + 2kLe_1$이고 $\tilde{D}(\eta(x)) = -\tilde{D}(x)$이다. 첫째 좌표가 $L$의 정수배가 아닌 점의 둘레에서는 $\tilde{D}$가 조화이므로 작은 반지름에서 평균값 성질을 가진다. 첫째 좌표가 $kL$인 점 $p$에서는 $\tilde{D}(p) = 0$이고 위의 반사에 대해 홀수이므로 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (3)에 의해 구면 위의 평균도 $0$이다. 공의 푸아송 핵의 (4)에 의해 $\tilde{D}$는 조화이고, [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (5)에 의해 상수이며, $\tilde{D}(0) = 0$이다.

둘째 문장의 함수와 $\mathfrak{G}_S(x, y)$의 차는 $S$ 위의 조화함수로 넓혀지고 벽에서 $0$이다. $\mathfrak{G}_S(x, y)$는 (C)에 의해 $y$의 둘레 밖에서 유계이므로 차는 유계이고, 따라서 $0$이다.

**(4).** 오른쪽을 $Q(x)$라 하고 $x$, $y$를 복소수 $x_1 + x_2i$, $y_1 + y_2i$로도 쓴다. $f(x) = e^{i\pi x/L} - e^{i\pi y/L}$, $h(x) = e^{i\pi x/L} - e^{-i\pi\overline{y}/L}$로 두면 $|e^{i\pi x/L}| = e^{-\pi x_2/L}$이므로
$$
\begin{aligned}
&|f(x)|^2 = 2e^{-\pi(x_2 + y_2)/L} \\
&\ \cdot \Bigl(\cosh\frac{\pi v}{L} - \cos\frac{\pi(x_1 - y_1)}{L}\Bigr)
\end{aligned}
$$
이고 $|h(x)|^2$은 $x_1 - y_1$을 $x_1 + y_1$로 바꾼 것이다. 따라서 $Q = \frac{1}{2\pi}\ln|f/h|$이다. $x \in \overline{S}$이면 $0 < x_1 + y_1 < 2L$이므로 $h(x) \ne 0$이고, $f(x) = 0$인 것은 $x = y$일 때뿐이다. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)에 의해 $f'(y) = \frac{i\pi}{L}e^{i\pi y/L} \ne 0$이므로 $f(x)/(x - y)$는 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)에 의해 $y$에서 $0$이 아닌 값을 가지는 정칙함수로 넓혀진다. 그래서 [[harmonic-functions-and-holomorphic-functions|조화함수와 정칙함수]]의 (6)에 의해 $Q(x) - \mathfrak{v}(x - y)$는 $S$ 위의 조화함수로 넓혀진다.

$x_1 = 0$이면 두 코사인이 같고, $x_1 = L$이면 $\cos(\pi - t) = \cos(\pi + t)$이므로 역시 같아 $Q = 0$이다. $|v| \to \infty$이면 분수는 $x_1$에 대해 고르게 $1$로 가므로 $Q$는 $y$의 둘레 밖에서 유계이다. (5)에 의해 $Q(x) = \mathfrak{G}_S(x, y)$이다.
:::

## 예시와 반례

:::example[띠의 가운데에 놓은 점전하]
$n = 2$이고 $y = (L/2, 0)$, $x = (L/2, v)$, $v \ne 0$이라 합시다. $\cos 0 = 1$, $\cos\pi = -1$이므로 (4)는
$$
\mathfrak{G}_S(x, y) = \frac{1}{4\pi}\ln\frac{\cosh\frac{\pi v}{L} - 1}{\cosh\frac{\pi v}{L} + 1}
$$
입니다. $L = 1$, $v = 1$이면 약 $-0.01376$입니다. $|v|$가 크면 $\ln$의 값은 $-2/\cosh\frac{\pi v}{L}$에 가깝고, 그래서 전체는 $-\frac{1}{\pi}e^{-\pi|v|/L}$에 가깝습니다. $L = 1$, $v = 1$에서 이 어림도 약 $-0.01376$입니다.

줄어드는 지수는 $\pi/L$이고 (3)이 보장하는 $\pi/(2L)$의 두 배입니다. (3)은 가장 좋은 지수를 주장하지 않습니다.
:::

:::example[두 판 사이의 전하가 판에서 받는 영향]
$n = 3$이고 $y = (L/2, 0, 0)$이라 합시다. 반사한 점은 $y$에서 거리가 $kL$($k = 1, 2, \dots$)인 자리에 양쪽으로 하나씩 있고 부호는 $(-1)^k$입니다. $\mathfrak{v}(x) = -\frac{1}{4\pi\lVert x \rVert}$이므로, $x \to y$일 때 반사한 점들만의 합은
$$
\begin{aligned}
&\mathfrak{G}_S(x, y) - \mathfrak{v}(x - y) \\
&\quad \to -\frac{2}{4\pi L}\sum_{k=1}^\infty\frac{(-1)^k}{k} = \frac{\ln 2}{2\pi L}
\end{aligned}
$$
로 갑니다. 대칭인 부분합 $P_J$는 이 교대급수의 부분합에서 마지막 거리의 점을 한쪽에서만 더한 것이고, 그 차는 $0$으로 갑니다. 벽이 하나이고 거리가 $L/2$이면 같은 값은 $\frac{1}{4\pi L}$이므로, 두 벽의 것은 그 $2\ln 2 \approx 1.386$배이고 두 배는 아닙니다.
:::

:::counterexample[평면에서 부분합을 대칭이 아니게 자르기]
$n = 2$에서 $P_J$ 대신 $j = -J$부터 $2J$까지 더하면 어떻게 될까요? 더 들어간 항은 $j = J + 1, \dots, 2J$이고, $j$가 크면
$$
a_j(x) = \frac{y_1}{2\pi jL} + O(j^{-2})
$$
입니다. $\sum_{j=J+1}^{2J}\frac{1}{j} \to \ln 2$이므로 이 부분합은 $\mathfrak{G}_S(x, y) + \frac{y_1\ln 2}{2\pi L}$로 수렴합니다. 극한은 여전히 조화이지만 벽에서 $0$이 아닙니다. $n = 2$에서는 어떤 순서로 더하는지가 답을 바꿉니다. $n \ge 3$이면 $a_j$가 $|j|^{1-n}$의 크기라서 급수가 절대수렴하고 이런 일이 없습니다.
:::

:::counterexample[유계라는 조건을 뺀 유일성]
$D(x) = e^{\pi x_2/L}\sin\frac{\pi x_1}{L}$은 $\overline{S}$에서 연속이고 조화이며 벽에서 $0$이지만 $0$이 아닙니다. 유계가 아니므로 (5)에 어긋나지 않습니다. 반공간에서는 일차로 커지는 $x_n$이 유일성을 깨뜨렸는데, 여기서는 이 예가 지수로 커집니다.
:::

## 확인 질문

:::check[$n = 2$, $L = 1$이고 $y = (\frac{1}{2}, 0)$, $x = (\frac{1}{4}, 0)$일 때 $\mathfrak{G}_S(x, y)$를 구하십시오.]
$v = 0$이고 $\cosh 0 = 1$, $\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$, $\cos\frac{3\pi}{4} = -\frac{\sqrt{2}}{2}$이므로
$$
\mathfrak{G}_S(x, y) = \frac{1}{4\pi}\ln\frac{2 - \sqrt{2}}{2 + \sqrt{2}} \approx -0.140
$$
입니다.
:::

:::check[한 변이 $1$인 정사각형의 안쪽도 같은 방법으로 반사할 수 있습니다. 반사한 점들은 어떻게 놓입니까?]
두 방향으로 되풀이하므로 $(\pm y_1 + 2j, \pm y_2 + 2k)$($j$, $k$는 정수)의 네 가지이고, 부호는 음의 부호의 개수가 짝수이면 $1$, 홀수이면 $-1$입니다. 정사각형 안에는 $y$뿐이지만 평면 전체에 퍼진 이중급수이므로, 더하는 순서와 수렴을 이 항목의 (1)과는 따로 살펴야 합니다.
:::
