---
title: 고유함수 전개의 수렴 속도
title_en: Rate of Convergence of Eigenfunction Expansions
aliases: [고유함수 급수의 오차, 겹급수와 홑급수의 비교, 푸아송 방정식의 급수해의 오차, convergence rate of eigenfunction expansions]
kind: proposition
field: partial-differential-equations
msc: ["35P10", "35C10", "65N15"]
level: grad
summary: "−lap u = f 의 해를 디리클레 고유함수로 전개해 유한 항에서 끊었을 때의 오차를 어림한다. 자료가 경계에서 0 이고 매끄러울수록 빠르고, 시험함수이면 고윳값의 어떤 거듭제곱보다도 빠르다. 단위 정사각형에서 f = 1 이면 자료가 경계에서 0 이 아니어서 에너지 오차가 번호의 −3/2 제곱으로만 줄고, 같은 해를 한 변수로만 전개한 급수는 안쪽에서 지수로 수렴한다."
requires: [eigenfunction-expansion-for-the-poisson-equation, dirichlet-eigenvalues-of-a-bounded-open-set, smoothness-of-eigenfunctions, min-max-and-domain-monotonicity, classical-and-weak-solutions, poisson-kernel-of-a-ball, fourier-series-and-dirichlet-problem, orthonormal-basis-of-a-hilbert-space, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, sobolev-space-h1-zero, hyperbolic-cosine-and-sine, harmonic-function-in-rn]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "직사각형의 고유값 문제 laplace.tex:5779–5895, 고유벡터의 정규직교 기저 elliptic.tex:2592–2617, 라플라시안의 고윳값과 푸아송 방정식의 급수해 elliptic.tex:3094–3186"
    checked: original
    note: "출처에는 직사각형의 고유함수와 고윳값, 고유함수가 기저를 이룬다는 것, f 의 계수를 고윳값으로 나누어 해의 급수를 얻는 예(elliptic.tex:3173–3186)가 있다. 출처의 예는 급수가 수렴한다는 것까지 말하고, 이 항목은 끊은 오차의 크기를 (1)–(4)에서 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합이고, $(\lambda_k)$, $(e_k)$와 $f_k = \langle f, e_k\rangle$는 [[eigenfunction-expansion-for-the-poisson-equation|푸아송 방정식의 고유함수 전개]]의 것이다. $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\lVert\mathsf{D}v\rVert^2 = \sum_j\lVert\mathsf{D}_jv\rVert^2$은 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 원소의 약한 기울기의 크기이다. $f \in \mathbf{L}^2(\Omega)$이고 $u \in \mathbf{H}^1_0(\Omega)$는 $-\operatorname{lap}u = f$의 약한 해이다. $0$ 이상인 정수 $K$에 대하여
$$
f_{[K]} = \sum_{k=1}^{K}f_ke_k, \qquad u_{[K]} = \sum_{k=1}^{K}\frac{f_k}{\lambda_k}e_k
$$
로 둔다.

1. (**끊은 오차**)
   $$
   \begin{aligned}
   &\lVert\mathsf{D}(u - u_{[K]})\rVert \\
   &\qquad \le \lambda_{K+1}^{-1/2}\,\lVert f - f_{[K]}\rVert, \\
   &\lVert u - u_{[K]}\rVert \\
   &\qquad \le \lambda_{K+1}^{-1}\,\lVert f - f_{[K]}\rVert
   \end{aligned}
   $$
   이다.
2. (**자료가 좋으면 더 빠르다**)
   - (i) $f \in \mathbf{H}^1_0(\Omega)$이면 $\lVert f - f_{[K]}\rVert \le \lambda_{K+1}^{-1/2}\lVert\mathsf{D}f\rVert$이고, 따라서 $\lVert\mathsf{D}(u - u_{[K]})\rVert \le \lambda_{K+1}^{-1}\lVert\mathsf{D}f\rVert$이다.
   - (ii) $f = J_\Omega\varphi$이고 $\varphi \in C_c^\infty(\Omega)$이면 모든 자연수 $i$에서
     $$
     \begin{aligned}
     &\lVert f - f_{[K]}\rVert \\
     &\quad \le \lambda_{K+1}^{-i}\,\lVert J_\Omega\operatorname{lap}^i\varphi\rVert
     \end{aligned}
     $$
     이다.
