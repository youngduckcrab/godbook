---
title: 반응항이 있는 차분법의 오차
title_en: Convergence of Implicit-Explicit Schemes for Reaction-Diffusion Equations
aliases: [음함수–양함수 차분법의 수렴, 음함수–양함수 차분법의 오차, 반응확산 방정식의 차분법의 오차, IMEX 방법의 오차, convergence of the IMEX scheme, error bound for implicit-explicit schemes]
kind: theorem
field: numerical-analysis
msc: ["65M12", "65M15", "65M06", "35K57"]
level: grad
summary: "확산은 음함수로, 반응은 양함수로 푸는 차분법의 값이 참해와 얼마나 다른지를 시각의 간격과 자리의 간격의 제곱으로 어림한다. 필요한 도함수의 한계가 언제 있는지 밝히고, 확산을 어떻게 섞어도 시각에 대해서는 일차보다 좋아지지 않는다는 것과, 안정한 상태 가까이에서는 오차가 시각과 함께 자라지 않는다는 것을 증명한다."
requires: [implicit-explicit-scheme-for-reaction-diffusion, convergence-of-one-step-methods, reaction-diffusion-equation, reflection-method-for-reaction-diffusion, explicit-scheme-for-the-heat-equation, taylor-theorem, mean-value-theorem, fundamental-theorem-of-calculus-first-form, mathematical-induction, mild-solutions-of-reaction-diffusion-equations, extreme-value-theorem-for-compact-spaces, regularity-and-limits-of-reaction-diffusion-solutions, comparison-on-space-time-regions, derivative-and-monotonicity, natural-logarithm, exponential-function]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "5.6.4절 pp.467–468; 5.6.5절 pp.469–471, p.476"
    checked: original
    note: "5.6.5절은 반응이 −bu 이고 끝값이 0 인 문제를 네 방법으로 풀어 참해와의 차를 재고 수렴의 차수를 계산한다. 나누지 않고 모두 양함수로 푼 방법은 시각의 간격에 대해 일차로 나온다(p.471, p.476). 이 항목의 θ = 0 인 경우이다. 5.6.4절은 확산을 θ-방법으로, 반응을 양함수로 푸는 것을 적는다. 이 항목의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J$, $\ell$, $h$, $k$, $\theta$, $n$, $A$, 격자점 $x_j$와 $t_m$, 두 끝의 조건, $[\alpha, \beta]^n$, 음함수–양함수 차분법의 값 $U^0, U^1, \dots$와 순서 조건은 [[implicit-explicit-scheme-for-reaction-diffusion|확산은 음함수로, 반응은 양함수로 푸는 차분법]]의 것이고, 함수 $\mathsf{g}_L$은 [[convergence-of-one-step-methods|한 단계 방법의 수렴]]의 것이다. $L > 0$이면 $\mathsf{g}_L(s) = \frac{\exp(Ls) - 1}{L}$이고 $\mathsf{g}_0(s) = s$이다. $U \in \mathbb{R}^n$에 $\lVert U \rVert_\infty = \max_j |U_j|$를 쓴다.

**참해에 대한 가정.** $T > 0$이고 $u : [0, \ell] \times [0, T] \to \mathbb{R}$와 $0$ 이상인 실수 $B_1$, $B_2$, $B_4$가 다음을 만족한다고 하자.

