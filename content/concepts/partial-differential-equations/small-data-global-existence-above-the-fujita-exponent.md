---
title: 후지타 지수 위의 작은 해
title_en: Small Global Solutions above the Fujita Exponent
aliases: [후지타 지수보다 큰 지수의 작은 처음 값, 작은 처음 값의 모든 시간의 존재, 거듭제곱 반응항의 작은 해, small data global existence, global solutions above the Fujita exponent]
kind: theorem
field: partial-differential-equations
msc: ["35K58", "35B33", "35B40"]
level: grad
summary: "온 공간에서 u 의 p 제곱만큼 늘어나는 반응확산 방정식은 p 가 1 + 2/n 보다 크면, 높이와 적분이 작은 음이 아닌 처음 값에서 모든 시간 동안 해를 갖는다. 얼마나 작으면 되는지를 식으로 적고, 그 해가 열흐름의 상수배 아래에 머문다는 것을 증명한다. 벽이 있는 유계 영역에서는 1 보다 큰 모든 지수에서 작은 해가 있다."
requires: [fujita-blow-up, mild-solutions-of-reaction-diffusion-equations, regularity-and-limits-of-reaction-diffusion-solutions, maximal-solutions-of-reaction-diffusion-equations, comparison-on-space-time-regions, reaction-diffusion-on-bounded-domains, boundary-continuity-by-barriers, reaction-diffusion-equation, heat-kernel-on-rn, initial-value-problem-on-rn, integral-on-an-open-set, improper-integral, improper-integral-of-nonnegative-function, p-integrals, real-power, mean-value-theorem, fundamental-theorem-of-calculus-second-form]
proof: full
sources:
  - ref: meglioli-punzo-semigroup-criteria
    loc: "3절 Theorem 3.7 (p.16), 6.1.2절 Theorem 6.6 (p.27), Theorem 6.8 (p.28), ℝⁿ 의 경우인 Example 6.16 (pp.31–32), 3절 Remark 3.4 (p.14)"
    checked: original
    note: "출처의 Theorem 6.6 은 처음 값이 어떤 시각의 열핵의 작은 상수배 이하이면 해가 모든 시간 동안 있고 열핵의 상수배 이하라는 것이며, 무게를 둔 공간의 고정점으로 보인다. pp.31–32 는 ℝⁿ 에서 그 조건의 적분이 유한한 것이 정확히 p > 1 + 2/n 일 때라고 적는다. 이 항목은 처음 값을 열핵이 아니라 높이와 적분으로 누르고, 고정점 대신 윗해를 쓴다. Theorem 6.8 은 스펙트럼의 아래 끝이 양수이면 시간 계수가 상수일 때 p > 1 이 무엇이든 작은 처음 값의 해가 모든 시간 동안 있다는 것이며, (4)와 반례 '유계 영역에서는 후지타 지수가 갈림길이 아니다'와 같은 발상이다. Remark 3.4 는 (5)에서 λ 가 큰 쪽에 해당한다. (1)–(5)의 증명은 이 사이트에서 썼다."
  - ref: muratov-zhong-threshold-phenomena
    loc: "1절, p.3"
    checked: original
    note: "직선에서 단안정형 반응항의 지수가 후지타 지수보다 클 때, 대칭이고 가운데에서 멀어질수록 커지지 않는 모양의 처음 값을 수 λ 로 키우는 것을 본다. 번지는 λ 가 있으면 사라짐과 번짐이 한 값 λ* 에서 갈린다고 적는다. 그 값에서는 사라진다. (5)의 λ_* 와 같은 발상이고, 출처의 해는 유계여서 폭발 대신 번짐을 본다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $p > 1$은 실수이고 $f(s) = |s|^{p - 1}s$($f(0) = 0$)이다. $u_0 : \mathbb{R}^n \to \mathbb{R}$는 $0$ 이상이고 유계인 연속함수이며, $u$와 $T^*(u_0)$은 [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu = \operatorname{lap} u + f(u)$의 처음 값이 $u_0$인 [[maximal-solutions-of-reaction-diffusion-equations|최대 해와 최대 존재 시각]]이다. 열흐름 $\mathsf{H}_t$는 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]], 후지타 지수 $p_F = 1 + \frac2n$은 [[fujita-blow-up|후지타의 폭발 정리]]의 것이다. $t \ge 0$에서