3. (**정사각형에서 f = 1**) $\Omega = (0, 1)^2$, $f = J_\Omega1$이라 하고, 홀수인 자연수 $M$에 대하여 $m, k \le M$인 홀수 $m$, $k$의 항만 더한
   $$
   \begin{aligned}
   &u_M(x, y) \\
   &\ = \sum_{\substack{m, k \le M \\ m, k\text{ 홀수}}}\frac{16\sin(m\pi x)\sin(k\pi y)}{\pi^4mk(m^2 + k^2)}
   \end{aligned}
   $$
   를 생각하자. $\varepsilon_M = \lVert\mathsf{D}(u - J_\Omega u_M)\rVert$이면
   $$
   \begin{aligned}
   &\varepsilon_M^2 \\
   &\ = \sum_{\substack{m, k\text{ 홀수} \\ \max(m, k) > M}}\frac{64}{\pi^6m^2k^2(m^2 + k^2)}
   \end{aligned}
   $$
   이고
   $$
   \frac{96}{5\pi^6(M + 2)^3} \le \varepsilon_M^2 \le \frac{8}{3\pi^4M^3}
   $$
   이다.
4. (**한 변수로만 전개하기**) (3)의 $u$는 $\overline{\Omega}$에서 연속이고 $\Omega$에서 매끄러우며 경계에서 $0$인 함수
   $$
   \begin{aligned}
   &v(x, y) = \frac{x(1 - x)}{2} \\
   &\ - \sum_{m\text{ 홀수}}\frac{4\sin(m\pi x)}{\pi^3m^3} \\
   &\qquad\quad \cdot \frac{\cosh\bigl(m\pi(y - \frac{1}{2})\bigr)}{\cosh(m\pi/2)}
   \end{aligned}
   $$
   로 주어지고, $\Omega$의 모든 점에서 $-\operatorname{lap}v = 1$이다. 급수는 $\overline{\Omega}$에서 고르게 절대수렴한다. 홀수 $M$까지의 항만 더한 것과의 차는, $0 < \delta \le \frac{1}{2}$이고 $\delta \le y \le 1 - \delta$이면 크기가
   $$
   \frac{8}{\pi^3(M + 2)^3}\cdot\frac{e^{-(M + 2)\pi\delta}}{1 - e^{-2\pi\delta}}
   $$
   이하이다.
:::

:::english
Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^n$, with $(\lambda_k)$, $(e_k)$ and $f_k = \langle f, e_k\rangle$ as in the entry on eigenfunction expansion for the Poisson equation. Let $f \in \mathbf{L}^2(\Omega)$, let $u \in \mathbf{H}^1_0(\Omega)$ be the weak solution of $-\operatorname{lap}u = f$, and for integers $K \ge 0$ put $f_{[K]} = \sum_{k=1}^{K}f_ke_k$ and $u_{[K]} = \sum_{k=1}^{K}\frac{f_k}{\lambda_k}e_k$.

1. (**Truncation error**) $\lVert\mathsf{D}(u - u_{[K]})\rVert \le \lambda_{K+1}^{-1/2}\lVert f - f_{[K]}\rVert$ and $\lVert u - u_{[K]}\rVert \le \lambda_{K+1}^{-1}\lVert f - f_{[K]}\rVert$.
2. (**Better data, faster convergence**)
   - (i) If $f \in \mathbf{H}^1_0(\Omega)$, then $\lVert f - f_{[K]}\rVert \le \lambda_{K+1}^{-1/2}\lVert\mathsf{D}f\rVert$, hence $\lVert\mathsf{D}(u - u_{[K]})\rVert \le \lambda_{K+1}^{-1}\lVert\mathsf{D}f\rVert$.
   - (ii) If $f = J_\Omega\varphi$ with $\varphi \in C_c^\infty(\Omega)$, then $\lVert f - f_{[K]}\rVert \le \lambda_{K+1}^{-i}\lVert J_\Omega\operatorname{lap}^i\varphi\rVert$ for every natural number $i$.
