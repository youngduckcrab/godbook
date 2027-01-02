---
title: 상자의 디리클레 문제와 급수
title_en: The Dirichlet Problem on a Box by Series
aliases: [n차원 상자의 디리클레 문제, 직육면체의 라플라스 방정식, 정육면체의 디리클레 문제, Dirichlet problem on a box, Laplace equation in a cube]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35C10", "42B05"]
level: grad
summary: "n차원 상자의 한 면에만 자료를 준 라플라스 방정식의 해를 사인의 곱과 쌍곡사인의 급수로 적고, 자료가 있는 면에서 떨어진 곳의 오차를 지수로 어림한다. 모든 면의 자료는 면마다의 유계인 해의 합으로 풀리고, 모서리에서 자료가 이어지지 않아도 된다. 한 면만 1 인 정육면체의 중심에서 값은 면의 수의 역수이다."
requires: [separation-of-variables-for-laplace-equation, maximum-principle-on-a-compact-set, green-function-of-a-bounded-domain, classical-solvability-of-the-poisson-problem, boundary-continuity-by-barriers, poisson-kernel-of-a-ball, stone-weierstrass-theorem, dirichlet-eigenvalues-of-a-bounded-open-set, l2-space-of-an-open-set, dini-theorem, dirichlet-problem-on-a-rectangle, harmonic-function-in-rn, absolutely-summable-scalar-function, hyperbolic-cosine-and-sine, cosine-and-sine, integral-on-an-open-set, cauchy-schwarz-inequality, norm-in-inner-product-space, convex-set, interior-and-closure, boundary, compact-space]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "직사각형의 한 변과 네 변의 자료 laplace.tex:4269–5064"
    checked: original
    note: "출처는 평면의 직사각형에서 자료를 변마다 나누고 쌍곡사인과 사인의 곱을 더해 해를 적으며, 급수의 수렴은 다루지 않는다. 꼭짓점의 값이 0 이 아니면 일차식과 xy 의 합으로 맞춘 뒤 나누며(laplace.tex:4987–5064), 반례 '모서리의 값을 일차식으로 이어 맞추기'가 이 방법을 다룬다. 이 항목은 같은 계산을 n차원 상자에서 진술하고, 나머지의 어림 (2)와 모서리에서 자료가 뛰는 경우의 (3), (4)를 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$이고 $\ell_1, \dots, \ell_n$은 양수이다. $\mathbb{R}^n$의 점을 $x = (x', x_n)$, $x' = (x_1, \dots, x_{n-1})$로 쓰고
$$
\begin{aligned}
Q' &= (0, \ell_1) \times \dots \times (0, \ell_{n-1}), \\
Q &= Q' \times (0, \ell_n)
\end{aligned}
$$
이라 하자. $\overline{Q}$는 [[interior-and-closure|폐포]], $\partial Q$는 [[boundary|경계]]이다. 디리클레 문제와 그 해는 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]], 유계인 해는 [[separation-of-variables-for-laplace-equation|라플라스 방정식의 변수분리]]의 (4), 적분은 [[integral-on-an-open-set|열린집합 위의 적분]], 집합 위의 합은 [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수와 유한 부분합]]의 것이다.