$$
S(t) = \sup_{x \in \mathbb{R}^n} (\mathsf{H}_tu_0)(x)
$$
라 하면 $S$는 $[0, \infty)$에서 연속이고 단조감소한다.
$$
I(u_0) = (p - 1)\int_0^\infty S(t)^{p - 1}\,dt
$$
로 둔다. 값은 $0$ 이상인 실수이거나 $\infty$이다.

1. (**열흐름으로 재는 조건**) $I(u_0) < 1$이면 $T^*(u_0) = \infty$이고, $\alpha = (1 - I(u_0))^{-1/(p - 1)}$로 두면 모든 $x$와 $t \ge 0$에서
   $$
   \begin{aligned}
   (\mathsf{H}_tu_0)(x) &\le u(x, t) \\
   &\le \alpha\,(\mathsf{H}_tu_0)(x)
   \end{aligned}
   $$
   이다.
2. (**높이와 적분으로 재는 조건**) $p > p_F$이고 $M, m > 0$이며 $u_0 \le M$, $\int_{\mathbb{R}^n} u_0 \le m$이라 하자. 그러면
   $$
   I(u_0) \le \frac{n(p - 1)^2\,M^{p - 1 - \frac2n}\,m^{\frac2n}}{4\pi\,(n(p - 1) - 2)}
   $$
   이다. 따라서 오른쪽이 $1$보다 작으면 (1)의 결론이 성립한다. $M$과 $m$의 지수가 모두 양수이므로, 하나를 정해 두고 다른 하나를 충분히 작게 하면 그렇게 된다.
3. (**줄어드는 빠르기**) $I(u_0) < 1$이고 $\int_{\mathbb{R}^n} u_0 = m < \infty$이면 $t > 0$에서
   $$
   \begin{gathered}
   \sup_x u(x, t) \le \frac{\alpha\,m}{(4\pi t)^{n/2}}, \\
   m \le \int_{\mathbb{R}^n} u(x, t)\,dx \le \alpha\,m
   \end{gathered}
   $$
   이다.
4. (**유계 영역**) $\Omega \subseteq \mathbb{R}^n$이 공집합이 아닌 유계 열린집합이고 경계의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족하며, 반지름이 $R > 0$인 어떤 공에 포함된다고 하자. $p > 1$이 무엇이든, $v_0 : \Omega \to \mathbb{R}$가 연속이고
   $$
   0 \le v_0 \le \frac12\Bigl(\frac{n}{R^2}\Bigr)^{\frac{1}{p - 1}}
   $$
   이면, 경계값이 $0$이고 처음 값이 $v_0$인 [[reaction-diffusion-on-bounded-domains|디리클레 문제]]의 최대 해 $v$는 모든 시간 동안 있고 $0 \le v \le \bigl(\frac{n}{R^2}\bigr)^{1/(p - 1)}$이다.
5. (**한 모양의 상수배**) $p > p_F$이고 $\varphi : \mathbb{R}^n \to \mathbb{R}$가 $0$ 이상이고 유계인 연속함수이며 상수 $0$이 아니고 $\int_{\mathbb{R}^n} \varphi < \infty$라 하자. 그러면 $0 < \lambda_* < \infty$인 $\lambda_*$가 있어, $0 \le \lambda < \lambda_*$이면 $T^*(\lambda\varphi) = \infty$이고 $\lambda > \lambda_*$이면 $T^*(\lambda\varphi) < \infty$이다.
:::

