---
title: 후지타의 폭발 정리
title_en: Fujita's Blow-up Theorem
aliases: [후지타 지수, 후지타의 정리, 후지타 현상, 임계 지수에서의 폭발, Fujita exponent, Fujita phenomenon, critical Fujita exponent, finite-time blow-up for the semilinear heat equation]
kind: theorem
field: partial-differential-equations
msc: ["35K58", "35B44", "35B33"]
level: grad
summary: "온 공간에서 u 의 p 제곱만큼 늘어나는 반응확산 방정식은 p 가 1 + 2/n 이하이면 0 이 아닌 음이 아닌 처음 값이 아무리 작아도 유한한 시각에 폭발한다. 처음 값의 열흐름을 한 점에서 재는 것만으로 폭발을 판정하는 부등식을 얻고, 그것으로 지수가 더 작은 경우와 꼭 1 + 2/n 인 경우를 모두 증명한다."
requires: [mild-solutions-of-reaction-diffusion-equations, regularity-and-limits-of-reaction-diffusion-solutions, maximal-solutions-of-reaction-diffusion-equations, comparison-on-space-time-regions, reaction-diffusion-equation, heat-kernel-on-rn, initial-value-problem-on-rn, convolution-on-rn, integral-on-an-open-set, volume-of-the-n-ball, real-power, mean-value-theorem, derivative-and-monotonicity, fundamental-theorem-of-calculus-second-form, limits-of-exponential-logarithm-and-powers, natural-logarithm]
proof: full
sources:
  - ref: meglioli-punzo-semigroup-criteria
    loc: "3절 Theorem 3.3, Remark 3.4 (p.14), 4절 Lemma 4.1 과 그 증명 (pp.18–19), 6.1절 Theorem 6.2 (p.24), Theorem 6.4 와 그 증명 (pp.25–26), ℝⁿ 의 경우인 Example 6.16 (pp.31–32)"
    checked: original
    note: "출처는 거리측도공간의 열핵과 르베그 적분으로 적는다. 반응항이 거듭제곱일 때 Lemma 4.1 과 Theorem 3.3 이 (1)과 (4), Theorem 6.2 가 (2), Theorem 6.4 가 (3)에 맞대응한다. (1)에서 처음 값의 열흐름과 해를 잇는 한 변수 함수를 쓰는 것은 출처와 같고, 그 함수의 미분 대신 적분 부등식을 쓴다. 출처는 (3)에서 해의 적분이 유계라는 것과 그 적분이 로그만큼 커진다는 것을 견준다. 이 항목은 해의 적분을 재지 않고 해의 열핵 모양의 아래쪽 어림을 (1)에 넣는다. (1)–(5)의 증명은 이 사이트에서 썼다."
  - ref: muratov-zhong-threshold-phenomena
    loc: "1절, p.3"
    checked: original
    note: "일차원에서 후지타 지수가 3 이라는 것과, 반응항이 작은 u 에서 u^p 처럼 움직이고 p 가 3 이하이면 처음 값을 아무리 작게 줄여도 번진다는 것을 알려진 사실로 적는다. 출처의 해는 유계이므로 (2), (3)의 폭발이 아니라 번짐이지만 지수를 가르는 값이 같다. 예시 '꼭 후지타 지수일 때 한 점의 판정이 멈추는 곳'의 n = 1, p = 3 이 그 지수이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $p > 1$은 실수이고 $f(s) = |s|^{p - 1}s$($f(0) = 0$)이다. $u_0 : \mathbb{R}^n \to \mathbb{R}$는 유계인 연속함수이고 $u_0 \ge 0$이며 상수 $0$이 아니다. $u$와 $T^* = T^*(u_0)$은 [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu = \operatorname{lap} u + f(u)