- (가) 모든 $t \in [0, T]$에서 $u(\cdot, t)$는 $[0, \ell]$에서 네 번 미분가능하고 $|\partial_x^4u| \le B_4$이다.
- (나) 모든 $x \in [0, \ell]$에서 $u(x, \cdot)$는 $[0, T]$에서 두 번 미분가능하고 $|\partial_tu| \le B_1$, $|\partial_t^2u| \le B_2$이다.
- (다) 끝값이 $0$이면 $0 < x < \ell$에서, 거울 끝이면 $0 \le x \le \ell$에서, 모든 $t \in [0, T]$에 대하여 [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu = \partial_x^2u + f(u)$가 성립한다.
- (라) 끝값이 $0$이면 $u(0, t) = u(\ell, t) = 0$이다. 거울 끝이면 $x = 0$과 $x = \ell$에서 $\partial_xu = \partial_x^3u = 0$이다.

끝점에서의 도함수는 구간 안에서만 잡은 것이다. $\alpha \le \beta$이고 $u$의 값은 모두 $[\alpha, \beta]$에 들며, $[\alpha, \beta]$의 모든 $s$, $t$에서 $|f(s) - f(t)| \le \mathcal{L}|s - t|$라 하자. $\widehat{u}^m \in \mathbb{R}^n$은 $j$째 성분이 $u(x_j, t_m)$인 벡터이고 $e^m = U^m - \widehat{u}^m$이다.
$$
\begin{aligned}
\varepsilon &= k\Bigl( \frac{B_2}{2} + \theta\mathcal{L}B_1 \Bigr) \\
&\quad + \frac{h^2B_4}{12}
\end{aligned}
$$
로 둔다. (1)과 (4)에서는 $\frac{2(1 - \theta)k}{h^2} \le 1$이라 하자. 다음이 성립한다.

1. (**오차의 상한**) $t_m \le T$라 하자.
   - (i) $U^0, \dots, U^{m-1}$이 모두 $[\alpha, \beta]^n$에 들면
     $$
     \begin{aligned}
     \lVert e^m \rVert_\infty &\le e^{\mathcal{L}t_m}\lVert e^0 \rVert_\infty \\
     &\quad + \varepsilon\,\mathsf{g}_{\mathcal{L}}(t_m)
     \end{aligned}
     $$
     이다.
   - (ii) $\eta > 0$이 있어 $u$의 값이 모두 $[\alpha + \eta, \beta - \eta]$에 들고 $e^{\mathcal{L}T}\lVert e^0 \rVert_\infty + \varepsilon\,\mathsf{g}_{\mathcal{L}}(T) \le \eta$이면, $t_m \le T$인 모든 $U^m$은 $[\alpha, \beta]^n$에 들고 (i)의 부등식이 성립한다.
2. (**가정이 성립하는 때**) $f$는 매끄럽고 $0 < \tau < T' < T$이며, $u$는 $[0, T]$에서 구간 $(0, \ell)$의 노이만 문제의 해이거나, $f(0) = 0$일 때 디리클레 문제의 해라 하자([[reflection-method-for-reaction-diffusion|반사법]]의 (1), (2)). 그러면 $[0, \ell] \times [0, T' - \tau]$에서 정한 함수 $u(x, \tau + t)$는 어떤 $B_1$, $B_2$, $B_4$로 (가)–(라)를 만족한다. 앞의 것이 거울 끝, 뒤의 것이 끝값이 $0$인 경우이다.
3. (**시각에 대해 일차보다 좋지 않다**) $f(s) = s$이고 거울 끝이며 $U^0$의 모든 성분이 $1$이라 하자. 참해는 $u = e^t$이다. $N$이 자연수이고 $k = \frac{1}{N}$이면, $\theta$와 $h$가 무엇이든 $t_N = 1$에서
   $$
   \lVert e^N \rVert_\infty = e - (1 + k)^N \ge \frac{k}{3}
   $$
   이다.
4. (**한쪽 기울기만 세기**) $[\alpha, \beta]$에서 순서 조건이 성립하고 $t_m \le T$이며 $U^0, \dots, U^{m-1}$이 모두 $[\alpha, \beta]^n$에 든다고 하자.
   - (i) $L \ge 0$이고 $\alpha \le s \le t \le \beta$이면 $f(t) - f(s) \le L(t - s)$라 하자. 그러면 (1)의 (i)의 부등식에서 지수와 첨자의 $\mathcal{L}$을 $L$로 바꾸어도 된다. $\varepsilon$은 그대로 둔다.
   - (ii) $\alpha < \beta$이고 $\sigma > 0$이며 $\alpha \le s \le t \le \beta$이면 $f(t) - f(s) \le -\sigma(t - s)$라 하자. 그러면 $k\sigma \le 1$이고
     $$
     \begin{aligned}
     \lVert e^m \rVert_\infty &\le (1 - k\sigma)^m\lVert e^0 \rVert_\infty \\
     &\quad + \frac{\varepsilon}{\sigma}
     \end{aligned}
     $$
     이다. 오른쪽은 $T$가 아무리 커도 $\lVert e^0 \rVert_\infty + \frac{\varepsilon}{\sigma}$을 넘지 않는다.
:::

:::english
The quantities $J$, $\ell$, $h$, $k$, $\theta$, $n$, $A$, the grid points $x_j$ and $t_m$, the two end conditions, $[\alpha, \beta]^n$, the values $U^0, U^1, \dots$ of the implicit-explicit scheme and the monotonicity condition are those of the entry on the implicit-explicit scheme, and $\mathsf{g}_L$ is the function of the entry on the convergence of one-step methods: $\mathsf{g}_L(s) = \frac{\exp(Ls) - 1}{L}$ for $L > 0$ and $\mathsf{g}_0(s) = s$. For $U \in \mathbb{R}^n$ put $\lVert U \rVert_\infty = \max_j |U_j|$.