:::english
Let $n$ be a natural number, $p > 1$ real and $f(s) = |s|^{p - 1}s$ ($f(0) = 0$). Let $u_0 : \mathbb{R}^n \to \mathbb{R}$ be nonnegative, bounded and continuous, and let $u$ and $T^*(u_0)$ be the maximal solution and the maximal existence time of the reaction–diffusion equation $\partial_tu = \operatorname{lap} u + f(u)$ with initial value $u_0$. $\mathsf{H}_t$ is the heat flow and $p_F = 1 + 2/n$ the Fujita exponent. For $t \ge 0$ put $S(t) = \sup_x (\mathsf{H}_tu_0)(x)$; $S$ is continuous and decreasing on $[0, \infty)$. Put $I(u_0) = (p - 1)\int_0^\infty S(t)^{p - 1}\,dt$, a nonnegative real number or $\infty$.

1. (**Condition in terms of the heat flow**) If $I(u_0) < 1$, then $T^*(u_0) = \infty$, and with $\alpha = (1 - I(u_0))^{-1/(p - 1)}$ one has $(\mathsf{H}_tu_0)(x) \le u(x, t) \le \alpha(\mathsf{H}_tu_0)(x)$ for all $x$ and $t \ge 0$.
2. (**Condition in terms of height and integral**) Let $p > p_F$, $M, m > 0$, $u_0 \le M$ and $\int_{\mathbb{R}^n} u_0 \le m$. Then
   $$
   I(u_0) \le \frac{n(p - 1)^2\,M^{p - 1 - \frac2n}\,m^{\frac2n}}{4\pi\,(n(p - 1) - 2)}.
   $$
   Hence the conclusion of (1) holds if the right side is less than $1$. Both exponents of $M$ and $m$ are positive, so this happens when one is fixed and the other is small enough.
3. (**Rate of decay**) If $I(u_0) < 1$ and $\int_{\mathbb{R}^n} u_0 = m < \infty$, then for $t > 0$, $\sup_x u(x, t) \le \alpha m(4\pi t)^{-n/2}$ and $m \le \int_{\mathbb{R}^n} u(x, t)\,dx \le \alpha m$.
4. (**Bounded domains**) Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty bounded open set satisfying the exterior ball condition at every boundary point and contained in some ball of radius $R > 0$. For any $p > 1$: if $v_0 : \Omega \to \mathbb{R}$ is continuous and $0 \le v_0 \le \frac12(n/R^2)^{1/(p - 1)}$, then the maximal solution $v$ of the Dirichlet problem with boundary value $0$ and initial value $v_0$ exists for all time and $0 \le v \le (n/R^2)^{1/(p - 1)}$.
5. (**Multiples of one profile**) Let $p > p_F$ and let $\varphi : \mathbb{R}^n \to \mathbb{R}$ be nonnegative, bounded and continuous, not identically $0$, with $\int_{\mathbb{R}^n} \varphi < \infty$. Then there is $\lambda_*$ with $0 < \lambda_* < \infty$ such that $T^*(\lambda\varphi) = \infty$ for $0 \le \lambda < \lambda_*$ and $T^*(\lambda\varphi) < \infty$ for $\lambda > \lambda_*$.
:::

## 직관

빚의 이자율이 날마다 바뀐다고 합시다. 이자율이 충분히 빨리 내려가서 앞으로의 이자율을 모두 더한 것이 유한하면, 빚은 처음의 몇 배를 넘지 않습니다. 이자율이 천천히 내려가면 결국 얼마든지 커집니다. 여기서 빚은 지금 있는 양, 이자율은 높이의 $p - 1$제곱입니다. 퍼져서 낮아진 곳에서는 반응이 약하고, $p$가 클수록 더 약합니다.

처음 값의 적분이 유한하면 열흐름의 높이는 $t^{-n/2}$의 꼴로 낮아지므로 이자율은 $t^{-n(p - 1)/2}$의 꼴입니다. 이것을 모두 더한 것이 유한한 것은 정확히 $p > p_F$일 때입니다. 비유가 어긋나는 점이 하나 있습니다. 높이 자체가 빚과 함께 커지므로 이자율도 조금씩 오릅니다. 그래서 이자율의 합이 유한한 것만으로는 모자라고 $I(u_0) < 1$이라는 조건이 붙습니다.

