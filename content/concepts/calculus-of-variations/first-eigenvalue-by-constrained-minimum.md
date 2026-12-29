---
title: 제약이 있는 최소로 본 첫째 고윳값
title_en: The First Eigenvalue as a Constrained Minimum
aliases: [첫째 고윳값의 최소 성질, 레일리 몫의 최소, 고윳값의 변분 특징, first eigenvalue by constrained minimum, Rayleigh quotient of a Sturm-Liouville problem]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 제곱의 적분을 1로 정해 둔 채 이차 범함수를 가장 작게 하면 그 최솟값이 스투름–리우빌 문제의 첫째 고윳값임을 증명한다. 최소의 존재는 고유함수 전개로 얻고, 약한 극소가 첫째 고유함수뿐임을 승수 정리로 보인다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, euler-lagrange-equation, lagrange-multiplier-rule, green-function-of-a-dirichlet-problem, sturm-liouville-eigenfunction-expansion, continuously-differentiable, cosine-and-sine]
proof: full
sources:
  - ref: chua-variational-principles
    loc: "Sturm–Liouville problem (원고 925–966행)"
    checked: original
    note: "도함수와 제곱에 무게 함수가 붙은 이차 범함수에서, 제약을 만족하는 정류점이 고유함수이고 그 값이 고윳값임을 승수로 끌어내는 자리이다. 두 이차 범함수의 비의 정류점으로도 같은 것을 얻는다. 이 항목은 최소가 있다는 것을 고유함수 전개로 증명하고, 꺾인 함수까지 견주며, 약한 극소가 첫째 고유함수뿐임을 보인다."
  - ref: teschl-ode-dynamical-systems
    loc: "5장, 식 (5.71)–(5.74) (p.161), Lemma 5.12와 식 (5.76) (p.162)"
    checked: original
    note: "정칙 스투름–리우빌 문제의 가장 작은 고윳값이 노름이 1 인 함수에서 이차 형식의 최솟값이고, 등호는 첫째 고유함수일 때라는 레일리–리츠 원리이다. 출처는 고유함수 전개로 증명하고, 조각마다 연속미분가능한 함수까지 이차 형식을 정의한다. (2)와 (3)의 앞부분에 해당한다. 최솟값을 견주는 함수는 연산자의 정의역에 드는 것이고, 이 항목은 꺾인 함수까지 견준다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1_0[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. 두 번 연속미분가능하고 끝값이 $0$인 함수의 공간 $C_{\mathrm{Dir}}([a, b], \mathbb{R})$와 $\mathsf{A}_q f = -f'' + qf$는 [[green-function-of-a-dirichlet-problem|디리클레 경계값 문제의 그린 함수]]의 것이고, 고윳값 $\lambda_1 < \lambda_2 < \cdots$와 고유함수 $e_n$은 [[sturm-liouville-eigenfunction-expansion|스투름–리우빌 고유함수 전개]]의 (1), (2)의 것이다($\mathbb{K} = \mathbb{R}$). $a < b$이고 $q : [a, b] \to \mathbb{R}$는 연속함수이다. $\eta \in \mathsf{PC}^1_0[a, b]$에 대하여