$$
의 처음 값이 $u_0$인 [[maximal-solutions-of-reaction-diffusion-equations|최대 해와 최대 존재 시각]]이다. $T^* < \infty$이면 그 항목의 뜻으로 해가 폭발한다. 열흐름 $\mathsf{H}_t$는 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 것이다. $u \ge 0$이고, 따라서 $u$는 $\partial_tu = \operatorname{lap} u + u^p$을 만족한다. 수
$$
p_F = 1 + \frac2n
$$
를 **후지타 지수**(Fujita exponent)라 한다.

1. (**해가 있으면 열흐름이 작다**) $0 < T < T^*$이면 모든 $x$에서 $u(x, T) \ge (\mathsf{H}_Tu_0)(x) > 0$이고
   $$
   (\mathsf{H}_Tu_0)(x) < \bigl((p - 1)T\bigr)^{-\frac{1}{p - 1}}
   $$
   이다. 더 자세히, $a = (\mathsf{H}_Tu_0)(x)$로 쓰면 $a^{1 - p} > (p - 1)T$이고
   $$
   \begin{aligned}
   &u(x, T) \\
   &\ \ge \bigl(a^{1 - p} - (p - 1)T\bigr)^{-\frac{1}{p - 1}}
   \end{aligned}
   $$
   이다.
2. (**지수가 작은 경우**) $1 < p < p_F$이면 $T^* < \infty$이다.
3. (**지수가 꼭 $p_F$인 경우**) $p = p_F$이면 $T^* < \infty$이다.
4. (**한 점에서 재는 판정**) $p > 1$이 무엇이든, 어떤 $T > 0$과 $x$에서
   $$
   (\mathsf{H}_Tu_0)(x) \ge \bigl((p - 1)T\bigr)^{-\frac{1}{p - 1}}
   $$
   이면 $T^* \le T$이다. 특히 $\lambda \to \infty$일 때 $T^*(\lambda u_0) \to 0$이다.
5. (**천천히 줄어드는 처음 값**) $p > 1$이 무엇이든, $c > 0$과 $0 \le \gamma < \dfrac{2}{p - 1}$가 있어 모든 $y$에서
   $$
   u_0(y) \ge c\,(1 + \lVert y \rVert)^{-\gamma}
   $$
   이면 $T^* < \infty$이다.
:::

:::english
Let $n$ be a natural number, $p > 1$ real and $f(s) = |s|^{p - 1}s$ ($f(0) = 0$). Let $u_0 : \mathbb{R}^n \to \mathbb{R}$ be bounded and continuous, $u_0 \ge 0$, not identically $0$. Let $u$ and $T^* = T^*(u_0)$ be the maximal solution and the maximal existence time of the reaction–diffusion equation $\partial_tu = \operatorname{lap} u + f(u)$ with initial value $u_0$. If $T^* < \infty$, the solution blows up in the sense of that item. $\mathsf{H}_t$ is the heat flow. One has $u \ge 0$, so $u$ satisfies $\partial_tu = \operatorname{lap} u + u^p$. The number $p_F = 1 + 2/n$ is called the **Fujita exponent**.

1. (**If the solution exists, the heat flow is small**) If $0 < T < T^*$, then for all $x$, $u(x, T) \ge (\mathsf{H}_Tu_0)(x) > 0$ and $(\mathsf{H}_Tu_0)(x) < ((p - 1)T)^{-1/(p - 1)}$. More precisely, writing $a = (\mathsf{H}_Tu_0)(x)$, one has $a^{1 - p} > (p - 1)T$ and $u(x, T) \ge (a^{1 - p} - (p - 1)T)^{-1/(p - 1)}$.
2. (**Small exponents**) If $1 < p < p_F$, then $T^* < \infty$.
3. (**The exponent exactly $p_F$**) If $p = p_F$, then $T^* < \infty$.
4. (**A criterion at one point**) For any $p > 1$: if $(\mathsf{H}_Tu_0)(x) \ge ((p - 1)T)^{-1/(p - 1)}$ for some $T > 0$ and $x$, then $T^* \le T$. In particular $T^*(\lambda u_0) \to 0$ as $\lambda \to \infty$.
5. (**Slowly decaying initial values**) For any $p > 1$: if there are $c > 0$ and $0 \le \gamma < 2/(p - 1)$ with $u_0(y) \ge c(1 + \lVert y \rVert)^{-\gamma}$ for all $y$, then $T^* < \infty$.
:::

