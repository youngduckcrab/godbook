---
title: 점성이 사라지는 극한
title_en: The Vanishing Viscosity Limit
aliases: [점성 소멸법, 점성을 없애는 극한, 버거스 방정식의 점성 극한, vanishing viscosity limit, vanishing viscosity method, inviscid limit of the Burgers equation]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35B25", "35K55"]
level: grad
summary: 점성을 넣은 버거스 방정식의 해는 점성을 없앨 때 점성이 없는 방정식의 엔트로피 해로 간다. 콜–호프 변환의 로그와 호프–랙스 공식의 차를 점성의 식으로 어림하고, 기울기의 한쪽 부등식으로 도함수의 수렴을 얻는다. 일반 유량함수에서도 점성 해의 극한이 있으면 그것은 엔트로피 해이다.
requires: [cole-hopf-transformation, lax-oleinik-formula, hopf-lax-formula, entropy-solution, integrable-functions-continuous-in-time, entropy-condition-for-shocks, wave-interactions, gaussian-kernel, fundamental-theorem-of-calculus-first-form, continuous-on-compact-is-uniformly-continuous, iterated-integrals-on-a-box, convexity-by-derivatives, k-times-continuously-differentiable]
proof: full
sources:
  - ref: bec-khanin-burgers-turbulence
    loc: "2.1절, 식 (2.3)–(2.5) (p.4), 식 (2.9) (p.5)"
    checked: original
    note: "출처는 점성이 사라질 때 퍼텐셜이 변분 원리의 값으로 가는 것을 안장점 논법이라고만 말한다. (1)은 일차원에서 그 오차를 식으로 적은 것이다. (1)–(3)의 어림과 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "shock_waves.tex, Viscosity Method (3178–3267행)"
    checked: original
    note: "출처는 연립 방정식에서 엔트로피의 도함수를 곱하는 계산으로 점성 해의 극한이 엔트로피 부등식을 만족한다는 것을 적는다. 초함수의 뜻의 수렴과 점성 항의 유계를 가정한다. (4)는 방정식이 하나일 때 상자마다 적분의 뜻으로 수렴한다는 가정에서 같은 계산을 하고, 남는 항을 시험함수로 모두 옮겨 점성 항의 유계를 가정하지 않는다."
  - ref: bressan-conservation-laws-past-and-future
    loc: "2절의 2항 Vanishing viscosity limits (p.8), 5절 Theorem 5.2 (p.20–21)"
    checked: original
    note: "출처는 전변동이 작은 초깃값에서 연립 방정식의 점성 해가 수렴하고, 보존법칙이면 극한이 리우의 조건을 만족하는 약한 해라는 것을 적고 증명은 문헌으로 돌린다. 방정식이 하나인 (3), (4)와 견줄 만한 일반 정리이다. 이 항목은 초깃값의 전변동이 유한하다고 가정하지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$E_T$, $G_T$, $\mathfrak{B}_T$는 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다. (1)–(3)에서 $F(s) = \tfrac12s^2$이고, $M > 0$이며 $f : \mathbb{R} \to [-M, M]$은 상자마다 적분가능하다. $u$는 $F$와 $f$의 [[lax-oleinik-formula|랙스–올레이닉 함수]], $w$는 그 항목의 [[hopf-lax-formula|호프–랙스 공식]]의 함수, $y^-$, $y^+$는 최소점의 양 끝이다. 곧 $h(y) = \int_0^y f$이고 $t > 0$에서
$$
w(x, t) = \min_{y \in \mathbb{R}} \Bigl\{\frac{(x - y)^2}{2t} + h(y)\Bigr\}
$$
이며 $u$는 초깃값이 $f$인 [[entropy-solution|엔트로피 해]]이다. $\nu > 0$마다 $\varphi^\nu$와 $u^\nu$는 [[cole-hopf-transformation|콜–호프 변환]]의 것이다. $w^\nu = -2\nu\ln\varphi^\nu$로 두면 $\partial_1w^\nu = u^\nu$($t > 0$)이고 $w^\nu(x, 0) = h(x) = w(x, 0)$이다.

