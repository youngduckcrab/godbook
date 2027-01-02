---
title: 5점 차분법의 연립방정식 풀기
title_en: Solving the Five-Point Equations
aliases: [5점 차분 행렬의 고윳값, 가장 좋은 이완 매개변수, 사인 변환으로 푸는 차분방정식, eigenvalues of the five-point matrix, optimal relaxation parameter, fast Poisson solver by sine transform]
kind: theorem
field: partial-differential-equations
msc: ["65F10", "65N22", "65N06"]
level: grad
summary: "정사각형의 5점 차분 행렬의 고윳값과 고유벡터를 사인의 곱으로 모두 적는다. 거기에서 조건수, 야코비·가우스–자이델·이완 방법의 줄어드는 비와 가장 좋은 이완 매개변수, 켤레기울기 방법의 걸음 수가 나오고, 고유벡터로 바꾸어 한 번에 푸는 식도 나온다."
requires: [five-point-scheme, error-of-the-five-point-scheme, iterative-methods-examples, splitting-iteration, jacobi-and-gauss-seidel-methods, successive-over-relaxation, conjugate-gradient-method, conjugate-gradient-error-bound, condition-number, spectral-radius, positive-definite-matrix, self-adjoint-map, eigenvalue-and-eigenvector, eigenvalue-over-a-field, eigenvectors-of-distinct-eigenvalues, invertible-matrix, matrix-product, transpose, complex-field, modulus-of-complex-number, nth-roots-of-complex-numbers, intermediate-value-theorem, finite-sum-of-reals, double-sum-interchange, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, definition-of-pi, derivatives-of-cosine-and-sine, natural-logarithm]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Elliptic Equations, finite_diff.tex:761–957; Relaxation Methods, solve_equ_B.tex:1279–1289"
    checked: original
    note: "앞의 곳은 5점 차분법의 연립방정식을 블록으로 나뉜 행렬로 적고 매트랩의 linsolve 로 푸는 프로그램을 준다. 간격이 아주 작으면 단순한 소거법을 권하지 않는다고 적고, 다른 방법은 다루지 않는다. 뒤의 곳은 삼중대각이고 양의 정부호인 행렬에서 가우스–자이델 방법의 스펙트럼 반지름이 야코비 방법의 것의 제곱이라는 것과 이완 방법의 가장 좋은 매개변수의 식을 증명 없이 진술한다. 이 항목의 행렬은 N ≥ 3 이면 삼중대각이 아니고, (3)과 (4)에서 같은 꼴의 식을 고유벡터로 직접 증명한다."
  - ref: vaes-numerical-analysis
    loc: "Comparison between Jacobi and Gauss–Seidel for tridiagonal matrices, notes/mainmatter/linear_equations/linear_iterative.typ:422–527"
    checked: original
    note: "삼중대각행렬에서 두 방법의 스펙트럼 반지름을 견준다. (3), (4)의 증명은 성분마다 알맞은 거듭제곱을 곱한다는 같은 발상을 평면의 격자에 쓴 것이다. 끝에서 대각선마다 값이 같은 삼중대각행렬의 고윳값을 코사인으로 적은 식을 증명 없이 적으며, (1)의 고윳값은 이런 식을 두 방향에서 더한 꼴이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N \ge 2$는 자연수, $h = 1/N$, $n = (N - 1)^2$이고, $G_N$과 $\mathsf{L}_h$는 [[five-point-scheme|5점 차분법]]의 것이다. $G_N$의 점을 한 줄로 늘어놓되, $(i, j)$가 언제나 $(i + 1, j)$와 $(i, j + 1)$보다 앞에 오게 한다. 아래 줄부터 왼쪽에서 오른쪽으로 읽는 차례가 그런 차례이다. 이 차례로 $G_N$ 위의 함수를 $\mathbb{R}^n$의 벡터로 보고, 가장자리의 값을 $0$으로 둔 $\mathsf{L}_h$의 행렬을 $A$라 한다. $A$는 대칭이고 양의 정부호이다.