(1)의 윗해는 이 계산을 그대로 옮긴 $\alpha(t)\,\mathsf{H}_tu_0$입니다. 확산은 열흐름이 맡고, 반응이 늘리는 몫은 시각만의 함수 $\alpha(t)$가 맡습니다. 모든 자리에서 가장 높은 곳의 이자율을 물린 셈이므로 진짜 해보다 큽니다.

$p \le p_F$이고 $u_0$이 상수 $0$이 아니면 [[fujita-blow-up|후지타의 폭발 정리]]에 의해 해가 폭발하므로 (1)에서 $I(u_0) \ge 1$일 수밖에 없습니다. (4)에서 $p_F$가 사라지는 까닭은 벽이 온도를 $0$으로 붙들어 열이 새어 나가는 빠르기가 시간이 지나도 줄지 않기 때문입니다.

## 증명

:::idea
$w = \alpha(t)\,\mathsf{H}_tu_0$이 윗해가 되려면 $\alpha' \ge \alpha^pS(t)^{p - 1}$이면 된다. 등호로 두고 풀면 $\alpha^{1 - p} = 1 - (p - 1)\int_0^t S^{p - 1}$이고, 이것이 끝까지 양수인 조건이 $I(u_0) < 1$이다.
:::

:::hint
$S(t)$는 $M$ 이하이고 $(4\pi t)^{-n/2}m$ 이하입니다. 두 어림이 같아지는 시각에서 적분을 나누세요.
:::

:::proof
**준비.** 적분방정식의 해의 진술의 (가)를 그 이름으로 쓴다. $f'(s) = p|s|^{p - 1}$이므로 [[mean-value-theorem|평균값 정리]]에 의해 $f$는 국소 립시츠이다. $0 < T < T^*(u_0)$이면 $u$는 $\mathbb{R}^n \times (0, T]$에서 고전적 해이고([[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움]]의 (1)의 (i)) 상수 $0$도 해이므로, [[comparison-on-space-time-regions|비교 원리]]의 (5)에 의해 $[0, T^*(u_0))$에서 $u \ge 0$이다. 그러면 $f(u) \ge 0$이므로 적분방정식에서 $u(\cdot, t) \ge \mathsf{H}_tu_0$이다.

**$S$의 성질.** $|u_0| \le B$라 하자. $0 \le s < t$이면 $\mathsf{H}_tu_0 = \mathsf{H}_{t - s}\mathsf{H}_su_0 \le S(s)$이므로(가) $S(t) \le S(s)$이다. $0 < s < t$이면 [[initial-value-problem-on-rn|초깃값 문제]]의 (6)에서 $\partial_t\mathsf{H}_tu_0$의 크기가 $C_0B/t$ 이하인, $n$만으로 정해지는 $C_0$이 있으므로 평균값 정리에 의해 모든 $x$에서
$$
\begin{aligned}
&|(\mathsf{H}_tu_0)(x) - (\mathsf{H}_su_0)(x)| \\
&\quad \le \frac{C_0B}{s}(t - s)
\end{aligned}
$$
이고, 따라서 $|S(t) - S(s)|$도 오른쪽 이하이다. 그러므로 $S$는 $(0, \infty)$에서 연속이다. $0$에서도 연속이다. $S(t) \le S(0)$이고, $\varepsilon > 0$이면 $u_0(x) > S(0) - \varepsilon$인 $x$가 있으며 $t$가 충분히 작으면 $S(t) \ge (\mathsf{H}_tu_0)(x) > S(0) - \varepsilon$이다. $S^{p - 1}$은 연속이고 $0$ 이상이므로 $I(u_0)$은 실수이거나 $\infty$이다([[improper-integral-of-nonnegative-function|음이 아닌 함수의 이상적분]]의 (1)).

