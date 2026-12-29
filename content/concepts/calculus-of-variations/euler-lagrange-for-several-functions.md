---
title: 여러 미지함수의 오일러–라그랑주 방정식
title_en: The Euler–Lagrange Equations for Several Functions
aliases: [여러 미지함수의 오일러–라그랑주 방정식, 오일러–라그랑주 연립방정식, 곡선의 범함수, Euler-Lagrange equations for several functions, Euler-Lagrange system]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 미지함수가 n개인 범함수를 정의하고, 일차 변분, 오일러–라그랑주 방정식의 두 꼴, 정칙성, 볼록이면 최소라는 정리, 벨트라미 항등식을 성분마다의 식으로 옮긴다. n이 1이면 앞의 결과와 같다.
requires: [finite-sum-of-reals, piecewise-c1-function, piecewise-continuously-differentiable-curve, variational-functional, weak-and-strong-minimum, first-variation, du-bois-reymond-lemma, regularity-of-extremals, open-set-in-metric-space, euclidean-metric-on-rn, continuously-differentiable-map, rn-identifications-and-concatenation, continuity-of-maps-into-rn, continuous-image-of-compact, compact-space, compact-metric-closed-and-bounded, distance-to-a-set, heine-borel-in-rn, continuous-on-compact-is-uniformly-continuous, mean-value-theorem, chain-rule-along-a-curve, continuous-partials-imply-differentiable, jacobian-matrix, one-sided-limit, implicit-function-theorem, invertible-linear-maps, invertible-matrix, determinant, positive-definite-matrix, k-times-continuously-differentiable, k-times-continuously-differentiable-curve, rules-for-k-times-continuously-differentiable-maps, rules-for-higher-derivatives-of-real-functions, convex-set, convex-function, convexity-by-hessian, derivative-rules]
proof: full
sources:
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§1 Introduction and problem statement (pp.1–3), 식 (1.3), (1.4)"
    checked: original
    note: "출처는 값이 ℝⁿ 에 있는 조각마다 연속미분가능한 함수에 대해 문제를 놓고, 약한 극소의 필요조건으로 일차 변분이 0이라는 것과 적분 꼴의 방정식을 증명 없이 인용한다. (1)의 정의와 (2)의 진술이 이 자리의 것이다."
  - ref: soga-tonelli-calculus-of-variations
    loc: "§1 Introduction (p.3), 최소화 곡선의 C² 정칙성을 보이는 문단 (p.9)"
    checked: original
    note: "출처는 ℝᵈ 값 곡선에서 속도 변수에 대한 헤세 행렬이 양의 정부호일 때 적분 꼴에서 C² 정칙성을 끌어낸다. (4)의 k = 2 인 경우에 해당하고, 이 항목은 행렬이 가역이라는 것만 가정한다."
  - ref: chua-variational-principles
    loc: "오일러–라그랑주 방정식을 여러 함수로 넓히는 문단 (원고 615–623행), The Lagrangian 소절의 입자 하나의 예와 에너지 (1011–1053행)"
    checked: original
    note: "앞의 자리는 성분마다 방정식이 하나씩 나온다는 것을 적는다. 뒤의 자리는 운동 에너지에서 퍼텐셜을 뺀 라그랑지언으로 뉴턴의 방정식과 에너지의 보존을 얻는다. (6)과 예시 '$x$를 시간으로 읽기'에 해당한다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.3 Hamiltonian mechanics, 식 (8.32)–(8.38) (pp.238–239)"
    checked: original
    note: "위치와 속도만의 함수인 라그랑지언에 대해, 한 방향으로 움직인 곡선의 값을 미분하고 부분적분해 방정식을 얻는다고 적고, 계산은 Problem 8.7 (p.241)로 남긴 자리이다. 입자들의 라그랑지언에서 뉴턴의 방정식을 얻는 것이 예시 '$x$를 시간으로 읽기'와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $a < b$이다. $\mathsf{PC}^1[a, b]$, 꺾인 점, 한쪽 값과 "유한 개의 점을 빼고"는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 그 항목의 (13)에 의해 곡선 $y : [a, b] \to \mathbb{R}^n$이 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능]]한 것은 모든 성분 $y_1, \dots, y_n$이 $\mathsf{PC}^1[a, b]$에 드는 것과 같다. 이런 $y$가 미분가능하지 않은 점, 곧 어떤 $y_j$의 꺾인 점을 $y$의 꺾인 점이라 하고, 성분이 $y_j'(e\pm)$인 벡터를 $y'(e\pm)$로 쓴다.