$$
\begin{aligned}
\mathfrak{Q}(\eta) &= \int_a^b \bigl((\eta')^2 + q\,\eta^2\bigr), \\
c_n(\eta) &= \int_a^b \eta\,e_n
\end{aligned}
$$
으로 둔다. 여기서 $q$의 인수는 언제나 $x$이고 기울기가 아니다.

다음이 성립한다.

1. (전개한 부분을 떼어 내기) $\eta \in \mathsf{PC}^1_0[a, b]$이면 모든 자연수 $n$에서
   $$
   \int_a^b \bigl(\eta' e_n' + q\,\eta\,e_n\bigr) = \lambda_n\,c_n(\eta)
   $$
   이다. $N$이 자연수이고 $s_N = \sum_{n=1}^{N} c_n(\eta)\,e_n$이면
   $$
   \begin{aligned}
   \mathfrak{Q}(\eta) = {} &\sum_{n=1}^{N} \lambda_n\,c_n(\eta)^2 \\
   &+ \mathfrak{Q}(\eta - s_N)
   \end{aligned}
   $$
   이다.
2. (최소 성질) 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서
   $$
   \mathfrak{Q}(\eta) \ge \lambda_1 \int_a^b \eta^2
   $$
   이다. $m$이 자연수이고 $1 \le n < m$인 모든 $n$에서 $c_n(\eta) = 0$이면 $\mathfrak{Q}(\eta) \ge \lambda_m \int_a^b \eta^2$이고, 이런 $\eta$에서 등호가 성립하는 것은 정확히 $\eta = \alpha e_m$인 실수 $\alpha$가 있을 때이다.
3. (제약이 있는 문제) $\mathscr{S}$를 $\int_a^b \eta^2 = 1$인 $\eta \in \mathsf{PC}^1_0[a, b]$ 전체의 집합이라 하자. $\mathscr{S}$에서 $\mathfrak{Q}$는 최솟값 $\lambda_1$을 갖고, 이 값을 주는 함수는 정확히 $e_1$과 $-e_1$이다. 여기에 더해 $q$가 $[a, b]$를 포함하는 열린구간 $I$ 위의 [[continuously-differentiable|연속미분가능한]] 함수로 넓혀진다고 하고, $\Omega = I \times \mathbb{R} \times \mathbb{R}$ 위의 라그랑지언
   $$
   \begin{aligned}
   L(x, y, p) &= p^2 + q(x)\,y^2, \\
   M(x, y, p) &= y^2
   \end{aligned}
   $$
   을 생각하자. $\mathfrak{Q} = \mathfrak{J}_L$이고, $\mathscr{S}$에서 $\mathfrak{J}_L$의 [[weak-and-strong-minimum|약한 극소]]는 $e_1$과 $-e_1$뿐이며, 두 함수의 [[lagrange-multiplier-rule|라그랑주 승수]]는 $-\lambda_1$이다.
:::

:::english
Let $q$ be continuous on $[a,b]$, let $\lambda_1<\lambda_2<\cdots$ and $e_n$ be the eigenvalues and normalized eigenfunctions of $-f''+qf=\lambda f$, $f(a)=f(b)=0$, and for $\eta\in\mathsf{PC}^1_0[a,b]$ put $\mathfrak{Q}(\eta)=\int_a^b((\eta')^2+q\eta^2)$, $c_n(\eta)=\int_a^b\eta e_n$. (1) $\int_a^b(\eta'e_n'+q\eta e_n)=\lambda_nc_n(\eta)$, and with $s_N=\sum_{n\le N}c_n(\eta)e_n$ one has $\mathfrak{Q}(\eta)=\sum_{n\le N}\lambda_nc_n(\eta)^2+\mathfrak{Q}(\eta-s_N)$. (2) $\mathfrak{Q}(\eta)\ge\lambda_1\int_a^b\eta^2$; if $c_n(\eta)=0$ for all $n<m$, then $\mathfrak{Q}(\eta)\ge\lambda_m\int_a^b\eta^2$, with equality exactly when $\eta=\alpha e_m$ for some real $\alpha$. (3) On the set $\mathscr{S}$ of $\eta\in\mathsf{PC}^1_0[a,b]$ with $\int_a^b\eta^2=1$, $\mathfrak{Q}$ attains the minimum $\lambda_1$, exactly at $\pm e_1$. If $q$ extends to a continuously differentiable function on an open interval containing $[a,b]$, then with $L=p^2+q(x)y^2$ and $M=y^2$ the only weak minima of $\mathfrak{J}_L$ in $\mathscr{S}$ are $\pm e_1$, and their Lagrange multiplier is $-\lambda_1$.
:::

## 직관

대칭행렬 $A$에서 $\langle Ax, x \rangle$를 단위구면 위에서 가장 작게 하는 벡터는 가장 작은 고윳값의 고유벡터입니다. 이 정리는 같은 일을 함수에 합니다. 단위구면의 자리에 $\int_a^b \eta^2 = 1$이라는 제약이 있고, $\langle Ax, x \rangle$의 자리에 $\mathfrak{Q}(\eta)$가 있습니다.

양 끝을 묶은 줄을 생각하고 $q = 0$이라 하면 $\int (\eta')^2$은 줄을 구부리는 데 드는 값입니다. 크기를 $\int_a^b \eta^2 = 1$로 정해 두면 줄은 가장 완만한 모양, 곧 가운데가 한 번 부푼 모양을 고릅니다. 둘째 고유함수는 한 번 더 오르내리므로 값이 더 큽니다.

제약이 있는 최소를 승수로 찾으면 $\eta'' = (q + \lambda)\eta$가 나옵니다. 고쳐 쓰면 $-\eta'' + q\eta = -\lambda\eta$, 곧 고윳값의 방정식입니다. 승수가 고윳값의 $-1$배로 나타납니다. 다만 승수 정리는 최소가 있을 때만 말해 줍니다. 최소가 있다는 것은 여기서 가정하지 않고 고유함수 전개로 증명합니다.

[[sturm-liouville-eigenfunction-expansion|스투름–리우빌 고유함수 전개]]의 (6)은 두 번 연속미분가능한 함수끼리 견주어 같은 최솟값을 얻었습니다. 여기서는 꺾인 함수까지 견줍니다. 견주는 함수가 늘어도 최솟값은 내려가지 않습니다.

## 증명

:::idea
$\eta$에서 처음 $N$개의 고유함수 성분을 떼어 내면 $\mathfrak{Q}$가 깨끗하게 갈라진다. 나머지의 $\mathfrak{Q}$는 $\min q$의 배수로 아래에서 누르고, 그 배수가 $0$으로 간다는 것을 쓴다.
:::

:::hint
(1)의 첫 등식은 $e_n$ 쪽을 부분적분하면 된다. $\eta$는 두 번 미분할 수 없다.
:::

:::hint
(3)에서 약한 극소가 $\pm e_n$이고 $n \ge 2$이면, $e_1$ 쪽으로 조금 돌린 함수의 값은 어떤가?
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고 "전개 (n)"은 [[sturm-liouville-eigenfunction-expansion|스투름–리우빌 고유함수 전개]]의 번호이다. $c_n = c_n(\eta)$로 줄여 쓰고, $\eta$, $\theta \in \mathsf{PC}^1_0[a, b]$에 대하여 $\mathfrak{B}(\eta, \theta) = \int_a^b (\eta'\theta' + q\,\eta\,\theta)$로 두자. $\mathfrak{B}$는 두 변수에 대해 각각 선형이고 대칭이며 $\mathfrak{Q}(\eta) = \mathfrak{B}(\eta, \eta)$이다.

**(1).** $e_n'$은 연속미분가능하고 $e_n'' = (q - \lambda_n)e_n$이다. 조각 (10)에 의해 $\int_a^b \eta' e_n' = -\int_a^b \eta\,e_n''$이므로
$$
\begin{aligned}
\mathfrak{B}(\eta, e_n) &= \int_a^b \bigl(\lambda_n - q + q\bigr)\eta\,e_n \\
&= \lambda_n c_n
\end{aligned}
$$
이다. $\eta = e_m$을 넣으면 정규직교이므로 $m \ne n$일 때 $\mathfrak{B}(e_m, e_n) = 0$이고 $\mathfrak{B}(e_n, e_n) = \lambda_n$이다. 따라서 $\mathfrak{B}(\eta, s_N) = \sum_{n=1}^{N} \lambda_n c_n^2 = \mathfrak{Q}(s_N)$이고
$$
\begin{aligned}
&\mathfrak{Q}(\eta - s_N) \\
&\quad = \mathfrak{Q}(\eta) - 2\mathfrak{B}(\eta, s_N) + \mathfrak{Q}(s_N) \\
&\quad = \mathfrak{Q}(\eta) - \sum_{n=1}^{N} \lambda_n c_n^2
\end{aligned}
$$
이다.

**(2).** 첫 부등식은 $m = 1$인 경우이므로 뒤의 것만 보인다. $r_N = \int_a^b (\eta - s_N)^2$으로 두자. 전개 (5)의 (i)에 의해 $\int_a^b \eta^2 = \sum_{n=1}^{\infty} c_n^2$이고 $r_N = \sum_{n=N+1}^{\infty} c_n^2$이므로, $r_N = \int_a^b \eta^2 - \sum_{n=1}^{N} c_n^2$이고 $r_N$은 $N$이 커질 때 $0$으로 간다. 또 $\mathfrak{Q}(\eta - s_N) \ge \min q \cdot r_N$이다.

$1 \le n < m$에서 $c_n = 0$이라 하고 $N \ge m$이라 하자. (1)에 의해
$$
\begin{aligned}
\mathfrak{Q}(\eta) &\ge \sum_{n=m}^{N} \lambda_n c_n^2 + \min q \cdot r_N \\
&= \lambda_m\Bigl(\int_a^b \eta^2 - r_N\Bigr) \\
&\quad + \sum_{n=m}^{N} (\lambda_n - \lambda_m)c_n^2 \\
&\quad + \min q \cdot r_N
\end{aligned}
$$
이다. $j > m$인 자연수 $j$를 하나 잡으면 $N \ge j$일 때 가운데 합은 $(\lambda_j - \lambda_m)c_j^2$ 이상이다. $N$을 키우면
$$
\begin{aligned}
\mathfrak{Q}(\eta) \ge {} &\lambda_m \int_a^b \eta^2 \\
&+ (\lambda_j - \lambda_m)c_j^2
\end{aligned}
$$
이다. 이것이 부등식을 준다. 등호가 성립하면 $\lambda_j > \lambda_m$이므로 $j > m$인 모든 $j$에서 $c_j = 0$이다. 그러면 연속함수 $\eta - c_m e_m$과 모든 $e_n$의 곱의 적분이 $0$이므로 전개 (5)의 (i)에 의해 $\eta = c_m e_m$이다. 거꾸로 $\eta = \alpha e_m$이면 $\mathfrak{Q}(\eta) = \alpha^2\lambda_m = \lambda_m \int_a^b \eta^2$이고 $n < m$에서 $c_n = 0$이다.

**(3).** $\mathscr{S}$에서 $\mathfrak{Q}(\eta) \ge \lambda_1$이고, 등호는 $\eta = \alpha e_1$일 때이며 $\int_a^b \eta^2 = \alpha^2 = 1$이므로 $\alpha = \pm 1$이다. $e_1$, $-e_1 \in \mathscr{S}$이므로 첫 문장이 성립한다.

$q$가 $I$ 위의 연속미분가능한 함수로 넓혀진다고 하자. $L$과 $M$은 $\Omega$ 위의 라그랑지언이고, $\mathscr{S}$는 끝값이 $0$인 허용함수에 제약 $\mathfrak{J}_M = 1$을 준 집합이다. $y_0$이 $\mathscr{S}$에서 $\mathfrak{J}_L$의 약한 극소라 하자. $M_p = 0$이므로 $y_0$이 $M$의 적분 꼴을 만족하면 $\int_a^x 2y_0$이 유한 개의 점을 뺀 $x$에서 상수이고, 연속이므로 늘 $0$이며, $y_0 = 0$이 되어 $\int_a^b y_0^2 = 1$에 어긋난다. 따라서 $y_0$은 정상이고, [[lagrange-multiplier-rule|승수 정리]]의 (1)에 의해 실수 $\lambda$가 하나 있어 꺾인 점이 아닌 모든 $x$에서
$$
\begin{aligned}
&2y_0'(x) = c \\
&\quad + \int_a^x 2\bigl(q(t) + \lambda\bigr)y_0(t)\,dt
\end{aligned}
$$
이다. 오른쪽은 $[a, b]$ 위의 연속함수이므로 양쪽 한쪽 값이 같아 $y_0$에는 꺾인 점이 없고, 오른쪽의 피적분함수가 연속이므로 $y_0'$은 연속미분가능하며 $y_0'' = (q + \lambda)y_0$이다. 곧 $y_0 \in C_{\mathrm{Dir}}([a, b], \mathbb{R})$이고 $\mathsf{A}_q y_0 = -\lambda y_0$이며 $y_0 \ne 0$이다. 그러므로 $-\lambda$는 고윳값이다. $-\lambda = \lambda_n$이라 하면 전개 (1)의 (i)과 $\int_a^b y_0^2 = 1$에 의해 $y_0 = \pm e_n$이다.

$n \ge 2$라고 가정하고 실수 $s$에 대하여 $z_s = \cos s \cdot y_0 + \sin s \cdot e_1$로 두자. $y_0$과 $e_1$은 서로 직교하고 제곱의 적분이 $1$이므로 $z_s \in \mathscr{S}$이고, (1)의 증명에 의해 $\mathfrak{B}(y_0, e_1) = 0$이므로
$$
\begin{aligned}
\mathfrak{Q}(z_s) &= \lambda_n(\cos s)^2 + \lambda_1(\sin s)^2 \\
&= \lambda_n - (\lambda_n - \lambda_1)(\sin s)^2
\end{aligned}
$$
이다. $s$가 $0$이 아니고 작으면 이 값은 $\lambda_n = \mathfrak{Q}(y_0)$보다 작다. 그런데 $s$가 $0$으로 가면 $z_s$와 $z_s'$은 $[a, b]$에서 $y_0$과 $y_0'$에 고르게 가까워지므로 $y_0$이 약한 극소라는 데 어긋난다. 따라서 $n = 1$이고 $y_0 = \pm e_1$, $\lambda = -\lambda_1$이다. 거꾸로 $e_1$과 $-e_1$은 전역 최소이므로 약한 극소이다.
:::

## 예시와 반례

:::example[텐트 모양의 함수로 $\pi$를 위에서 누르기]
$[a, b] = [0, \pi]$이고 $q = 0$이면 스투름–리우빌 고유함수 전개의 (7)에 의해 $\lambda_1 = 1$입니다. $\eta$가 $[0, \tfrac{\pi}{2}]$에서 $x$, $[\tfrac{\pi}{2}, \pi]$에서 $\pi - x$인 꺾인 함수이면 $\mathfrak{Q}(\eta) = \pi$이고 $\int_0^\pi \eta^2 = \tfrac{\pi^3}{12}$입니다. (2)에서 $\pi \ge \tfrac{\pi^3}{12}$, 곧 $\pi^2 \le 12$를 얻습니다. $\eta$는 두 번 미분가능하지 않으므로 $C_{\mathrm{Dir}}$의 함수에 대한 진술만으로는 바로 넣을 수 없는 함수입니다.
:::

:::example[$q$가 커지면 첫째 고윳값도 커진다]
$q$와 $\tilde{q}$가 $[a, b]$ 위의 연속함수이고 늘 $q(x) \le \tilde{q}(x)$라 합시다. 첫째 고윳값을 $\lambda_1$, $\tilde{\lambda}_1$, $\tilde{q}$의 첫째 고유함수를 $\tilde{e}_1$이라 하면
$$
\begin{aligned}
\lambda_1 &\le \int_a^b \bigl((\tilde{e}_1')^2 + q\,\tilde{e}_1^2\bigr) \\
&\le \int_a^b \bigl((\tilde{e}_1')^2 + \tilde{q}\,\tilde{e}_1^2\bigr) = \tilde{\lambda}_1
\end{aligned}
$$
입니다. 고유함수를 식으로 구하지 못해도 고윳값을 견줄 수 있습니다.
:::

:::counterexample[승수가 있는 함수가 모두 극소인 것은 아니다]
$n \ge 2$인 $e_n$도 $L - \lambda_n M$의 적분 꼴을 만족하고 $\mathscr{S}$에 듭니다. 그러나 (3)에 의해 약한 극소가 아닙니다. 예를 들어 $[0, \pi]$, $q = 0$에서 $e_2 = \sqrt{2/\pi}\,\sin(2x)$의 값은 $4$이고, $e_1$ 쪽으로 조금 돌린 함수의 값은 $4 - 3(\sin s)^2$입니다.
:::

:::counterexample[끝값의 조건을 빼면 최솟값이 달라진다]
$q = 0$이고 $\eta(a) = \eta(b) = 0$을 요구하지 않으면 값이 $\tfrac{1}{\sqrt{b - a}}$인 상수함수가 $\int_a^b \eta^2 = 1$을 만족하고 $\int_a^b (\eta')^2 = 0$입니다. $\lambda_1 = \bigl(\tfrac{\pi}{b - a}\bigr)^2 > 0$보다 작습니다.
:::

## 확인 질문

:::check[이 정리는 최소의 존재를 가정하는가?]
가정하지 않습니다. (2)의 부등식이 $\lambda_1$이 하한임을 주고, $e_1$에서 그 값이 실제로 나옵니다. $e_1$이 있다는 것은 스투름–리우빌 고유함수 전개에서 증명한 사실입니다. 승수 정리는 (3)의 뒷부분에서 약한 극소를 모두 찾을 때만 씁니다.
:::

:::check[$\mathfrak{Q}(\eta)$가 음수일 수 있는가?]
있습니다. $q$가 값이 $\gamma$인 상수함수이면 $\lambda_1 = \gamma + \bigl(\tfrac{\pi}{b - a}\bigr)^2$이므로 $\gamma < -\bigl(\tfrac{\pi}{b - a}\bigr)^2$일 때 $\mathfrak{Q}(e_1) = \lambda_1 < 0$입니다. (2)는 이때도 성립합니다.
:::