## 직관

넓은 들판 한가운데에 작은 불을 피웠다고 합시다. 열은 사방으로 새어 나가고, 불은 뜨거울수록 더 많은 열을 냅니다. 새어 나가는 쪽이 이기면 꺼지고, 내는 쪽이 이기면 걷잡을 수 없이 타오릅니다. 차원 $n$은 열이 새어 나갈 길이 얼마나 많은지를, 지수 $p$는 식었을 때 불이 얼마나 약해지는지를 정합니다.

적분이 유한한 작은 처음 값에서 출발했다고 합시다. 얼마 동안 해는 열흐름과 비슷하고, 열흐름의 높이는 $t^{-n/2}$의 꼴로 낮아집니다. 높이가 $h$인 곳에서 반응은 지금 있는 양을 단위 시간에 $h^{p - 1}$의 비율로 늘립니다. 그러므로 시각 $t$까지 늘어난 비율을 모두 더한 것은
$$
\int_1^t s^{-n(p - 1)/2}\,ds
$$
의 꼴입니다. 이 적분이 $t \to \infty$에서 한없이 커지는 것은 정확히 $\frac{n(p - 1)}{2} \le 1$일 때, 곧 $p \le p_F$일 때입니다. 그때는 아무리 작게 시작해도 쌓인 효과가 언젠가 커집니다. $p = p_F$이면 로그만큼만 쌓이므로 폭발까지 아주 오래 걸릴 수 있습니다.

(1)은 이 생각을 정확한 부등식으로 만듭니다. 확산은 먼저 다 시키고 반응은 나중에 몰아서 시킨 것이 진짜 해보다 작습니다. 반응이 볼록하므로, 평균한 뒤에 반응시키는 것이 반응시킨 뒤에 평균하는 것보다 크지 않기 때문입니다. 나중에 시킨 반응은 상미분방정식 $y' = y^p$이고 그 해는 유한한 시각에 폭발합니다. 그래서 열흐름의 값이 정해진 수보다 작지 않으면 해는 그 시각까지 살아 있을 수 없습니다.

열흐름은 아무리 빨라도 $t^{-n/2}$의 꼴로 낮아집니다. $p < p_F$이면 (1)의 오른쪽이 그보다 더 빨리 낮아지므로 해가 끝없이 있다면 (1)이 깨집니다. $p = p_F$이면 둘이 같은 빠르기로 낮아질 수 있어 처음 값에 (1)을 한 번 쓰는 것으로는 모자랄 수 있습니다. 그래서 늦은 시각 $t$의 해에 (1)을 다시 씁니다. 그때까지 쌓인 로그가 부등식을 깨뜨립니다.

$p_F$는 [[scaling-of-reaction-diffusion-equations|척도 바꿈]]의 (5)에서 전체의 양이 바뀌지 않는 지수로 이미 나왔습니다. $p > p_F$이면 작은 처음 값 가운데 영원히 사는 것이 있다는 것은 [[small-data-global-existence-above-the-fujita-exponent|후지타 지수 위의 작은 해]]에서 봅니다.

## 증명

:::idea
시각 $s$까지는 방정식대로, 그 뒤로는 확산만 시킨 값 $\theta(s) = (\mathsf{H}_{T - s}u(\cdot, s))(x)$를 본다. 반응항이 볼록하므로 $\theta$는 $y' = y^p$의 해보다 빨리 자란다. $p = p_F$에서는 반응이 시각 $s$에 보태는 양이 $\frac1s$에 비례하는 열핵 이상이라는 것을 더해 쓴다.
:::