자연수의 열 $m = (m_1, \dots, m_{n-1})$ 전체의 집합을 $\mathbb{N}^{n-1}$로 쓰고
$$
\begin{aligned}
S_m(x') &= \prod_{j=1}^{n-1}\sin\frac{\pi m_jx_j}{\ell_j}, \\
\mu_m &= \pi\Bigl(\sum_{j=1}^{n-1}\frac{m_j^2}{\ell_j^2}\Bigr)^{1/2}
\end{aligned}
$$
으로 둔다. 유계이고 연속인 $g : Q' \to \mathbb{R}$에 대하여
$$
c_m(g) = \frac{2^{n-1}}{\ell_1 \cdots \ell_{n-1}}\int_{Q'} g\,S_m
$$
이라 하자. 다음이 성립한다.

1. (**윗면의 자료**) $g : \overline{Q'} \to \mathbb{R}$가 연속이고 $\partial Q'$에서 $0$이라 하자. 경계값이 $x_n = \ell_n$인 면에서 $g(x')$이고 나머지 면에서 $0$인 $\overline{Q}$의 디리클레 문제의 해 $u$는 정확히 하나 있고, $0 \le x_n < \ell_n$인 $\overline{Q}$의 모든 점에서
   $$
   \begin{aligned}
   &u(x) = \sum_{m \in \mathbb{N}^{n-1}} c_m(g)\,S_m(x') \\
   &\qquad\qquad \cdot \frac{\sinh(\mu_mx_n)}{\sinh(\mu_m\ell_n)}
   \end{aligned}
   $$
   이다. 이 합은 절대수렴한다. 모든 $m_j \le M$인 항만 더한 부분합을 몇 번이든 편미분한 것은 $M$이 커질 때 $Q$에 포함되는 모든 콤팩트 집합에서 $u$의 같은 편도함수로 고르게 수렴한다.
2. (**나머지**) (1)에서 $|g| \le B$이고 $0 < \delta \le \ell_n$이라 하자. $\ell = \max_{j < n}\ell_j$이고
   $$
   q = \exp\Bigl(-\frac{\pi\delta}{\ell\sqrt{n-1}}\Bigr)
   $$
   이면, $x_n \le \ell_n - \delta$인 $\overline{Q}$의 모든 점과 $0$ 이상인 모든 정수 $M$에서 $u(x)$와, 모든 $m_j \le M$인 항의 합의 차의 크기는
   $$
   \frac{2^{n-1}(n-1)B\,q^{M+1}}{(1-q)^{n-1}}
   $$
   이하이다.
3. (**모든 면의 자료**) $A$를 좌표 둘이 끝값인 점, 곧 $i < j$인 $i$, $j$가 있어 $x_i \in \{0, \ell_i\}$이고 $x_j \in \{0, \ell_j\}$인 점 전체의 집합이라 하자.
   - (i) $\psi : \partial Q - A \to \mathbb{R}$가 유계이고 연속이면, 자료 $\psi$의 유계인 해 $u : \overline{Q} - A \to \mathbb{R}$가 정확히 하나 있다. $u$는 한 면에서 $\psi$이고 나머지 면에서 $0$인 자료 $2n$개의 유계인 해의 합이다.
   - (ii) 윗면에서 $g$이고 나머지 면에서 $0$인 자료의 유계인 해는, $g : Q' \to \mathbb{R}$가 유계이고 연속이면 $x_n < \ell_n$에서 (1)의 급수이고 (2)의 어림도 성립한다. 다른 면은 좌표의 순서를 바꾸고 $x_j$를 $\ell_j - x_j$로 바꾸어 같은 꼴이 된다.
   - (iii) $\psi$가 $\varphi \in C(\partial Q)$의 제한이면, 경계값이 $\varphi$인 디리클레 문제의 해가 있고 그것은 $\overline{Q} - A$에서 (i)의 $u$이다.
4. (**한 면만 1**) 윗면에서 $1$이고 나머지 면에서 $0$인 자료의 유계인 해를 $U$라 하자.
   - (i) $c_m(1)$은 모든 $m_j$가 홀수이면 $\prod_{j=1}^{n-1}\frac{4}{\pi m_j}$이고 아니면 $0$이다.
   - (ii) $g_k : \overline{Q'} \to \mathbb{R}$가 연속이고 $\partial Q'$에서 $0$이며 $0 \le g_k \le g_{k+1} \le 1$이고 $Q'$의 모든 점에서 $g_k(x') \to 1$이면, $x_n < \ell_n$인 $\overline{Q} - A$의 모든 점에서 $g_k$에 대한 (1)의 해는 $U$로 수렴한다.
   - (iii) $\ell_1 = \dots = \ell_n$이면 중심에서 $U$의 값은 $\frac{1}{2n}$이다. $n = 3$이면
     $$
     \begin{aligned}
     &\frac{16}{\pi^2}\sum_{m, k\text{ 홀수}}\frac{(-1)^{(m+k-2)/2}}{2mk} \\
     &\quad \cdot \frac{1}{\cosh\bigl(\frac{\pi}{2}\sqrt{m^2 + k^2}\bigr)} = \frac{1}{6}
     \end{aligned}
     $$
     이다.
:::

:::english
Let $n \ge 2$ and $\ell_1, \dots, \ell_n > 0$. Write $x = (x', x_n)$ with $x' = (x_1, \dots, x_{n-1})$, $Q' = (0, \ell_1) \times \dots \times (0, \ell_{n-1})$ and $Q = Q' \times (0, \ell_n)$. The Dirichlet problem is that of the entry on the maximum principle on a compact set, and bounded solutions are those of (4) in the entry on separation of variables. For $m = (m_1, \dots, m_{n-1}) \in \mathbb{N}^{n-1}$ put $S_m(x') = \prod_{j=1}^{n-1}\sin(\pi m_jx_j/\ell_j)$ and $\mu_m = \pi(\sum_{j=1}^{n-1}m_j^2/\ell_j^2)^{1/2}$. For bounded continuous $g : Q' \to \mathbb{R}$ let $c_m(g) = \frac{2^{n-1}}{\ell_1 \cdots \ell_{n-1}}\int_{Q'} g\,S_m$. The following hold.

1. (**Data on the top face**) Let $g : \overline{Q'} \to \mathbb{R}$ be continuous and zero on $\partial Q'$. The Dirichlet problem on $\overline{Q}$ with boundary values $g(x')$ on the face $x_n = \ell_n$ and $0$ on the other faces has exactly one solution $u$, and at every point of $\overline{Q}$ with $0 \le x_n < \ell_n$ we have $u(x) = \sum_{m} c_m(g)S_m(x')\frac{\sinh(\mu_mx_n)}{\sinh(\mu_m\ell_n)}$ with absolute convergence. Partial derivatives of any order of the partial sums over all $m_j \le M$ converge, as $M$ grows, to those of $u$ uniformly on every compact subset of $Q$.
2. (**Remainder**) Let $|g| \le B$ in (1) and $0 < \delta \le \ell_n$. Put $\ell = \max_{j < n}\ell_j$ and $q = \exp(-\pi\delta/(\ell\sqrt{n-1}))$. At every point of $\overline{Q}$ with $x_n \le \ell_n - \delta$ and for every integer $M \ge 0$, $u(x)$ differs from the sum of the terms with all $m_j \le M$ by at most $2^{n-1}(n-1)B\,q^{M+1}/(1-q)^{n-1}$.
3. (**Data on all faces**) Let $A$ be the set of points with two coordinates at end values: $x_i \in \{0, \ell_i\}$ and $x_j \in \{0, \ell_j\}$ for some $i < j$.
   - (i) If $\psi : \partial Q - A \to \mathbb{R}$ is bounded and continuous, there is exactly one bounded solution $u : \overline{Q} - A \to \mathbb{R}$ with data $\psi$. It is the sum of the bounded solutions for the $2n$ data that equal $\psi$ on one face and $0$ on the others.
   - (ii) For bounded continuous $g : Q' \to \mathbb{R}$, the bounded solution with data $g$ on the top face and $0$ on the others is given for $x_n < \ell_n$ by the series in (1), and the estimate (2) holds. The other faces reduce to this case by permuting coordinates and replacing $x_j$ by $\ell_j - x_j$.
   - (iii) If $\psi$ is the restriction of $\varphi \in C(\partial Q)$, then the Dirichlet problem with boundary values $\varphi$ has a solution, and on $\overline{Q} - A$ it is the function $u$ of (i).
4. (**One face equal to 1**) Let $U$ be the bounded solution with data $1$ on the top face and $0$ on the others.
   - (i) $c_m(1)$ is $\prod_{j=1}^{n-1}\frac{4}{\pi m_j}$ if all $m_j$ are odd, and $0$ otherwise.
   - (ii) If $g_k : \overline{Q'} \to \mathbb{R}$ are continuous and zero on $\partial Q'$, $0 \le g_k \le g_{k+1} \le 1$, and $g_k(x') \to 1$ at every point of $Q'$, then the solutions in (1) for $g_k$ converge to $U$ at every point of $\overline{Q} - A$ with $x_n < \ell_n$.
   - (iii) If $\ell_1 = \dots = \ell_n$, then the value of $U$ at the centre is $\frac{1}{2n}$. For $n = 3$ this says $\frac{16}{\pi^2}\sum_{m, k\text{ odd}}\frac{(-1)^{(m+k-2)/2}}{2mk\cosh(\frac{\pi}{2}\sqrt{m^2 + k^2})} = \frac{1}{6}$.
:::

## 직관

평면의 직사각형에서 한 일을 좌표가 더 많은 상자에서 되풀이합니다. 윗면의 자료만 남기면 $x_1, \dots, x_{n-1}$의 방향은 두 끝의 조건이 모두 $0$이므로 저마다 사인이 나오고, $x_n$ 방향에는 쌍곡사인이 남습니다. 지수의 빠르기 $\mu_m$은 옆 방향 진동수를 피타고라스로 더한 것입니다. 빨리 진동하는 자료일수록 안으로 들어가며 빨리 사라집니다.

차원이 셋 이상이면 새 문제가 하나 생깁니다. 직사각형에서는 꼭짓점 네 개의 값만 맞추면 네 변의 자료가 저마다 양 끝에서 $0$이 되었습니다. 직육면체에서는 면들이 꼭짓점이 아니라 모서리에서 만나고, 모서리를 따라 자료가 마음대로 변합니다. 모서리의 값을 맞추려고 자료를 일차식으로 이어 주면 그 함수가 조화가 아니게 됩니다.

여기서는 맞추기를 그만둡니다. 면마다 그 면의 자료만 남기고 나머지를 $0$으로 하면 모서리에서 자료가 뛰지만, 모서리는 차원이 둘 낮은 집합이므로 변수분리 항목의 (4)에 의해 유계인 해가 하나로 정해집니다. 뛰는 것들은 다 더하면 서로 지워집니다.

## 증명

:::idea
한 면의 자료를 사인의 곱의 유한 합으로 고르게 어림할 수 있는지가 전부입니다. 사인의 곱은 경계에서 모두 $0$이므로 스톤–바이어슈트라스 정리를 바로 쓰기 어렵습니다. 자료를 경계 둘레에서 $0$이 되게 조금 고친 다음, 사인의 곱 하나로 나눈 것을 코사인으로 어림합니다. 모서리에서 뛰는 자료는 연속인 자료의 극한으로 봅니다.
:::

:::hint
$\sin\theta\cos(k\theta)$를 사인의 합으로 고쳐 보십시오.
:::

:::hint
$\mu_m$을 $m_1 + \dots + m_{n-1}$로 아래에서 어림하면 나머지가 등비급수가 됩니다.
:::

:::hint
정육면체의 여섯 면에 차례로 $1$을 준 해를 모두 더하면 무엇입니까?
:::

:::proof
**어림.** $g$가 (1)과 같고 $\varepsilon > 0$이라 하자. $S_m$들의 유한 일차결합 $p$가 있어 $\overline{Q'}$에서 $|g - p| \le \varepsilon$임을 보인다. $\overline{Q'}$에서
$$
\begin{aligned}
g_\varepsilon &= \max\Bigl(g - \frac{\varepsilon}{2}, 0\Bigr) \\
&\quad + \min\Bigl(g + \frac{\varepsilon}{2}, 0\Bigr)
\end{aligned}
$$
으로 두면 $|g - g_\varepsilon| \le \varepsilon/2$이고, $|g| \le \varepsilon/2$인 점에서 $g_\varepsilon = 0$이다. $g$는 연속이고 $\partial Q'$에서 $0$이므로 $\partial Q'$의 점마다 그 가까이에서 $g_\varepsilon = 0$이다. $P(x') = \prod_{j < n}\sin(\pi x_j/\ell_j)$는 $Q'$에서 양수이므로, $Q'$에서 $g_\varepsilon/P$이고 $\partial Q'$에서 $0$인 함수 $f$는 $\overline{Q'}$에서 연속이다.

$0$ 이상인 정수 $k_j$에 대한 $\prod_{j < n}\cos(\pi k_jx_j/\ell_j)$들의 일차결합 전체는, $2\cos\alpha\cos\beta = \cos(\alpha + \beta) + \cos(\alpha - \beta)$이므로 곱에 닫혀 있고, 상수 $1$을 포함하며, $\cos(\pi x_j/\ell_j)$가 $[0, \ell_j]$에서 단사이므로 점을 가른다. [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (3)에 의해 그 가운데 $|f - h| \le \varepsilon/2$인 $h$가 있다. $p = Ph$로 두면 $|P| \le 1$이므로 $|g_\varepsilon - p| \le \varepsilon/2$이고 $|g - p| \le \varepsilon$이다. $2\sin\theta\cos(k\theta) = \sin((k + 1)\theta) - \sin((k - 1)\theta)$이고 $\sin(-\theta) = -\sin\theta$, $\sin 0 = 0$이므로 $p$는 $S_m$들의 유한 일차결합이다.

**(1).** $m \in \mathbb{N}^{n-1}$에 대하여
$$
v_m(x) = S_m(x')\frac{\sinh(\mu_mx_n)}{\sinh(\mu_m\ell_n)}
$$
로 둔다. $\mathbb{R}^n$에서 $\operatorname{lap}v_m = -\mu_m^2v_m + \mu_m^2v_m = 0$이고, $v_m$은 윗면에서 $S_m$, 나머지 면에서 $0$이다. $\varphi \in C(\partial Q)$에 대하여
$$
\begin{aligned}
L_m(\varphi) &= \frac{2^{n-1}}{\ell_1 \cdots \ell_{n-1}} \\
&\quad \cdot \int_{Q'}\varphi(x', \ell_n)S_m(x')\,dx'
\end{aligned}
$$
이라 하면 $L_m$은 선형이고 $|L_m(\varphi)| \le 2^{n-1}\max|\varphi|$이다. $\mathbb{R}^{n-1}$의 상자 $Q'$에 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (i)을 쓰면(내적은 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (1)에 의해 적분이다), $v_l$의 경계값에서 $L_m$의 값은 $l = m$이면 $1$, $l \ne m$이면 $0$이다. $\overline{Q}$의 내부는 $Q$이다.

경계값이 윗면에서 $g$, 나머지에서 $0$인 함수는 $\partial Q$에서 연속이고, 앞의 어림에 의해 $v_m$들의 경계값의 유한 일차결합으로 고르게 어림된다. 그래서 [[separation-of-variables-for-laplace-equation|라플라스 방정식의 변수분리]]의 (1)의 (ii)에 의해 해 $u$가 있고, $c_m = 2^{n-1}$에 대한 그 항목의 $T_D$가 유한한 $D$에서 급수가 성립한다. 해는 최대 원리의 (4)에 의해 하나이다.

$0 < \delta \le \ell_n$, $D_\delta = \{x \in \overline{Q} : x_n \le \ell_n - \delta\}$라 하자. $\mu > 0$, $0 \le t \le \ell_n$이면
$$
\begin{aligned}
\frac{\sinh(\mu t)}{\sinh(\mu\ell_n)} &= e^{-\mu(\ell_n - t)}\,\frac{1 - e^{-2\mu t}}{1 - e^{-2\mu\ell_n}} \\
&\le e^{-\mu(\ell_n - t)}
\end{aligned}
$$
이다. 또 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $|m| = m_1 + \dots + m_{n-1} \le \sqrt{n-1}\,(\sum_jm_j^2)^{1/2}$이므로 $\mu_m \ge \pi|m|/(\ell\sqrt{n-1})$이다. 따라서 (2)의 $q$로
$$
\sup_{D_\delta}|v_m| \le e^{-\mu_m\delta} \le q^{|m|} \qquad (\mathrm{A})
$$
이고 $\sum_mq^{|m|} = \bigl(q/(1 - q)\bigr)^{n-1} < \infty$이다. $x_n < \ell_n$인 점은 어떤 $D_\delta$에 들므로 급수가 성립한다. 도함수에 관한 말은 변수분리 항목의 (1)의 (iii)을 $D = \{x \in Q : x_n < \ell_n - \delta\}$와 $F_M = \{m : \text{모든 } m_j \le M\}$에 쓴 것이다. $Q$의 콤팩트 부분집합은 이런 $D$의 하나에 든다.

**(2).** $|c_m(g)| \le 2^{n-1}B$이다. $F_M$에 들지 않는 $m$은 어떤 $j$에서 $m_j > M$이므로
$$
\begin{aligned}
&\sum_{m \notin F_M}q^{|m|} \\
&\ \le (n - 1)\,\frac{q^{M+1}}{1 - q}\Bigl(\frac{q}{1 - q}\Bigr)^{n-2} \\
&\ \le \frac{(n - 1)q^{M+1}}{(1 - q)^{n-1}}
\end{aligned}
$$
이고, (A)와 함께 (2)를 얻는다.

**(3)의 (i)과 (iii).** $Q$는 볼록하므로 [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)의 (i)에 의해 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족하고, [[green-function-of-a-bounded-domain|유계 열린집합의 그린 함수]]의 (6)에 의해 모든 $\varphi \in C(\partial Q)$의 디리클레 문제에 해가 있다. $A$는 두 좌표를 끝값으로 고정한 점의 집합 $E_{i,j}$($\overline{Q}$에 드는 점만) 유한 개의 합집합이다. $E_{i,j}$를 포함하는, 두 좌표를 고정한 $n - 2$차원 아핀 부분공간 전체의 합집합을 $A^*$라 하면 $A^* \cap \overline{Q} = A$이고 $A^* \cap Q = \emptyset$이다. 그래서 변수분리 항목의 (4)를 $K = \overline{Q}$와 $A^*$에 쓸 수 있고, 유계인 해가 정확히 하나 있다.

$\partial Q - A$의 점에서는 꼭 한 좌표만 끝값이므로, $\partial Q - A$는 서로소인 $2n$개의 면의 합집합이고 저마다 $\partial Q - A$에서 열려 있다. 따라서 $\psi$를 한 면에만 남긴 자료도 유계이고 연속이다. 그 유계인 해 $2n$개의 합은 유계이고 연속이며 조화이고 자료가 $\psi$이므로 $u$이다. (iii)에서 디리클레 문제의 해를 $\overline{Q} - A$로 제한한 것은 유계인 해의 조건을 모두 만족하므로 $u$와 같다.

**(3)의 (ii).** $|g| \le B$라 하자. $2/k < \min_j\ell_j$인 자연수 $k$에 대하여 $s_j = \min(x_j, \ell_j - x_j)$로 두고
$$
\begin{aligned}
&\chi_k(x') \\
&\ = \prod_{j=1}^{n-1}\min\bigl(1, \max(0, ks_j - 1)\bigr)
\end{aligned}
$$
이라 하자. $g\chi_k$를 $\partial Q'$에서 $0$으로 두면 $\overline{Q'}$에서 연속이다. 모든 $s_j \ge 2/k$이면 $\chi_k = 1$이다. 윗면의 점에서 모서리 $\{x_n = \ell_n,\ x_j = 0\}$까지의 거리는 $x_j$, $\{x_n = \ell_n,\ x_j = \ell_j\}$까지의 거리는 $\ell_j - x_j$이므로, 경계값이 윗면에서 $g\chi_k$이고 나머지에서 $0$인 $\varphi_k \in C(\partial Q)$는 $A^*$의 모든 부분공간까지의 거리가 $2/k$ 이상인 $\partial Q$의 점에서 자료와 같다. 변수분리 항목의 (4)의 (iii)에 의해 그 해 $u_k$는 $\overline{Q} - A$의 점마다 유계인 해 $u$로 수렴한다.

한편 $|c_m(g\chi_k) - c_m(g)| \le 2^{n-1}B\operatorname{vol}(\{\chi_k < 1\})/(\ell_1 \cdots \ell_{n-1})$이고 오른쪽은 $m$에 상관없이 $k$가 커질 때 $0$으로 간다. (A)에 의해 $D_\delta$에서
$$
\begin{aligned}
&\sum_m|c_m(g\chi_k) - c_m(g)||v_m| \\
&\ \le \sup_m|c_m(g\chi_k) - c_m(g)| \\
&\qquad \cdot \sum_mq^{|m|} \to 0 \qquad (\mathrm{B})
\end{aligned}
$$
이므로 $u_k$의 급수는 $g$의 계수로 적은 급수로 수렴한다. 따라서 $x_n < \ell_n$인 $\overline{Q} - A$의 점에서 $u$는 (1)의 급수이다. (2)는 계수의 어림 $|c_m(g)| \le 2^{n-1}B$만 썼으므로 그대로 성립한다. 좌표를 맞바꾸거나 뒤집는 사상은 조화함수를 조화함수로 옮긴다([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)).

**(4).** (i) $\int_0^{\ell_j}\sin(\pi m_jx_j/\ell_j)\,dx_j$는 $m_j$가 홀수이면 $2\ell_j/(\pi m_j)$, 짝수이면 $0$이고, $c_m(1)$은 이것에 $2/\ell_j$를 곱한 것들의 곱이다.

(ii) $0 \le 1 - g_k \le 1$이고 $g_k$는 점마다 증가하며 $1$로 가므로, [[dini-theorem|디니 정리]]에 의해 $Q'$에 포함되는 콤팩트 집합에서 고르게 수렴한다. $\eta > 0$에 대하여 $\operatorname{vol}(Q' - R) \le \eta$인 닫힌 상자 $R \subseteq Q'$을 잡으면 $\int_{Q'}(1 - g_k) \le \eta + \int_R(1 - g_k)$이고 뒤의 항은 $0$으로 간다. 그래서 $\sup_m|c_m(g_k) - c_m(1)| \to 0$이고, (B)와 같은 어림과 (3)의 (ii)에서 결론이 나온다.

(iii) 면 하나에서 $1$이고 나머지에서 $0$인 자료의 유계인 해 $2n$개를 더하면 $\partial Q - A$에서 $1$이고 유계이므로 상수 $1$이다. 좌표를 맞바꾸거나 $x_j$를 $\ell_j - x_j$로 바꾸면 이 $2n$개가 서로 옮겨 가고 중심은 움직이지 않으므로, 중심에서의 값은 모두 같고 $\frac{1}{2n}$이다. $n = 3$이면 중심에서 $\sin(\pi m/2) = (-1)^{(m-1)/2}$($m$은 홀수)이고 $\sinh(z/2)/\sinh(z) = 1/(2\cosh(z/2))$이므로 급수는 적은 꼴이다.
:::

## 예시와 반례

:::example[정육면체의 중심]
한 면의 온도가 $100$도이고 나머지 다섯 면이 $0$도인 정육면체의 중심은 (4)에 의해 $100/6 \approx 16.7$도입니다. 급수로 계산하면 어떨까요? $m = k = 1$인 항은
$$
\frac{16}{\pi^2}\cdot\frac{1}{2\cosh(\pi/\sqrt{2})} \approx 0.17377
$$
이고, $(m, k) = (1, 3)$과 $(3, 1)$의 항을 더하면 약 $0.16625$입니다. 네 항도 쓰지 않았는데 $\frac{1}{6} = 0.16666\ldots$과 천분의 일보다 가깝습니다.
:::

:::example[사인 하나로 끝나는 자료]
$Q = (0, 1)^3$이고 윗면의 자료가 $g(x') = \sin(\pi x_1)\sin(2\pi x_2)$이면 $\mu = \pi\sqrt{1 + 4} = \pi\sqrt{5}$이고
$$
\begin{aligned}
u(x) &= \sin(\pi x_1)\sin(2\pi x_2) \\
&\quad \cdot \frac{\sinh(\pi\sqrt{5}\,x_3)}{\sinh(\pi\sqrt{5})}
\end{aligned}
$$
입니다. 윗면에서 $0.5$만큼 내려가면 자료의 크기가 $\frac{1}{2\cosh(\pi\sqrt{5}/2)} \approx 0.030$배로 줄어듭니다.
:::

:::example[네 옆면의 자료]
$Q = (0, 1)^3$에서 옆면 넷이 $1$이고 위아래 면이 $0$이면 어떨까요? 상수 $1$에서 윗면만 $1$인 해와 아랫면만 $1$인 해를 빼면 됩니다. 중심에서 $1 - \frac{2}{6} = \frac{2}{3}$입니다. 면마다 급수를 넷 쓰는 대신 둘만 쓰고, 그 둘도 서로 뒤집은 것입니다.
:::

:::counterexample[모서리의 값을 일차식으로 이어 맞추기]
$Q = (0, 1)^3$이고 윗면과 옆면 $x_1 = 1$이 만나는 모서리에서 자료가 $x_2^2$이라 합시다. 모서리에서 이 값을 갖게 하려고 $w(x) = x_1x_3x_2^2$을 빼면 그 모서리에서는 맞습니다. 그러나 $\operatorname{lap}w = 2x_1x_3 \ne 0$이므로 남은 문제는 라플라스 방정식이 아닙니다. 평면에서는 맞출 것이 꼭짓점의 수뿐이어서 $\alpha + \beta x + \gamma y + \delta xy$로 충분했습니다. 삼차원부터는 (3)처럼 면마다 나누고 유계인 해로 읽는 것이 간단합니다.
:::

:::remark[모서리 가까이]
(3)에서 면마다의 해는 $A$의 점에서 극한을 갖지 않을 수 있습니다. 한 면만 $1$인 $U$는 윗면의 점에서 $1$이고 옆면의 점에서 $0$이므로, 두 면이 만나는 모서리로 다가가는 길에 따라 극한이 다릅니다. 자료 $\varphi$가 $\partial Q$에서 연속이면 $2n$개를 더한 해는 모서리까지 연속이지만, 급수로 모서리 가까이의 값을 계산할 때는 수렴이 느립니다.
:::

## 확인 질문

:::check[(2)의 어림에서 $n = 2$로 두면 평면의 직사각형에서 알던 것과 같습니까?]
$n - 1 = 1$이므로 $q = \exp(-\pi\delta/\ell_1)$이고 어림은 $2Bq^{M+1}/(1 - q)$입니다. [[dirichlet-problem-on-a-rectangle|직사각형의 디리클레 문제]]의 (2)에서 밑변의 길이를 $\pi$ 대신 $\ell_1$로 옮긴 것과 같습니다.
:::

:::check[$Q = (0, 1)^2 \times (0, L)$에서 윗면만 1 일 때, $L$이 크면 밑면 가까이의 해는 어떤 모양입니까?]
$\mu_m$이 가장 작은 $m = (1, 1)$의 항이 나머지를 누릅니다. 그래서
$$
\begin{aligned}
u(x) &\approx \frac{16}{\pi^2}\sin(\pi x_1)\sin(\pi x_2) \\
&\quad \cdot \frac{\sinh(\pi\sqrt{2}\,x_3)}{\sinh(\pi\sqrt{2}\,L)}
\end{aligned}
$$
이고, 자료가 상수였다는 것도 거의 잊힙니다. 어떤 자료를 주어도 $c_{(1,1)}(g) \ne 0$이면 같은 모양이 남습니다.
:::