**(1).** $t \ge 0$에서
$$
\begin{aligned}
&\alpha(t) \\
&\ = \Bigl(1 - (p - 1)\int_0^t S(s)^{p - 1}\,ds\Bigr)^{-\frac{1}{p - 1}}
\end{aligned}
$$
라 하자. 괄호 안은 $1 - I(u_0) > 0$ 이상이므로 $1 \le \alpha(t) \le \alpha$이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리]]의 (4)와 [[real-power|실수 거듭제곱]]의 (7)에 의해 $\alpha(t)$는 연속미분가능하고 $\alpha(0) = 1$이며 $\alpha' = \alpha^pS^{p - 1}$이다.

$0 < T < T^*(u_0)$이라 하고 $\mathbb{R}^n \times [0, T]$에서 $w(x, t) = \alpha(t)(\mathsf{H}_tu_0)(x)$라 하자. $w$는 유계이고 연속이며 $w(\cdot, 0) = u_0$이다. $t > 0$에서 $\mathsf{H}_tu_0$은 열방정식의 해이므로 $w$는 $\mathbb{R}^n \times (0, T]$에서 $C^{2,1}$이고
$$
\begin{aligned}
\partial_tw - \operatorname{lap} w &= \alpha'(t)\,\mathsf{H}_tu_0 \\
&= \alpha^pS(t)^{p - 1}\,\mathsf{H}_tu_0 \\
&\ge \alpha^p(\mathsf{H}_tu_0)^p = f(w)
\end{aligned}
$$
이다. 따라서 $w$는 고전적인 윗해이고, 비교 원리의 (5)에 의해 $[0, T]$에서 $u \le w \le \alpha\,\mathsf{H}_tu_0$이다. $T$는 $T^*(u_0)$보다 작은 아무 양수이므로 $[0, T^*(u_0))$에서 $0 \le u \le \alpha B$이다. [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각]]의 (2)에 의해 $T^*(u_0) = \infty$이다. 아래쪽 부등식은 첫머리에서 보였다.

**(2).** (가)에 의해 $S(t) \le M$이고, 초깃값 문제의 (8)에 의해 $t > 0$에서 $S(t) \le (4\pi t)^{-n/2}m$이다. $q = \frac{n(p - 1)}{2}$라 하면 $p > p_F$이므로 $q > 1$이다. $(4\pi t_0)^{n/2} = \frac mM$인 $t_0 > 0$, 곧
$$
t_0 = \frac{1}{4\pi}\Bigl(\frac mM\Bigr)^{\frac2n}
$$
에서 적분을 나눈다. $[0, t_0]$에서는 $S^{p - 1} \le M^{p - 1}$이다. $t \ge t_0$에서는
$$
\begin{aligned}
S(t)^{p - 1} &\le m^{p - 1}(4\pi t)^{-q} \\
&= M^{p - 1}\Bigl(\frac{t}{t_0}\Bigr)^{-q}
\end{aligned}
$$
이다. [[p-integrals|거듭제곱 함수의 이상적분]]의 (1)에 의해
$$
\begin{aligned}
&\int_0^\infty S(t)^{p - 1}\,dt \\
&\ \le M^{p - 1}t_0\Bigl(1 + \frac{1}{q - 1}\Bigr) \\
&\ = \frac{q}{q - 1}\cdot\frac{1}{4\pi}M^{p - 1 - \frac2n}m^{\frac2n}
\end{aligned}
$$
이다. $\frac{q}{q - 1} = \frac{n(p - 1)}{n(p - 1) - 2}$이므로 $p - 1$을 곱하면 구하는 식이다. $p - 1 - \frac2n = p - p_F > 0$이다.

**(3).** 초깃값 문제의 (8)에 의해 $\mathsf{H}_tu_0$의 적분은 $m$이고 상한은 $(4\pi t)^{-n/2}m$ 이하이다. $u(\cdot, t)$는 연속이고 (1)에 의해 $\mathsf{H}_tu_0$과 $\alpha\,\mathsf{H}_tu_0$ 사이에 있으므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (4)의 (i)에서 나온다.