:::hint
$a, b \ge 0$이면 $a^p \ge b^p + pb^{p - 1}(a - b)$입니다. $a$의 자리에 $u(y, s)$, $b$의 자리에 그 평균을 넣고 열핵을 곱해 적분해 보세요.
:::

:::hint
$p = p_F$이면 $\frac{np}{2} = \frac n2 + 1$입니다. 가우스 함수의 $p$제곱이 어떤 시각의 열핵의 몇 배인지 계산해 보세요.
:::

:::proof
**준비.** $f$는 $\mathbb{R}$에서 미분가능하고 $f'(s) = p|s|^{p - 1}$이므로([[real-power|실수 거듭제곱]]의 (7). $0$에서는 $p > 1$이어서 $0$이다) [[mean-value-theorem|평균값 정리]]에 의해 $|s|, |s'| \le R$에서 $|f(s) - f(s')| \le pR^{p - 1}|s - s'|$이고, $f$는 국소 립시츠이다. [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 진술의 (가), (나)를 그 이름으로 쓴다.

$0 < T < T^*$이라 하자. $u$는 $\mathbb{R}^n \times [0, T]$에서 유계이고 연속이며 $\mathbb{R}^n \times (0, T]$에서 고전적 해이다([[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각]]의 (1)과 [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움]]의 (1)의 (i)). 상수 $0$도 해이므로 [[comparison-on-space-time-regions|비교 원리]]의 (5)에 의해 $u \ge 0$이다. 그러면 $f(u) \ge 0$이고, 적분방정식과 (가)에 의해 $u(\cdot, t) \ge \mathsf{H}_tu_0$이다. $u_0$은 어떤 점에서 양수이므로 $t > 0$에서 $\mathsf{H}_tu_0 > 0$이다([[initial-value-problem-on-rn|초깃값 문제]]의 (4)).

또 $a, b \ge 0$이면
$$
a^p \ge b^p + pb^{p - 1}(a - b) \quad (\ast)
$$
이다. $a = b$이거나 $b = 0$이면 바로 보인다. $a \ne b$이고 $b > 0$이면 평균값 정리에 의해 $a$와 $b$ 사이의 $\xi$가 있어 $a^p - b^p = p\xi^{p - 1}(a - b)$이다. $a > b$이면 $\xi^{p - 1} \ge b^{p - 1}$이고 $a < b$이면 $\xi^{p - 1} \le b^{p - 1}$이므로 어느 쪽에서나 $(\ast)$가 나온다.

**(1).** $x$를 고정하고 $|u| \le B$가 $\mathbb{R}^n \times [0, T]$에서 성립한다고 하자. $0 \le s \le T$에서
$$
\begin{aligned}
\theta(s) &= \bigl(\mathsf{H}_{T - s}u(\cdot, s)\bigr)(x), \\
h(s) &= \bigl(\mathsf{H}_{T - s}f(u(\cdot, s))\bigr)(x)
\end{aligned}
$$
라 하자. $\theta(0) = (\mathsf{H}_Tu_0)(x) = a$이고 $\theta(T) = u(x, T)$이다. 적분방정식의 해의 (4)의 (i)에 의해 $0 < s < T$이면 $u(\cdot, s + \cdot)$은 처음 값이 $u(\cdot, s)$인 적분방정식의 해이므로, 시각 $T - s$에서의 식은
$$
u(x, T) = \theta(s) + \int_s^T h(r)\,dr
$$
이다. $s = 0$에서는 $u$ 자신의 적분방정식이고 $s = T$에서는 자명하다. 따라서 $0 \le s \le T$에서
$$
\theta(s) = a + \int_0^s h(r)\,dr
$$
이다. (가)에 의해 $0 \le h \le B^p$이므로 $\theta$는 연속이다.

$h \ge \theta^p$이다. $s = T$이면 등식이다. $s < T$이면 $(\ast)$에 $u(y, s)$와 $b = \theta(s)$를 넣고 $\mathsf{K}^n_{4\pi(T - s)}(x - y)$를 곱해 $y$에 대하여 적분한다. 열핵은 양수이고 적분이 $1$이므로([[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 (3)) 왼쪽은 $h(s)$, 오른쪽은 $b^p + pb^{p - 1}(\theta(s) - b) = \theta(s)^p$이다.

$\Phi(s) = a + \int_0^s \theta(r)^p\,dr$라 하자. $\theta$가 연속이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리]]의 (4)에 의해 $\Phi$는 연속미분가능하고 $\Phi' = \theta^p$이다. $0 < a \le \Phi \le \theta$이므로 $\Phi' \ge \Phi^p$이고
$$
(\Phi^{1 - p})' = (1 - p)\Phi^{-p}\Phi' \le -(p - 1)
$$
이다. 곧 $\Phi^{1 - p} + (p - 1)s$는 [[derivative-and-monotonicity|단조감소]]하므로
$$
0 < \Phi(T)^{1 - p} \le a^{1 - p} - (p - 1)T
$$
이다. 따라서 $a^{1 - p} > (p - 1)T$이고, 양수의 거듭제곱의 단조성에 의해 $a < ((p - 1)T)^{-1/(p - 1)}$이며
$$
\begin{aligned}
u(x, T) &= \theta(T) \ge \Phi(T) \\
&\ge \bigl(a^{1 - p} - (p - 1)T\bigr)^{-\frac{1}{p - 1}}
\end{aligned}
$$
이다.

**(4).** $T < T^*$이면 (1)에 어긋나므로 $T^* \le T$이다. 이제 $x$를 고정하고 $T > 0$이라 하자. $(\mathsf{H}_Tu_0)(x) > 0$이므로
$$
\lambda(\mathsf{H}_Tu_0)(x) \ge \bigl((p - 1)T\bigr)^{-\frac{1}{p - 1}}
$$
인 모든 $\lambda > 0$에서 $T^*(\lambda u_0) \le T$이다. $T$는 아무 양수이므로 $T^*(\lambda u_0) \to 0$이다.

**열흐름의 아래쪽 어림.** $u_0$은 연속이고 $0$이 아니므로 점 $x_1$과 $m, r > 0$이 있어 $\lVert y - x_1 \rVert \le r$이면 $u_0(y) \ge m$이다. 처음 값을 평행이동하면 해도 평행이동하므로(적분방정식의 해의 (5)의 (i)) $T^*$은 바뀌지 않는다. 그래서 $x_1 = 0$이라 한다. 반지름 $r$인 공의 부피는 $\kappa_nr^n$이다([[volume-of-the-n-ball|n차원 공의 부피]]의 (1)). $\lVert y - z \rVert^2 \le 2\lVert y \rVert^2 + 2\lVert z \rVert^2$이므로, $0$ 이상인 함수의 적분을 그 공으로 줄이면([[integral-on-an-open-set|열린집합 위의 적분]]의 (4)의 (i), (5)의 (ii)) $s > 0$에서
$$
\begin{aligned}
&(\mathsf{H}_su_0)(y) \\
&\ \ge \frac{m\kappa_nr^n}{(4\pi s)^{n/2}}e^{-r^2/(2s)}e^{-\lVert y \rVert^2/(2s)}
\end{aligned}
$$
이다. 이것을 (나′)이라 하자.

**(2).** $T \ge r^2$이고 $y = 0$이면 (나′)에 의해 $(\mathsf{H}_Tu_0)(0) \ge C\,T^{-n/2}$이다. 여기서 $C = m\kappa_nr^n(4\pi)^{-n/2}e^{-1/2} > 0$은 $T$에 따르지 않는다. $p < p_F$이면 $\frac{1}{p - 1} > \frac n2$이므로 $T$가 커질 때
$$
T^{\frac{1}{p - 1}}\,(\mathsf{H}_Tu_0)(0) \ge C\,T^{\frac{1}{p - 1} - \frac n2}
$$
은 한없이 커진다([[limits-of-exponential-logarithm-and-powers|거듭제곱의 극한]]). 따라서 (4)의 가정을 만족하는 $T$가 있다.

**(3).** $p = 1 + \frac2n$이다. $s \ge 1$이면 (나′)에 의해
$$
\begin{gathered}
u(y, s) \ge c_1s^{-n/2}e^{-\lVert y \rVert^2/(2s)}, \\
c_1 = m\kappa_nr^n(4\pi)^{-n/2}e^{-r^2/2}
\end{gathered}
$$
이다. 양쪽을 $p$제곱한다. $\frac{np}{2} = \frac n2 + 1$이고
$$
e^{-p\lVert y \rVert^2/(2s)} = \Bigl(\frac{2\pi s}{p}\Bigr)^{n/2}\mathsf{K}^n_{4\pi s/(2p)}(y)
$$
이므로
$$
\begin{gathered}
u(y, s)^p \ge \frac{c_2}{s}\,\mathsf{K}^n_{4\pi s/(2p)}(y), \\
c_2 = c_1^p\Bigl(\frac{2\pi}{p}\Bigr)^{n/2}
\end{gathered}
$$
이다.

$1 < t < T^*$라 하자. $1 \le s < t$이면 (가)와 열핵의 반군 성질(ℝⁿ 의 열핵의 (4), [[convolution-on-rn|ℝⁿ 의 합성곱]])에 의해
$$
\begin{gathered}
\bigl(\mathsf{H}_{t - s}f(u(\cdot, s))\bigr)(y) \ge \frac{c_2}{s}\,\mathsf{K}^n_{4\pi\tau}(y), \\
\tau = t - s + \frac{s}{2p}
\end{gathered}
$$
이고 $s = t$에서도 그렇다. $1 \le s \le t$이면 $\frac{t}{2p} \le \tau \le t$이므로
$$
\begin{aligned}
\mathsf{K}^n_{4\pi\tau}(y) &\ge (4\pi t)^{-n/2}e^{-p\lVert y \rVert^2/(2t)} \\
&= (2p)^{-n/2}\,\mathsf{K}^n_{4\pi t/(2p)}(y)
\end{aligned}
$$
이다. 적분방정식에서 $\mathsf{H}_tu_0 \ge 0$을 버리고 시각에 대한 적분을 $[1, t]$로 줄이면 $\int_1^t \frac{ds}{s} = \ln t$이므로
$$
u(y, t) \ge \frac{c_2\ln t}{(2p)^{n/2}}\,\mathsf{K}^n_{4\pi t/(2p)}(y)
$$
가 모든 $y$에서 성립한다.

이제 $t > 1$이고 $2t < T^*$라고 하자. $u(\cdot, t)$에서 출발한 해는 $[0, t]$에서 있고 그 최대 존재 시각은 $T^* - t > t$이다(최대 존재 시각의 (1)). 처음 값을 $u(\cdot, t)$, 시각을 $t$로 하여 (1)을 점 $0$에서 쓰면 $(\mathsf{H}_tu(\cdot, t))(0) < ((p - 1)t)^{-n/2}$이다. 한편 위의 어림과 반군 성질에 의해
$$
\begin{aligned}
&(\mathsf{H}_tu(\cdot, t))(0) \\
&\ \ge \frac{c_2\ln t}{(2p)^{n/2}}\,\mathsf{K}^n_{4\pi t(1 + \frac{1}{2p})}(0) \\
&\ = c_2\ln t\,\bigl(4\pi(2p + 1)t\bigr)^{-n/2}
\end{aligned}
$$
이다. 두 식에서 $t^{-n/2}$을 지우면
$$
\begin{aligned}
\ln t < L, \quad L = \frac{1}{c_2}\Bigl(\frac{4\pi(2p + 1)}{p - 1}\Bigr)^{n/2}
\end{aligned}
$$
이다. $L$은 $t$에 따르지 않는 양수이다. 그러므로 $t = e^L$이면 $2t < T^*$일 수 없다. 곧 $T^* \le 2e^L < \infty$이다.

**(5).** $T \ge 1$이라 하자. $\lVert y \rVert \le \sqrt T$이면 $u_0(y) \ge c(1 + \sqrt T)^{-\gamma} \ge c\,2^{-\gamma}T^{-\gamma/2}$이고 $\mathsf{K}^n_{4\pi T}(y) \ge (4\pi T)^{-n/2}e^{-1/4}$이다. 이 공의 부피는 $\kappa_nT^{n/2}$이므로
$$
\begin{aligned}
&(\mathsf{H}_Tu_0)(0) \\
&\ \ge c\,2^{-\gamma}\kappa_n(4\pi)^{-n/2}e^{-1/4}\,T^{-\gamma/2}
\end{aligned}
$$
이다. $\frac{\gamma}{2} < \frac{1}{p - 1}$이므로 (2)에서와 같이 $T$가 크면 (4)의 가정이 성립한다.
:::

## 예시와 반례

:::example[폭발하는 시각을 위아래에서 가두기]
$n = 1$, $p = 2$이면 $p < p_F = 3$입니다. $A > 0$이고 $u_0(x) = Ae^{-x^2/4}$라 합시다. $u_0 = A\sqrt{4\pi}\,\mathsf{K}_{4\pi}$이므로 반군 성질에서
$$
(\mathsf{H}_Tu_0)(0) = \frac{A}{\sqrt{1 + T}}
$$
입니다. (4)의 조건은 $\frac{A}{\sqrt{1 + T}} \ge \frac1T$, 곧 $A^2T^2 \ge 1 + T$이고, 이것이 처음 성립하는 $T$가 위쪽 어림입니다. 아래쪽 어림은 [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각]]의 (5)에서 $T^* \ge \frac1A$입니다.