$A = D + L + U$와 $G_{\mathrm{J}}$, $G_{\mathrm{GS}}$는 [[jacobi-and-gauss-seidel-methods|야코비 방법과 가우스–자이델 방법]]의 것, 실수 $\omega \ne 0$에 대한 $G_\omega$는 [[successive-over-relaxation|이완 방법]]의 것, $\operatorname{spr}$는 [[spectral-radius|스펙트럼 반지름]], $\operatorname{cond}$는 [[condition-number|조건수]]이다. $1 \le m, k \le N - 1$인 자연수 $m$, $k$에 대하여 $(i, j)$에서의 값이
$$
\sin(\pi mih)\sin(\pi kjh)
$$
인 $G_N$ 위의 함수를 $s^{m,k}$로 쓴다.

다음이 성립한다.

1. (고윳값) $s^{m,k}$는 고윳값
   $$
   \begin{aligned}
   \lambda_{m,k} = \frac{4}{h^2}\Bigl(&\sin^2\frac{\pi mh}{2} \\
   &+ \sin^2\frac{\pi kh}{2}\Bigr)
   \end{aligned}
   $$
   에 속하는 $A$의 고유벡터이다. $n$개의 $s^{m,k}$는 둘씩 직교하는 $\mathbb{R}^n$의 기저이고 $\lVert s^{m,k} \rVert^2 = \frac{N^2}{4}$이며, $A$의 고윳값은 이 $\lambda_{m,k}$뿐이다. 가장 작은 고윳값은
   $$
   2\pi^2 - \frac{\pi^4h^2}{6} \le \lambda_{1,1} \le 2\pi^2
   $$
   을 만족한다.
2. (조건수) 유클리드 노름에 대하여
   $$
   \operatorname{cond}(A) = \frac{\cos^2(\pi h/2)}{\sin^2(\pi h/2)}
   $$
   이다.
3. (두 반복법의 비)
   $$
   \begin{aligned}
   \operatorname{spr}(G_{\mathrm{J}}) &= \cos(\pi h), \\
   \operatorname{spr}(G_{\mathrm{GS}}) &= \cos^2(\pi h)
   \end{aligned}
   $$
   이다.
4. (가장 좋은 이완 매개변수)
   $$
   \omega_* = \frac{2}{1 + \sin(\pi h)}
   $$
   로 두면 $1 \le \omega_* < 2$이고
   $$
   \begin{aligned}
   \operatorname{spr}(G_{\omega_*}) &= \omega_* - 1 \\
   &= \frac{1 - \sin(\pi h)}{1 + \sin(\pi h)}
   \end{aligned}
   $$
   이다. $\omega \ne 0$, $\omega \ne \omega_*$인 모든 실수 $\omega$에서 $\operatorname{spr}(G_\omega) > \operatorname{spr}(G_{\omega_*})$이다.
5. (켤레기울기 방법의 걸음 수) $\varepsilon > 0$이고 $k \ge 0$이 정수이며
   $$
   \begin{aligned}
   k \ge \frac{1}{2}\Bigl(&\frac{\cos(\pi h/2)}{\sin(\pi h/2)} + 1\Bigr) \\
   &\cdot \ln\frac{2}{\varepsilon}
   \end{aligned}
   $$
   이면, [[conjugate-gradient-method|켤레기울기 방법]]의 $k$번째 어림의 오차의 노름 $\lVert \cdot \rVert_A$는 출발점의 오차의 노름의 $\varepsilon$배 이하이다.
6. (사인 변환으로 풀기) $F \in \mathbb{R}^n$이고
   $$
   \widehat{F}_{m,k} = \frac{4}{N^2}\langle F, s^{m,k} \rangle
   $$
   로 두면 $AU = F$의 해는
   $$
   U = \sum_{m=1}^{N-1}\sum_{k=1}^{N-1} \frac{\widehat{F}_{m,k}}{\lambda_{m,k}}\,s^{m,k}
   $$
   이다.
:::

:::english
Let $N \ge 2$ be a natural number, $h = 1/N$, $n = (N - 1)^2$, and let $G_N$ and $\mathsf{L}_h$ be those of the entry on the five-point scheme. List the points of $G_N$ in a row so that $(i, j)$ always comes before $(i + 1, j)$ and $(i, j + 1)$; reading the rows from the bottom, each from left to right, is such an order. In this order we regard functions on $G_N$ as vectors of $\mathbb{R}^n$, and let $A$ be the matrix of $\mathsf{L}_h$ with edge values $0$. It is symmetric and positive definite.