**Assumptions on the exact solution.** Let $T > 0$ and let $u : [0, \ell] \times [0, T] \to \mathbb{R}$ and real numbers $B_1, B_2, B_4 \ge 0$ satisfy the following.

- (a) For every $t \in [0, T]$, $u(\cdot, t)$ is four times differentiable on $[0, \ell]$ and $|\partial_x^4u| \le B_4$.
- (b) For every $x \in [0, \ell]$, $u(x, \cdot)$ is twice differentiable on $[0, T]$, with $|\partial_tu| \le B_1$ and $|\partial_t^2u| \le B_2$.
- (c) The reaction-diffusion equation $\partial_tu = \partial_x^2u + f(u)$ holds for all $t \in [0, T]$, for $0 < x < \ell$ with zero ends and for $0 \le x \le \ell$ with mirror ends.
- (d) With zero ends $u(0, t) = u(\ell, t) = 0$. With mirror ends $\partial_xu = \partial_x^3u = 0$ at $x = 0$ and $x = \ell$.

Derivatives at end points are taken from inside the interval. Let $\alpha \le \beta$, let all values of $u$ lie in $[\alpha, \beta]$, and let $|f(s) - f(t)| \le \mathcal{L}|s - t|$ for all $s, t \in [\alpha, \beta]$. Let $\widehat{u}^m \in \mathbb{R}^n$ be the vector with components $u(x_j, t_m)$, let $e^m = U^m - \widehat{u}^m$ and
$$
\varepsilon = k\Bigl( \frac{B_2}{2} + \theta\mathcal{L}B_1 \Bigr) + \frac{h^2B_4}{12}.
$$
In (1) and (4) assume $\frac{2(1 - \theta)k}{h^2} \le 1$. The following hold.

1. (**Error bound**) Let $t_m \le T$.
   - (i) If $U^0, \dots, U^{m-1}$ all lie in $[\alpha, \beta]^n$, then $\lVert e^m \rVert_\infty \le e^{\mathcal{L}t_m}\lVert e^0 \rVert_\infty + \varepsilon\,\mathsf{g}_{\mathcal{L}}(t_m)$.
   - (ii) If for some $\eta > 0$ all values of $u$ lie in $[\alpha + \eta, \beta - \eta]$ and $e^{\mathcal{L}T}\lVert e^0 \rVert_\infty + \varepsilon\,\mathsf{g}_{\mathcal{L}}(T) \le \eta$, then every $U^m$ with $t_m \le T$ lies in $[\alpha, \beta]^n$ and the inequality of (i) holds.
2. (**When the assumptions hold**) Let $f$ be smooth and $0 < \tau < T' < T$, and let $u$ be on $[0, T]$ the solution of the Neumann problem on $(0, \ell)$ or, if $f(0) = 0$, of the Dirichlet problem (parts (1) and (2) of the entry on the reflection method). Then the function $u(x, \tau + t)$ on $[0, \ell] \times [0, T' - \tau]$ satisfies (a)–(d) with some $B_1$, $B_2$, $B_4$; the first is the case of mirror ends, the second that of zero ends.
3. (**No better than first order in time**) Let $f(s) = s$, take mirror ends and let all components of $U^0$ be $1$. The exact solution is $u = e^t$. If $N$ is a natural number and $k = \frac{1}{N}$, then at $t_N = 1$, whatever $\theta$ and $h$ are, $\lVert e^N \rVert_\infty = e - (1 + k)^N \ge \frac{k}{3}$.
4. (**Counting only the one-sided slope**) Let the monotonicity condition hold on $[\alpha, \beta]$, let $t_m \le T$ and let $U^0, \dots, U^{m-1}$ all lie in $[\alpha, \beta]^n$.
   - (i) Let $L \ge 0$ and $f(t) - f(s) \le L(t - s)$ whenever $\alpha \le s \le t \le \beta$. Then $\mathcal{L}$ may be replaced by $L$ in the exponent and in the index in the inequality of (1)(i); $\varepsilon$ is unchanged.
   - (ii) Let $\alpha < \beta$, $\sigma > 0$ and $f(t) - f(s) \le -\sigma(t - s)$ whenever $\alpha \le s \le t \le \beta$. Then $k\sigma \le 1$ and $\lVert e^m \rVert_\infty \le (1 - k\sigma)^m\lVert e^0 \rVert_\infty + \frac{\varepsilon}{\sigma}$. The right side never exceeds $\lVert e^0 \rVert_\infty + \frac{\varepsilon}{\sigma}$, however large $T$ is.
:::

## 직관