- $A = 1$이면 $1 \le T^* \le \frac{1 + \sqrt5}{2} \approx 1.618$입니다. 수치로 풀면 $T^* \approx 1.416$입니다.
- $A = 0.1$이면 $10 \le T^* \le 50 + \sqrt{2600} \approx 100.99$입니다. 수치로 풀면 $T^* \approx 48.3$입니다.

처음 높이를 십분의 일로 줄이면 오래 버티지만 결국 폭발합니다.
:::

:::example[꼭 후지타 지수일 때 한 점의 판정이 멈추는 곳]
$n = 1$, $p = 3 = p_F$이고 $u_0(x) = Ae^{-x^2/4}$라 합시다. (4)의 조건은 점 $0$에서 $\frac{A}{\sqrt{1 + T}} \ge \frac{1}{\sqrt{2T}}$, 곧 $2A^2T \ge 1 + T$입니다. 열흐름은 점 $0$에서 가장 크므로 다른 점을 보아도 더 나아지지 않습니다.

$A > \frac{1}{\sqrt2}$이면 $T = \frac{1}{2A^2 - 1}$에서 조건이 성립합니다. $A = 1$이면 $\frac12 \le T^* \le 1$입니다. 그러나 $A \le \frac{1}{\sqrt2}$이면 어떤 $T$에서도 성립하지 않습니다. 이때 폭발을 알려 주는 것은 (3)입니다.