다음이 성립한다.

1. (**적분한 함수의 수렴**) 모든 $x$와 $t > 0$에서
   $$
   \begin{aligned}
   &-\nu\Bigl(\frac{M^2t}{2} + \ln\Bigl(1 + \frac1\nu\Bigr)\Bigr) \\
   &\quad \le w^\nu(x, t) - w(x, t) \\
   &\quad \le 2\nu + 2M\sqrt{\nu t}
   \end{aligned}
   $$
   이다. 따라서 모든 $T > 0$에 대하여 $\nu \to 0$일 때 $\mathbb{R} \times [0, T]$에서 고르게 $w^\nu \to w$이다.
2. (평균 사이에 끼우기) $t > 0$일 때
   $$
   \begin{aligned}
   e_\nu(t) &= 2\nu + 2M\sqrt{\nu t} + \frac{\nu M^2t}{2} \\
   &\quad + \nu\ln\Bigl(1 + \frac1\nu\Bigr)
   \end{aligned}
   $$
   로 두면 $\nu \to 0$일 때 $e_\nu(t) \to 0$이고, 모든 $x$와 $k > 0$에서
   $$
   \begin{aligned}
   &\frac1k\!\int_x^{x + k}\! u(z, t)\,dz - \frac{k}{2t} - \frac{e_\nu(t)}{k} \\
   &\le u^\nu(x, t) \\
   &\le \frac1k\!\int_{x - k}^x\! u(z, t)\,dz + \frac{k}{2t} + \frac{e_\nu(t)}{k}
   \end{aligned}
   $$
   이다.
3. (**해의 수렴**) $t > 0$이라 하자.
   - (i) 모든 $x$에서 $u(\cdot, t)$의 왼쪽 극한 $u_-$와 오른쪽 극한 $u_+$가 있고, $\nu \to 0$일 때 $u^\nu(x, t)$의 하극한은 $u_+$ 이상이고 상극한은 $u_-$ 이하이다. 특히 $y^-(x, t) = y^+(x, t)$이면 $u^\nu(x, t) \to u(x, t)$이다.
   - (ii) 모든 $R > 0$에서
     $$
     \begin{aligned}
     &\int_{-R}^{R} |u^\nu(x, t) - u(x, t)|\,dx \\
     &\ \le 2\Bigl(M + R + \frac Rt\Bigr)\sqrt{e_\nu(t)}
     \end{aligned}
     $$
     이다.
4. (**일반 유량함수**) $F : \mathbb{R} \to \mathbb{R}$가 연속미분가능하고 $0 < T \le \infty$이며 $(\nu_m)$이 $0$으로 가는 양수의 열이라 하자. 모든 자연수 $m$에서 $u_m : G_T \to [-M, M]$이 두 번 [[k-times-continuously-differentiable|연속미분가능]]하고
   $$
   \partial_2u_m + \partial_1(F(u_m)) = \nu_m\,\partial_1\partial_1u_m
   $$
   이라 하자. $v \in \mathfrak{B}_T$의 값이 $[-M, M]$에 들고, $G_T$에 포함되는 모든 비퇴화 닫힌 상자 $B$에서 $\int_B |u_m - v| \to 0$이면, $v$는 초깃값이 $v(\cdot, 0)$인 $E_T$ 위의 $F$의 엔트로피 해이다.
:::