The splitting $A = D + L + U$ and $G_{\mathrm{J}}$, $G_{\mathrm{GS}}$ are those of the entry on the Jacobi and Gauss–Seidel methods, $G_\omega$ for real $\omega \ne 0$ is that of the entry on the relaxation method, $\operatorname{spr}$ is the spectral radius and $\operatorname{cond}$ the condition number. For natural numbers $m$, $k$ with $1 \le m, k \le N - 1$ let $s^{m,k}$ be the function on $G_N$ whose value at $(i, j)$ is
$$
\sin(\pi mih)\sin(\pi kjh) .
$$

The following hold.

1. (Eigenvalues) $s^{m,k}$ is an eigenvector of $A$ for the eigenvalue
   $$
   \begin{aligned}
   \lambda_{m,k} = \frac{4}{h^2}\Bigl(&\sin^2\frac{\pi mh}{2} \\
   &+ \sin^2\frac{\pi kh}{2}\Bigr) .
   \end{aligned}
   $$
   The $n$ vectors $s^{m,k}$ form a basis of $\mathbb{R}^n$, are pairwise orthogonal, and satisfy $\lVert s^{m,k} \rVert^2 = \frac{N^2}{4}$; the eigenvalues of $A$ are exactly these $\lambda_{m,k}$. The smallest eigenvalue satisfies
   $$
   2\pi^2 - \frac{\pi^4h^2}{6} \le \lambda_{1,1} \le 2\pi^2 .
   $$
2. (Condition number) With respect to the Euclidean norm
   $$
   \operatorname{cond}(A) = \frac{\cos^2(\pi h/2)}{\sin^2(\pi h/2)} .
   $$
3. (Reduction factors of the two iterations)
   $$
   \begin{aligned}
   \operatorname{spr}(G_{\mathrm{J}}) &= \cos(\pi h), \\
   \operatorname{spr}(G_{\mathrm{GS}}) &= \cos^2(\pi h) .
   \end{aligned}
   $$
4. (Best relaxation parameter) Put
   $$
   \omega_* = \frac{2}{1 + \sin(\pi h)} .
   $$
   Then $1 \le \omega_* < 2$ and
   $$
   \begin{aligned}
   \operatorname{spr}(G_{\omega_*}) &= \omega_* - 1 \\
   &= \frac{1 - \sin(\pi h)}{1 + \sin(\pi h)} .
   \end{aligned}
   $$
   For every real $\omega$ with $\omega \ne 0$ and $\omega \ne \omega_*$ we have $\operatorname{spr}(G_\omega) > \operatorname{spr}(G_{\omega_*})$.
5. (Steps of the conjugate gradient method) Let $\varepsilon > 0$ and let $k \ge 0$ be an integer with
   $$
   \begin{aligned}
   k \ge \frac{1}{2}\Bigl(&\frac{\cos(\pi h/2)}{\sin(\pi h/2)} + 1\Bigr) \\
   &\cdot \ln\frac{2}{\varepsilon} .
   \end{aligned}
   $$
   Then the norm $\lVert \cdot \rVert_A$ of the error of the $k$th approximation of the conjugate gradient method is at most $\varepsilon$ times that of the error of the starting point.
6. (Solution by the sine transform) Let $F \in \mathbb{R}^n$ and
   $$
   \widehat{F}_{m,k} = \frac{4}{N^2}\langle F, s^{m,k} \rangle .
   $$
   Then the solution of $AU = F$ is
   $$
   U = \sum_{m=1}^{N-1}\sum_{k=1}^{N-1} \frac{\widehat{F}_{m,k}}{\lambda_{m,k}}\,s^{m,k} .
   $$
:::

## 직관