(3)의 증명이 주는 시각의 어림은 매우 큽니다. $A = \frac12$이면 $s \ge 1$에서 $u(y, s) \ge \frac{A}{\sqrt{2s}}e^{-y^2/(2s)}$이므로 $c_1 = \frac{A}{\sqrt2}$로 둘 수 있고, $L \approx 103.7$이어서 $T^* \le 2e^{103.7}$입니다. 수치로 풀면 $T^*$은 약 $14$입니다. 증명은 폭발한다는 것을 확실하게 말해 줄 뿐 언제인지는 잘 말해 주지 않습니다.
:::

:::example[처음 값이 상수이면 부등식이 가장 날카롭다]
$u_0 = M > 0$이 상수이면 $\mathsf{H}_Tu_0 = M$입니다. (4)에서 $T^* \le \frac{1}{(p - 1)M^{p - 1}}$이고 [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각]]의 (5)에서 반대 부등식이 나오므로 $T^* = \frac{1}{(p - 1)M^{p - 1}}$입니다. 그러므로 (1)의 오른쪽을 더 작은 상수배로 바꿀 수 없습니다.
:::

:::counterexample[부호가 바뀌는 처음 값]
$n = 1$, $p = 2$, $0 < \varepsilon \le 1$이고 $u_0(x) = \varepsilon\sin x$라 합시다. $p < p_F$이지만 $u_0 \ge 0$이 아니며, 해는 폭발하지 않습니다.