3. (**The square with f = 1**) Let $\Omega = (0, 1)^2$ and $f = J_\Omega1$. For odd $M$ let $u_M(x, y) = \sum\frac{16\sin(m\pi x)\sin(k\pi y)}{\pi^4mk(m^2 + k^2)}$, summed over odd $m, k \le M$, and let $\varepsilon_M = \lVert\mathsf{D}(u - J_\Omega u_M)\rVert$. Then $\varepsilon_M^2 = \sum\frac{64}{\pi^6m^2k^2(m^2 + k^2)}$, summed over odd $m$, $k$ with $\max(m, k) > M$, and $\frac{96}{5\pi^6(M + 2)^3} \le \varepsilon_M^2 \le \frac{8}{3\pi^4M^3}$.
4. (**Expansion in one variable only**) The solution $u$ of (3) is given by the function $v(x, y) = \frac{x(1 - x)}{2} - \sum_{m\text{ odd}}\frac{4\sin(m\pi x)}{\pi^3m^3}\cdot\frac{\cosh(m\pi(y - \frac{1}{2}))}{\cosh(m\pi/2)}$, which is continuous on $\overline{\Omega}$, smooth in $\Omega$, zero on the boundary, and satisfies $-\operatorname{lap}v = 1$ at every point of $\Omega$. The series converges absolutely and uniformly on $\overline{\Omega}$. If $0 < \delta \le \frac{1}{2}$ and $\delta \le y \le 1 - \delta$, omitting the terms with $m > M$ ($M$ odd) changes the value by at most $\frac{8}{\pi^3(M + 2)^3}\cdot\frac{e^{-(M + 2)\pi\delta}}{1 - e^{-2\pi\delta}}$.
:::

## 직관

해의 계수는 $f_k/\lambda_k$입니다. 그러므로 급수가 얼마나 빨리 수렴하는지는 두 가지로 정해집니다. 하나는 늘 얻는 것으로, $\lambda_k$로 나누는 것입니다. 다른 하나는 자료의 계수 $f_k$가 얼마나 빨리 작아지는지이고, 이것은 자료에 달렸습니다.

$f = 1$은 아주 매끄러운 함수입니다. 그런데도 정사각형에서 그 계수는 $\frac{1}{mk}$ 정도로 느리게 줄어듭니다. 까닭은 안쪽이 아니라 경계에 있습니다. 고유함수는 모두 경계에서 $0$인데 $f$는 경계에서 $1$입니다. 경계에서 $0$으로 늘인 $f$에는 뛰는 곳이 있는 셈이고, 사인 급수는 그것을 봅니다. 자료가 매끄럽다는 것만으로는 모자라고, $\mathbf{H}^1_0$에 드는 것처럼 경계에서도 고유함수와 어울려야 합니다.

같은 해를 $x$로만 전개하면 사정이 바뀝니다. 특수해 $\frac{1}{2}x(1 - x)$가 경계에서 일으키는 어긋남만 급수가 맡고, 그 급수의 항은 위아래 변에서 멀어지면 지수로 작아집니다.

## 증명

:::idea
(1)과 (2)는 계수로 적은 세 등식 $\lVert v \rVert^2 = \sum c_k^2$, $\lVert\mathsf{D}v\rVert^2 = \sum\lambda_kc_k^2$과 $\lambda_k \ge \lambda_{K+1}$($k > K$)뿐입니다. (3)의 합은 $\max(m, k) > M$인 점을 한쪽 좌표가 큰 것으로 나누어 적분과 견줍니다.
:::

:::hint
$k > K$이면 $\lambda_k^{-1} \le \lambda_{K+1}^{-1}$입니다.
:::