정사각형의 라플라시안은 사인의 곱을 그 상수배로 보냅니다. 격자 위에서도 덧셈정리 덕분에 같은 일이 일어나므로, 행렬의 고윳값을 모두 식으로 적을 수 있습니다. 가장 작은 고윳값은 참된 라플라시안의 $2\pi^2$에 가깝고, 가장 큰 고윳값은 $\frac{8}{h^2}$에 가깝습니다. 격자가 잘아질수록 둘의 비가 $\frac{4}{\pi^2h^2}$의 크기로 커집니다.

이 비가 반복법을 느리게 합니다. 야코비 방법과 가우스–자이델 방법의 비는 $1$에서 $h^2$의 크기만큼만 떨어져 있어, 간격을 반으로 줄이면 걸음 수가 약 네 배가 됩니다. 가장 좋은 매개변수를 쓴 이완 방법과 켤레기울기 방법에서는 $h$의 크기만큼 떨어져 있어 약 두 배가 됩니다.

(4)의 까닭은 한 이차방정식에 있습니다. $G_\omega$의 고윳값은 $z^2 - \omega\mu z + \omega - 1 = 0$의 근의 제곱이고, $\mu$는 야코비 방법의 고윳값입니다. $\omega$를 키우면 가장 나쁜 $\mu$의 두 실근이 서로 다가가다가 $\omega_*$에서 만나고, 그 뒤로는 켤레복소수가 되어 크기가 $\sqrt{\omega - 1}$로 커집니다.

:::figure{name="solving-the-five-point-equations" alt="위에는 이완 매개변수에 따른 스펙트럼 반지름의 그래프가 있고 가장 낮은 곳에 ω*가 표시되어 있다. 아래에는 단위원 안에 반복 행렬의 고윳값들이 찍혀 있고, 야코비 방법과 이완 방법의 걸음 수가 적혀 있다."}
위는 $\operatorname{spr}(G_\omega)$의 그래프이고 아래는 $G_\omega$의 고윳값입니다. $\omega$를 키우면 실수이던 고윳값들이 둘씩 만나 켤레복소수가 되고, $\omega_*$부터는 모두 반지름 $\omega - 1$인 원 위에 놓입니다. $N$을 키우면 $\omega_*$가 $2$로 다가가고, $\omega$가 $\omega_*$보다 조금만 작아도 걸음 수가 크게 늘어납니다. 걸음 수는 스펙트럼 반지름만으로 센 것입니다.
:::

## 증명

:::idea
$G_\omega v = \lambda v$에서 $\lambda = z^2$이고 $v_{i,j} = z^{i+j}w_{i,j}$로 두면, 앞선 이웃과 뒤의 이웃에 붙는 거듭제곱이 같아져 $w$는 야코비 방법의 고유벡터가 된다.
:::

:::hint
$G_\omega v = \lambda v$를 $\bigl((\omega^{-1} - 1)D - U\bigr)v = \lambda(\omega^{-1}D + L)v$로 적고 성분으로 써라.
:::

:::hint
$\omega < \omega_*$일 때 $z_* = \sqrt{\omega_* - 1}$에서 이차식 $z^2 - \omega\mu z + \omega - 1$의 부호를 보라.
:::

:::proof
**(1).** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]에 의해
$$
\begin{aligned}
&2\sin(\pi mih) - \sin(\pi m(i + 1)h) \\
&\qquad - \sin(\pi m(i - 1)h) \\
&\quad = (2 - 2\cos(\pi mh))\sin(\pi mih) \\
&\quad = 4\sin^2\frac{\pi mh}{2}\,\sin(\pi mih)
\end{aligned}
$$
이고, 이 식은 $i = 0$과 $i = N$에서 사인의 값이 $0$이므로 가장자리에 붙은 점에서도 쓸 수 있다. 세로 방향과 더하면 $As^{m,k} = \lambda_{m,k}s^{m,k}$이다.