$f(s) = |s|s$는 홀함수이므로 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 (5)에 의해 $-u(-x, t)$는 같은 처음 값의 해이고, 따라서 $u(-x, t) = -u(x, t)$입니다. 또 $u$는 $x$에 대하여 주기가 $2\pi$입니다. 그래서 $u(0, t) = u(\pi, t) = 0$입니다. 구간 $(0, \pi)$에서 $W(x) = \varepsilon\sin x$는
$$
W'' + W^2 = -\varepsilon\sin x + \varepsilon^2\sin^2x \le 0
$$
이므로 정상 윗해이고 $0$은 해입니다. [[comparison-on-space-time-regions|비교 원리]]의 (4)에 의해 $(0, \pi)$에서 $0 \le u \le \varepsilon\sin x$이고, 대칭과 주기에 의해 모든 곳에서 $|u| \le \varepsilon$입니다. 유계이므로 $T^* = \infty$입니다. 양인 곳과 음인 곳이 이웃해 서로를 지우는 것이 벽의 구실을 합니다.
:::

## 역사와 맥락

출처인 Meglioli 와 Punzo 의 논문은 $1 + \frac2n$을 고전적인 후지타 현상의 지수라 부르고, 1966년의 후지타의 논문과 1973년의 하야카와의 논문을 그 문헌으로 듭니다. 출처는 이 결과를 열핵이 있는 거리측도공간으로 넓힙니다.