:::english
$E_T$, $G_T$, $\mathfrak{B}_T$ are those of the item on bounded functions continuous in time. In (1)–(3) let $F(s) = \tfrac12s^2$, $M > 0$, and let $f : \mathbb{R} \to [-M, M]$ be integrable on every box. Let $u$ be the Lax–Oleinik function of $F$ and $f$, $w$ the function of the Hopf–Lax formula in that item, and $y^-$, $y^+$ the extreme minimizers: $h(y) = \int_0^y f$, $w(x, t) = \min_y \{\frac{(x - y)^2}{2t} + h(y)\}$ for $t > 0$, and $u$ is an entropy solution with initial value $f$. For $\nu > 0$ let $\varphi^\nu$ and $u^\nu$ be those of the Cole–Hopf transformation. With $w^\nu = -2\nu\ln\varphi^\nu$ we have $\partial_1w^\nu = u^\nu$ for $t > 0$ and $w^\nu(x, 0) = h(x) = w(x, 0)$. The following hold.

1. (**Convergence of the integrated functions**) For all $x$ and $t > 0$, $-\nu\bigl(\frac{M^2t}{2} + \ln(1 + \frac1\nu)\bigr) \le w^\nu(x, t) - w(x, t) \le 2\nu + 2M\sqrt{\nu t}$. Hence $w^\nu \to w$ uniformly on $\mathbb{R} \times [0, T]$ as $\nu \to 0$, for every $T > 0$.
2. (Squeezing between averages) For $t > 0$ put $e_\nu(t) = \nu\bigl(2 + \frac{M^2t}{2} + \ln(1 + \frac1\nu)\bigr) + 2M\sqrt{\nu t}$. Then $e_\nu(t) \to 0$ as $\nu \to 0$, and for all $x$ and $k > 0$, $\frac1k\int_x^{x + k} u(z, t)\,dz - \frac{k}{2t} - \frac{e_\nu(t)}{k} \le u^\nu(x, t) \le \frac1k\int_{x - k}^x u(z, t)\,dz + \frac{k}{2t} + \frac{e_\nu(t)}{k}$.
3. (**Convergence of the solutions**) Let $t > 0$. (i) For every $x$ the left limit $u_-$ and the right limit $u_+$ of $u(\cdot, t)$ exist, and as $\nu \to 0$ the lower limit of $u^\nu(x, t)$ is at least $u_+$ and the upper limit is at most $u_-$. In particular $u^\nu(x, t) \to u(x, t)$ if $y^-(x, t) = y^+(x, t)$. (ii) For every $R > 0$, $\int_{-R}^R |u^\nu(x, t) - u(x, t)|\,dx \le 2(M + R + \frac Rt)\sqrt{e_\nu(t)}$.
4. (**General fluxes**) Let $F : \mathbb{R} \to \mathbb{R}$ be continuously differentiable, $0 < T \le \infty$, and let $(\nu_m)$ be a sequence of positive numbers tending to $0$. For every natural number $m$ let $u_m : G_T \to [-M, M]$ be twice continuously differentiable with $\partial_2u_m + \partial_1(F(u_m)) = \nu_m\,\partial_1\partial_1u_m$. If $v \in \mathfrak{B}_T$ has values in $[-M, M]$ and $\int_B |u_m - v| \to 0$ for every nondegenerate closed box $B$ contained in $G_T$, then $v$ is an entropy solution of $F$ on $E_T$ with initial value $v(\cdot, 0)$.
:::

## 직관

엔트로피 조건은 여러 약한 해 가운데 하나를 고르는 규칙이었습니다. 왜 하필 그 규칙일까요? 이 항목의 답은 이렇습니다. 실제의 흐름에는 작은 점성이 있고, 점성이 있는 방정식의 해는 매끄러우며 헷갈릴 것이 없습니다. 점성을 차츰 없애면 그 해들이 한 함수로 가는데, 그것이 바로 엔트로피 해입니다.

버거스 방정식에서는 두 공식을 나란히 놓으면 보입니다. 콜–호프 변환은 출발점의 빠르기를 무게 $e^{-\mathsf{G}/(2\nu)}$로 평균하고, 랙스–올레이닉 공식은 $\mathsf{G}$가 가장 작은 출발점의 빠르기를 씁니다. $\nu$가 작으면 $\mathsf{G}$가 조금만 커도 무게가 거의 사라지므로, 평균은 최소점에서의 값이 됩니다. 로그를 취하면 $-2\nu\ln\int e^{-\mathsf{G}/(2\nu)}$가 $\min\mathsf{G}$로 가는 것입니다. 최소점이 둘이면 평균은 두 값 사이의 어딘가에 놓입니다.