:::hint
홀수 $m \ge M + 2$에 대한 $m^{-4}$의 합을 길이가 $2$인 구간의 적분과 견주어 보십시오.
:::

:::hint
(4)에서는 $v - \frac{1}{2}x(1 - x)$가 조화이고 경계값이 맞는지만 보면 됩니다.
:::

:::proof
$\{e_k\}$는 $\mathbf{L}^2(\Omega)$의 정규직교 기저이고, $v \in \mathbf{H}^1_0(\Omega)$의 계수를 $c_k = \langle v, e_k\rangle$라 하면 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (1)의 (i)에 의해 $\lVert v \rVert^2 = \sum_kc_k^2$, $\lVert\mathsf{D}v\rVert^2 = \sum_k\lambda_kc_k^2$이다. 푸아송 방정식의 고유함수 전개의 (2)에 의해 $u$의 계수는 $f_k/\lambda_k$이다.

**(1).** $u - u_{[K]}$의 계수는 $k > K$에서 $f_k/\lambda_k$, 나머지에서 $0$이다. 따라서
$$
\begin{aligned}
&\lVert\mathsf{D}(u - u_{[K]})\rVert^2 \\
&\quad = \sum_{k > K}\frac{f_k^2}{\lambda_k} \le \frac{1}{\lambda_{K+1}}\sum_{k > K}f_k^2, \\
&\lVert u - u_{[K]}\rVert^2 \\
&\quad = \sum_{k > K}\frac{f_k^2}{\lambda_k^2} \le \frac{1}{\lambda_{K+1}^2}\sum_{k > K}f_k^2
\end{aligned}
$$
이고 $\sum_{k > K}f_k^2 = \lVert f - f_{[K]}\rVert^2$이다.

**(2).** (i) $\sum_{k > K}f_k^2 \le \lambda_{K+1}^{-1}\sum_{k > K}\lambda_kf_k^2 \le \lambda_{K+1}^{-1}\lVert\mathsf{D}f\rVert^2$이다. 뒤의 말은 (1)과 합한 것이다.