## 확인 질문

:::check[n = 2, p = 3/2이고 u₀(x) = exp(−‖x‖²/4)이다. (4)에 따르면 해는 늦어도 언제 폭발하는가?]
$(\mathsf{H}_Tu_0)(0) = \frac{1}{1 + T}$이고 (4)의 오른쪽은 $(\frac T2)^{-2} = \frac{4}{T^2}$입니다. $T^2 \ge 4(1 + T)$인 가장 작은 양수는 $T = 2 + 2\sqrt2 \approx 4.83$이므로 $T^* \le 2 + 2\sqrt2$입니다.
:::

:::check[p = 2인 방정식에서 이 항목만으로 0이 아닌 음이 아닌 모든 처음 값이 폭발한다고 말할 수 있는 차원은 무엇인가?]
$2 \le 1 + \frac2n$, 곧 $n \le 2$입니다. $n = 1$은 (2), $n = 2$는 (3)입니다. $n \ge 3$이면 (4)나 (5)의 가정을 따로 확인해야 합니다.
:::

:::check[증명의 (3)을 p가 후지타 지수보다 클 때 그대로 따라 하면 어디에서 모순이 나오지 않는가?]
$u(y, s)^p$의 아래쪽 어림에서 $\frac1s$의 자리에 $s^{-n(p - 1)/2}$이 옵니다. 지수의 크기가 $1$보다 크므로 $1$부터 $t$까지 적분해도 $\ln t$처럼 커지지 않고 어떤 수 아래에 머뭅니다. 게다가 (1)의 오른쪽은 $t^{-n/2}$보다 천천히 줄어듭니다.
:::