*직교.* $\theta = \pi h = \pi/N$이고 $1 \le m, m' \le N - 1$이라 하자. $(\sin(im\theta))_{1 \le i \le N-1}$은 [[iterative-methods-examples|이산 라플라스 행렬과 반복법]]의 (1)에 의해 대칭행렬의 서로 다른 고윳값에 속하는 고유벡터이므로, $m \ne m'$이면 둘은 직교한다. 실제로 $K$가 그 대칭행렬이고 $Kv = \lambda v$, $Kv' = \lambda'v'$이면 $\lambda\langle v, v' \rangle = \langle Kv, v' \rangle = \langle v, Kv' \rangle = \lambda'\langle v, v' \rangle$이다. $m = m'$이면
$$
\begin{aligned}
&\sum_{i=1}^{N-1}\sin^2(im\theta) = \sum_{i=0}^{N-1}\sin^2(im\theta) \\
&\quad = \frac{N}{2} - \frac{1}{2}\sum_{i=0}^{N-1}\cos(2im\theta) = \frac{N}{2}
\end{aligned}
$$
이다. 마지막 등식을 보이려고 $\alpha = 2m\theta$라 하자. $0 < \frac{\alpha}{2} < \pi$이므로 $\sin\frac{\alpha}{2} \ne 0$이고
$$
\begin{aligned}
&2\sin\tfrac{\alpha}{2}\sum_{i=0}^{N-1}\cos(i\alpha) \\
&\ = \sum_{i=0}^{N-1}\bigl(\sin((i + \tfrac{1}{2})\alpha) \\
&\qquad\qquad - \sin((i - \tfrac{1}{2})\alpha)\bigr) \\
&\ = \sin(N\alpha - \tfrac{\alpha}{2}) + \sin\tfrac{\alpha}{2}
\end{aligned}
$$
인데 $N\alpha = 2\pi m$이므로 이것은 $0$이다. 두 방향의 합을 곱하면 $\langle s^{m,k}, s^{m',k'} \rangle$은 $(m, k) = (m', k')$일 때 $\frac{N^2}{4}$이고 아니면 $0$이다. $0$이 아니고 둘씩 직교하는 $n$개의 벡터는 일차독립이므로 $\mathbb{R}^n$의 기저이다.

*다른 고윳값은 없다.* $v = \sum c_{m,k}s^{m,k} \ne 0$이고 $Av = \lambda v$이면 기저의 계수를 비교해 모든 $(m, k)$에서 $(\lambda_{m,k} - \lambda)c_{m,k} = 0$이다. $c_{m,k} \ne 0$인 $(m, k)$가 있으므로 $\lambda = \lambda_{m,k}$이다.