(ii) [[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (1)과 (2)에 의해 $\psi \in C_c^\infty(\Omega)$이면 $\langle e_k, J_\Omega\psi\rangle = -\lambda_k^{-1}\langle e_k, J_\Omega\operatorname{lap}\psi\rangle$이다. $i$번 되풀이하면 $|f_k| = \lambda_k^{-i}|\langle e_k, J_\Omega\operatorname{lap}^i\varphi\rangle|$이므로
$$
\begin{aligned}
\sum_{k > K}f_k^2 &\le \lambda_{K+1}^{-2i}\sum_{k}\langle e_k, J_\Omega\operatorname{lap}^i\varphi\rangle^2 \\
&= \lambda_{K+1}^{-2i}\lVert J_\Omega\operatorname{lap}^i\varphi\rVert^2
\end{aligned}
$$
이다.

**(3).** 푸아송 방정식의 고유함수 전개의 (3)의 (i)에 의해 고유벡터를 $2S_{m,k}$, $S_{m,k} = \sin(m\pi x)\sin(k\pi y)$가 주는 원소로 잡을 수 있다. $f = 1$의 계수는 $m$, $k$가 모두 홀수이면 $\frac{8}{\pi^2mk}$, 아니면 $0$이고 고윳값은 $\pi^2(m^2 + k^2)$이다. $u_M$은 $u$의 전개에서 $m, k \le M$인 항을 모은 것이므로
$$
\begin{aligned}
\varepsilon_M^2 &= \sum\frac{64}{\pi^4m^2k^2}\cdot\frac{1}{\pi^2(m^2 + k^2)}
\end{aligned}
$$
이고, 합은 $\max(m, k) > M$인 홀수 $m$, $k$에 걸친다.

위의 어림. $m > M$인 항과 $k > M$인 항으로 나누고 $m^2 + k^2 \ge m^2$을 쓰면
$$
\varepsilon_M^2 \le \frac{64}{\pi^6}\cdot 2\sum_{\substack{m \ge M + 2 \\ m\text{ 홀수}}}\frac{1}{m^4}\sum_{k\text{ 홀수}}\frac{1}{k^2}
$$
이다. 안쪽 합은 $\frac{\pi^2}{8}$이고, $2m^{-4} \le \int_{m-2}^mt^{-4}\,dt$이므로 바깥쪽 합은 $\frac{1}{2}\int_M^\infty t^{-4}\,dt = \frac{1}{6M^3}$ 이하이다. 곱하면 $\frac{8}{3\pi^4M^3}$이다.

아래의 어림. $k = 1$, $m \ge M + 2$인 항과 둘을 맞바꾼 항만 남긴다. $m \ge 3$이면 $m^2 + 1 \le \frac{10}{9}m^2$이고 $2m^{-4} \ge \int_m^{m+2}t^{-4}\,dt$이므로
$$
\begin{aligned}
\varepsilon_M^2 &\ge \frac{128}{\pi^6}\cdot\frac{9}{10}\sum_{\substack{m \ge M + 2 \\ m\text{ 홀수}}}\frac{1}{m^4} \\
&\ge \frac{128}{\pi^6}\cdot\frac{9}{10}\cdot\frac{1}{6(M + 2)^3} \\
&= \frac{96}{5\pi^6(M + 2)^3}
\end{aligned}
$$
이다. $\sum_{k\text{ 홀수}}k^{-2} = \frac{\pi^2}{8}$은 (4)의 첫머리에서 확인한다.

**(4).** $0 \le x \le 1$에서
$$
\begin{aligned}
&\frac{x(1 - x)}{2} \\
&\ = \sum_{m\text{ 홀수}}\frac{4}{\pi^3m^3}\sin(m\pi x) \qquad (\mathrm{A})
\end{aligned}
$$
이다. 부분적분을 두 번 하면 왼쪽의 사인 계수 $2\int_0^1\frac{1}{2}x(1 - x)\sin(m\pi x)\,dx$가 홀수 $m$에서 $\frac{4}{\pi^3m^3}$, 짝수에서 $0$이고, 왼쪽을 홀인 주기함수로 늘인 것은 연속이며 계수의 급수가 절대수렴하므로 [[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 (5)를 쓸 수 있기 때문이다($t = \pi x$로 바꾼다). (A)의 오른쪽을 항마다 미분한 급수 $\sum\frac{4}{\pi^2m^2}\cos(m\pi x)$도 고르게 수렴하므로 그 합은 $\frac{1}{2} - x$이고, $x = 0$에서 $\sum_{m\text{ 홀수}}m^{-2} = \frac{\pi^2}{8}$을 얻는다.

(4)의 급수를 $s(x, y)$라 하자. $0 \le y \le 1$에서 $\cosh(m\pi(y - \frac{1}{2})) \le \cosh(m\pi/2)$이므로 항의 크기는 $\frac{4}{\pi^3m^3}$ 이하이고 $s$는 $\overline{\Omega}$에서 고르게 절대수렴하는 연속함수이다. 항은 모두 조화이므로 [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (5)에 의해 $s$는 $\Omega$에서 조화이고 매끄럽다. 따라서 $v = \frac{1}{2}x(1 - x) - s$는 $\Omega$에서 $-\operatorname{lap}v = 1$이다. $x = 0$과 $x = 1$에서 $v = 0$이고, $y = 0$과 $y = 1$에서는 쌍곡코사인의 비가 $1$이므로 (A)에 의해 $v = 0$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega v$는 약한 해이고, 약한 해는 하나이므로 $u = J_\Omega v$이다.

$\delta \le y \le 1 - \delta$이면 $|y - \frac{1}{2}| \le \frac{1}{2} - \delta$이고 $a \ge 0$에서 $\frac{1}{2}e^a \le \cosh a \le e^a$이므로 쌍곡코사인의 비는 $2e^{-m\pi\delta}$ 이하이다. $m = M + 2, M + 4, \dots$에 대하여 $m^{-3} \le (M + 2)^{-3}$을 쓰고 등비급수를 더하면 적은 어림이 나온다.
:::

## 예시와 반례

:::example[정사각형의 오차표]
(3)의 $\varepsilon_M$을 계산하고 (3)의 두 어림의 제곱근과 나란히 적으면 다음과 같습니다.

| $M$ | 아래 어림 | $\varepsilon_M$ | 위 어림 |
|---|---|---|---|
| $1$ | $0.0272$ | $0.0431$ | $0.1655$ |
| $3$ | $0.0126$ | $0.0183$ | $0.0318$ |
| $7$ | $0.0052$ | $0.0070$ | $0.0089$ |
| $15$ | $0.0020$ | $0.0025$ | $0.0028$ |
| $31$ | $0.0007$ | $0.0009$ | $0.0010$ |

마지막 두 줄의 오차의 비는 약 $2.80$이고 $2^{3/2} \approx 2.83$에 가깝습니다. $M$을 두 배로 하면 항의 수는 네 배가 되는데 오차는 셋으로 나뉘는 정도입니다.
:::

:::example[중심에서 두 급수 견주기]
중심 $(\frac{1}{2}, \frac{1}{2})$의 참값은 약 $0.0736714$입니다. 겹급수는 $m, k \le 3$인 네 항에서 $0.0722$, $m, k \le 7$인 열여섯 항에서 $0.0734$입니다. (4)의 홑급수는 $\frac{1}{8}$에서 시작해 첫 항을 빼면 $0.073586$, 둘째 항까지 쓰면 $0.073672$입니다. 둘째 항까지의 오차는 백만분의 일보다 작습니다.
:::

:::counterexample[매끄러운 자료이면 빠르다는 생각]
(3)의 $f = 1$은 모든 점에서 몇 번이고 미분됩니다. 그러나 $\mathbf{H}^1_0(\Omega)$의 원소가 아니고([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (7)), 오차는 $M^{-3/2}$보다 빨리 줄지 않습니다. 같은 정사각형에서 $f = \sin(\pi x)\sin(\pi y)$이면 첫 항에서 오차가 $0$입니다. 차이는 안쪽의 매끄러움이 아니라 경계에서 $0$이 되는 방식에 있습니다.
:::

:::remark[번호로 적은 빠르기]
[[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (5)에 의해 $\lambda_{K+1}$은 $K^{2/n}$의 상수배 이상이므로 (1)은 $f \in \mathbf{L}^2(\Omega)$이기만 해도 에너지 오차가 $K^{-1/n}$의 상수배 이하라는 것을 줍니다. 차원이 높을수록 같은 정확도에 더 많은 고유함수가 필요합니다.
:::

## 확인 질문

:::check[$f = J_\Omega1$일 때 (1)의 첫째 어림은 (3)의 빠르기 $M^{-3/2}$와 어울립니까?]
어울립니다. 정사각형에서 $m, k \le M$인 항을 빼고 남는 고윳값은 $M^2$의 상수배 이상이므로 $\lambda^{-1/2}$은 $M^{-1}$의 상수배입니다. 나머지 $M^{-1/2}$은 $\lVert f - f_{[K]}\rVert$에서 옵니다. 빠진 계수의 제곱의 합은 $\sum_{m > M}m^{-2}$의 상수배, 곧 $M^{-1}$ 정도이기 때문입니다.
:::

:::check[(2)의 (i)에서 $\lVert u - u_{[K]}\rVert$는 어떤 거듭제곱으로 줄어듭니까?]
(1)의 둘째 줄과 합하면 $\lVert u - u_{[K]}\rVert \le \lambda_{K+1}^{-3/2}\lVert\mathsf{D}f\rVert$입니다. 미분 하나를 더 가질 때마다 $\lambda$의 지수가 $\frac{1}{2}$씩 늘어납니다.
:::