$\Omega$는 $\mathbb{R}^{1+2n}$의 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이고 $L : \Omega \to \mathbb{R}$는 [[continuously-differentiable-map|연속미분가능]]하다. $\Omega$의 원소를 $(x, y, p)$로 쓴다. 첫 자리가 실수 $x$이고 다음 $n$개의 자리가 $y \in \mathbb{R}^n$, 마지막 $n$개의 자리가 $p \in \mathbb{R}^n$이다. 편도함수를
$$
\begin{gathered}
L_x = \partial_1 L, \quad L_{y_j} = \partial_{1+j} L, \\
L_{p_j} = \partial_{1+n+j} L
\end{gathered}
$$
로 쓰고 첨자를 이어 $L_{p_jp_i} = \partial_{1+n+i} L_{p_j}$처럼 쓴다.

**곡선의 범함수.** 조각마다 연속미분가능한 곡선 $y : [a, b] \to \mathbb{R}^n$의 정해지는 모든 한쪽 값에서 $(e, y(e), y'(e\pm)) \in \Omega$이면 $y$가 **$\Omega$ 안에 있다**고 하고, $\mathfrak{J}_L(y) = \int_a^b L(x, y(x), y'(x))\,dx$로 정한다. $A$, $B \in \mathbb{R}^n$이 주어졌을 때 $y(a) = A$, $y(b) = B$이고 $\Omega$ 안에 있는 그런 곡선을 허용함수라 한다. 전역 최소와 약한 극소는 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 정의에서 두 함수의 차와 두 도함수의 차에 관한 부등식을 모든 성분에 요구한 것이다. 조각마다 연속미분가능한 곡선 $\eta : [a, b] \to \mathbb{R}^n$에 대하여
$$
\begin{aligned}
&\delta\mathfrak{J}_L(y; \eta) \\
&\quad = \int_a^b \sum_{j=1}^{n} \bigl(L_{y_j}\,\eta_j + L_{p_j}\,\eta_j'\bigr)\,dx
\end{aligned}
$$
로 정하고 일차 변분이라 한다. 편도함수는 $(x, y(x), y'(x))$에서의 값이다. $n = 1$이면 이 말들은 모두 [[variational-functional|변분 문제와 범함수]]와 [[first-variation|일차 변분]]의 것과 같다.

다음이 성립한다. $y$는 $\Omega$ 안에 있는 조각마다 연속미분가능한 곡선이다.

1. (여유와 일차 변분) $\rho > 0$이 있어, 모든 $j$에 대하여 모든 $x$에서 $|z_j(x) - y_j(x)| \le \rho$이고 유한 개의 점을 빼고 $|z_j'(x) - y_j'(x)| \le \rho$인 조각마다 연속미분가능한 곡선 $z$는 모두 $\Omega$ 안에 있다. $\eta$가 조각마다 연속미분가능한 곡선이면 $s_0 > 0$이 있어, $\varphi(s) = \mathfrak{J}_L(y + s\eta)$는 $[-s_0, s_0]$에서 정해지고 연속미분가능하며 $\varphi'(s) = \delta\mathfrak{J}_L(y + s\eta; \eta)$이다.
2. (오일러–라그랑주 방정식) 다음 셋은 서로 같다.
   - (가) $\eta(a) = \eta(b) = 0$인 모든 조각마다 연속미분가능한 곡선 $\eta$에서 $\delta\mathfrak{J}_L(y; \eta) = 0$이다.
   - (나) (가)의 등식이 연속미분가능하고 $\eta(a) = \eta(b) = 0$인 모든 곡선 $\eta$에서 성립한다.
   - (다) 실수 $c_1, \dots, c_n$이 있어, $y$의 꺾인 점이 아닌 모든 $x$와 모든 $j$에서
     $$
     \begin{aligned}
     &L_{p_j}(x, y(x), y'(x)) \\
     &\quad = c_j \\
     &\qquad + \int_a^x L_{y_j}(t, y, y')\,dt
     \end{aligned}
     $$
     이다.

   $y$가 약한 극소이면 셋이 성립한다. (다)를 **적분 꼴**이라 한다. $y$가 연속미분가능하고 적분 꼴을 만족하면 $y$를 $L$의 **극값곡선**이라 한다. 연속미분가능한 $y$가 극값곡선인 것은 정확히 모든 $j$에서 $x$에서의 값이 $L_{p_j}(x, y(x), y'(x))$인 함수가 $[a, b]$에서 미분가능하고 $\frac{d}{dx}L_{p_j} = L_{y_j}$일 때이다.
3. (끝점의 항) $y$가 적분 꼴을 만족하면 조각마다 연속미분가능한 모든 곡선 $\eta$에서
   $$
   \begin{aligned}
   &\delta\mathfrak{J}_L(y; \eta) \\
   &= \sum_{j=1}^{n} L_{p_j}(b, y(b), y'(b))\,\eta_j(b) \\
   &\; - \sum_{j=1}^{n} L_{p_j}(a, y(a), y'(a))\,\eta_j(a)
   \end{aligned}
   $$
   이다.
4. (정칙성) $k$가 $2$ 이상인 정수이고 $L$이 [[k-times-continuously-differentiable|k번 연속미분가능]]하며 $y$가 극값곡선이라 하자. 모든 $x \in [a, b]$에서 $(j, i)$ 성분이 $L_{p_jp_i}(x, y(x), y'(x))$인 $n \times n$ 행렬이 [[invertible-matrix|가역]]이면 $y$는 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]이다. 이 행렬들이 [[positive-definite-matrix|양의 정부호]]이면 가정이 성립한다.
5. (볼록이면 최소) 모든 $x \in [a, b]$에서 $\Omega_x = \{u \frown q \in \mathbb{R}^{2n} : (x, u, q) \in \Omega\}$가 [[convex-set|볼록집합]]이고 그 위의 함수 $L(x, u, q)$가 [[convex-function|볼록]]이라 하자. 적분 꼴을 만족하는 허용함수는 전역 최소이다. $u \frown q$는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]이다. 여기에 더해, 모든 $x \in [a, b]$와 $q \ne q_0$인 $\Omega_x$의 모든 두 점 $u_0 \frown q_0$, $u \frown q$에서
   $$
   \begin{aligned}
   &L(x, u_0, q_0) \\
   &\quad + \sum_{j=1}^{n} L_{y_j}\,(u_j - u_{0,j}) \\
   &\quad + \sum_{j=1}^{n} L_{p_j}\,(q_j - q_{0,j}) \\
   &\quad < L(x, u, q)
   \end{aligned}
   $$
   이면(편도함수는 $(x, u_0, q_0)$에서의 값) 그 허용함수는 엄격한 전역 최소이고, 적분 꼴을 만족하는 허용함수는 그것뿐이다. $\Omega_x$ 위의 함수 $L(x, u, q)$가 모든 $x \in [a, b]$에서 순볼록이면 이 조건이 성립한다.
6. (벨트라미 항등식) $y$가 극값곡선이고 모든 성분이 두 번 미분가능하다고 하자. $h = L - \sum_{j=1}^{n} y_j'\,L_{p_j}$를 $(x, y(x), y'(x))$에서의 값으로 정한 $x$의 함수라 하면, $h$는 미분가능하고 $h' = L_x$이다. 특히 $\Omega$의 모든 점에서 $L_x = 0$이면 $h$는 상수함수이다.
:::

:::english
Let $\Omega\subseteq\mathbb{R}^{1+2n}$ be open, let $L:\Omega\to\mathbb{R}$ be continuously differentiable, and for piecewise continuously differentiable $y:[a,b]\to\mathbb{R}^n$ lying in $\Omega$ put $\mathfrak{J}_L(y)=\int_a^bL(x,y,y')\,dx$ and $\delta\mathfrak{J}_L(y;\eta)=\int_a^b\sum_j(L_{y_j}\eta_j+L_{p_j}\eta_j')\,dx$. Curves close to $y$ in value and slope lie in $\Omega$, and $s\mapsto\mathfrak{J}_L(y+s\eta)$ is continuously differentiable near $0$ with derivative $\delta\mathfrak{J}_L(y+s\eta;\eta)$. The variation vanishes for all $\eta$ with zero end values iff $L_{p_j}(x,y,y')=c_j+\int_a^xL_{y_j}\,dt$ for every $j$ off the corners; every weak minimum satisfies this. A continuously differentiable $y$ satisfying it is called an extremal, and this is equivalent to $\frac{d}{dx}L_{p_j}=L_{y_j}$ for all $j$. In general $\delta\mathfrak{J}_L(y;\eta)=\bigl[\sum_jL_{p_j}\eta_j\bigr]_a^b$ for such $y$. If $L$ is $k\ge2$ times continuously differentiable and the matrix $(L_{p_jp_i})$ is invertible along an extremal, for instance positive definite, then the extremal is $k$ times continuously differentiable. If $L$ is convex in $(y,p)$ for each $x$, admissible solutions of the integral form are global minima; if moreover the tangent plane inequality is strict whenever the $p$-parts differ, in particular under strict convexity, such a solution is the strict and only minimum. For twice differentiable extremals, $h=L-\sum_jy_j'L_{p_j}$ satisfies $h'=L_x$.
:::

## 직관

평면이나 공간의 곡선을 찾는 문제에서는 미지함수가 여럿입니다. 최소인 $y$에서는 어느 성분을 흔들어도 일차 변분이 $0$이어야 합니다. 성분 하나만 흔들면 나머지 성분은 그대로이므로, 앞에서 얻은 결과가 그 성분에 그대로 나옵니다. 그래서 방정식은 성분마다 하나씩, 모두 $n$개입니다.

방정식이 $n$개라도 서로 따로 노는 것은 아닙니다. $L_{y_j}$와 $L_{p_j}$에 다른 성분이 들어 있으면 연립방정식입니다. 정칙성에서 나누는 수 $L_{pp}$ 대신 행렬 $(L_{p_jp_i})$의 역을 쓰는 것이 그 때문입니다.

벨트라미 항등식만은 성분마다 나오지 않고 하나입니다. $x$에 무관하다는 조건이 하나이기 때문입니다.

## 증명

:::idea
(1)은 미지함수가 하나인 경우의 증명을 점 $(x, y, p)$의 차원만 바꾸어 되풀이한다. (2)는 한 성분만 $0$이 아닌 $\eta$를 넣어 뒤부아레몽 보조정리로 넘긴다. (4)는 음함수 정리를 $n$개의 방정식에 쓴다.
:::

:::hint
(2)에서 $\eta = \theta e_j$로 두면 일차 변분에 어떤 항이 남는가?
:::

:::hint
(4)에서 $y'$이 연속미분가능함을 얻은 뒤에는 $y''$을 $(x, y, y')$의 함수로 적을 수 있다.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다. 두 점의 거리는 [[euclidean-metric-on-rn|유클리드 거리]]이고, 성분의 차의 절댓값의 합 이하이다.

**(1).** 모든 $y_j$가 함께 조각마다 연속미분가능해지는 분할을 잡는다(조각 (5)의 (v)). 작은 구간마다 $x$를 $(x, y(x), y'(x))$의 그 구간에서의 연속인 값으로 보내는 함수는 연속이고([[continuity-of-maps-into-rn|ℝⁿ 값 함수의 연속]]의 (1)), 그 상은 [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 콤팩트이다. 이 상들의 합집합이 정해지는 한쪽 값에서의 점 $(e, y(e), y'(e\pm))$ 전체의 집합 $K_y$이므로 $K_y$는 콤팩트이고([[compact-space|콤팩트 공간]]의 (6)) $\Omega$에 포함된다. 특히 $\Omega$에서 연속인 함수를 $(x, y(x), y'(x))$에 넣은 것은 조각마다 연속이다.

$\Omega = \mathbb{R}^{1+2n}$이면 $r = 1$로 두고, 아니면 $\Omega$의 여집합까지의 거리의 $K_y$에서의 최솟값을 $r$라 한다. [[distance-to-a-set|점과 집합 사이의 거리]]의 (3), (5)와 [[heine-borel-in-rn|하이네–보렐 정리]]의 (4)에 의해 $r > 0$이다. $K = \{v : \operatorname{dist}(v, K_y) \le r/2\}$는 닫힌집합이고 [[compact-metric-closed-and-bounded|유계]]이므로 하이네–보렐 정리의 (3)에 의해 콤팩트이며 $\Omega$에 포함된다. $\rho = r/(4n)$으로 두면, 모든 $j$에서 $|u_j - y_j(e)| \le \rho$이고 $|q_j - y_j'(e\pm)| \le \rho$일 때 $(e, u, q)$와 $K_y$의 거리는 $2n\rho = r/2$ 이하이므로 $(e, u, q) \in K$이다. $z$가 (1)의 부등식을 만족하면 [[one-sided-limit|한쪽 극한]]의 (5), (8)에 의해 모든 한쪽 값에서도 $|z_j'(e\pm) - y_j'(e\pm)| \le \rho$이므로 $z$는 $\Omega$ 안에 있다.

$\varepsilon > 0$이라 하자. [[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 위의 연속함수의 고른 연속]]의 (2)에 의해 $\delta_0 > 0$이 있어, $P \in K$, $Q \in \Omega$의 거리가 $\delta_0$보다 작으면 $2n$개의 함수 $L_{y_j}$, $L_{p_j}$의 값의 차가 모두 $\varepsilon$보다 작다. $N > 0$을 모든 $|\eta_j|$와 정해지는 모든 $|\eta_j'|$의 상계라 하고 $s_0 = \rho/N$으로 둔다. $|s|$, $|s'| \le s_0$이고 $2nN|s' - s| < \delta_0$이라 하자. 유한 개의 점을 뺀 $x$에서 $P = (x, y + s\eta, y' + s\eta')$과 $Q = (x, y + s'\eta, y' + s'\eta')$을 잇는 선분은 $K$에 들고, 그 위의 점은 $P$에서 $\delta_0$보다 가깝다. $L$은 미분가능하므로([[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능하다는 정리]]) 선분 위에서 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2), [[jacobian-matrix|야코비 행렬]]의 (4)와 [[mean-value-theorem|평균값 정리]]를 쓰면, $L(Q) - L(P)$는 선분의 어떤 점 $R$에서의 $(s' - s)\sum_{j=1}^{n}(L_{y_j}(R)\eta_j + L_{p_j}(R)\eta_j')$과 같다. 여기서 $R$를 $P$로 바꾸면 오차는 $\varepsilon|s' - s|\sum_{j=1}^{n}(|\eta_j| + |\eta_j'|) \le 2nN\varepsilon|s' - s|$ 이하이다. 적분하면
$$
\begin{aligned}
&\bigl|\varphi(s') - \varphi(s) \\
&\quad - (s' - s)\,\delta\mathfrak{J}_L(y + s\eta; \eta)\bigr| \\
&\quad \le 2nN(b - a)\,\varepsilon\,|s' - s|
\end{aligned}
$$
이다. 따라서 $\varphi'(s) = \delta\mathfrak{J}_L(y + s\eta; \eta)$이다. 같은 $s$, $s'$에서 $\delta\mathfrak{J}_L(y + s\eta; \eta)$와 $\delta\mathfrak{J}_L(y + s'\eta; \eta)$의 차도 $2nN(b - a)\varepsilon$ 이하이므로 $\varphi'$은 연속이다.

**(2)와 (3).** $f_j(x) = L_{p_j}(x, y(x), y'(x))$, $g_j(x) = L_{y_j}(x, y(x), y'(x))$로 둔다. 둘은 $y$의 꺾인 점이 아닌 점에서 정해지는 조각마다 연속인 함수이고 그 점들에서 연속이다. (가)이면 (나)인 것은 분명하다. (나)를 가정하고, $\theta$가 연속미분가능하고 $\theta(a) = \theta(b) = 0$이라 하자. $\eta = \theta e_j$로 두면 $\delta\mathfrak{J}_L(y; \eta) = \int_a^b (g_j\theta + f_j\theta')$이므로 [[du-bois-reymond-lemma|뒤부아레몽 보조정리]]의 (2), (3)에 의해 (다)가 성립한다.

(다)를 가정하고 $Z_j(x) = c_j + \int_a^x g_j$로 두자. 유한 개의 점을 빼고 $f_j = Z_j$, $g_j = Z_j'$이므로 조각 (8)의 (ii)와 (6)에 의해
$$
\begin{aligned}
\delta\mathfrak{J}_L(y; \eta) &= \sum_{j=1}^{n} \int_a^b (Z_j\eta_j)' \\
&= \sum_{j=1}^{n} Z_j(b)\eta_j(b) \\
&\quad - \sum_{j=1}^{n} Z_j(a)\eta_j(a)
\end{aligned}
$$
이다. $a$와 $b$는 꺾인 점이 아니므로 $Z_j(a) = f_j(a)$, $Z_j(b) = f_j(b)$이다. 이것이 (3)이고, $\eta(a) = \eta(b) = 0$이면 (가)이다.

$y$가 약한 극소이고 $\eta(a) = \eta(b) = 0$이라 하자. (1)에 의해 $|s|$가 작으면 $y + s\eta$는 허용함수이고 $\varphi(0) \le \varphi(s)$이다. $s > 0$에서 $(\varphi(s) - \varphi(0))/s \ge 0$, $s < 0$에서 $\le 0$이므로 $\varphi'(0) = 0$이다. 이것이 (가)이다.

$y$가 연속미분가능하면 $f_j$와 $g_j$는 $[a, b]$에서 연속이다. (다)이면 뒤부아레몽 보조정리의 (4)의 (ii)에 의해 $f_j' = g_j$이고, 거꾸로 $f_j' = g_j$이면 조각 (6)에 의해 $f_j(x) = f_j(a) + \int_a^x g_j$이다.

**(4).** $x_0 \in [a, b]$를 고정한다. $y$와 $Z_j$는 $[a, b]$에서 연속미분가능하고 $Z_j' = g_j$이다. $y$의 성분과 $Z_j$를 $a$의 왼쪽과 $b$의 오른쪽에서 그 끝점의 접선인 일차함수로 늘인다. 끝점에서 양쪽의 한쪽 미분계수가 같으므로 조각 (9)의 (ii)와 (5)의 (ii), (iii)에 의해 $J = (a - 1, b + 1)$에서 연속미분가능한 $\hat{y}$, $\hat{Z}_j$를 얻는다. $U$를 $x \in J$이고 $(x, \hat{y}(x), q) \in \Omega$인 $(x, q) \in \mathbb{R}^{1+n}$ 전체의 집합이라 하면 $U$는 열린집합이고, 성분이
$$
F_j(x, q) = L_{p_j}(x, \hat{y}(x), q) - \hat{Z}_j(x)
$$
인 $F : U \to \mathbb{R}^n$의 편도함수는 연쇄법칙에 의해 모두 있고 연속이다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $F$는 연속미분가능하다. $q$에 대한 편도함수의 행렬은 $(j, i)$ 성분이 $L_{p_jp_i}(x, \hat{y}(x), q)$인 행렬이고, $(x_0, y'(x_0))$에서 가역이다. $F(x_0, y'(x_0)) = 0$이므로 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)과 [[implicit-function-theorem|음함수 정리]]의 (1)에 의해, $x_0$ 근처에서 정해지는 연속미분가능한 $g$와 $y'(x_0)$을 포함하는 열린집합 $W'$이 있어 $q \in W'$이고 $F(x, q) = 0$이면 $q = g(x)$이다. $y'$은 연속이므로 $x_0$에 가까운 $x \in [a, b]$에서 $y'(x) \in W'$이고 $F(x, y'(x)) = 0$이다. 따라서 그런 $x$에서 $y'(x) = g(x)$이다. $g$는 연속미분가능한 사상의 (4)의 (i)에 의해 곡선의 뜻으로도 연속미분가능하고 $x_0$이 임의이므로 $y'$은 $[a, b]$에서 연속미분가능하다.

이제 $f_j' = g_j$의 왼쪽을 연쇄법칙으로 전개하면
$$
\begin{aligned}
&\sum_{i=1}^{n} L_{p_jp_i}\,y_i'' \\
&\quad = L_{y_j} - L_{p_jx} - \sum_{i=1}^{n} L_{p_jy_i}\,y_i'
\end{aligned}
$$
이다. $\Omega'$을 행렬 $(L_{p_jp_i}(x, u, q))$의 [[determinant|행렬식]]이 $0$이 아닌 $(x, u, q) \in \Omega$ 전체의 집합이라 하자. 행렬식은 연속이므로 $\Omega'$은 열린집합이고 $(x, y(x), y'(x))$를 모두 포함한다. $\Omega'$에서 역행렬을 곱해 얻는
$$
y_j''(x) = H_j(x, y(x), y'(x))
$$
의 $H_j$는 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2), (8)에 의해 $k - 2$번 연속미분가능하다. $2 \le m < k$이고 $y$가 $m$번 연속미분가능하면, $(x, y(x), y'(x))$는 $m - 1$번 연속미분가능한 곡선이고 $m - 1 \le k - 2$이므로 [[regularity-of-extremals|극값곡선의 정칙성]]의 (4)에 의해 $y_j''$은 $m - 1$번 연속미분가능하다. [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (ii)에 의해 $y$는 $m + 1$번 연속미분가능하다. $m = 2$에서 시작해 되풀이하면 $k$번 연속미분가능하다. 마지막 문장은 [[positive-definite-matrix|양의 정부호 행렬]]의 (6)의 (i)이다.

**(5).** $y$가 적분 꼴을 만족하는 허용함수이고 $w$가 허용함수라 하자. $x$를 고정하면 $L(x, u, q)$는 열린 볼록집합 $\Omega_x$ 위의 미분가능한 볼록함수이므로 [[convexity-by-hessian|볼록함수의 이계 판정]]의 (1)에 의해, 유한 개의 점을 뺀 $x$에서
$$
\begin{aligned}
&L(x, w, w') - L(x, y, y') \\
&\quad \ge \sum_{j=1}^{n} \bigl(L_{y_j}\,(w_j - y_j) \\
&\qquad\qquad + L_{p_j}\,(w_j' - y_j')\bigr)
\end{aligned}
$$
이다. 적분하면 오른쪽은 $\delta\mathfrak{J}_L(y; w - y)$이고 (2)에 의해 $0$이다. 따라서 $y$는 전역 최소이다. 둘째 가정이 있고 $\mathfrak{J}_L(w) = \mathfrak{J}_L(y)$라 하자. 위의 부등식의 양변의 차는 $0$ 이상이고 적분이 $0$이므로 조각 (4)에 의해 유한 개의 점을 빼고 $0$이다. 가정에 의해 그런 $x$에서 $w'(x) = y'(x)$이고, 조각 (6)에 의해 $w - y$의 성분은 상수함수이다. $a$에서 $0$이므로 $w = y$이다. 적분 꼴을 만족하는 허용함수는 모두 전역 최소이므로 하나뿐이다. 순볼록이면 볼록함수의 이계 판정의 (1)에 의해 둘째 가정이 성립한다.

**(6).** $f_j' = L_{y_j}$이다. $L(x, y, y')$의 도함수는 연쇄법칙에 의해 $L_x + \sum_{j=1}^{n}(L_{y_j}y_j' + L_{p_j}y_j'')$이고, $y_j'f_j$의 도함수는 [[derivative-rules|미분의 계산 규칙]]의 (4)에 의해 $y_j''L_{p_j} + y_j'L_{y_j}$이다. 빼면 $h' = L_x$이다. $L_x = 0$이면 조각 (6)에 의해 $h$는 상수함수이다.
:::

## 예시와 반례

:::example[$L = \tfrac{1}{2}\lVert p \rVert^2$]
$\Omega = \mathbb{R}^{1+2n}$에서 $L_{y_j} = 0$, $L_{p_j} = p_j$이므로 극값곡선은 $y'$이 상수인 곡선, 곧 일정한 속도로 직선을 따라가는 곡선입니다. $L$은 볼록하므로 $A$에서 $B$까지 일정한 속도로 가는 선분이 최소입니다. $q \ne q_0$이면 $\tfrac{1}{2}\lVert q \rVert^2$은 $\tfrac{1}{2}\lVert q_0 \rVert^2 + \langle q_0, q - q_0 \rangle$보다 $\tfrac{1}{2}\lVert q - q_0 \rVert^2$만큼 크므로 (5)의 둘째 조건이 성립하고, 최소는 하나뿐입니다. $L$은 $u$에 무관하므로 $(u, q)$에 대해서는 순볼록이 아닌데도 그렇습니다.
:::

:::example[$x$를 시간으로 읽기]
$W : \mathbb{R}^n \to \mathbb{R}$가 연속미분가능하고 $L(x, y, p) = \tfrac{1}{2}\lVert p \rVert^2 - W(y)$라 합시다. 방정식은 모든 $j$에서 $y_j'' = -\partial_j W(y)$입니다. $L_x = 0$이고, $W$가 이만큼만 매끄러워도 $L_{p_j}(x, y, y') = y_j'$이 미분가능하므로 극값곡선은 두 번 미분가능합니다. (6)의 $h$는 $-\bigl(\tfrac{1}{2}\lVert y' \rVert^2 + W(y)\bigr)$이고, 이것이 상수라는 것은 역학적 에너지의 보존입니다.
:::

:::counterexample[행렬이 가역이어도 최소는 아닐 수 있다]
$n = 2$, $L(x, y, p) = p_1p_2$이면 $(L_{p_jp_i})$는 대각 성분이 $0$, 나머지가 $1$인 행렬이라 가역이고 행렬식이 $-1$입니다. 극값곡선은 $y_1'$과 $y_2'$이 상수인 곡선입니다. $[0, 1]$에서 양 끝이 모두 $0$인 문제의 극값곡선 $y = 0$에 $\eta = (\theta, -\theta)$를 더하면 $\mathfrak{J}_L(s\eta) = -s^2\int_0^1 (\theta')^2$이고, $\eta = (\theta, \theta)$를 더하면 부호가 반대입니다. 정칙성에는 가역이면 되지만 극소에는 모자랍니다.
:::

:::counterexample[성분마다 볼록한 것과 함께 볼록한 것]
$L = p_1^2 + p_2^2 + 4p_1p_2$는 $p_2$를 고정하면 $p_1$에 대해 볼록하고, $p_1$을 고정하면 $p_2$에 대해 볼록합니다. 그러나 $(1, -1)$ 방향으로는 $-2t^2$입니다. (5)의 가정은 $2n$개의 변수에 대해 한꺼번에 볼록하다는 것입니다.
:::

## 확인 질문

:::check[성분마다 약한 극소인지 따로 확인하면 (2)의 방정식을 얻기에 충분한가?]
충분합니다. (나)에서 (다)를 얻을 때 $\eta = \theta e_j$ 꼴만 썼습니다. 다른 성분을 고정하고 한 성분만 흔들어 극소라는 것을 모든 $j$에서 알면 방정식 $n$개가 모두 나옵니다. 거꾸로 이 조건이 $y$가 약한 극소임을 뜻하지는 않습니다.
:::

:::check[$L$이 $y_1$에 무관하면 무엇이 보존되는가?]
$L_{y_1} = 0$이므로 적분 꼴의 첫째 식에서 $L_{p_1}(x, y(x), y'(x))$가 상수입니다. $L = \tfrac{1}{2}\lVert p \rVert^2 - W(y)$에서 $W$가 $y_1$에 무관하면 $y_1'$이 상수입니다.
:::