참해를 차분법의 식에 넣으면 꼭 맞지 않고 조금 남습니다. 걸음마다 새로 생기는 어긋남은 $k\varepsilon$ 이하입니다. 이미 생긴 어긋남은 다음 걸음에서 확산과 반응을 거칩니다. 확산은 이웃과 평균을 내는 일이므로 가장 큰 어긋남을 키우지 않습니다. 반응은 어긋남을 많아야 $1 + k\mathcal{L}$배로 만듭니다. 이 둘을 걸음의 수만큼 되풀이한 것이 (1)입니다.

$\varepsilon$의 $k$에 비례하는 항은 두 가지입니다. 하나는 시각의 차분 몫이 미분과 다른 데서 오고, 다른 하나는 확산은 새 시각에서 재면서 반응은 앞 시각에서 재는 엇갈림에서 옵니다. 열방정식에서는 $\theta = \frac{1}{2}$로 두어 첫째 오차의 일차항을 지울 수 있었습니다. 여기서는 반응을 앞 시각의 값만으로 셈하므로 그렇게 되지 않습니다. 자리마다 값이 같으면 확산은 아무 일도 하지 않고, 남는 것은 상미분방정식을 오일러 방법으로 푸는 일입니다. (3)이 그 경우입니다.

(1)의 상한은 시각이 지나면 지수함수처럼 커집니다. 실제 오차는 그렇지 않을 때가 많습니다. $f$가 줄어드는 범위에서는 두 값의 차가 반응을 거치며 줄어들기 때문입니다. (4)의 (ii)는 그때 오차가 걸음의 수와 상관없이 눌려 있다고 말합니다.

## 증명

:::idea
참해를 차분법의 식에 넣었을 때 남는 양을 어림하고, 오차가 만족하는 식에서 최댓값의 부등식을 얻어 이산 그론월 부등식에 넣는다. 도함수의 한계는 해를 온 직선으로 넓혀 얻는다.
:::

:::hint
$\partial_x^2u = \partial_tu - f(u)$이므로, $\theta$로 섞은 두 시각의 $\partial_x^2u$를 $\partial_tu$와 $f(u)$로 바꾸어 보라. $\partial_x^2\partial_tu$의 한계는 필요하지 않다.
:::

:::hint
(2)의 디리클레 문제에서는 $w = \partial_tu$가 만족하는 선형방정식을 본다. 열원 $f'(u)w$를 홀함수로 넓히면 무엇이 좋은가?
:::

:::proof
$s = \frac{k}{h^2}$으로 쓴다. 차분법 항목의 (1)에 의해 $(I + \theta sA)^{-1}$의 성분은 모두 $0$ 이상이고 각 행의 합은 $1$ 이하이므로
$$
\begin{aligned}
&\lVert (I + \theta sA)^{-1}V \rVert_\infty \\
&\quad \le \lVert V \rVert_\infty \quad (V \in \mathbb{R}^n)
\end{aligned} \quad (\mathrm{a})
$$
이다.

**참해가 남기는 양.** $0 \le t_m$, $t_{m+1} \le T$라 하고 $\rho^m \in \mathbb{R}^n$을
$$
\begin{aligned}
&(I + \theta sA)\widehat{u}^{m+1} \\
&\ = \bigl( I - (1 - \theta)sA \bigr)\widehat{u}^m \\
&\quad + kf(\widehat{u}^m) + k\rho^m
\end{aligned}
$$
으로 정한다. $\lVert \rho^m \rVert_\infty \le \varepsilon$임을 보인다.