함수가 고르게 수렴해도 도함수까지 수렴하지는 않습니다. 여기서는 $\partial_1u^\nu \le \tfrac1t$이라는 부등식이 도와줍니다. 그래프가 갑자기 올라갈 수 없으면 한 점의 값은 그 오른쪽의 평균보다 많이 작을 수 없고 왼쪽의 평균보다 많이 클 수 없습니다. 그래서 (2)처럼 평균으로 끼울 수 있습니다.

## 증명

:::idea
(1)의 아래쪽 부등식은 조금 뒤의 시각 $t(1 + \nu)$의 호프–랙스 공식이 $h$를 아래에서 누르는 것을 써서 적분을 가우스 적분으로 바꾼다. 위쪽 부등식은 최소점 둘레의 짧은 구간만 적분한다. (2)는 $w^\nu$의 차분을 $\partial_1u^\nu \le \tfrac1t$로 누르고, (3)은 (2)에서 $k$를 알맞게 고른 것이다. (4)는 볼록함수의 도함수를 곱하면 점성 항의 부호가 정해지는 것을 쓴다.
:::

:::hint
(1)에서 $t' = t(1 + \nu)$라 하면 모든 $y$에서 $h(y) \ge w(x, t') - \tfrac{(x - y)^2}{2t'}$입니다.
:::

:::hint
(4)에서 시험함수는 한 번만 미분할 수 있는데 두 번 미분하고 싶습니다. $x$의 방향으로 평균을 내어 보세요.
:::

:::proof
$\mathsf{G}(x, t, y) = \tfrac{(x - y)^2}{2t} + h(y)$로 쓴다. $|f| \le M$이므로 $h$는 $M$-립시츠이다.

**1의 증명.** (아래쪽) $t' = t(1 + \nu)$라 하자. $w(x, t')$의 정의에 의해 모든 $y$에서
$$
\begin{aligned}
&\mathsf{G}(x, t, y) \\
&\ \ge w(x, t') + \frac{(x - y)^2}{2}\Bigl(\frac1t - \frac1{t'}\Bigr)
\end{aligned}
$$
이다. [[gaussian-kernel|가우스 핵]]의 적분이 $1$이라는 것에 의해 $\int_{-\infty}^{\infty} e^{-cz^2}\,dz = \sqrt{\pi/c}$이므로($c = \tfrac{1}{4\nu}(\tfrac1t - \tfrac1{t'})$)
$$
\begin{aligned}
\varphi^\nu(x, t) &\le e^{-w(x, t')/(2\nu)}\sqrt{\frac{t'}{t' - t}} \\
&= e^{-w(x, t')/(2\nu)}\sqrt{1 + \frac1\nu}
\end{aligned}
$$
이다. 따라서 $w^\nu(x, t) \ge w(x, t') - \nu\ln(1 + \tfrac1\nu)$이다. 호프–랙스 공식의 (4)에 의해, 해밀토니안이 $\tfrac12p^2$이고 $h$가 $M$-립시츠이면 $w(x, t') \ge w(x, t) - \tfrac{M^2}{2}(t' - t)$이고 $t' - t = \nu t$이다.

(위쪽) $y_0$을 $(x, t)$의 최소점이라 하자. 랙스–올레이닉 공식의 (2)의 (ii)에 의해 $|x - y_0| \le Mt$이다. 실수 $z$에 대하여
$$
\begin{aligned}
&\mathsf{G}(x, t, y_0 + z) - w(x, t) \\
&\ = \frac{-2(x - y_0)z + z^2}{2t} \\
&\qquad + h(y_0 + z) - h(y_0) \\
&\ \le \frac{z^2}{2t} + 2M|z|
\end{aligned}
$$
이다. $|z| \le \sqrt{\nu t}$이면 이 값은 $\tfrac\nu2 + 2M\sqrt{\nu t}$ 이하이다. 이 구간에서만 적분하면
$$
\begin{aligned}
\varphi^\nu(x, t) &\ge \frac{2\sqrt{\nu t}}{\sqrt{4\pi\nu t}} \\
&\quad \cdot e^{-(w(x, t) + \nu/2 + 2M\sqrt{\nu t})/(2\nu)}
\end{aligned}
$$
이다. 앞의 수는 $\pi^{-1/2}$이므로 $w^\nu \le w + \tfrac\nu2 + 2M\sqrt{\nu t} + \nu\ln\pi$이고, $\tfrac12 + \ln\pi < 2$이다.

$\nu\ln(1 + \tfrac1\nu) \to 0$이고 두 상한은 $x$에 따르지 않으며 $t$에 대하여 증가하므로 마지막 문장을 얻는다. $t = 0$에서는 $w^\nu = w$이다.

**2의 증명.** 콜–호프 변환의 (다)에 의해 $\partial_1u^\nu \le \tfrac1t$이므로 $z \ge 0$이면 $u^\nu(x + z, t) \le u^\nu(x, t) + \tfrac zt$이다. $0 \le z \le k$에서 적분하면
$$
\begin{aligned}
&w^\nu(x + k, t) - w^\nu(x, t) \\
&\quad \le k\,u^\nu(x, t) + \frac{k^2}{2t}
\end{aligned}
$$
이다. (1)에 의해 $w^\nu - w$의 두 값의 차는 절댓값이 $e_\nu(t)$ 이하이고, 랙스–올레이닉 공식의 (4)에 의해 $w(x + k, t) - w(x, t) = \int_x^{x + k} u(z, t)\,dz$이다. $k$로 나누면 왼쪽 부등식이다. 오른쪽 부등식은 $x - k$와 $x$ 사이에서 같은 계산을 한 것이다.

**3의 증명.** (i) 랙스–올레이닉 공식의 (3)에 의해 $u(x, t) - \tfrac xt$는 $x$에 대하여 단조감소이므로 한쪽 극한이 있다. (2)에서 $\nu \to 0$으로 보내면 하극한은 $\tfrac1k\int_x^{x + k} u(z, t)\,dz - \tfrac{k}{2t}$ 이상이고, $k \to 0$으로 보내면 이것은 $u_+$로 간다. 상극한도 같다. $y^-(x, t) = y^+(x, t)$이면 그 공식의 (5)에 의해 $u(\cdot, t)$가 $x$에서 연속이므로 $u_- = u_+ = u(x, t)$이다.

(ii) $k > 0$이라 하고 (2)의 왼쪽 평균을 $A_k(x)$, 오른쪽 평균을 $B_k(x)$라 하자. 랙스–올레이닉 공식의 (3)을 적분하면
$$
A_k(x) - \frac{k}{2t} \le u(x, t) \le B_k(x) + \frac{k}{2t}
$$
이다. 이것과 (2)를 합치면
$$
\begin{aligned}
&|u^\nu(x, t) - u(x, t)| \\
&\quad \le B_k(x) - A_k(x) + \frac kt + \frac{e_\nu(t)}{k}
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
&\int_{-R}^{R} (B_k - A_k)\,dx \\
&\ = \frac1k\int_0^k\!\int_{-R}^{R} \bigl(u(x - z, t) \\
&\qquad\qquad - u(x + z, t)\bigr)\,dx\,dz
\end{aligned}
$$
이다. 이것은 $u(\cdot, t)$의 적분함수 $w(\cdot, t)$가 연속이므로 $w$의 적분으로 적어 확인할 수 있다. 안쪽 적분은 길이가 $2z$인 두 구간 $[-R - z, -R + z]$, $[R - z, R + z]$에서의 적분의 차이므로 $4Mz$ 이하이고, 전체는 $2Mk$ 이하이다. 따라서
$$
\begin{aligned}
&\int_{-R}^{R} |u^\nu(x, t) - u(x, t)|\,dx \\
&\quad \le 2Mk + 2R\Bigl(\frac kt + \frac{e_\nu(t)}{k}\Bigr)
\end{aligned}
$$
이고, $k = \sqrt{e_\nu(t)}$로 두면 결론이다.

**4의 증명.** $\eta : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능한 볼록함수이고 $q_\eta' = \eta'F'$이라 하자. 방정식에 $\eta'(u_m)$을 곱하면
$$
\begin{aligned}
&\partial_2(\eta(u_m)) + \partial_1(q_\eta(u_m)) \\
&\ = \nu_m\,\eta'(u_m)\,\partial_1\partial_1u_m \\
&\ = \nu_m\bigl(\partial_1\partial_1(\eta(u_m)) \\
&\qquad\quad - \eta''(u_m)(\partial_1u_m)^2\bigr) \\
&\ \le \nu_m\,\partial_1\partial_1(\eta(u_m))
\end{aligned}
$$
이다. $\eta'' \ge 0$이기 때문이다([[convexity-by-derivatives|도함수로 하는 볼록성의 판정]]).

$0 \le \varphi \in C_c^1(G_T)$라 하고 $\varphi$를 $G_T$ 밖에서 $0$으로 늘인다. $0 < k \le 1$에 대하여
$$
\varphi_k(x, t) = \frac1k\int_0^k \varphi(x + z, t)\,dz
$$
라 하면 $0 \le \varphi_k \in C_c^1(G_T)$이고, $\partial_1\varphi_k(x, t) = \tfrac1k(\varphi(x + k, t) - \varphi(x, t))$는 $x$로 한 번 더 미분할 수 있으며 $\partial_1\partial_1\varphi_k$는 연속이다. $G_T$에 포함되는 닫힌 상자 $B$가 있어 모든 $\varphi_k$가 $B$ 밖에서 $0$이다. 위의 부등식에 $\varphi_k$를 곱해 적분하고 부분적분한다. $x$나 $t$의 방향으로 먼저 적분하면 경계의 항은 없다([[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (2)와 [[fundamental-theorem-of-calculus-first-form|미적분학의 기본정리의 첫째 꼴]]의 (1)). 그러므로
$$
\begin{aligned}
&\int_B \bigl(\eta(u_m)\,\partial_2\varphi_k + q_\eta(u_m)\,\partial_1\varphi_k\bigr) \\
&\quad \ge -\nu_m\int_B \eta(u_m)\,\partial_1\partial_1\varphi_k
\end{aligned}
$$
이다. $k$를 정하고 $m \to \infty$로 보낸다. $|\eta(u_m)| \le \max_{[-M, M]}|\eta|$이므로 오른쪽은 $0$으로 간다. $\eta$와 $q_\eta$는 $[-M, M]$에서 립시츠이므로 왼쪽은 $u_m$을 $v$로 바꾼 것으로 간다. 이제 $k \to 0$으로 보낸다. $\partial_1\varphi$와 $\partial_2\varphi$는 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로 $\partial_i\varphi_k \to \partial_i\varphi$가 고르고
$$
\int_{G_T} \bigl(\eta(v)\,\partial_2\varphi + q_\eta(v)\,\partial_1\varphi\bigr) \ge 0
$$
이다. 엔트로피 해의 (3)의 (ii)에 의해 $v$는 엔트로피 해이다.
:::

## 예시와 반례

:::example[덩어리 하나에서 본 수렴]
$f$가 $0 \le x < 1$에서 $1$, 나머지에서 $0$이라 합시다. 시각 $1$의 엔트로피 해는 [[wave-interactions|파의 만남을 따라가는 방법]]의 (다)에 의해 $0 \le x < 1$에서 $x$, $1 \le x < \tfrac32$에서 $1$, 나머지에서 $0$입니다. 콜–호프 해의 시각 $1$의 값과, $-1 \le x \le 3$에서 엔트로피 해와의 차의 적분을 수치로 계산하면 다음과 같습니다.

| $\nu$ | $x = 1.25$ | $x = 1.5$ | $x = 1.75$ | 차의 적분 |
|---|---|---|---|---|
| $0.1$ | $0.6791$ | $0.4426$ | $0.1656$ | $0.485$ |
| $0.05$ | $0.8526$ | $0.4784$ | $0.0604$ | $0.308$ |
| $0.02$ | $0.9673$ | $0.4979$ | $0.0017$ | $0.156$ |
| $0.01$ | $0.9904$ | $0.4999$ | $0.0000$ | $0.090$ |

$x = 1.25$에서는 $1$로, $x = 1.75$에서는 $0$으로 갑니다. 충격파의 자리 $x = 1.5$에서는 양쪽 값의 평균으로 갑니다. 차의 적분은 (3)의 (ii)의 상한보다 훨씬 작습니다.
:::

:::example[올라가는 계단은 희박파로 간다]
$f$가 $x < 0$에서 $-1$, $x \ge 0$에서 $1$이라 합시다. 계단 $f$ 자신을 시각과 상관없이 그대로 둔 함수는 점성이 없는 방정식의 약한 해이지만 올레이닉 조건을 어깁니다([[entropy-condition-for-shocks|충격파의 엔트로피 조건]]). $u^\nu$는 (3)에 의해 그 함수가 아니라 희박파로 갑니다. $|x| \le t$에서 극한은 $\tfrac xt$입니다. 점성이 아무리 작아도 (2)의 바탕이 된 $\partial_1u^\nu \le \tfrac1t$ 때문에 올라가는 도약은 남지 못합니다.
:::

:::counterexample[충격파 둘레에서는 고르게 수렴하지 않는다]
$t > 0$이고 $u(\cdot, t)$가 $x_0$에서 $u_-$에서 $u_+$로 내려가며 뛴다고 합시다. $u^\nu(\cdot, t)$는 연속이고 $x_0$의 왼쪽에서는 $u_-$에 가까운 값, 오른쪽에서는 $u_+$에 가까운 값을 가지므로 그 사이의 값을 모두 가집니다. 중간값 $\tfrac12(u_- + u_+)$를 갖는 점은 $\nu$가 작을수록 $x_0$에 가까워지고, 거기서 $u^\nu$와 $u$의 차는 $\tfrac12(u_- - u_+)$에 가깝습니다. 그래서 차의 상한은 $0$으로 가지 않습니다. 수렴이 (3)처럼 점마다, 그리고 적분의 뜻으로만 말해지는 까닭입니다.
:::

## 확인 질문

:::check[(1)의 수렴은 온 직선에서 고른데 (3)의 (i)의 수렴은 그렇지 않다. 모순이 아닌가?]
아닙니다. $w^\nu$는 $u^\nu$의 적분이고, 너비가 $\nu$쯤인 구간에서 $u^\nu$가 $u$와 크게 달라도 적분의 차는 작습니다. $w$는 충격파의 자리에서 꺾이고 $w^\nu$는 그 꺾인 곳을 둥글게 한 것입니다. 두 그래프는 가깝지만 기울기는 꺾인 점 둘레에서 가깝지 않습니다.
:::

:::check[(4)는 점성 방정식의 해 u_m이 있다는 것을 말하는가?]
말하지 않습니다. 해의 열이 있고 그것이 수렴한다고 가정했을 때 극한이 무엇인지를 말합니다. $F(s) = \tfrac12s^2$이면 콜–호프 변환의 공식이 해를 주고 (3)이 수렴을 주므로 두 가정이 모두 채워집니다. 일반 유량함수의 엔트로피 해가 있다는 것은 점성을 쓰지 않고 파면 추적으로 증명했습니다.
:::