**(4).** $\Omega$를 포함하는 공의 중심을 $x_0$이라 하자. $\varepsilon > 0$을
$$
\varepsilon^{p - 1} = \frac{2n}{(2R^2)^p}
$$
으로 정하고 $W(x) = \varepsilon(2R^2 - \lVert x - x_0 \rVert^2)$이라 하자. $\overline{\Omega}$에서 $\varepsilon R^2 \le W \le 2\varepsilon R^2$이고 $\operatorname{lap} W = -2n\varepsilon$이므로
$$
\begin{aligned}
\operatorname{lap} W + W^p &\le -2n\varepsilon + \varepsilon^p(2R^2)^p \\
&= 0
\end{aligned}
$$
이다. 비교 원리의 (1)에 의해 $W$는 정상 윗해이다. 또
$$
\begin{aligned}
(2\varepsilon R^2)^{p - 1} &= (2R^2)^{p - 1}\cdot\frac{2n}{(2R^2)^p} \\
&= \frac{n}{R^2}
\end{aligned}
$$
이므로 가정은 $v_0 \le \varepsilon R^2 \le W$라는 말이다. 디리클레 문제의 (5)를 윗해 $W$와 아랫해 $0$에 쓰면 최대 해는 $0 \le v \le W \le 2\varepsilon R^2$을 만족한다. 유계이므로 그 항목의 (3)에 의해 모든 시간 동안 있다.

**(5).** $0 \le \lambda < \mu$라 하고 $u$, $\tilde u$를 처음 값이 $\lambda\varphi$, $\mu\varphi$인 최대 해라 하자. 두 해가 모두 있는 $[0, T]$에서 비교 원리의 (5)에 의해 $0 \le u \le \tilde u$이다. $T^*(\lambda\varphi) < T^*(\mu\varphi)$이면 $u$는 $\tilde u$에 눌려 $[0, T^*(\lambda\varphi))$에서 유계이므로 최대 존재 시각의 (2)에 어긋난다. 따라서 $T^*(\lambda\varphi) \ge T^*(\mu\varphi)$이다. 그러므로 $T^*(\lambda\varphi) = \infty$인 $\lambda \ge 0$ 전체의 집합 $\Lambda$는 그 원소보다 작은 $0$ 이상의 수를 모두 품는다. $\lambda\varphi$의 상한과 적분은 $\varphi$의 것의 $\lambda$배이므로 (2)에 의해 $\Lambda$는 어떤 양수를 품고, 후지타의 폭발 정리의 (4)에 의해 위로 유계이다. $\lambda_* = \sup\Lambda$가 구하는 수이다.
:::

## 예시와 반례

:::example[가우스 함수의 세 구역]
$n = 3$, $p = 2$이면 $p_F = \frac53 < 2$입니다. $A > 0$이고 $u_0(x) = Ae^{-\lVert x \rVert^2/4}$라 합시다. $u_0 = A(4\pi)^{3/2}\mathsf{K}^3_{4\pi}$이므로 [[heat-kernel-on-rn|열핵의 반군 성질]]에서
$$
S(t) = (\mathsf{H}_tu_0)(0) = A(1 + t)^{-3/2}
$$
이고 $I(u_0) = A\int_0^\infty (1 + t)^{-3/2}\,dt = 2A$입니다.

- $A < \frac12$이면 (1)에 의해 해는 모든 시간 동안 있고 $u \le \frac{1}{1 - 2A}\mathsf{H}_tu_0$입니다. $A = \frac14$이면 반응은 열흐름을 많아야 두 배로 키웁니다.
- $A \ge \frac{3\sqrt3}{2} \approx 2.598$이면 폭발합니다. [[fujita-blow-up|후지타의 폭발 정리]]의 (4)의 조건은 $A \ge \frac{(1 + T)^{3/2}}{T}$이고, 오른쪽은 $T = 2$에서 가장 작습니다. 그래서 $T^* \le 2$입니다.
- 그 사이는 이 두 조건이 말해 주지 않습니다. (5)에 의해 갈림길은 수 하나이고, 수치로 풀면 $A \approx 1.05$입니다.