먼저 $v = u(\cdot, t)$이고 $V_j = v(x_j)$이면
$$
\begin{aligned}
&\Bigl| -\frac{(AV)_j}{h^2} - v''(x_j) \Bigr| \\
&\quad \le \frac{h^2B_4}{12}
\end{aligned} \quad (\mathrm{b})
$$
이다. 양옆의 점이 구간 안에 있으면 [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 (1)의 (i)이다. 끝값이 $0$일 때 $V_0 = V_J = 0$은 참해의 끝값이므로 이것으로 모든 번호가 끝난다. 거울 끝이고 $j = 0$이면 $-(AV)_0 = 2(v(h) - v(0))$이고, $v'(0) = v'''(0) = 0$이므로 [[taylor-theorem|테일러 정리]]의 (4)에 의해
$$
\begin{aligned}
&\Bigl| v(h) - v(0) - \frac{h^2}{2}v''(0) \Bigr| \\
&\quad \le \frac{h^4B_4}{24}
\end{aligned}
$$
이다. 두 배 하여 $h^2$으로 나누면 (b)이다. $j = J$도 같다.

$x = x_j$를 정하고 $r(t) = u(x, t)$로 쓴다. (다)에 의해 $\partial_x^2u(x, t) = r'(t) - f(r(t))$이므로, (b)를 두 시각에 쓰면 $\rho^m_j$와
$$
\begin{aligned}
&\frac{r(t_{m+1}) - r(t_m)}{k} \\
&\ - \theta r'(t_{m+1}) - (1 - \theta)r'(t_m) \\
&\ + \theta\bigl( f(r(t_{m+1})) - f(r(t_m)) \bigr)
\end{aligned}
$$
의 차는 $\theta\frac{h^2B_4}{12} + (1 - \theta)\frac{h^2B_4}{12} = \frac{h^2B_4}{12}$ 이하이다. 마지막 줄은 [[mean-value-theorem|평균값 정리]]에 의해 $\theta\mathcal{L}B_1k$ 이하이다. $r'$은 미분가능하므로 연속이고, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]에 의해 앞의 두 줄은
$$
\begin{aligned}
&\frac{1}{k}\int_{t_m}^{t_{m+1}} \bigl( \theta(r'(t) - r'(t_{m+1})) \\
&\quad + (1 - \theta)(r'(t) - r'(t_m)) \bigr)dt
\end{aligned}
$$
이다. $|r'(t) - r'(t')| \le B_2|t - t'|$이므로 그 절댓값은 $\frac{1}{k}B_2\bigl( \theta\frac{k^2}{2} + (1 - \theta)\frac{k^2}{2} \bigr) = \frac{kB_2}{2}$ 이하이다. 합치면 $\lVert \rho^m \rVert_\infty \le \varepsilon$이다.

**(1).** 차분법의 식에서 $\widehat{u}$의 식을 빼면
$$
\begin{aligned}
&(I + \theta sA)e^{m+1} \\
&\ = \bigl( I - (1 - \theta)sA \bigr)e^m \\
&\quad + k\bigl( f(U^m) - f(\widehat{u}^m) \bigr) \\
&\quad - k\rho^m
\end{aligned} \quad (\mathrm{c})
$$
이다. $c = 2(1 - \theta)s \le 1$이라 하면 오른쪽의 첫 항의 $j$째 성분은
$$
(1 - c)e^m_j + \frac{c}{2}(e^m_{j-1} + e^m_{j+1})
$$
이다. 격자 밖의 번호는 차분법에서 정한 대로 $0$이거나 거울에 비친 값이다. $1 - c \ge 0$이므로 그 절댓값은 $\lVert e^m \rVert_\infty$ 이하이다. $U^m \in [\alpha, \beta]^n$이면 둘째 항의 성분의 절댓값은 $k\mathcal{L}\lVert e^m \rVert_\infty$ 이하이다. (a)에 의해
$$
\begin{aligned}
&\lVert e^{m+1} \rVert_\infty \\
&\quad \le (1 + k\mathcal{L})\lVert e^m \rVert_\infty + k\varepsilon
\end{aligned}
$$
이고, 한 단계 방법의 수렴의 (2)에서 (i)을 얻는다.

(ii) (i)의 오른쪽은 $t_m$에 대하여 단조증가이므로 $t_m \le T$이면 $\eta$ 이하이다. $m$에 대한 [[mathematical-induction|귀납]]으로 보인다. $U^0, \dots, U^{m-1}$이 $[\alpha, \beta]^n$에 들면($m = 0$이면 조건이 없다) (i)에 의해 $\lVert e^m \rVert_\infty \le \eta$이고, $\widehat{u}^m$의 성분이 $[\alpha + \eta, \beta - \eta]$에 들므로 $U^m \in [\alpha, \beta]^n$이다.

**(2).** **노이만 문제.** 반사법의 (1)에 의해 $u$는 $\mathbb{R}$에서 처음 값이 $u_0^\sharp$인 해 $\widetilde{u}$의 제한이고, $\widetilde{u}$는 $\mathbb{R} \times (0, T)$에서 매끄럽다. $u_0^\sharp$은 $0$과 $\ell$에 대하여 대칭이므로 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 (5)의 (i)에 의해 $\widetilde{u}(-x, t) = \widetilde{u}(x, t)$, $\widetilde{u}(2\ell - x, t) = \widetilde{u}(x, t)$이다. 그래서 $x = 0$과 $x = \ell$에서 $x$에 대한 첫째와 셋째 도함수는 $0$이다. $\partial_t\widetilde{u}$, $\partial_t^2\widetilde{u}$, $\partial_x^4\widetilde{u}$는 연속이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 집합]] $[0, \ell] \times [\tau, T']$에서 유계이고, 방정식은 끝점에서도 성립한다.

**디리클레 문제.** $0 < s_1 < s_2 < \tau$를 잡고 $w = \partial_tu$라 하자. 반사법의 (2)에 의해 $u$는 $C^{2,1}([0, \ell] \times (0, T])$에 든다. 따라서 $w$는 $[0, \ell] \times (0, T]$에서 연속이다. $0 < x < \ell$이면 $u(x, t) - u(x, t') = \int_{t'}^t w(x, \cdot)$이고 $x$를 끝점으로 보내면 왼쪽은 $0$으로 가므로, $w$는 두 끝에서 $0$이다. [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 (5)에 의해 $u$는 $(0, \ell) \times (0, T)$에서 매끄럽고, 방정식을 $t$로 미분하면 그곳에서
$$
\partial_tw = \partial_x^2w + g, \quad g = f'(u)w
$$
이다. $g$는 연속이고 두 끝에서 $0$이며 $[0, \ell] \times [s_1, T']$에서 유계이다. 반사법의 (3)의 (ii)를 출발 시각을 $s_1$로 옮겨 쓰면 $\partial_xw$는 $[0, \ell] \times [s_2, T']$에서 유계이다. $\partial_xu$도 그곳에서 유계이므로, 실수 $L_0$이 있어 $s_2 \le t \le T'$인 모든 $t$에서 $g(\cdot, t)$는 $[0, \ell]$에서 $L_0$-립시츠이다. 두 끝에서 $0$이므로 홀함수로 넓힌 $g^\sharp(\cdot, t)$도 $\mathbb{R}$에서 $L_0$-립시츠이고, $g^\sharp$은 연속이고 유계이다.

$0 \le t \le T' - s_2$에서
$$
\begin{aligned}
v(x, t) &= \bigl( \mathsf{H}_tw^\sharp(\cdot, s_2) \bigr)(x) \\
&\quad + \mathsf{W}[g^\sharp(\cdot, s_2 + \cdot)](x, t)
\end{aligned}
$$
로 두자. 기호는 적분방정식의 해의 것이다. 해의 매끄러움 항목의 (7)의 (iii)에 의해 $v \in C^{2,1}(\mathbb{R} \times (0, T' - s_2])$이고 $\partial_tv = \partial_x^2v + g^\sharp$이다. 자료가 $0$과 $\ell$에 대하여 홀함수이고 열핵이 짝함수이므로 $v$도 그러하며, $v$는 두 끝에서 $0$이다. $v(x, t)$와 $w(x, s_2 + t)$는 $[0, \ell] \times [0, T' - s_2]$에서 연속이고, 안쪽에서 열원이 같은 방정식을 만족하며 처음 값과 끝값이 같다. 두 함수의 차와 $0$에 [[comparison-on-space-time-regions|시공간 영역 위의 비교 원리]]의 (4)를 양쪽으로 쓰면 둘은 같다.

따라서 $w$의 $\partial_tw$, $\partial_x^2w$는 $[0, \ell] \times [\tau, T']$의 연속함수로 늘어나고, $\partial_t^2u = \partial_tw$는 유계이다. 두 끝에서는 $u = 0$이므로 $\partial_tu = \partial_t^2u = 0$이다. 또 $\partial_x^2u = w - f(u)$이고, 시각을 고정하면 $w$와 $u$는 $[0, \ell]$에서 두 번 연속미분가능하므로 오른쪽도 그러하다. 여기서 안쪽의 도함수가 끝점까지 연속으로 늘어나면 끝점에서의 미분계수가 그 극한이라는 것을 쓴다(평균값 정리). 그래서 $u(\cdot, t)$는 네 번 미분가능하고
$$
\begin{aligned}
\partial_x^4u &= \partial_x^2w - f''(u)(\partial_xu)^2 \\
&\quad - f'(u)\,\partial_x^2u
\end{aligned}
$$
는 $[0, \ell] \times [\tau, T']$에서 유계이다. $\partial_tu = w$도 유계이다. (다)와 (라)는 분명하다.

**(3).** 모든 성분이 같은 벡터 $V$에서 거울 끝이면 $AV = 0$이다. 그래서 $U^{m+1} = (1 + k)U^m$이 차분법의 식을 만족하고, 그 값은 하나뿐이므로 $U^N$의 성분은 모두 $(1 + k)^N$이다. $x \ge 0$에서 $(1 + x)(1 - x + x^2) = 1 + x^3 \ge 1$이므로 $\frac{1}{1 + x} \le 1 - x + x^2$이고, $0$에서 두 쪽의 원시함수를 견주면([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)) [[natural-logarithm|자연로그]]는
$$
\ln(1 + k) \le k - \frac{k^2}{2} + \frac{k^3}{3}
$$
을 만족한다. $y = N\ln(1 + k)$라 하면 $Nk = 1$이고 $k \le 1$이므로 $y \le 1 - \frac{k}{2} + \frac{k^2}{3} \le 1 - \frac{k}{6}$이다. 평균값 정리를 [[exponential-function|지수함수]]에 쓰면 $e - e^y \ge e^y(1 - y)$이고, $e^y = (1 + k)^N \ge 1 + Nk = 2$이므로
$$
e - (1 + k)^N \ge 2 \cdot \frac{k}{6} = \frac{k}{3}
$$
이다.

**(4).** $g(s) = (1 - c)s + kf(s)$라 하자. 순서 조건에 의해 $g$는 $[\alpha, \beta]$에서 단조증가이다. (c)의 오른쪽에서 $-k\rho^m$을 뺀 것의 $j$째 성분은
$$
\begin{aligned}
&g(U^m_j) - g(\widehat{u}^m_j) \\
&\quad + \frac{c}{2}(e^m_{j-1} + e^m_{j+1})
\end{aligned}
$$
이다.

(i) $\alpha \le s \le t \le \beta$이면 $0 \le g(t) - g(s) \le (1 - c + kL)(t - s)$이므로 위의 성분의 절댓값은 $(1 + kL)\lVert e^m \rVert_\infty$ 이하이다. (1)에서처럼 (a)와 이산 그론월 부등식을 쓴다.

(ii) $\alpha \le s \le t \le \beta$이면 $0 \le g(t) - g(s) \le (1 - c - k\sigma)(t - s)$이다. $s = \alpha$, $t = \beta$로 두면 $1 - c - k\sigma \ge 0$이고, 특히 $k\sigma \le 1$이다. 위의 성분의 절댓값은 $(1 - c - k\sigma)\lVert e^m \rVert_\infty + c\lVert e^m \rVert_\infty$ 이하이므로
$$
\begin{aligned}
&\lVert e^{m+1} \rVert_\infty \\
&\quad \le (1 - k\sigma)\lVert e^m \rVert_\infty + k\varepsilon
\end{aligned}
$$
이다. $b_m = \lVert e^m \rVert_\infty - \frac{\varepsilon}{\sigma}$으로 두면 $b_{m+1} \le (1 - k\sigma)b_m$이므로 귀납으로 $b_m \le (1 - k\sigma)^mb_0 \le (1 - k\sigma)^m\lVert e^0 \rVert_\infty$이다.
:::

## 예시와 반례

:::example[상한과 실제 오차를 손으로 견주기]
$f(s) = -2s$, $\ell = \pi$, 거울 끝, $\theta = 1$이라 하고 $u(x, t) = e^{-3t}\cos x$를 봅시다. $\partial_x^2u + f(u) = -u - 2u = \partial_tu$이므로 참해입니다. $B_1 = 3$, $B_2 = 9$, $B_4 = 1$, $\mathcal{L} = 2$로 둘 수 있으므로 $\varepsilon = 10.5k + \frac{h^2}{12}$입니다. $k \le \frac{1}{2}$이면 순서 조건이 성립하고 (4)의 (ii)를 $\sigma = 2$로 쓸 수 있습니다. 처음 값이 정확하면 오차는 모든 시각에서 $\frac{\varepsilon}{2}$ 이하입니다.

계산한 값도 식으로 적힙니다. $\cos x_j$는 $A$의 고유벡터이고 고윳값은 $4\sin^2\frac{h}{2}$이므로
$$
\begin{gathered}
U^m_j = \Bigl( \frac{1 - 2k}{1 + k\mu} \Bigr)^m\cos x_j, \\
\mu = \frac{4}{h^2}\sin^2\frac{h}{2}
\end{gathered}
$$
입니다.

| $J$ | $k$ | 모든 걸음에서 가장 큰 오차 | $\frac{\varepsilon}{2}$ |
|---|---|---|---|
| $8$ | $0.1$ | $0.0206$ | $0.531$ |
| $16$ | $0.025$ | $0.00442$ | $0.133$ |
| $32$ | $0.00625$ | $0.00106$ | $0.0332$ |

$h$를 반으로, $k$를 $4$분의 $1$로 줄일 때마다 둘 다 약 $4$분의 $1$이 됩니다. 상한은 차수를 맞히지만 크기는 스무 배 넘게 큽니다. 도함수의 가장 큰 값을 모든 시각에 쓴 탓입니다.
:::

:::example[로지스틱 방정식에서 잰 차수]
$f(s) = s(1 - s)$, $\ell = \pi$, 거울 끝, $u(x, 0) = 0.5 + 0.4\cos x$이고 $J = 128$입니다. 아주 작은 간격으로 구한 해를 참해로 삼아 $t = 1$에서 가장 큰 오차를 쟀습니다.

| $k$ | $\theta = 1$ | $\theta = \frac{1}{2}$ |
|---|---|---|
| $\frac{1}{10}$ | $0.01270$ | $0.00378$ |
| $\frac{1}{20}$ | $0.00632$ | $0.00184$ |
| $\frac{1}{40}$ | $0.00316$ | $0.00091$ |
| $\frac{1}{80}$ | $0.00158$ | $0.00046$ |

$\theta = \frac{1}{2}$이면 이 문제에서는 오차가 작지만 줄어드는 차수는 같습니다. $k$를 반으로 줄이면 반이 됩니다. $\theta = \frac{1}{2}$의 계산에서는 $\frac{2(1 - \theta)k}{h^2} \le 1$이 성립하지 않으므로 이 열은 (1)이 보장한 것이 아니라 잰 것입니다.
:::

:::example[오래 계산해도 오차가 자라지 않는다]
앞의 예시에서 $\theta = 1$, $k = 0.1$로 계속 가면 오차는 다음과 같습니다.

| $t$ | $1$ | $2$ | $5$ | $10$ | $20$ |
|---|---|---|---|---|---|
| 오차 | $0.0127$ | $0.0044$ | $0.0011$ | $1.8 \times 10^{-5}$ | $1.5 \times 10^{-9}$ |

$[0, 1]$에서 $\mathcal{L} = 1$이므로 (1)의 상한에는 $e^t - 1$이 곱해지고 $t = 20$에서는 $10^8$을 넘습니다. 실제로는 해의 값이 $t = 2$에서 이미 모두 $0.83$보다 크고, 그곳에서 $f'(s) = 1 - 2s \le -0.66$입니다. (4)의 (ii)가 말하는 대로 어긋남이 걸음마다 줄어듭니다. 해와 계산이 모두 $1$로 가고 $1$은 차분법에서도 바뀌지 않는 값이라서, 오차는 $\frac{\varepsilon}{\sigma}$에 머물지 않고 $0$으로 갑니다.
:::

:::counterexample[해가 끝난 뒤에도 계산은 계속된다]
$f(s) = s^2$, 거울 끝, $U^0$의 성분이 모두 $1$이라 합시다. 참해 $\frac{1}{1 - t}$은 $t = 1$에서 끝없이 커집니다. 차분법의 값은 $U^{m+1} = U^m + k(U^m)^2$이고 모든 걸음에서 유한합니다. $t = 1$에서 계산한 값은 $k = 0.1$이면 약 $6.13$, $k = 0.01$이면 약 $30.4$, $k = 0.001$이면 약 $193$입니다.

(1)은 $[0, T]$에서 참해가 있고 그 값이 $[\alpha, \beta]$에 든다고 가정합니다. $T \ge 1$이면 그런 참해가 없으므로 아무 말도 하지 않습니다. $T = 0.5$이면 참값은 $2$이고 계산한 값은 $1.800$, $1.973$, $1.997$입니다. 계산이 멈추지 않았다는 것은 해가 있다는 근거가 아닙니다.
:::

## 확인 질문

:::check[$\theta = 1$이고 $B_2$, $\mathcal{L}B_1$, $B_4$가 모두 양수이다. $J$를 두 배로 할 때 $\varepsilon$을 꼭 $4$분의 $1$로 줄이려면 $k$를 어떻게 바꾸어야 하는가?]
$4$분의 $1$로 줄여야 합니다. $h^2$의 항은 저절로 $4$분의 $1$이 되지만 $k$의 항은 $k$에 비례합니다. $\theta = 1$이면 격자비에 대한 조건이 없으므로 $k$를 그대로 두고 계산할 수는 있습니다. 그때는 오차가 $k$의 항에서 더 줄지 않습니다.
:::

:::check[$f = 0$이면 (1)의 상한은 무엇이 되는가? $\theta = 1$일 때 열방정식에서 이미 알던 것과 견주어 보라.]
$\mathcal{L} = 0$이므로 $\varepsilon = \frac{kB_2}{2} + \frac{h^2B_4}{12}$이고 상한은 $\lVert e^0 \rVert_\infty + \varepsilon t_m$입니다. 걸음마다 생기는 어긋남을 그대로 더한 것입니다. 열방정식의 차분법에서 얻은 상한과 같은 꼴입니다. 다만 $f = 0$이고 $\theta = \frac{1}{2}$이면 시각에 대해 이차인 더 좋은 상한이 있는데, 이 항목의 $\varepsilon$은 그것을 보지 못합니다.
:::
