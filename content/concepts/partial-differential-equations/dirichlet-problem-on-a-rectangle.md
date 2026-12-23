---
title: 직사각형의 디리클레 문제
title_en: The Dirichlet Problem on a Rectangle
aliases: [직사각형 위의 라플라스 방정식, 직사각형의 디리클레 문제의 급수해, Dirichlet problem for a rectangle, Laplace's equation on a rectangle, separation of variables on a rectangle]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35J05", "42A16"]
level: undergrad
summary: "변이 축에 나란한 닫힌 직사각형의 경계에 연속함수를 주면 디리클레 문제의 해가 정확히 하나 있다. 네 꼭짓점의 값을 다항식 α + βx + γy + δxy 로 맞추고 남은 값을 변마다 사인의 급수로 펼치면, 해는 쌍곡사인과 사인의 곱의 급수로 적힌다."
requires: [sine-series-solution-of-the-heat-equation, euclidean-metric-on-rn, mean-value-property-of-harmonic-functions, maximum-principle-on-a-compact-set, hyperbolic-cosine-and-sine, sum-of-a-series, fourier-cosine-and-sine-series, sequences-of-harmonic-functions, derivatives-of-cosine-and-sine, even-and-odd-functions, fejer-mean, fejer-theorem, harmonic-function-in-rn, change-of-variables, orthogonal-matrix]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Separation of Variables 절, Cartesian Coordinates 소절, 첫째 예 (laplace.tex:4269–4436), 둘째 예 (4449–4578), 네 변에 값이 주어진 예 (4722–4985)와 비고 (4987–5064); Perron's Method 절, 해의 존재와 유일성의 정리 (4237–4245)"
    checked: original
    note: "첫째 예는 0 < x < a, 0 < y < b 에서 윗변의 값이 f 이고 나머지 세 변의 값이 0 인 문제를 변수분리로 풀어 (4)의 q_n 만 있는 급수를 얻는다. 이 절의 첫머리는 이 방법의 설명이 'formal' 이라고 밝힌다. 이 항목은 급수가 해라는 것과 경계까지 연속이라는 것을 페예르 정리와 최대 원리로 증명한다. 둘째 예의 한 변의 값 y(7 − y)는 예시 '밑변에서 x(π − x)인 문제'와 같은 꼴이다. 비고는 네 변의 값이 꼭짓점에서 서로 맞는 것이 고전적 해가 있을 필요조건이라고 적고(반례 '꼭짓점에서 맞지 않는 값'), 네 꼭짓점에서 경계값과 같은 1, x, y, xy 의 일차결합을 먼저 뺀 뒤 문제를 나눈다. (4)의 ℓ 이 그 다항식이다. 네 변의 예는 문제를 둘로 나누어 급수를 더한다. 정리 4237–4245 는 경계가 장벽 조건을 만족하는 유계 열린집합에서 연속인 경계값마다 해가 정확히 하나 있다는 것으로, (3)은 직사각형에서의 같은 결론이다."
  - ref: trench-differential-equations-bvp
    loc: "12.3 Laplace's Equation in Rectangular Coordinates, Example 12.3.1, 식 (12.3.8), (12.3.9), book/chapters/12/12.3.tex:114–206; Exercises 12.3.1, 12.3.17, 12.3.35, 12.3.37, 12.3.tex:643, 687, 737–744, 760–821"
    checked: original
    note: "Example 12.3.1 은 밑변의 값이 f 이고 나머지가 0 인 문제의 급수 (12.3.8)을 'formal solution' 이라 하고, f 가 연속이고 조각마다 매끄러우며 f(0) = f(a) = 0 이면 'actual solution' 이라 한다. 이 항목의 (2)는 f 가 연속이고 f(0) = f(a) = 0 이기만 하면 해가 있다고 진술하되 급수는 y > 0 에서만 쓴다. Exercise 12.3.35 는 네 변의 값이 모두 주어진 문제의 formal solution 을 묻는다. Exercise 12.3.1 은 단위정사각형의 밑변에 x(1 − x)를 준 문제로, 예시 '밑변에서 x(π − x)인 문제'의 정사각형을 줄인 것이다. Exercise 12.3.17 은 윗변에 x(3 − x)를 준 문제이다. Exercise 12.3.37 은 y > 0 에서 급수를 항마다 두 번 편미분하여 라플라스 방정식을 확인하게 한다."
  - ref: lebl-diffyqs
    loc: "4.9절 Steady-state temperature and the Laplacian (pp.258–263), Example 4.9.1 (p.261), Exercises 4.9.1, 4.9.3, 4.9.4, 4.9.6 (p.262), 4.9.7, 4.9.8, 4.9.10, 4.9.102 (p.263)"
    checked: original
    note: "네 변의 값이 모두 0 이 아니면 한 변씩 네 문제를 풀어 더한다고 설명한다. Example 4.9.1 은 한 변이 π 인 정사각형의 밑변에 상수 π 를 준 문제이고, 반례 '꼭짓점에서 맞지 않는 값'의 π 배이다. Exercise 4.9.1 은 밑변의 값이 sin x 인 문제이고, Exercise 4.9.10 은 단위정사각형의 네 변에 사인을 준 문제로 예시 '네 변에서 사인인 문제'와 크기만 다르다. Exercise 4.9.3 은 네 변의 값이 모두 같은 상수인 문제이고 Exercise 4.9.4 는 네 변의 값이 0, π, y, y 인 문제로, 둘 다 확인 질문 '네 변의 값이 저마다 그 변을 따라 일차함수이고 꼭짓점에서 서로 맞으면 해는 무엇인가?'의 경우이다. Exercises 4.9.6–4.9.8 은 밑변이 아닌 한 변에만 값이 주어진 세 문제의 급수를 묻는다. Exercise 4.9.102 는 너비 1, 높이 2 인 직사각형의 밑변에 0.1 sin(πx)를 준 문제로, 확인 질문 '밑변의 값이 sin(πx/a)이고 나머지가 0 인 직사각형에서, 높이를 바꾸면 가운데 점의 값은 어떻게 변하는가?'의 경계값의 0.1 배이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$의 점을 $(x, y)$로 쓰고 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 조화함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]], 디리클레 문제와 그 해는 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]], 쌍곡사인 $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], 급수의 합의 기호는 [[sum-of-a-series|급수의 합의 기호]]의 것이다. $a_1 < a_2$, $c_1 < c_2$인 실수로 정한 집합
$$
\begin{aligned}
&\{(x, y) : a_1 \le x \le a_2, \\
&\qquad c_1 \le y \le c_2\}
\end{aligned}
$$
를 이 항목에서는 **변이 축에 나란한 닫힌 직사각형**이라 한다. 이 집합은 콤팩트이고, 그 내부는 네 부등식을 모두 $<$로 바꾼 집합이며, 그 경계는 네 변의 합집합이다.

**사인 계수.** $\varphi : [0, \pi] \to \mathbb{R}$가 연속이고 $n$이 자연수일 때 $b_n(\varphi)$는 [[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]]에서 정한 $\varphi$의 사인 계수이다. 곧
$$
b_n(\varphi) = \frac{2}{\pi}\int_0^{\pi}\varphi(x)\sin(nx)\,dx
$$
이다.

$h$가 양수이고 $Q = \{(x, y) : 0 \le x \le \pi,\ 0 \le y \le h\}$라 하자. 자연수 $n$과 실수 $y$에 대하여
$$
\eta_n(y) = \frac{\sinh(n(h - y))}{\sinh(nh)}
$$
로 쓴다. $nh > 0$이므로 분모는 양수이다. 다음이 성립한다.

1. (사인 하나) $n$은 자연수이다.
   - (i) $\eta_n(0) = 1$, $\eta_n(h) = 0$이고, $0 \le y \le h$이면 $0 \le \eta_n(y) \le \exp(-ny)$이다.
   - (ii) $(x, y)$에서의 값이 $\eta_n(y)\sin(nx)$인 함수 $\mathbb{R}^2 \to \mathbb{R}$는 조화함수이다. 그 값은 $Q$의 점 가운데 $x = 0$이거나 $x = \pi$이거나 $y = h$인 점에서 $0$이고, 점 $(x, 0)$에서 $\sin(nx)$이다.
2. (밑변에만 값을 준 문제) $\varphi : [0, \pi] \to \mathbb{R}$가 연속이고 $\varphi(0) = \varphi(\pi) = 0$이며 $[0, \pi]$에서 $|\varphi| \le B$라 하자. 경계값이 점 $(x, 0)$에서 $\varphi(x)$이고 나머지 세 변에서 $0$인, $Q$의 디리클레 문제의 해 $u$는 정확히 하나 있다. $0 \le x \le \pi$이고 $0 < y \le h$이면
   $$
   u(x, y) = \sum_{n=1}^{\infty} b_n(\varphi)\,\eta_n(y)\sin(nx)
   $$
   이다. 이 급수는 절대수렴하고, $0$ 이상인 모든 정수 $N$에서
   $$
   \begin{aligned}
   &\Bigl|u(x, y) \\
   &\qquad - \sum_{n=1}^{N} b_n(\varphi)\,\eta_n(y)\sin(nx)\Bigr| \\
   &\quad \le \frac{2B\exp(-(N + 1)y)}{1 - \exp(-y)}
   \end{aligned}
   $$
   이다.
3. (존재와 유일성) $K$가 변이 축에 나란한 닫힌 직사각형이고 $\psi : \partial K \to \mathbb{R}$가 연속이면, $K$에서 경계값이 $\psi$인 디리클레 문제의 해는 정확히 하나 있다.
4. (해의 식) $a$, $c$는 양수이고 $K = \{(x, y) : 0 \le x \le a,\ 0 \le y \le c\}$이며 $\psi : \partial K \to \mathbb{R}$는 연속이라 하자. 네 꼭짓점 $(0, 0)$, $(a, 0)$, $(0, c)$, $(a, c)$에서 $\psi$와 값이 같은
   $$
   \ell(x, y) = \alpha + \beta x + \gamma y + \delta xy
   $$
   꼴의 함수는 정확히 하나 있고 $\mathbb{R}^2$ 위의 조화함수이다. $\psi_0(x, y) = \psi(x, y) - \ell(x, y)$라 하고
   $$
   \begin{aligned}
   p_n &= \frac{2}{a}\int_0^a \psi_0(x, 0)\sin\frac{n\pi x}{a}\,dx, \\
   q_n &= \frac{2}{a}\int_0^a \psi_0(x, c)\sin\frac{n\pi x}{a}\,dx, \\
   r_n &= \frac{2}{c}\int_0^c \psi_0(0, y)\sin\frac{n\pi y}{c}\,dy, \\
   s_n &= \frac{2}{c}\int_0^c \psi_0(a, y)\sin\frac{n\pi y}{c}\,dy
   \end{aligned}
   $$
   라 하자. (3)의 해 $u$는 $0 < x < a$, $0 < y < c$인 모든 점에서
   $$
   \begin{aligned}
   u(x, y) &= \ell(x, y) \\
   &\ + \sum_{n=1}^{\infty} P_n(y)\sin\frac{n\pi x}{a} \\
   &\ + \sum_{n=1}^{\infty} R_n(x)\sin\frac{n\pi y}{c}
   \end{aligned}
   $$
   이다. 두 급수는 절대수렴하고, 여기서
   $$
   \begin{aligned}
   P_n(y) &= \frac{1}{\sinh(n\pi c/a)} \\
   &\quad \cdot \Bigl(p_n\sinh\frac{n\pi(c - y)}{a} \\
   &\qquad + q_n\sinh\frac{n\pi y}{a}\Bigr), \\
   R_n(x) &= \frac{1}{\sinh(n\pi a/c)} \\
   &\quad \cdot \Bigl(r_n\sinh\frac{n\pi(a - x)}{c} \\
   &\qquad + s_n\sinh\frac{n\pi x}{c}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Write points of $\mathbb{R}^2$ as $(x, y)$. A closed rectangle with sides parallel to the axes is a set $\{a_1 \le x \le a_2,\ c_1 \le y \le c_2\}$ with $a_1 < a_2$ and $c_1 < c_2$. For continuous $\varphi : [0, \pi] \to \mathbb{R}$ let $b_n(\varphi) = \frac{2}{\pi}\int_0^\pi \varphi(x)\sin(nx)\,dx$ be the sine coefficients of $\varphi$. Let $h > 0$, $Q = \{0 \le x \le \pi,\ 0 \le y \le h\}$ and $\eta_n(y) = \sinh(n(h - y))/\sinh(nh)$.

1. (A single sine) (i) $\eta_n(0) = 1$, $\eta_n(h) = 0$, and $0 \le \eta_n(y) \le \exp(-ny)$ for $0 \le y \le h$. (ii) $(x, y) \mapsto \eta_n(y)\sin(nx)$ is harmonic on $\mathbb{R}^2$. It vanishes at the points of $Q$ with $x = 0$, $x = \pi$ or $y = h$, and equals $\sin(nx)$ at $(x, 0)$.
2. (Data on the bottom side) Let $\varphi : [0, \pi] \to \mathbb{R}$ be continuous with $\varphi(0) = \varphi(\pi) = 0$ and $|\varphi| \le B$. The Dirichlet problem on $Q$ with boundary value $\varphi(x)$ at $(x, 0)$ and $0$ on the other three sides has exactly one solution $u$. For $0 \le x \le \pi$ and $0 < y \le h$ we have $u(x, y) = \sum_{n=1}^\infty b_n(\varphi)\eta_n(y)\sin(nx)$, the series converges absolutely, and the error after $N \ge 0$ terms is at most $2B\exp(-(N+1)y)/(1 - \exp(-y))$.
3. (Existence and uniqueness) If $K$ is a closed rectangle with sides parallel to the axes and $\psi : \partial K \to \mathbb{R}$ is continuous, the Dirichlet problem on $K$ with boundary values $\psi$ has exactly one solution.
4. (Formula) Let $K = \{0 \le x \le a,\ 0 \le y \le c\}$ with $a, c > 0$. There is exactly one function $\ell(x, y) = \alpha + \beta x + \gamma y + \delta xy$ that agrees with $\psi$ at the four corners, and it is harmonic. With $\psi_0 = \psi - \ell$ and the sine coefficients $p_n$, $q_n$, $r_n$, $s_n$ of $\psi_0$ on the bottom, top, left and right sides, the solution in the interior is $\ell(x, y) + \sum P_n(y)\sin(n\pi x/a) + \sum R_n(x)\sin(n\pi y/c)$, where $P_n$ and $R_n$ are the displayed combinations of hyperbolic sines. Both series converge absolutely.
:::

## 직관

원판에서는 경계가 원 하나였습니다. 직사각형의 경계는 변 네 개이고 꼭짓점에서 꺾입니다. 그래서 문제를 변마다 나누어 풉니다. 한 변에서만 $0$이 아닌 값을 준 문제 네 개를 풀어 더하면 네 변의 값이 모두 맞습니다.

한 변의 문제는 사인으로 풉니다. 밑변의 값이 $\sin(nx)$이면 $x = 0$과 $x = \pi$에서는 저절로 $0$입니다. 이제 $y$만의 함수를 곱해 조화가 되게 하면, 그 함수는 이계도함수가 자기 자신의 $n^2$배여야 합니다. $y = 0$에서 $1$, $y = h$에서 $0$인 것이 $\eta_n$입니다. $\eta_n(y)$는 $\exp(-ny)$보다 크지 않으므로, 빨리 흔들리는 사인일수록 밑변에서 멀어질 때 빨리 사라집니다. 그래서 밑변의 값이 울퉁불퉁해도 안쪽의 온도는 매끄럽습니다.

변마다 나누려면 꼭짓점의 값이 $0$이어야 합니다. 밑변의 값이 꼭짓점에서 $0$이 아닌데 옆변의 값을 $0$으로 두면 경계값이 꼭짓점에서 끊어지기 때문입니다. 그래서 먼저 네 꼭짓점의 값을 맞추는 간단한 조화함수 $\alpha + \beta x + \gamma y + \delta xy$를 뺍니다. 계수가 넷이라 꼭짓점 넷에 꼭 맞습니다.

남은 문제는 급수가 정말로 밑변의 값까지 연속으로 이어지는가입니다. $y = 0$을 넣은 급수는 $\varphi$의 사인 급수이고, $\varphi$가 연속이라는 것만으로는 수렴한다고 말할 수 없습니다. 그래서 급수의 부분합 대신 페예르 평균을 씁니다. 페예르 평균은 밑변에서 고르게 $\varphi$로 가고, 최대 원리에 의해 안에서도 그만큼 고르게 어떤 함수로 갑니다. 그 함수가 해입니다.

## 증명

:::idea
$\varphi$의 홀인 주기적 연장의 페예르 평균은 유한 개의 사인의 합이므로 해를 바로 적을 수 있습니다. 경계에서 고르게 수렴하는 조화함수의 열은 안에서도 고르게 수렴한다는 정리로 극한을 잡습니다. 일반의 직사각형은 꼭짓점의 값을 맞춘 뒤 한 변의 문제 네 개로 나눕니다.
:::

:::hint
$\exp(-ny) - \eta_n(y)$를 $\sinh(nh)$로 통분해 지수함수로 풀어 보세요.
:::

:::hint
(2)에서 $N$번째 페예르 평균은 $\sum_{n=1}^{N-1}(1 - n/N)b_n(\varphi)\sin(nx)$입니다. 항마다 $\eta_n(y)$를 곱한 함수의 열에 [[sequences-of-harmonic-functions|조화함수의 열의 수렴]]의 (3)을 쓰세요.
:::

:::hint
(2)의 급수가 해와 같다는 것은, 수렴하는 급수의 부분합의 평균이 같은 극한으로 간다는 것에서 나옵니다.
:::

:::proof
**1의 증명.** (i) $\sinh 0 = 0$이므로 처음 두 값이 나온다. $0 \le y \le h$라 하자. 쌍곡코사인과 쌍곡사인의 (3)의 (ii)에 의해 $\sinh(n(h - y)) \ge 0$이고 $\sinh(nh) > 0$이므로 $\eta_n(y) \ge 0$이다. 또
$$
\begin{aligned}
&2\exp(-ny)\sinh(nh) \\
&\qquad - 2\sinh(n(h - y)) \\
&\quad = \exp(-n(h - y)) \\
&\qquad - \exp(-n(h + y)) \\
&\quad \ge 0
\end{aligned}
$$
이다. 마지막은 $h - y \le h + y$이고 지수함수가 증가하기 때문이다. $2\sinh(nh)$로 나누면 $\eta_n(y) \le \exp(-ny)$이다.

(ii) $v(x, y) = \eta_n(y)\sin(nx)$라 하자. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]와 쌍곡코사인과 쌍곡사인의 (4)에 의해 $v$의 이계까지의 편도함수가 모두 있고 연속이며, $\partial_1\partial_1 v = -n^2v$이고 $\partial_2\partial_2 v = n^2v$이다. 따라서 $v$는 조화함수이다. $\sin 0 = \sin(n\pi) = 0$이므로 나머지는 (i)에서 나온다.

**2의 증명.** 해가 많아야 하나라는 것은 콤팩트 집합의 최대 원리의 (4)이다. 해를 만들자.

*유한 합의 해.* $\varphi$를 복소수값 함수로 본 $\iota \circ \varphi$는 $0$과 $\pi$에서 값이 $0$인 연속함수이므로, [[even-and-odd-functions|짝함수와 홀함수]]의 (6)에 의해 연속인 홀인 주기적 연장 $F$를 갖는다. $F$의 값은 모두 실수이므로, 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (ii)에 의해 $b_n(F) = \iota(b_n(\varphi))$이다. [[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]의 (3)에 의해 $0$ 이상인 정수 $k$에서 $F$의 $k$번째 부분합은 $\sum_{n=1}^{k} b_n(\varphi)\sin(nx)$이다. 자연수 $N$에 대하여 $N$번째 [[fejer-mean|페예르 평균]]은 $k = 0, \dots, N - 1$인 부분합의 평균이고, $n$번째 사인은 $k = n, \dots, N - 1$인 $N - n$개의 부분합에 나오므로 그 값은
$$
\sum_{n=1}^{N-1}\Bigl(1 - \frac{n}{N}\Bigr)b_n(\varphi)\sin(nx)
$$
이다. $Q$ 위의 함수
$$
\begin{aligned}
u_N(x, y) &= \sum_{n=1}^{N-1}\Bigl(1 - \frac{n}{N}\Bigr) \\
&\qquad \cdot b_n(\varphi)\,\eta_n(y)\sin(nx)
\end{aligned}
$$
는 연속이고, (1)의 (ii)와 조화함수의 평균값 성질의 (4)의 (i)에 의해 $\operatorname{Int} Q$에서 조화이다.

*극한.* (1)의 (ii)에 의해 $u_N$의 값은 밑변이 아닌 세 변에서 $0$이고, 점 $(x, 0)$에서는 $F$의 $N$번째 페예르 평균이다. [[fejer-theorem|페예르 정리]]의 (1)에 의해 $(u_N)$은 $\partial Q$ 위에서 (2)의 경계값으로 고르게 수렴한다. 조화함수의 열의 수렴의 (3)에 의해 $(u_N)$은 $Q$ 위에서 어떤 $u$로 고르게 수렴하고, $u$는 구하는 해이다.

*급수.* $0 \le x \le \pi$이고 $0 < y \le h$라 하고 $t_n = b_n(\varphi)\,\eta_n(y)\sin(nx)$라 하자. 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (i)에 의해 $|b_n(\varphi)| \le 2B$이므로 (1)의 (i)에 의해 $|t_n| \le 2B\exp(-ny)$이다. $0 < \exp(-y) < 1$이므로 급수의 합의 기호의 (4)의 (iii)과 (6)의 (iii)에 의해 $t_n$의 급수는 절대수렴하고, $N \ge 0$이면
$$
\begin{aligned}
\Bigl|\sum_{n=N+1}^{\infty} t_n\Bigr| &\le \sum_{n=N+1}^{\infty} 2B\exp(-ny) \\
&= \frac{2B\exp(-(N + 1)y)}{1 - \exp(-y)}
\end{aligned}
$$
이다. 한편 $u_N(x, y)$는 $t_n$의 $0$번째부터 $N - 1$번째까지의 부분합의 평균이다. 페예르 평균의 (1)의 (i)에 의해 $(u_N(x, y))$는 $\sum_{n=1}^{\infty} t_n$으로 수렴한다. $(u_N(x, y))$는 $u(x, y)$로도 수렴하므로 두 수는 같고, 어림은 바로 위의 부등식이다.

**4의 증명.** $\ell$의 네 조건은 $\alpha = \psi(0, 0)$, $\alpha + \beta a = \psi(a, 0)$, $\alpha + \gamma c = \psi(0, c)$, $\alpha + \beta a + \gamma c + \delta ac = \psi(a, c)$이다. $a$, $c$, $ac$는 $0$이 아니므로 $\alpha$, $\beta$, $\gamma$, $\delta$가 차례로 하나씩 정해진다. $\partial_1\partial_1\ell = \partial_2\partial_2\ell = 0$이므로 $\ell$은 조화함수이다.

*밑변.* $f : [0, a] \to \mathbb{R}$가 연속이고 $f(0) = f(a) = 0$이라 하자. $\varphi(t) = f(at/\pi)$와 $h = \pi c/a$로 (2)의 해 $w$를 얻고
$$
w_f(x, y) = w\Bigl(\frac{\pi x}{a}, \frac{\pi y}{a}\Bigr)
$$
라 하자. $(x, y)$를 $(\pi x/a, \pi y/a)$로 보내는 사상은 $K$를 $Q$로, $K$의 내부를 $Q$의 내부로, 변을 같은 자리의 변으로 보낸다. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (ii)에 의해 $w_f$는 $K$의 내부에서 조화이다. 따라서 $w_f$는 밑변의 값이 $f$이고 나머지 세 변의 값이 $0$인 $K$의 디리클레 문제의 해이다. [[change-of-variables|치환적분]]의 (3)에 의해
$$
b_n(\varphi) = \frac{2}{a}\int_0^a f(x)\sin\frac{n\pi x}{a}\,dx
$$
이고, 이 수를 $f_n$으로 쓰면 $0 < y \le c$인 $K$의 점에서
$$
\begin{aligned}
&w_f(x, y) \\
&\ = \sum_{n=1}^{\infty} f_n\,\frac{\sinh(n\pi(c - y)/a)}{\sinh(n\pi c/a)} \\
&\qquad\quad \cdot \sin\frac{n\pi x}{a}
\end{aligned}
$$
이다. 급수는 (2)에 의해 절대수렴한다.

*나머지 변.* $(x, y)$를 $(x, c - y)$로 보내는 사상은 [[orthogonal-matrix|직교행렬]]이 정하는 사상과 평행이동의 합성이고 $K$를 $K$로 보내며 윗변과 밑변을 맞바꾼다. ℝⁿ 의 조화함수의 (3)의 (ii)에 의해 $w_f(x, c - y)$는 윗변의 값이 $f$이고 나머지가 $0$인 문제의 해이다. $a$와 $c$를 맞바꾼 직사각형 $\{(x, y) : 0 \le x \le c,\ 0 \le y \le a\}$에서 같은 방법으로 얻은 해를 $w'_g$라 하자. 여기서 $g : [0, c] \to \mathbb{R}$는 연속이고 $g(0) = g(c) = 0$이다. $(x, y)$를 $(y, x)$로 보내는 사상도 직교행렬이 정하므로 $w'_g(y, x)$는 왼쪽 변의 값이 $g$이고 나머지가 $0$인 $K$의 문제의 해이고, $w'_g(y, a - x)$는 오른쪽 변의 문제의 해이다.

*합.* $\psi_0$은 네 꼭짓점에서 $0$이다. $\psi_0$의 네 변의 값으로 위의 네 해를 만들어 $\ell$과 더한 함수 $u$는 $K$에서 연속이고 $\operatorname{Int} K$에서 조화이다. 꼭짓점이 아닌 변의 점에서는 네 해 가운데 그 변의 것만 $\psi_0$의 값을 주고 나머지는 $0$을 주며, 꼭짓점에서는 넷 다 $0$이다. 따라서 $\partial K$에서 $u = \ell + \psi_0 = \psi$이고, $u$는 $K$에서 경계값이 $\psi$인 해이다. $0 < x < a$, $0 < y < c$이면 네 급수를 모두 쓸 수 있고, 밑변과 윗변의 급수를 항마다 더한 것이 $\sum P_n(y)\sin(n\pi x/a)$, 왼쪽과 오른쪽의 급수를 항마다 더한 것이 $\sum R_n(x)\sin(n\pi y/c)$이다(급수의 합의 기호의 (3)). 해가 하나뿐이라는 것은 콤팩트 집합의 최대 원리의 (4)이므로, 이 $u$가 (3)의 해이다.

**3의 증명.** $K = \{(x, y) : a_1 \le x \le a_2,\ c_1 \le y \le c_2\}$라 하고 $a = a_2 - a_1$, $c = c_2 - c_1$이라 하자. 점 $(x, y)$를 $(x - a_1, y - c_1)$로 보내는 평행이동은 $K$를 (4)의 직사각형으로 보내고 조화함수를 조화함수로 옮긴다(ℝⁿ 의 조화함수의 (3)의 (ii)). 4의 증명에서 만든 해를 옮기면 $K$의 해를 얻는다. 해가 하나뿐이라는 것은 콤팩트 집합의 최대 원리의 (4)이다.
:::

## 예시와 반례

:::example[네 변에서 사인인 문제]
$a = c = \pi$이고 $\psi$가 밑변과 윗변의 점에서 $\sin x$, 왼쪽과 오른쪽 변의 점에서 $\sin y$라 합니다. 꼭짓점의 값이 $0$이므로 $\ell = 0$이고, 네 변의 사인 계수는 $n = 1$에서 $1$, 나머지에서 $0$입니다. 해는
$$
\begin{aligned}
&u(x, y) \\
&\ = \frac{\sinh(\pi - y) + \sinh y}{\sinh\pi}\sin x \\
&\quad + \frac{\sinh(\pi - x) + \sinh x}{\sinh\pi}\sin y
\end{aligned}
$$
입니다. $\sinh\pi = 2\sinh(\pi/2)\cosh(\pi/2)$이므로 가운데 점의 값은 $2/\cosh(\pi/2)$이고, 약 $0.797$입니다. 경계값의 가장 큰 값 $1$보다 작습니다.
:::

:::example[밑변에서 x(π − x)인 문제]
$h = \pi$이고 $\varphi(x) = x(\pi - x)$라 합니다. 부분적분을 두 번 하면 $b_n(\varphi)$는 $n$이 홀수이면 $8/(\pi n^3)$, 짝수이면 $0$입니다. $0 < y \le \pi$이면
$$
\begin{aligned}
&u(x, y) = \frac{8}{\pi}\sum_{k=1}^{\infty}\frac{1}{(2k - 1)^3} \\
&\qquad \cdot \eta_{2k-1}(y)\sin((2k - 1)x)
\end{aligned}
$$
입니다. 가운데 점의 값은 약 $0.507$입니다. 첫 항만 쓰면 $4/(\pi\cosh(\pi/2))$, 약 $0.507$이고 둘째 항의 크기는 $0.001$보다 작습니다.
:::

:::counterexample[꼭짓점에서 맞지 않는 값]
$Q$의 밑변에서 양 끝을 뺀 곳의 값이 $1$이고 나머지 세 변에서 양 끝을 뺀 곳의 값이 $0$인 연속함수 $u : Q \to \mathbb{R}$는 없습니다. $(0, 0)$으로 밑변을 따라 다가가면 값이 $1$이고 왼쪽 변을 따라 다가가면 값이 $0$이기 때문입니다. 이 값은 디리클레 문제의 경계값이 아닙니다. 그래도 급수
$$
\begin{aligned}
&\sum_{k=1}^{\infty}\frac{4}{(2k - 1)\pi} \\
&\qquad \cdot \eta_{2k-1}(y)\sin((2k - 1)x)
\end{aligned}
$$
는 $0 < y \le h$에서 절대수렴하고, 부분합은 $\delta \le y \le h$인 곳에서 고르게 수렴하므로 [[sequences-of-harmonic-functions|조화함수의 열의 수렴]]의 (1)에 의해 $\operatorname{Int} Q$에서 조화함수입니다. 안에서 조화인 급수를 얻었다는 것만으로는 디리클레 문제를 푼 것이 아닙니다.
:::

:::remark[급수와 y = 0]
(2)의 급수의 식은 $y > 0$에서만 진술했습니다. $y = 0$이면 $\eta_n(0) = 1$이어서 급수는 $\varphi$의 사인 급수가 되고, (2)는 그 수렴을 말하지 않습니다. 해 $u$는 $y = 0$에서도 정해져 있고 그 값은 $\varphi(x)$입니다. $|b_n(\varphi)|$의 급수가 수렴하면 $y = 0$에서도 급수가 절대수렴하고, 페예르 정리의 (1)과 페예르 평균의 (1)의 (i)에 의해 그 합은 $\varphi(x)$입니다. 앞의 예시 '밑변에서 x(π − x)인 문제'가 그런 경우입니다.
:::

## 확인 질문

:::check[네 변의 값이 저마다 그 변을 따라 일차함수이고 꼭짓점에서 서로 맞으면 해는 무엇인가?]
$\ell$입니다. $\ell(x, y) = \alpha + \beta x + \gamma y + \delta xy$는 $x$나 $y$를 고정하면 다른 변수의 일차함수이므로 변마다 일차함수입니다. 일차함수는 변의 양 끝의 값으로 정해지므로 $\partial K$에서 $\psi = \ell$이고 $\psi_0 = 0$입니다. 경계값은 변마다 곧은데 안의 $\ell$에는 $\delta xy$ 항이 있을 수 있습니다.
:::

:::check[밑변의 값이 sin(πx/a)이고 나머지가 0 인 직사각형에서, 높이를 바꾸면 가운데 점의 값은 어떻게 변하는가?]
(4)에서 $p_1 = 1$이고 나머지 계수는 $0$이므로, 점 $(a/2, c/2)$의 값은
$$
\frac{\sinh(\pi c/(2a))}{\sinh(\pi c/a)} = \frac{1}{2\cosh(\pi c/(2a))}
$$
입니다. $c = a$이면 약 $0.199$, $c = 2a$이면 약 $0.043$입니다. 변의 비 $c/a$가 커질수록 $0$에 가까워지고, $c/a$가 $0$에 가까워지면 밑변과 윗변의 값의 평균인 $1/2$에 가까워집니다.
:::