(2)로 재면 $M = A$, $m = A(4\pi)^{3/2}$이므로 조건은 $3A < 1$입니다. 열흐름을 직접 계산한 것보다 조금 손해를 보지만, 열흐름의 식을 모르는 처음 값에도 쓸 수 있습니다.
:::

:::example[총량이 적으면 높아도 된다]
$n = 3$, $p = 2$일 때 (2)의 조건은
$$
\begin{gathered}
\frac{3M^{1/3}m^{2/3}}{4\pi} < 1, \\
\text{곧 } Mm^2 < \Bigl(\frac{4\pi}{3}\Bigr)^3 \approx 73.5
\end{gathered}
$$
입니다. 높이가 $M = 1000$이어도 적분이 $0.27$ 이하이면 $Mm^2 \le 72.9$이므로 해는 폭발하지 않습니다. 좁고 높은 봉우리는 반응이 힘을 쓰기 전에 퍼져 낮아집니다.
:::

:::counterexample[낮지만 너무 넓은 처음 값]
$n = 3$, $p = 2$이고 $\varepsilon > 0$이 아무리 작아도, $u_0(x) = \frac{\varepsilon}{1 + \lVert x \rVert}$에서 출발한 해는 폭발합니다. 후지타의 폭발 정리의 (5)에서 $\gamma = 1 < \frac{2}{p - 1} = 2$인 경우입니다. $p > p_F$이고 높이가 작은데도 (2)를 쓸 수 없는 까닭은 $\int_{\mathbb{R}^3} u_0 = \infty$이기 때문입니다. 먼 곳에 쌓여 있던 양이 차례로 흘러들어 높이가 $t^{-3/2}$보다 천천히 낮아집니다.
:::

:::counterexample[유계 영역에서는 후지타 지수가 갈림길이 아니다]
$n = 1$, $p = 2$이면 실수 전체에서는 $0$이 아닌 음이 아닌 모든 처음 값이 폭발합니다. 그러나 구간 $(-1, 1)$의 양 끝을 $0$으로 묶으면 (4)에서 $R = 1$이고, $0 \le v_0 \le \frac12$인 모든 연속함수 $v_0$에서 해가 영원히 있고 $1$을 넘지 않습니다.
:::

## 확인 질문

:::check[n = 1, p = 4이고 0 ≤ u₀ ≤ M, ∫u₀ ≤ 1이다. (2)에 따르면 M이 얼마보다 작을 때 해가 모든 시간 동안 있는가?]
(2)의 오른쪽은 $\frac{1 \cdot 9 \cdot M^{3 - 2} \cdot 1}{4\pi(3 - 2)} = \frac{9M}{4\pi}$입니다. $M < \frac{4\pi}{9} \approx 1.396$이면 됩니다.
:::

:::check[p가 후지타 지수보다 크고 I(u₀)가 1 이상이라는 것만 안다. 해가 폭발한다고 말할 수 있는가?]
말할 수 없습니다. (1)은 충분조건일 뿐이어서 $I(u_0) \ge 1$이면 침묵합니다. 예시 '가우스 함수의 세 구역'에서 $A = 1$이면 $I(u_0) = 2$인데, 수치 계산에서는 폭발하지 않습니다. 폭발을 보이려면 후지타의 폭발 정리의 (4)나 (5)처럼 아래에서 재는 조건이 필요합니다.
:::

:::check[처음 값 λφ에서 λ가 꼭 경계의 값 λ_*일 때 (5)는 무엇을 말하는가?]
아무것도 말하지 않습니다. $[0, \lambda_*)$의 모든 수에서 해가 영원히 있고 $\lambda_*$보다 큰 모든 수에서 폭발한다는 것뿐입니다. $\lambda_*$ 자신에서 어느 쪽인지는 (5)의 증명으로 정해지지 않습니다.
:::