*가장 작은 고윳값.* $0 < \frac{\pi mh}{2} < \frac{\pi}{2}$이고 거기서 사인은 순증가하므로 가장 작은 것은 $\lambda_{1,1} = \frac{8}{h^2}\sin^2\frac{\pi h}{2}$이다. $s = \frac{\pi h}{2}$일 때 $s^2 - \frac{s^4}{3} \le \sin^2s \le s^2$이다. 왼쪽은 $\sin^2s = \frac{1}{2}(1 - \cos 2s)$에 $\cos x \le 1 - \frac{x^2}{2} + \frac{x^4}{24}$([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (ii))을 넣은 것이다. $\frac{8s^2}{h^2} = 2\pi^2$이고 $\frac{8s^4}{3h^2} = \frac{\pi^4h^2}{6}$이다.

**(2).** 가장 큰 고윳값은 $m = k = N - 1$일 때의 것이고 $\frac{\pi(N - 1)h}{2} = \frac{\pi}{2} - \frac{\pi h}{2}$이므로 $\frac{8}{h^2}\cos^2\frac{\pi h}{2}$이다. 대칭이고 양의 정부호인 행렬의 조건수는 가장 큰 고윳값을 가장 작은 고윳값으로 나눈 것이다(조건수의 (2)의 (ii)).

**(3).** $D = \frac{4}{h^2}I_n$이므로 $G_{\mathrm{J}} = -D^{-1}(L + U) = I_n - \frac{h^2}{4}A$이다. 따라서 $s^{m,k}$는 $G_{\mathrm{J}}$의 고윳값
$$
\begin{aligned}
\mu_{m,k} &= 1 - \sin^2\frac{\pi mh}{2} - \sin^2\frac{\pi kh}{2} \\
&= \frac{\cos(\pi mh) + \cos(\pi kh)}{2}
\end{aligned}
$$
의 고유벡터이고, (1)과 같은 까닭으로 다른 고윳값은 없다. $G_{\mathrm{J}}$는 대칭이므로 복소수로 옮겨도 고윳값은 이것뿐이다(스펙트럼 반지름의 (4)의 (ii)). $1 \le m \le N - 1$일 때 $|\cos(\pi mh)| \le \cos(\pi h)$이므로 $|\mu_{m,k}| \le \cos(\pi h)$이고, $m = k = 1$에서 등호가 성립한다. $\operatorname{spr}(G_{\mathrm{J}}) = \cos(\pi h)$이다. 이 수를 $\overline{\mu}$로 쓴다. $0 \le \overline{\mu} < 1$이다.

*이완 방법의 고윳값.* $\omega \ne 0$이 실수라 하자. 다음을 보인다. 이것을 (가)라 하자.

복소수 $z \ne 0$에 대하여, $z^2$이 $\iota(G_\omega)$의 고윳값인 것은 정확히
$$
z^2 - \omega\mu z + \omega - 1 = 0
$$
인 $\mu \in \{\mu_{m,k}\}$가 있을 때이다.

$\lambda = z^2$이라 하자. $v \in \mathbb{C}^n$, $v \ne 0$에 대하여 $G_\omega v = \lambda v$인 것은
$$
\begin{aligned}
&\bigl((\omega^{-1} - 1)D - U\bigr)v \\
&\quad = \lambda(\omega^{-1}D + L)v
\end{aligned}
$$
인 것과 같다. $G_N$ 밖의 점에서 $v$의 값을 $0$으로 둔다. 점을 늘어놓은 차례에 의해 $(i, j)$의 이웃 가운데 $(i + 1, j)$, $(i, j + 1)$에 해당하는 성분은 $U$에, $(i - 1, j)$, $(i, j - 1)$에 해당하는 성분은 $L$에 있다. $\frac{\omega h^2}{4}$을 곱하면 위의 식은 모든 $(i, j) \in G_N$에서
$$
\begin{aligned}
&(1 - \omega)v_{i,j} \\
&\quad + \frac{\omega}{4}(v_{i+1,j} + v_{i,j+1}) \\
&= \lambda v_{i,j} - \frac{\lambda\omega}{4}(v_{i-1,j} + v_{i,j-1})
\end{aligned}
$$
라는 것이다. $v_{i,j} = z^{i+j}w_{i,j}$로 두고 $z^{i+j}$으로 나누면, $\lambda z^{-1} = z$이므로
$$
\begin{aligned}
&(\lambda + \omega - 1)w_{i,j} \\
&\quad = \frac{\omega z}{4}(w_{i+1,j} + w_{i,j+1} \\
&\qquad\qquad + w_{i-1,j} + w_{i,j-1})
\end{aligned}
$$
이다. 오른쪽은 $\omega z\,(G_{\mathrm{J}}w)_{i,j}$이다. $v \ne 0$과 $w \ne 0$은 같은 말이고 $\omega z \ne 0$이므로, $z^2$이 $\iota(G_\omega)$의 고윳값인 것은 정확히 $\frac{z^2 + \omega - 1}{\omega z}$이 $\iota(G_{\mathrm{J}})$의 고윳값일 때이다. 이것이 (가)이다.

$\omega = 1$이면 $G_1 = G_{\mathrm{GS}}$이고(이완 방법의 (2)) (가)의 방정식은 $z = \mu$이다. 따라서 $\iota(G_{\mathrm{GS}})$의 $0$이 아닌 고윳값은 $0$이 아닌 $\mu_{m,k}^2$이다. $N \ge 3$이면 가장 큰 것은 $\overline{\mu}^2$이다. $N = 2$이면 $0$이 아닌 고윳값이 없으므로 $\operatorname{spr}(G_{\mathrm{GS}}) = 0 = \overline{\mu}^2$이다.

**(4).** $\overline{s} = \sin(\pi h)$라 하면 $0 < \overline{s} \le 1$이므로 $1 \le \omega_* < 2$이고 $\omega_* - 1 = \frac{1 - \overline{s}}{1 + \overline{s}}$이다. $\overline{\mu}^2 = 1 - \overline{s}^2$이므로
$$
\begin{aligned}
\omega_*^2\overline{\mu}^2 &= \frac{4(1 - \overline{s})}{1 + \overline{s}} \\
&= 4(\omega_* - 1)
\end{aligned}
$$
이다. 이 식을 (나)라 하자. $z_* = \sqrt{\omega_* - 1}$로 두면 (나)에 의해 $z_* = \frac{\omega_*\overline{\mu}}{2}$이고 $0 \le z_* < 1$이다.

*$\omega = \omega_*$일 때.* $\mu \in \{\mu_{m,k}\}$이면 $\mu^2 \le \overline{\mu}^2$이므로 (나)에 의해 (가)의 이차방정식의 판별식 $\omega_*^2\mu^2 - 4(\omega_* - 1)$은 $0$ 이하이다. 계수가 실수이므로 두 근은 서로 켤레이고(겹친 실근일 수도 있다) 그 곱은 $\omega_* - 1$이다. 따라서 $|z|^2 = \omega_* - 1$이다. $0$이 아닌 모든 복소수는 어떤 $z \ne 0$의 제곱이므로 $\iota(G_{\omega_*})$의 $0$이 아닌 고윳값의 절댓값은 모두 $\omega_* - 1$이고 $\operatorname{spr}(G_{\omega_*}) \le \omega_* - 1$이다. 이완 방법의 (3)에 의해 $\operatorname{spr}(G_{\omega_*}) \ge \omega_* - 1$이다.

*$\omega > \omega_*$이거나 $\omega < 0$일 때.* 이완 방법의 (3)에 의해 $\operatorname{spr}(G_\omega) \ge |\omega - 1|$이다. 첫째 경우에 이것은 $\omega - 1 > \omega_* - 1$이고, 둘째 경우에는 $1 - \omega > 1 > \omega_* - 1$이다.

*$0 < \omega < \omega_*$일 때.* $q(z) = z^2 - \omega\overline{\mu}z + \omega - 1$이라 하자. $z_*^2 - \omega_*\overline{\mu}z_* + \omega_* - 1 = 0$이므로
$$
\begin{aligned}
q(z_*) &= (\omega_* - \omega)\overline{\mu}z_* + \omega - \omega_* \\
&= -(\omega_* - \omega)(1 - \overline{\mu}z_*) \\
&< 0
\end{aligned}
$$
이다. $z$가 크면 $q(z) > 0$이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $q(z) = 0$인 실수 $z > z_*$가 있다. $z > 0$이고 $\overline{\mu} = \mu_{1,1}$이므로 (가)에 의해 $z^2$은 $\iota(G_\omega)$의 고윳값이고 $\operatorname{spr}(G_\omega) \ge z^2 > z_*^2 = \omega_* - 1$이다.

**(5).** (2)에 의해 $\sqrt{\operatorname{cond}(A)} = \frac{\cos(\pi h/2)}{\sin(\pi h/2)}$이다. [[conjugate-gradient-error-bound|켤레기울기 방법의 오차]]의 (4)의 (i)이다.

**(6).** (1)의 직교성에 의해 $F = \sum\widehat{F}_{m,k}s^{m,k}$이다. 적힌 $U$에 $A$를 곱하면 $F$가 된다.
:::

## 예시와 반례

:::example[오차를 백만분의 일로 줄이는 걸음 수]
비가 $r$일 때 $r^k \le 10^{-6}$인 가장 작은 $k$를 (3)과 (4)의 $r$에 대하여 셈하고, (5)의 식으로 $\varepsilon = 10^{-6}$에서 충분한 걸음 수를 셈한 표입니다. 마지막 열은 성분을 난수로 잡은 답 하나를 놓고 영벡터에서 출발해 켤레기울기 방법을 실제로 돌린 걸음 수입니다.

| $N$ | 야코비 | 가우스–자이델 | 이완 ($\omega_*$) | (5)의 식 | 실제의 한 예 |
|---|---|---|---|---|---|
| $8$ | $175$ | $88$ | $18$ | $44$ | $20$ |
| $16$ | $713$ | $357$ | $35$ | $81$ | $40$ |
| $32$ | $2863$ | $1432$ | $71$ | $155$ | $78$ |
| $64$ | $11463$ | $5732$ | $141$ | $303$ | $144$ |
| $128$ | $45865$ | $22933$ | $282$ | $599$ | $255$ |

$N$이 두 배가 될 때 앞의 두 열은 약 네 배, 나머지는 약 두 배가 됩니다. 이완 방법의 열은 스펙트럼 반지름만으로 센 것입니다. $G_{\omega_*}$는 대각화할 수 없을 수 있고, 그러면 처음 몇 걸음의 오차가 $r^k$보다 천천히 줄어 실제 걸음 수는 이보다 많을 수 있습니다. 마지막 열은 오른쪽 벡터와 출발점에 따라 달라지는 값 하나일 뿐입니다.
:::

:::example[$N = 3$에서 사인 변환으로 처음부터 끝까지 풀기]
$N = 3$, $h = \frac{1}{3}$이고 $F$가 모든 점에서 $1$이라 합시다. 안쪽 점은 넷이고 $\sin\frac{\pi}{3} = \sin\frac{2\pi}{3} = \frac{\sqrt{3}}{2}$, $\sin\frac{4\pi}{3} = -\frac{\sqrt{3}}{2}$입니다.

$s^{1,1}$의 값은 네 점에서 모두 $\frac{3}{4}$이고, $m$이나 $k$가 $2$이면 부호가 엇갈려 성분의 합이 $0$입니다. 따라서 $\widehat{F}_{1,1} = \frac{4}{9} \cdot 3 = \frac{4}{3}$이고 나머지 계수는 $0$입니다. $\lambda_{1,1} = 36\bigl(\frac{1}{4} + \frac{1}{4}\bigr) = 18$이므로
$$
U = \frac{4/3}{18} \cdot \frac{3}{4} = \frac{1}{18}
$$
이 네 점에서의 값입니다. 차분식에 넣으면 $9\bigl(4 \cdot \frac{1}{18} - 2 \cdot \frac{1}{18}\bigr) = 1$로 맞습니다.
:::

:::counterexample[간격을 줄이면서 매개변수를 그대로 두는 실수]
$N = 8$에서 $\omega_* \approx 1.446$입니다. 이 값을 $N = 64$에서 그대로 쓰면 $\omega_*$보다 작은 쪽입니다. $N = 64$에서 $\overline{\mu} = \cos\frac{\pi}{64} \approx 0.998795$이고, (가)의 이차방정식의 큰 근의 제곱은 약 $0.9937$입니다. 이 비로 셈하면 오차를 $10^{-6}$배로 줄이는 데 약 $2190$걸음이 듭니다. $N = 64$의 가장 좋은 값 $\omega_* \approx 1.906$이면 $141$걸음입니다. 매개변수는 격자마다 다시 정해야 합니다.
:::

## 확인 질문

:::check[$N = 2$이면 (1)–(4)는 무엇을 말하는가?]
미지수가 하나이고 $A = (16)$입니다. $\lambda_{1,1} = 16\bigl(\frac{1}{2} + \frac{1}{2}\bigr) = 16$, 조건수는 $1$, $\operatorname{spr}(G_{\mathrm{J}}) = \cos\frac{\pi}{2} = 0$, $\omega_* = 1$입니다. 야코비 방법은 한 걸음에 끝납니다.
:::

:::check[(6)의 식으로 푸는 데 곱셈은 몇 번쯤 드는가?]
$(N - 1) \times (N - 1)$ 행렬 $S$의 $(m, i)$ 성분을 $\sin(\pi mih)$라 하고 $F$를 정사각형 꼴로 적으면 $\widehat{F} = \frac{4}{N^2}SFS$이고 $U$도 같은 꼴의 곱입니다. 행렬의 곱이 네 번이므로 곱셈은 약 $4N^3$번입니다. 반복법과 달리 걸음 수를 정할 필요가 없지만, 정사각형이 아닌 영역에서는 사인의 곱이 고유벡터가 아니므로 쓸 수 없습니다.
:::
